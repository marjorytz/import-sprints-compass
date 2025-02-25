import { sleep } from 'k6';
import { BaseChecks, BaseRest, ENDPOINTS, testConfig, fakerUserData } from '../../../support/base/baseTest.js';
import { htmlReport } from 'https://raw.githubusercontent.com/benc-uk/k6-reporter/main/dist/bundle.js';

const base_uri = testConfig.environment.hml.url;
const baseRest = new BaseRest(base_uri);
const baseChecks = new BaseChecks();

export const options = testConfig.options.resistencia;

export function handleSummary(data) {
    return {
        "LOGIN_TesteSoak.html": htmlReport(data),
    };
}  

export function setup () {
    const payload = fakerUserData();

    const postRes = baseRest.post(ENDPOINTS.USER_ENDPOINT, payload);
    
    baseChecks.checkStatusCode(postRes, 201);

    return { responseData: postRes.json(), user: payload }
}

export default (responseData) => {
    const loginRes = baseRest.post(ENDPOINTS.LOGIN_ENDPOINT, { email: responseData.user.email, password: responseData.user.password });

    baseChecks.checkStatusCode(loginRes, 200);
    baseChecks.checkResponseTime(loginRes, 1000);
    baseChecks.checkResponseSize(loginRes, 5000);
    baseChecks.checkResponseNotEmpty(loginRes);

    sleep(1);
}

export function teardown (responseData) {
    const userId = responseData.responseData._id;

    const delRes = baseRest.del(ENDPOINTS.USER_ENDPOINT + `/${userId}`);
    
    baseChecks.checkStatusCode(delRes, 200);
}