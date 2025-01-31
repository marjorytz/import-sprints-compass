import http from 'k6/http';
import { sleep } from 'k6';
import { Trend, Rate, Counter } from 'k6/metrics';
import { check, fail } from 'k6';

const BASE_URL = 'http://localhost:3000'

export default function () {
    let userHeaders = { 
        headers: { 
            'Content-Type': 'application/json' 
        } };

    // Criar usuário
    let userPayload = JSON.stringify({
        nome: `Teste User ${Math.random()}`,
        email: `teste${Math.random()}@compass.com`,
        password: 'test123',
        administrador: 'true'
    });

    let durationMsgC = 'Falha na execução do cenário de teste Cadastrar Usuário';

    let res = http.post(`${BASE_URL}/usuarios`, userPayload, userHeaders);
    if(!check(res, { 
        'Usuário criado com sucesso': (r) => r.status === 201, 
        'max duration - Criar Usuário': (r) => r.timings.duration < 900,
    })){
        fail(durationMsgC);
    }

    let userId = res.json('_id');

    sleep(2);
    // Deletar usuário
    let durationMsgD = 'Falha na execução do cenário de teste Deletar Usuário';

    if (userId) {
        let deleteUserRes = http.del(`${BASE_URL}/usuarios/${userId}`, null, userHeaders);

        if(!check(deleteUserRes, { 
            'Usuário deletado com sucesso': (r) => r.status === 200, 
            'max duration - Deletar Usuário': (r) => r.timings.duration < 900,
        })){
            fail(durationMsgD);
        }
    }

    sleep(1);
}