import http from 'k6/http';
import { sleep } from 'k6';
import { Trend, Rate, Counter } from 'k6/metrics';
import { check, fail } from 'k6';

/*export let GetUsuariosDuration = new Trend('get_usuarios_duration'); // Tempo da requisição
export let GetUsuariosFailRate = new Rate('get_usuarios_fail_rate'); // Porcentagem de Falhas
export let GetUsuariosSuccessRate = new Rate('get_usuarios_success_rate'); // Porcentagem de Sucessos
export let GetUsuariosReqs = new Counter('get_usuarios_reqs'); // Quantidade de requisições*/

const BASE_URL = 'http://localhost:3000'

export default function () {
    /*GetUsuariosDuration.add(res.timings.duration);
    GetUsuariosReqs.add(1);
    GetUsuariosFailRate.add(res.status == 0 || res.status > 399);
    GetUsuariosSuccessRate.add(res.status < 399);*/

    let res = http.get('${BASE_URL}/usuarios')

    let durationMsg = 'Falha na execução do cenário de teste Listar Usuarios (users)';

    if(!check(res, {
        'is status code 200 - Usuarios': (r) => r.status === 200,
        'max duration - Usuarios': (r) => r.timings.duration < 900,
    })){
        fail(durationMsg);
    }

    sleep(1);
}