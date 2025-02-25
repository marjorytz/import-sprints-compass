import { sleep } from 'k6';
import { BaseChecks, BaseRest, ENDPOINTS, testConfig, fakerUserData } from '../../../support/base/baseTest.js';
import { htmlReport } from 'https://raw.githubusercontent.com/benc-uk/k6-reporter/main/dist/bundle.js';

const base_uri = testConfig.environment.hml.url;
const baseRest = new BaseRest(base_uri);
const baseChecks = new BaseChecks();

export const options = testConfig.options.estresse;

export function handleSummary(data) {
    return {
        "GET_TesteStress.html": htmlReport(data),
    };
}  

export function setup () {
    // Cria um usuário utilizando o faker
    const payload = fakerUserData();

    // Faz a requisição POST
    const postRes = baseRest.post(ENDPOINTS.USER_ENDPOINT, payload);

    // Checa se o statusCode é igual a 201
    baseChecks.checkStatusCode(postRes, 201);
    const userId = postRes.json()._id; // Salva a ID do usuário criado
    
    console.log(`SETUP - user com ID ${userId}`);
    // Retorna a ID para a exclusão no teardown
    return { userId };
}

export default (data) => {
    // Requisição GET
    const getRes = baseRest.get(ENDPOINTS.USER_ENDPOINT + `/${data.userId}`);

    console.log(`PRINCIPAL - user com ID ${data.userId}`);

    // Checks criados na BaseChecks
    baseChecks.checkStatusCode(getRes, 200);
    baseChecks.checkResponseTime(getRes, 1000);
    baseChecks.checkResponseSize(getRes, 5000);
    baseChecks.checkResponseNotEmpty(getRes);

    sleep(1);
}

export function teardown(data) {
    // Requisição DELETE
    const delRes = baseRest.del(ENDPOINTS.USER_ENDPOINT + `/${data.userId}`);

    // Checa se é status 200
    baseChecks.checkStatusCode(delRes, 200);

    console.log(`TEARDOWN - deletando user com a ID ${data.userId}`);
}