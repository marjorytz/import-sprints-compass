import http from 'k6/http';
import { sleep } from 'k6';
import { Trend, Rate, Counter } from 'k6/metrics';
import { check, fail } from 'k6';

const BASE_URL = 'http://localhost:3000'

export const metrics = {
    taxaDeSucessoCad: new Rate('taxa_sucesso_cadastro'),
    taxaDeErroCad: new Rate('taxa_erro_cadastro'),
    tempoExecucaoCad: new Trend('tempo_execucao_cadastro'),
    quantRequisicoesCad: new Counter('quant_requisições_cadastro'),

    taxaDeSucessoDel: new Rate('taxa_sucesso_exclusão'),
    taxaDeErroDel: new Rate('taxa_erro_exclusão'),
    tempoExecucaoDel: new Trend('tempo_execucao_exclusão'),
    quantRequisicoesDel: new Counter('quant_requisições_exclusão')
}

// Payload: Criar usuário
function gerarUsers() {
    const random = randomString(8);
    return {
        nome: `Teste User ${random}`,
        email: `teste_${random}@compass.com`,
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
    const user = gerarUsers;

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
    let userId = res.json('_id');

    sleep(2);

    // Mensagem de falha na duração
    let durationMsgD = 'Falha na execução do cenário de teste Deletar Usuário (tempo de execução > 900ms)';

    // Se tiver a ID de usuário
    if (userId) {
        // Deletar usuário
        let deleteUserRes = http.del(`${BASE_URL}/usuarios/${userId}`, null, userHeaders);

        // Métricas criadas de exclusão
        metrics.taxaDeSucessoDel.add(deleteUserRes.status === 201);
        metrics.taxaDeErroDel.add(deleteUserRes.status !== 201);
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