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
    // Seleciona um usuário aleatório do array
    const usuario = usuarios[Math.floor(Math.random() * usuarios.length)];

    console.log(`Tentando login com usuário: ${usuario.email}`);

    // Realiza o login
    const res = http.post(`${BASE_URL}/login`, JSON.stringify({
        email: usuario.email,
        password: usuario.password
    }), {
        headers: { 'Content-Type': 'application/json' }
    });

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

    // Tratamento de erro para login
    if (res.status !== 200) {
        console.error(`Erro no login para ${usuario.email}: ${res.status} - ${res.body}`);
    } else {
        console.log(`Login bem-sucedido para ${usuario.email}`);
    }

    return res.json('authorization'); // Retorna o token
}