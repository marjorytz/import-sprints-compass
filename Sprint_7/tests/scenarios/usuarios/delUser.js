import { sleep } from 'k6';
import exec from 'k6/execution';
import { BaseChecks, BaseRest, ENDPOINTS, testConfig, fakerUserData } from '../../../support/base/baseTest.js';

const base_uri = testConfig.environment.hml.url;
const baseRest = new BaseRest(base_uri);
const baseChecks = new BaseChecks();

// export const options = testConfig.options.fumaca;

export function setup() {
    // Armazena os usuários criados
    const users = [];

    // Número de usuários criados
    for (let i = 0; i < 100; i++) {

        // Gera um usuário
        const payload = fakerUserData();

        // Requisição POST
        const postRes = baseRest.post(ENDPOINTS.USER_ENDPOINT, payload);
        baseChecks.checkStatusCode(postRes, 201);
        users.push(postRes.json()._id); // Adiciona o ID no array
    }
    return { users }; // Retorna o array

}

export default (data) => {

    // Obtem o número de iteração atual
    let iteration = exec.scenario.iterationInTest; 
    
    // Faz uma requisição DELETE
    // Apaga o usuário da iteração atual
    const delRes = baseRest.del(ENDPOINTS.USER_ENDPOINT + `/${data.users[iteration]}`); 

    // Validações
    baseChecks.checkStatusCode(delRes, 200);
    baseChecks.checkResponseNotEmpty(delRes);
    baseChecks.checkResponseSize(delRes, 5000); 
    baseChecks.checkResponseTime(delRes, 1000);

    sleep(1);
};
