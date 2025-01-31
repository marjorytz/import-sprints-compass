import http from 'k6/http';
import { sleep } from 'k6';
import { Trend, Rate, Counter } from 'k6/metrics';
import { check, fail } from 'k6';

const BASE_URL = 'http://localhost:3000'

export default function () {
    let res = http.get(`${BASE_URL}/usuarios`)

    let durationMsg = 'Falha na execução do cenário de teste Listar Usuarios';

    if(!check(res, {
        'Listagem de Usuários realizada com sucesso': (r) => r.status === 200,
        'max duration - Listar Usuarios': (r) => r.timings.duration < 900,
    })){
        fail(durationMsg);
    }

    sleep(1);
}