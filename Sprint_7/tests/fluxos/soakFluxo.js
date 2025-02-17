import { sleep } from 'k6';
import { BaseChecks, BaseRest, ENDPOINTS, testConfig, fakerUserData, fakerProdData } from '../../support/base/baseTest.js';
import { htmlReport } from 'https://raw.githubusercontent.com/benc-uk/k6-reporter/main/dist/bundle.js';

const base_uri = testConfig.environment.hml.url;
const baseRest = new BaseRest(base_uri);
const baseChecks = new BaseChecks();

export const options = testConfig.options.resistencia;

export function handleSummary(data) {
    return {
        "FLUXO_Soak.html": htmlReport(data),
    };
}

export function setup() {

    // Cria um usuário
    const userPayload = fakerUserData();
    const postUserRes = baseRest.post(ENDPOINTS.USER_ENDPOINT, userPayload);
    baseChecks.checkStatusCode(postUserRes, 201);
    const userId =  postUserRes.json()._id ;
    
    // Loga com o usuário
    const loginRes = baseRest.post(ENDPOINTS.LOGIN_ENDPOINT, {email: userPayload.email, password: userPayload.password});
    console.log(loginRes.body);
    baseChecks.checkStatusCode(loginRes, 200);
    const tokenSetup = loginRes.json().authorization;

    // Cria um produto
    const prodPayload = fakerProdData();
    const postProdRes = baseRest.post(ENDPOINTS.PRODUCTS_ENDPOINT, prodPayload, { 'Authorization': `${tokenSetup}` });
    baseChecks.checkStatusCode(postProdRes, 201);
    const productId = postProdRes.json()._id ;
    
    return { userId, tokenSetup, productId };
}

export default function (data) {

    // Cadastrar usuário
    const userPayload = fakerUserData();
    const postUserRes = baseRest.post(ENDPOINTS.USER_ENDPOINT, userPayload);

    // Validações
    baseChecks.checkStatusCode(postUserRes, 201);
    baseChecks.checkResponseNotEmpty(postUserRes);
    baseChecks.checkResponseSize(postUserRes, 5000); 
    baseChecks.checkResponseTime(postUserRes, 5000);

    const user = postUserRes.json()._id;

    // Login
    const loginRes = baseRest.post(ENDPOINTS.LOGIN_ENDPOINT, { email: userPayload.email, password: userPayload.password });

    // Validações
    baseChecks.checkStatusCode(loginRes, 200);
    baseChecks.checkResponseNotEmpty(loginRes);
    baseChecks.checkResponseSize(loginRes, 5000); 
    baseChecks.checkResponseTime(loginRes, 5000);

    const token = loginRes.json().authorization;

    // Cadastrar um produto
    const productRes = baseRest.get(ENDPOINTS.PRODUCTS_ENDPOINT + `/${data.productId}`, { 'Authorization': token });

    // Validações
    baseChecks.checkStatusCode(productRes, 200);
    baseChecks.checkResponseNotEmpty(productRes);
    baseChecks.checkResponseSize(productRes, 5000); 
    baseChecks.checkResponseTime(productRes, 5000);

    const productId = productRes.json()._id ;

    // Cadastrar um carrinho
    const postCartRes = baseRest.post(ENDPOINTS.CARTS_ENDPOINT, {produtos: [ {idProduto: productId, quantidade: Math.floor(Math.random() * 10) + 1}  ]},  { 'Authorization': token });
    
    // Validações
    baseChecks.checkStatusCode(postCartRes, 201);
    baseChecks.checkResponseNotEmpty(postCartRes);
    baseChecks.checkResponseSize(postCartRes, 5000); 
    baseChecks.checkResponseTime(postCartRes, 5000);

    // Deleta o carrinho
    const delCartRes = baseRest.del(ENDPOINTS.CARTS_ENDPOINT + '/concluir-compra', { 'Authorization':  token });

    // Validações
    baseChecks.checkStatusCode(delCartRes, 200);
    baseChecks.checkResponseNotEmpty(delCartRes);
    baseChecks.checkResponseSize(delCartRes, 5000); 
    baseChecks.checkResponseTime(delCartRes, 5000);

}

export function teardown(data) {

    const getProductRes = baseRest.get(ENDPOINTS.PRODUCTS_ENDPOINT);
    baseChecks.checkStatusCode(getProductRes, 200);

    // Deleta os produtos criados
    const products = getProductRes.json().produtos;
    products.forEach(product => {
        const productId = product._id;
        const res = baseRest.del(ENDPOINTS.PRODUCTS_ENDPOINT + `/${productId}`, { 'Authorization': `${data.tokenSetup}` });
        baseChecks.checkStatusCode(res, 200);
    });
    
    const getUsersRes = baseRest.get(ENDPOINTS.USER_ENDPOINT);
    baseChecks.checkStatusCode(getUsersRes, 200);

    // Deleta os usuários criados
    const users = getUsersRes.json().usuarios;
    users.forEach(user => {
        const userId = user._id;
        const res = baseRest.del(ENDPOINTS.USER_ENDPOINT + `/${userId}`);
        baseChecks.checkStatusCode(res, 200);
    });
}
