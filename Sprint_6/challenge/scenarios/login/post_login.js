import http from 'k6/http';
import { sleep } from 'k6';
import { Trend, Rate, Counter } from 'k6/metrics';
import { SharedArray } from 'k6/data';
import { check, fail } from 'k6';

const BASE_URL = 'http://localhost:3000'

const usuarios = new SharedArray('usuarios', function () {
const data = JSON.parse(open('../../utils/usuarios.json'));
    return data.usuarios; // Retorna o array de usuários
});

export const metrics = {
    taxaDeSucessoLogin: new Rate('taxa_sucesso_login'),
    taxaDeErroLogin: new Rate('taxa_erro_login'),
    tempoExecucaoLogin: new Trend('tempo_execucao_login'),
    quantRequisicoesLogin: new Counter('quant_requisicoes_login')
}

export default function () {

    const usuario = usuarios[Math.floor(Math.random() * usuarios.length)];

    console.log(`Tentando login com usuário: ${usuario.email}`);

    let payload = {
        email: usuario.email,
        password: usuario.password
    };

    let headers = { 
        headers: { 
            'Content-Type': 'application/json' 
        } };

    let res = http.post(`${BASE_URL}/login`, JSON.stringify(payload), headers);
    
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