import { sleep } from 'k6';
import { BaseChecks, BaseRest, ENDPOINTS, testConfig, fakerUserData, fakerProdData } from '../../../support/base/baseTest.js';
import { htmlReport } from 'https://raw.githubusercontent.com/benc-uk/k6-reporter/main/dist/bundle.js';

const base_uri = testConfig.environment.hml.url;
const baseRest = new BaseRest(base_uri);
const baseChecks = new BaseChecks();

export const options = testConfig.options.resistencia;

export function handleSummary(data) {
    return {
        "GETID_TesteSoak.html": htmlReport(data),
    };
}  

export function setup() {
    
    // Requisição POST para criar o usuário na API
    const userPayload = fakerUserData();
    const postUserRes = baseRest.post(ENDPOINTS.USER_ENDPOINT, userPayload);
    baseChecks.checkStatusCode(postUserRes, 201);
    const userId =  postUserRes.json()._id ;
    
    // Requisição POST para logar com o usuário criado
    const loginRes = baseRest.post(ENDPOINTS.LOGIN_ENDPOINT, {email: userPayload.email, password: userPayload.password});
    console.log(loginRes.body);
    baseChecks.checkStatusCode(loginRes, 200);
    const token = loginRes.json().authorization;

    // Requisição POST para cadastrar um produto
    const prodPayload = fakerProdData();
    const postProdRes = baseRest.post(ENDPOINTS.PRODUCTS_ENDPOINT, prodPayload, { 'Authorization': `${token}` });
    baseChecks.checkStatusCode(postProdRes, 201);
    const productId = postProdRes.json()._id ;
    
    // Requisição POST para criar um carrinho e inserir um produto com base na ID
    const cartRes = baseRest.post(ENDPOINTS.CARTS_ENDPOINT, {produtos: [ {idProduto: productId, quantidade: Math.floor(Math.random() * 10) + 1}  ]}, { 'Authorization': `${token}` });
    baseChecks.checkStatusCode(cartRes, 201);
    const carrinhoId = cartRes.json()._id ;

    return { userId, token, productId, carrinhoId };
}

export default (data) => {

    // Requisição GET 
    const getRes = baseRest.get(ENDPOINTS.CARTS_ENDPOINT + `/${data.carrinhoId}`,{ 'Authorization': `${data.token}` });
    console.log(`Carrinho com ID - ${data.carrinhoId}`)

    // Validações
    baseChecks.checkStatusCode(getRes, 200);
    baseChecks.checkResponseNotEmpty(getRes);
    baseChecks.checkResponseSize(getRes, 5000); 
    baseChecks.checkResponseTime(getRes, 1000);

    sleep(1);
};

export function teardown(data) {

    // Deleta o carrinho criado (conclui a compra)
    const delCartRes = baseRest.del(ENDPOINTS.CARTS_ENDPOINT + `/concluir-compra/`, { 'Authorization': `${data.token}` });
    baseChecks.checkStatusCode(delCartRes, 200);
    console.log(`TEARDOWN - Deletando carrinho com ID ${data.carrinhoId}`);
    
    // Deleta o produto criado
    const delProdRes = baseRest.del(ENDPOINTS.PRODUCTS_ENDPOINT + `/${data.productId}`, { 'Authorization': `${data.token}` });
    baseChecks.checkStatusCode(delProdRes, 200);
    console.log(`TEARDOWN - Deletando produto com ID ${data.productId}`);
    
    // Delete o usuário criado
    const delUserRes = baseRest.del(ENDPOINTS.USER_ENDPOINT + `/${data.userId}`);
    baseChecks.checkStatusCode(delUserRes, 200);
    console.log(`TEARDOWN - Deletando usuário com ID ${data.userId}`);
    
}

