import { group, sleep } from "k6";
import { htmlReport } from "https://raw.githubusercontent.com/benc-uk/k6-reporter/main/dist/bundle.js";
import fluxo_completo from './fluxo_completo.js';

export function handleSummary(data) {
    return {
      "smoke_test_completo.html": htmlReport(data),
   };
}

export const options = {
    scenarios: {
        smoke_test: {
            executor: 'constant-vus',
            vus: 10, // Pequeno número de usuários
            duration: '30s', // Teste rápido
        },
    },
    thresholds: {
        'http_req_duration': ['p(95)<900'], // 95% das requisições devem ser menores que 900ms
        'http_req_failed': ['rate<0.05'], // Taxa de falha menor que 5%
    },
}

export default function smoke_test (){
    group('Fluxo Completo - Teste de Fumaça', () => {
        fluxo_completo();

        sleep(1);
    });
}