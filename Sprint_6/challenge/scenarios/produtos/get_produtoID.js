import http from 'k6/http';
import { sleep } from 'k6';
import { Trend, Rate, Counter } from 'k6/metrics';
import { check, fail } from 'k6';

const BASE_URL = 'http://localhost:3000'

export default function () {
    let res = http.get(`${BASE_URL}/produtos/BeeJh5lz3k6kSIzA`)

    let durationMsg = 'Falha na execução do cenário de teste Listar Produtos por ID';

    if(!check(res, {
        'Listagem de Produto por ID realizada com sucesso': (r) => r.status === 200,
        'max duration - Listar Produtos/ID': (r) => r.timings.duration < 900,
    })){
        fail(durationMsg);
    }

    sleep(1);
}