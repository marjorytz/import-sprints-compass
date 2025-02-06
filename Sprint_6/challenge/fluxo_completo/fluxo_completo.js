import http from 'k6/http';
import { randomString } from 'https://jslib.k6.io/k6-utils/1.2.0/index.js';
import { check, sleep } from 'k6';

const BASE_URL = 'http://localhost:3000'

import { metrics } from './metricas.js';

export default function () {
    // 1. Criar um usuário
    const random = randomString(6);
    const userPayload = JSON.stringify({
        nome: `Teste User ${random}`,
        email: `teste.${random}@compass.com`,
        password: 'test123',
        administrador: 'true'
    });

    const userHeaders = { 'Content-Type': 'application/json' };
    const createUserResponse = http.post(`${BASE_URL}/usuarios`, userPayload, { headers: userHeaders });
    metrics.tempoExecucaoCad.add(createUserResponse.timings.duration);
    metrics.quantRequisicoesCad.add(1);

    let userCreated = check(createUserResponse, { 'Usuário criado com sucesso': (res) => res.status === 201 });
    metrics.taxaDeSucessoCad.add(userCreated);
    metrics.taxaDeErroCad.add(!userCreated);

    const userId = createUserResponse.json('_id');

    // 2. Realizar login com esse usuário
    const loginPayload = JSON.stringify({
        email: JSON.parse(userPayload).email,
        password: 'test123'
    });

    const loginResponse = http.post(`${BASE_URL}/login`, loginPayload, { headers: userHeaders });
    metrics.tempoExecucaoLogin.add(loginResponse.timings.duration);
    metrics.quantRequisicoesLogin.add(1);

    let loginSuccess = check(loginResponse, { 'Login realizado com sucesso': (res) => res.status === 200 });
    metrics.taxaDeSucessoLogin.add(loginSuccess);
    metrics.taxaDeErroLogin.add(!loginSuccess);

    const authToken = loginResponse.json('authorization');

    // 3. Criar um produto com o usuário autenticado
    const productPayload = JSON.stringify({
        nome: `Produto Teste ${random}`,
        preco: Math.floor(Math.random() * 1000),
        descricao: `Descrição do produto ${random}`,
        quantidade: Math.floor(Math.random() * 100)
    });

    const authHeaders = { 
        'Content-Type': 'application/json', 
        Authorization: `${authToken}` 
    };

    const createProductResponse = http.post(`${BASE_URL}/produtos`, productPayload, { headers: authHeaders });
    metrics.tempoExecucaoProd.add(createProductResponse.timings.duration);
    metrics.quantRequisicoesProd.add(1);

    let productCreated = check(createProductResponse, { 'Produto criado com sucesso': (res) => res.status === 201 });
    metrics.taxaDeSucessoProd.add(productCreated);
    metrics.taxaDeErroProd.add(!productCreated);

    const productId = createProductResponse.json('_id');

    // 4. Listar os produtos cadastrados
    const listProductsResponse = http.get(`${BASE_URL}/produtos`, { headers: authHeaders });
    metrics.tempoExecucaoList.add(listProductsResponse.timings.duration);
    metrics.quantRequisicoesList.add(1);

    let productsListed = check(listProductsResponse, { 'Produtos listados com sucesso': (res) => res.status === 200 });
    metrics.taxaDeSucessoList.add(productsListed);
    metrics.taxaDeErroList.add(!productsListed);

    // 5. Excluir o produto
    const deleteProductResponse = http.del(`${BASE_URL}/produtos/${productId}`, null, { headers: authHeaders });
    metrics.tempoExecucaoDelProd.add(deleteProductResponse.timings.duration);
    metrics.quantRequisicoesDelProd.add(1);

    let productDeleted = check(deleteProductResponse, { 'Produto excluído com sucesso': (res) => res.status === 200 });
    metrics.taxaDeSucessoDelProd.add(productDeleted);
    metrics.taxaDeErroDelProd.add(!productDeleted);

    // 6. Excluir o usuário criado
    const deleteUserResponse = http.del(`${BASE_URL}/usuarios/${userId}`, null, { headers: authHeaders });
    metrics.tempoExecucaoDel.add(deleteUserResponse.timings.duration);
    metrics.quantRequisicoesDel.add(1);

    let userDeleted = check(deleteUserResponse, { 'Usuário excluído com sucesso': (res) => res.status === 200 });
    metrics.taxaDeSucessoDel.add(userDeleted);
    metrics.taxaDeErroDel.add(!userDeleted);

    sleep(1); // Pausa entre as execuções do fluxo
}
