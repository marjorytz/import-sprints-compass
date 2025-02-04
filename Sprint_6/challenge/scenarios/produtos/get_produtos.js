import http from 'k6/http';
import { sleep } from 'k6';
import { Trend, Rate, Counter } from 'k6/metrics';
import { check, fail } from 'k6';

const BASE_URL = 'http://localhost:3000'

export const metrics = {
    taxaDeSucessoGET: new Rate('taxa_sucesso_listagem_prod'),
    taxaDeErroGET: new Rate('taxa_erro_listagem_prod'),
    tempoExecucaoGET: new Trend('tempo_execucao_listagem_prod'),
    quantRequisicoesGET: new Counter('quant_requisicoes_listagem_prod')
}

export default function () {
    let res = http.get(`${BASE_URL}/produtos`)

    let durationMsg = 'Falha na execução do cenário de teste Listar Produtos';

    // Métricas criadas de listagem
    metrics.taxaDeSucessoGET.add(res.status === 200);
    metrics.taxaDeErroGET.add(res.status !== 200);
    metrics.tempoExecucaoGET.add(res.timings.duration);
    metrics.quantRequisicoesGET.add(1);

    if(!check(res, {
        'Listagem de Produtos realizada com sucesso': (r) => r.status === 200,
        'max duration - Listar Produtos': (r) => r.timings.duration < 900,
    })){
        fail(durationMsg);
    }

    sleep(1);
}