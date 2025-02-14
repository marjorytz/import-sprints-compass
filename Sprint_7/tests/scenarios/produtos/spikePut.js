import { sleep } from 'k6';
import { BaseChecks, BaseRest, ENDPOINTS, testConfig, fakerUserData, fakerProdData } from '../../../support/base/baseTest.js';
import { htmlReport } from 'https://raw.githubusercontent.com/benc-uk/k6-reporter/main/dist/bundle.js';

const base_uri = testConfig.environment.hml.url;
const baseRest = new BaseRest(base_uri);
const baseChecks = new BaseChecks();

export const options = testConfig.options.pico;

export function handleSummary(data) {
    return {
        "PUT_TesteSpike.html": htmlReport(data),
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

    // Criando um produto e cadastrando
    const productPayload = fakerProdData();

    const postProductRes = baseRest.post(ENDPOINTS.PRODUCTS_ENDPOINT, productPayload, { 'Authorization': `${token}` });
    
    baseChecks.checkStatusCode(postProductRes, 201);

    const productId = postProductRes.json()._id ;
    
    // Retorna a ID do usuário, o token e o ID do produto
    return { userId, token, productId };
}


export default (data) => {
    const updatePayload = fakerProdData();

    // Requisição PUT
    const putRes = baseRest.put(ENDPOINTS.PRODUCTS_ENDPOINT + `/${data.productId}`, updatePayload, { 'Authorization': `${data.token}` });

    baseChecks.checkStatusCode(putRes, 200);
    baseChecks.checkResponseNotEmpty(putRes);
    baseChecks.checkResponseSize(putRes, 5000); 
    baseChecks.checkResponseTime(putRes, 1000);

    sleep(1);
};

export function teardown(data) {
    // Deletando o produto
    const delProd = baseRest.del(ENDPOINTS.PRODUCTS_ENDPOINT + `/${data.productId}`, { 'Authorization': `${data.token}` });
    
    baseChecks.checkStatusCode(delProd, 200);
    console.log(`TEARDOWN - deletando produto com a ID ${data.productId}`);
    
    // Deletando o usuário
    const delUser = baseRest.del(ENDPOINTS.USER_ENDPOINT + `/${data.userId}`);
    
    baseChecks.checkStatusCode(delUser, 200);
    console.log(`TEARDOWN - deletando usuário com a ID ${data.userId}`);
}
