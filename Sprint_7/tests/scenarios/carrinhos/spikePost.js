import { sleep } from 'k6';
import exec from 'k6/execution';
import { BaseChecks, BaseRest, ENDPOINTS, testConfig, fakerUserData, fakerProdData } from '../../../support/base/baseTest.js';
import { htmlReport } from 'https://raw.githubusercontent.com/benc-uk/k6-reporter/main/dist/bundle.js';

const base_uri = testConfig.environment.hml.url;
const baseRest = new BaseRest(base_uri);
const baseChecks = new BaseChecks();

export const options = testConfig.options.spikeCarts;

export function handleSummary(data) {
    return {
        "POST_TesteSpike.html": htmlReport(data),
    };
}  

export function setup() {
    // Array para armazenar usuarios
    // Array para armazenar tokens
    let users = [];
    let tokens = [];

    for (let i = 0; i < 3000; i++) {
        const userPayload = fakerUserData();

        // Requisição POST, cria um usuário
        const postUserRes = baseRest.post(ENDPOINTS.USER_ENDPOINT, userPayload);
        baseChecks.checkStatusCode(postUserRes, 201);
        users.push(postUserRes.json()._id); // Adiciona o ID do usuário no array

        // Login com o usuário criado
        const loginRes = baseRest.post(ENDPOINTS.LOGIN_ENDPOINT, { email: userPayload.email, password: userPayload.password });
        baseChecks.checkStatusCode(loginRes, 200);
        const token = loginRes.json().authorization; // Extrai o token e armazena na variável token
        
        tokens.push(token);
    }

    // Requisição POST, cria um produto
    const productPayload = fakerProdData();
    const postProdRes = baseRest.post(ENDPOINTS.PRODUCTS_ENDPOINT, productPayload, { 'Authorization': `${tokens[0]}` }); // Pega o primeiro token
    baseChecks.checkStatusCode(postProdRes, 201);
    const productId = postProdRes.json()._id;

    return { users, productId, tokens };
}

export default function (data) {

    let iteration = exec.scenario.iterationInTest;

    const postRes = baseRest.post(ENDPOINTS.CARTS_ENDPOINT, {produtos: [ {idProduto: data.productId, quantidade: Math.floor(Math.random() * 10) + 1}  ]},  { 'Authorization': data.tokens[iteration] });
    
    baseChecks.checkStatusCode(postRes, 201);
    baseChecks.checkResponseNotEmpty(postRes);
    baseChecks.checkResponseSize(postRes, 5000); 
    baseChecks.checkResponseTime(postRes, 2000);
    
    sleep(1);
}

export function teardown(data) {

    for (let i = 0; i < data.tokens.length; i++)  {
        const delCartRes = baseRest.del(ENDPOINTS.CARTS_ENDPOINT + '/concluir-compra', { 'Authorization': `${data.tokens[i]}` });
        baseChecks.checkStatusCode(delCartRes, 200);

        console.log(`TEARDOWN - Deletando carrinho com ID ${data.carrinhoId}`);
    };

    const delProdRes = baseRest.del(`${ENDPOINTS.PRODUCTS_ENDPOINT}/${data.productId}`, { 'Authorization': ` ${data.tokens[0]}` });
    baseChecks.checkStatusCode(delProdRes, 200);
    console.log(`TEARDOWN - Deletando produto com ID ${data.productId}`);

    for (let i = 0; i < data.users.length; i++)  {
        const delUserRes = baseRest.del(ENDPOINTS.USER_ENDPOINT + `/${data.users[i]}`);
        baseChecks.checkStatusCode(delUserRes, 200);

        console.log(`TEARDOWN - Deletando usuário com ID ${data.userId}`);
    }
}
