import http from 'k6/http';
import { sleep } from 'k6';
import { Trend, Rate, Counter } from 'k6/metrics';
import { check, fail } from 'k6';

const BASE_URL = 'http://localhost:3000'

export const metrics = {
    taxaDeSucessoGET: new Rate('taxa_sucesso_listagem_user'),
    taxaDeErroGET: new Rate('taxa_erro_listagem_user'),
    tempoExecucaoGET: new Trend('tempo_execucao_listagem_user'),
    quantRequisicoesGET: new Counter('quant_requisicoes_listagem_user')
}

export default function () {
    let res = http.get(`${BASE_URL}/usuarios`)

    // Métricas criadas de listagem
    metrics.taxaDeSucessoGET.add(res.status === 200);
    metrics.taxaDeErroGET.add(res.status !== 200);
    metrics.tempoExecucaoGET.add(res.timings.duration);
    metrics.quantRequisicoesGET.add(1);

    let durationMsg = 'Falha na execução do cenário de teste Listar Usuarios';

    if(!check(res, {
        'Listagem de Usuários realizada com sucesso': (r) => r.status === 200,
        'max duration - Listar Usuarios': (r) => r.timings.duration < 900,
    })){
        fail(durationMsg);
    }

    sleep(1);
}