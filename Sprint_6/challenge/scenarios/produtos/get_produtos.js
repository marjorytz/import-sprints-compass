import http from 'k6/http';
import { sleep } from 'k6';
import { Trend, Rate, Counter } from 'k6/metrics';
import { check, fail } from 'k6';

const BASE_URL = 'http://localhost:3000'

export default function () {
    let res = http.get(`${BASE_URL}/produtos`)

    let durationMsg = 'Falha na execução do cenário de teste Listar Produtos';

    if(!check(res, {
        'Listagem de Produtos realizada com sucesso': (r) => r.status === 200,
        'max duration - Listar Produtos': (r) => r.timings.duration < 900,
    })){
        fail(durationMsg);
    }

    sleep(1);
}