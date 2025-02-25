import { sleep } from 'k6';
import exec from 'k6/execution';
import { BaseChecks, BaseRest, ENDPOINTS, testConfig, fakerUserData, fakerProdData } from '../../../support/base/baseTest.js';
import { htmlReport } from 'https://raw.githubusercontent.com/benc-uk/k6-reporter/main/dist/bundle.js';

const base_uri = testConfig.environment.hml.url;
const baseRest = new BaseRest(base_uri);
const baseChecks = new BaseChecks();

export const options = testConfig.options.carga;

export function handleSummary(data) {
    return {
        "DELETE_TesteLoad.html": htmlReport(data),
    };
}  

export function setup() {

    // Armazena os IDs dos produtos criados
    const createdProducts = []; 

    const payload = fakerUserData(); // Função que gera usuários

    // Requisição POST
    const postUserRes = baseRest.post(ENDPOINTS.USER_ENDPOINT, payload); 
    baseChecks.checkStatusCode(postUserRes, 201);

    const userId = postUserRes.json()._id ; // Extrai o ID do usuário criado da resposta JSON
    
    // Realiza login com o usuário criado
    const getUserRes = baseRest.post(ENDPOINTS.LOGIN_ENDPOINT, {email: payload.email, password: payload.password}); 
    baseChecks.checkStatusCode(getUserRes, 200);

    const token = getUserRes.json().authorization; // Token do usuário
    
    // Cria 100 produtos
    for (let i = 0; i < 100; i++) { 
        const payload = fakerProdData(); // Função que gera produtos

        // Cria um produto com o token do usuário
        const postProdRes = baseRest.post(ENDPOINTS.PRODUCTS_ENDPOINT, payload, { 'Authorization': `${token}` });
        baseChecks.checkStatusCode(postProdRes, 201);
        createdProducts.push( postProdRes.json()._id ); // armazena o id do produto no array
    }
    return { createdProducts: createdProducts, token, userId }; // retorna o ID do produto criado no array
}

export default (data) => {

    // Número da iteração atual
    let iteration = exec.scenario.iterationInTest;
    
     // Requisição de DELETE para apagar o produto da iteração atual
    const delProdRes = baseRest.del(ENDPOINTS.PRODUCTS_ENDPOINT + `/${data.createdProducts[iteration]}`, { 'Authorization': `${data.token}` });

    // Validações
    baseChecks.checkStatusCode(delProdRes, 200);
    baseChecks.checkResponseNotEmpty(delProdRes);
    baseChecks.checkResponseSize(delProdRes, 5000); 
    baseChecks.checkResponseTime(delProdRes, 1000);

    sleep(1);
};

export function teardown (data) {

    const delRes = baseRest.del(ENDPOINTS.USER_ENDPOINT + `/${data.userId}`); 

    baseChecks.checkStatusCode(delRes, 200);
}
