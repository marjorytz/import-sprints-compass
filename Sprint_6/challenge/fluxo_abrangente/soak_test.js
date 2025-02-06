import { group, sleep } from "k6";
import { htmlReport } from "https://raw.githubusercontent.com/benc-uk/k6-reporter/main/dist/bundle.js";
import fluxo_completo from './fluxo_completo.js';

export function handleSummary(data) {
    return {
      "soak_test_completo.html": htmlReport(data),
   };
}

export const options = {
    scenarios: {
        soak_test: {
            executor: 'ramping-vus',
            startVUs: 10,
            stages: [
                { duration: '30s', target: 30 }, 
                { duration: '30s', target: 50 },  
                { duration: '1m', target: 100 }, // Mantém carga constante
                { duration: '30s', target: 20 },
            ],
        },
    },
    thresholds: {
        'http_req_duration': ['p(95)<900'], // 95% das requisições devem ser menores que 900ms
        'http_req_failed': ['rate<0.05'], // Taxa de falha menor que 5%
    },
}

export default function soak_test (){
    group('Fluxo Completo - Teste de Resistência', () => {
        fluxo_completo();

        sleep(1);
    });
}