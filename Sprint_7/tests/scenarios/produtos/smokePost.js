import { sleep } from 'k6';
import { BaseChecks, BaseRest, ENDPOINTS, testConfig, fakerUserData, fakerProdData } from '../../../support/base/baseTest.js';
import { htmlReport } from 'https://raw.githubusercontent.com/benc-uk/k6-reporter/main/dist/bundle.js';

const base_uri = testConfig.environment.hml.url;
const baseRest = new BaseRest(base_uri);
const baseChecks = new BaseChecks();

export const options = testConfig.options.fumaca;

export function handleSummary(data) {
    return {
        "POST_TesteSmoke.html": htmlReport(data),
    };
}  

export function setup () {
    // Criando um usuário e cadastrando
    const userPayload = fakerUserData();

    const postUserRes = baseRest.post(ENDPOINTS.USER_ENDPOINT, userPayload);
    
    baseChecks.checkStatusCode(postUserRes, 201);

    const userId = postUserRes.json()._id;

    // Fazendo login com o usuário criado
    const loginRes = baseRest.post(ENDPOINTS.LOGIN_ENDPOINT, { email: userPayload.email, password: userPayload.password });
    console.log(loginRes.body);

    baseChecks.checkStatusCode(loginRes, 200);

    const token = loginRes.json().authorization; // Token de Autorização
    console.log(loginRes.json().authorization);
    
    // Retorna a ID do usuário, o token e o ID do produto
    return { userId, token };
}

export default function (data) {
    const payload = fakerProdData();
    
    const postRes = baseRest.post(ENDPOINTS.PRODUCTS_ENDPOINT, payload,  { 'Authorization': `${data.token}` });
    
    baseChecks.checkStatusCode(postRes, 201);
    baseChecks.checkResponseNotEmpty(postRes);
    baseChecks.checkResponseSize(postRes, 5000); 
    baseChecks.checkResponseTime(postRes, 1000);
 
    sleep(1);
}

export function teardown(data) {
    // Requisição GET
    const getRes = baseRest.get(ENDPOINTS.PRODUCTS_ENDPOINT);
    baseChecks.checkStatusCode(getRes, 200);

    // Requisição DELETE Prod
    const products = getRes.json().produtos;

    products.forEach(product => {
        const prodId = product._id;
        const delProdRes = baseRest.del(ENDPOINTS.PRODUCTS_ENDPOINT + `/${prodId}`, { 'Authorization': ` ${data.token}` });

        baseChecks.checkStatusCode(delProdRes, 200);
        console.log(`TEARDOWN - deletando prod com ID ${data.prodId}`);
    });

    // Requisição DELETE User
    const res = baseRest.del(ENDPOINTS.USER_ENDPOINT + `/${data.userId}`);
    baseChecks.checkStatusCode(res, 200);
    console.log(`TEARDOWN - deletando user com ID ${data.userId}`);
}
