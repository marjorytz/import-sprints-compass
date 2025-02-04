import http from 'k6/http';
import { sleep } from 'k6';
import { Trend, Rate, Counter } from 'k6/metrics';
import { check, fail } from 'k6';
import { getTokenLogin } from '../login/post_login.js'; // Importa o Token
import { randomString } from 'https://jslib.k6.io/k6-utils/1.2.0/index.js';

const BASE_URL = 'http://localhost:3000';

export const metrics = {
    taxaDeSucessoCad: new Rate('taxa_sucesso_cadastro_prod'),
    taxaDeErroCad: new Rate('taxa_erro_cadastro_prod'),
    tempoExecucaoCad: new Trend('tempo_execucao_cadastro_prod'),
    quantRequisicoesCad: new Counter('quant_requisicoes_cadastro_prod'),

    taxaDeSucessoDel: new Rate('taxa_sucesso_exclusao_prod'),
    taxaDeErroDel: new Rate('taxa_erro_exclusao_prod'),
    tempoExecucaoDel: new Trend('tempo_execucao_exclusao_prod'),
    quantRequisicoesDel: new Counter('quant_requisicoes_exclusao_prod')
}

// Função para gerar um produto aleatório
function gerarProds() {
    const random = randomString(6);
    return {
        nome: `Produto Teste ${random}`,
        preco: Math.floor(Math.random() * 1000),
        descricao: `Descrição do produto ${random}`,
        quantidade: Math.floor(Math.random() * 100)
    };
}

export default function () {    
    let token = getTokenLogin(); // Obtém o token de autenticação
    if (!token) {
        fail('Erro: Token de autenticação não foi obtido!');
    }

    // Headers
    let prodHeaders = { 
        headers: { 
            'Content-Type': 'application/json', 
            'Authorization': token 
        } };

    // Chama a função gerar produto
    let produto = gerarProds();

    // Mensagem de falha de duração (tempo de execução > 900ms)
    let durationMsgC = 'Falha na execução do cenário de teste Cadastrar Produto';

    // Cadastrar produto
    let cadProdsRes = null;
    if(token != null){
        cadProdsRes = http.post(`${BASE_URL}/produtos`, JSON.stringify(produto), prodHeaders);

        // Métricas criadas de cadastro
        metrics.taxaDeSucessoCad.add(cadProdsRes.status === 201);
        metrics.taxaDeErroCad.add(cadProdsRes.status !== 201);
        metrics.tempoExecucaoCad.add(cadProdsRes.timings.duration);
        metrics.quantRequisicoesCad.add(1);

        if(!check(cadProdsRes, { 
            'Produto criado com sucesso': (r) => r.status === 201, 
            'max duration - Criar Produto': (r) => r.timings.duration < 900,
        })){
            fail(durationMsgC);
        }
    }
    
    // Guarda a ID do produto para a exclusão
    let prodId = cadProdsRes.json('_id');
    console.log(`Produto criado com ID: ${prodId}`);

    sleep(2);

    let durationMsgD = 'Falha na execução do cenário de teste Deletar Produto';

    if(token != null){
        if (prodId) {
            let delProdRes = http.del(`${BASE_URL}/produtos/${prodId}`, null, prodHeaders);
    
            console.log(`Tentando deletar produto ID: ${prodId}`);
            console.log(`Resposta do DELETE: ${delProdRes.body}`);

            // Métricas criadas de exclusão
            metrics.taxaDeSucessoDel.add(delProdRes.status === 200);
            metrics.taxaDeErroDel.add(delProdRes.status !== 200);
            metrics.tempoExecucaoDel.add(delProdRes.timings.duration);
            metrics.quantRequisicoesDel.add(1);

            if(!check(delProdRes, { 
                'Produto deletado com sucesso': (r) => r.status === 200, 
                'max duration - Deletar Produto': (r) => r.timings.duration < 900,
            })){
                fail(durationMsgD);
            }
        }
    }

    sleep(1);
}