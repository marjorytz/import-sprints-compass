import { sleep } from 'k6';
import { BaseChecks, BaseRest, ENDPOINTS, testConfig, fakerUserData } from '../../../support/base/baseTest.js';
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
    const user = fakerUserData();

    const postRes = baseRest.post(ENDPOINTS.USER_ENDPOINT, user);

    baseChecks.checkStatusCode(postRes, 201);
    const userId = postRes.json()._id;
    
    console.log(`SETUP - user com ID ${userId}`);

    return { userId };
}

export default (data) => {
    const updateUser = fakerUserData();

    const putRes = baseRest.put(ENDPOINTS.USER_ENDPOINT + `/${data.userId}`, updateUser);
    
    // Validações
    baseChecks.checkStatusCode(putRes, 200);
    baseChecks.checkResponseTime(putRes, 1000);
    baseChecks.checkResponseSize(putRes, 5000);
    baseChecks.checkResponseNotEmpty(putRes);

    sleep(1);
}

export function teardown(data) {
    const delRes = baseRest.del(ENDPOINTS.USER_ENDPOINT + `/${data.userId}`);

    baseChecks.checkStatusCode(delRes, 200);
    console.log(`TEARDOWN - deletando user com a ID ${data.userId}`);
}