import { group, sleep } from "k6";
import { htmlReport } from "https://raw.githubusercontent.com/benc-uk/k6-reporter/main/dist/bundle.js";
import fluxo_completo from './fluxo_completo.js';

export function handleSummary(data) {
    return {
      "stress_test.html": htmlReport(data),
   };
}

export const options = {
    scenarios: {
        stress_test: {
            executor: 'ramping-vus',
            startVUs: 50,
            stages: [
                { duration: '30s', target: 100 }, 
                { duration: '1m', target: 150 }, // Aumenta para 200 usuários
                { duration: '30s', target: 50 }, // Reduz rapidamente
            ],
        },
    },
    thresholds: {
        'http_req_duration': ['p(95)<900'], // 95% das requisições devem ser menores que 900ms
        'http_req_failed': ['rate<0.05'], // Taxa de falha menor que 5%
    },
}

export default function stress_test (){
    group('Fluxo Completo - Teste de Estresse', () => {
        fluxo_completo();

        sleep(1);
    });
}