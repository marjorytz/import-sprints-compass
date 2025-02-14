import { sleep } from 'k6';
import exec from 'k6/execution';
import { BaseChecks, BaseRest, ENDPOINTS, testConfig, fakerUserData, fakerProdData } from '../../../support/base/baseTest.js';
import { htmlReport } from 'https://raw.githubusercontent.com/benc-uk/k6-reporter/main/dist/bundle.js';

const base_uri = testConfig.environment.hml.url;
const baseRest = new BaseRest(base_uri);
const baseChecks = new BaseChecks();

export const options = testConfig.options.loadCarts;

export function handleSummary(data) {
    return {
        "DELETE_TesteLoad.html": htmlReport(data),
    };
}  

export function setup() {
    // Array par armazenar usuarios
    // Array par armazenar tokens
    let users = [];
    let tokens = [];
    
    for (let i = 0; i < 10000; i++) {
        const userPayload = fakerUserData();

        // Requisição POST, cria um usuário
        const postUserRes = baseRest.post(ENDPOINTS.USER_ENDPOINT, userPayload);
        baseChecks.checkStatusCode(postUserRes, 201);
        
        users.push(postUserRes.json()._id); // adiciona o ID do usuario criado no array
    
        // Login com o usuário criado
        const loginRes = baseRest.post(ENDPOINTS.LOGIN_ENDPOINT, { email: userPayload.email, password: userPayload.password });
        baseChecks.checkStatusCode(loginRes, 200);
        
        tokens.push(loginRes.json().authorization);
    }
    
    // Requisição POST, cria um produto
    const productPayload = fakerProdData();
    const productRes = baseRest.post(ENDPOINTS.PRODUCTS_ENDPOINT, productPayload, { 'Authorization': `${tokens[0]}` }); // Pega o primeiro token
    baseChecks.checkStatusCode(productRes, 201);
    const productId = productRes.json()._id ;
    

    return { users, productId , tokens};
}

export default (data) => {
    
    let iteration = exec.scenario.iterationInTest;

    // Requisição DELETE para concluir a compra do carrinho da iteração atual
    const delRes = baseRest.del(ENDPOINTS.CARTS_ENDPOINT + '/concluir-compra', { 'Authorization': `${data.tokens[iteration]}` });

    // Validações
    baseChecks.checkStatusCode(delRes, 200);
    baseChecks.checkResponseNotEmpty(delRes);
    baseChecks.checkResponseSize(delRes, 5000); 
    baseChecks.checkResponseTime(delRes, 1000);

    sleep(1);
};

export function teardown(data) {

    // Faz uma requisição DELETE para remover um produto específico usando seu ID, passando o token de autorização
    const delProdRes = baseRest.del(`${ENDPOINTS.PRODUCTS_ENDPOINT}/${data.productId}`, { 'Authorization': ` ${data.tokens[0]}` });
    baseChecks.checkStatusCode(delProdRes, 200);
    console.log(`TEARDOWN - Deletando produto com ID ${data.productId}`);

    // Loop para deletar os usuários criados
    for (let i = 0; i < data.users.length; i++)  {
        const delUserRes = baseRest.del(ENDPOINTS.USER_ENDPOINT + `/${data.users[i]}`);
        baseChecks.checkStatusCode(delUserRes, 200);

        console.log(`TEARDOWN - Deletando usuário com ID ${data.users[i]}`);
    }
}
