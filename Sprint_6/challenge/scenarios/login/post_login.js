import http from 'k6/http';
import { sleep } from 'k6';
import { Trend, Rate, Counter } from 'k6/metrics';
import { check, fail } from 'k6';

const BASE_URL = 'http://localhost:3000'

export function getTokenLogin() {
    let loginPayload = JSON.stringify({
        email: 'teste@hotmail.com',  
        password: '12345'    
    });

    let headers = { 
        headers: { 
            'Content-Type': 'application/json' 
        } };

    let res = http.post(`${BASE_URL}/login`, loginPayload, headers);
    
    check(res, { 
        'Login realizado com sucesso': (r) => r.status === 200,
        'max duration - Login': (r) => r.timings.duration < 900, 
    });

    return res.json('authorization'); // Retorna o token
}