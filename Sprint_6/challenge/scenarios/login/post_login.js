import http from 'k6/http';
import { sleep } from 'k6';
import { Trend, Rate, Counter } from 'k6/metrics';
import { check, fail } from 'k6';

const BASE_URL = 'http://localhost:3000'

export const metrics = {
    taxaDeSucessoLogin: new Rate('taxa_sucesso_login'),
    taxaDeErroLogin: new Rate('taxa_erro_login'),
    tempoExecucaoLogin: new Trend('tempo_execucao_login'),
    quantRequisicoesLogin: new Counter('quant_requisicoes_login')
}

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
    
    let durationMsg = 'Falha na execução do cenário de teste Login';

    // Métricas criadas para login
    metrics.taxaDeSucessoLogin.add(res.status === 200);
    metrics.taxaDeErroLogin.add(res.status !== 200);
    metrics.tempoExecucaoLogin.add(res.timings.duration);
    metrics.quantRequisicoesLogin.add(1);

    if(!check(res, { 
        'Login realizado com sucesso': (r) => r.status === 200,
        'max duration - Login': (r) => r.timings.duration < 900, 
    })){
        fail(durationMsg);
    }

    return res.json('authorization'); // Retorna o token
}