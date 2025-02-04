import http from 'k6/http';
import { sleep } from 'k6';
import { Trend, Rate, Counter } from 'k6/metrics';
import { randomString } from 'https://jslib.k6.io/k6-utils/1.2.0/index.js';
import { check, fail } from 'k6';

const BASE_URL = 'http://localhost:3000'

export const metrics = {
    taxaDeSucessoCad: new Rate('taxa_sucesso_cadastro_user'),
    taxaDeErroCad: new Rate('taxa_erro_cadastro_user'),
    tempoExecucaoCad: new Trend('tempo_execucao_cadastro_user'),
    quantRequisicoesCad: new Counter('quant_requisicoes_cadastro_user'),

    taxaDeSucessoDel: new Rate('taxa_sucesso_exclusao_user'),
    taxaDeErroDel: new Rate('taxa_erro_exclusao_user'),
    tempoExecucaoDel: new Trend('tempo_execucao_exclusao_user'),
    quantRequisicoesDel: new Counter('quant_requisicoes_exclusao_user')
}

// Payload: Criar usuário
function gerarUsers() {
    const random = randomString(8);
    return {
        nome: `Teste User ${random}`,
        email: `teste.${random}@compass.com`,
        password: 'test123',
        administrador: 'true'
    };
}

export default function () {
    // Headers
    let userHeaders = { 
        headers: { 
            'Content-Type': 'application/json' 
        } };

    // Chama a função Criar usuário
    const user = gerarUsers();

    // Mensagem de duração
    let durationMsgC = 'Falha na execução do cenário de teste Cadastrar Usuário (tempo de execução > 900ms)';

    // Response 
    let cadUsersRes = http.post(`${BASE_URL}/usuarios`, JSON.stringify(user), userHeaders);

    // Métricas criadas de cadastro
    metrics.taxaDeSucessoCad.add(cadUsersRes.status === 201);
    metrics.taxaDeErroCad.add(cadUsersRes.status !== 201);
    metrics.tempoExecucaoCad.add(cadUsersRes.timings.duration);
    metrics.quantRequisicoesCad.add(1);

    // Validações 
    if(!check(cadUsersRes, { 
        'Usuário criado com sucesso': (r) => r.status === 201, 
        'max duration - Criar Usuário': (r) => r.timings.duration < 900,
    })){
        fail(durationMsgC);
    }

    // Guarda a ID do usuário criado
    let userId = cadUsersRes.json('_id');

    sleep(2);

    // Mensagem de falha na duração
    let durationMsgD = 'Falha na execução do cenário de teste Deletar Usuário (tempo de execução > 900ms)';

    // Se tiver a ID de usuário
    if (userId) {
        // Deletar usuário
        let deleteUserRes = http.del(`${BASE_URL}/usuarios/${userId}`, null, userHeaders);

        // Métricas criadas de exclusão
        metrics.taxaDeSucessoDel.add(deleteUserRes.status === 200);
        metrics.taxaDeErroDel.add(deleteUserRes.status !== 200);
        metrics.tempoExecucaoDel.add(deleteUserRes.timings.duration);
        metrics.quantRequisicoesDel.add(1);

        // Validações
        if(!check(deleteUserRes, { 
            'Usuário deletado com sucesso': (r) => r.status === 200, 
            'max duration - Deletar Usuário': (r) => r.timings.duration < 900,
        })){
            fail(durationMsgD);
        }
    }

    sleep(1);
}