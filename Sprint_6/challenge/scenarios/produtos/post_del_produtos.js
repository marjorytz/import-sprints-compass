import http from 'k6/http';
import { sleep } from 'k6';
import { Trend, Rate, Counter } from 'k6/metrics';
import { check, fail } from 'k6';
import { getTokenLogin } from '../login/post_login.js'; // Importa o Token
import { randomString } from 'https://jslib.k6.io/k6-utils/1.2.0/index.js';

const BASE_URL = 'http://localhost:3000';

export default function () {    
    let token = getTokenLogin(); // Obtém o token de autenticação

    let prodHeaders = { 
        headers: { 
            'Content-Type': 'application/json', 
            Authorization: token 
        } };

    const random = randomString(8);
    let userPayload = JSON.stringify({
        nome: `Produto Teste ${random}`,
        preco: Math.floor(Math.random() * 1000),
        descricao: `Descrição do produto ${random}`,
        quantidade: Math.floor(Math.random() * 100)
    });

    let durationMsgC = 'Falha na execução do cenário de teste Cadastrar Produto';

    if(token != null){
        let res = http.post(`${BASE_URL}/produtos`, userPayload, prodHeaders);

        if(!check(res, { 
            'Produto criado com sucesso': (r) => r.status === 201, 
            'max duration - Criar Produto': (r) => r.timings.duration < 900,
        })){
            fail(durationMsgC);
        }
    }
    
    let prodId = res.json('_id');

    sleep(2);

    let durationMsgD = 'Falha na execução do cenário de teste Deletar Produto';
    
        if (prodId) {
            let delProdRes = http.del(`${BASE_URL}/produtos/${prodId}`, null, prodHeaders);
    
            if(!check(delProdRes, { 
                'Produto deletado com sucesso': (r) => r.status === 200, 
                'max duration - Deletar Produto': (r) => r.timings.duration < 900,
            })){
                fail(durationMsgD);
            }
        }

    sleep(1);
}