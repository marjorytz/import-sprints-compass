import { sleep } from 'k6';
import { BaseChecks, BaseRest, ENDPOINTS, testConfig, fakerUserData } from '../../../support/base/baseTest.js';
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

export default function () {
    // Criando um usuário com faker
    const user = fakerUserData();

    // Requisição POST
    const postRes = baseRest.post(ENDPOINTS.USER_ENDPOINT, user);

    // Validações
    baseChecks.checkStatusCode(postRes, 201);
    baseChecks.checkResponseTime(postRes, 1000);
    baseChecks.checkResponseSize(postRes, 5000);
    baseChecks.checkResponseNotEmpty(postRes);

    sleep(1);
}

export function teardown() {
    // Requisição GET
    const getRes = baseRest.get(ENDPOINTS.USER_ENDPOINT);
    baseChecks.checkStatusCode(getRes, 200);

    // Requisição DELETE
    const users = getRes.json().usuarios;

    users.forEach(user => {
        const userId = user._id;
        const delRes = baseRest.del(ENDPOINTS.USER_ENDPOINT + `/${userId}`);

        baseChecks.checkStatusCode(delRes, 200);
    });
}