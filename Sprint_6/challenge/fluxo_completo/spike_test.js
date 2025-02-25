import { group, sleep } from "k6";
import { htmlReport } from "https://raw.githubusercontent.com/benc-uk/k6-reporter/main/dist/bundle.js";
import fluxo_completo from './fluxo_completo.js';

export function handleSummary(data) {
    return {
      "spike_test_completo.html": htmlReport(data),
   };
}

export const options = {
    scenarios: {
        spike_test: {
            executor: 'ramping-vus',
            startVUs: 50,
            stages: [
                { duration: '1m', target: 200 }, // Aumento repentino de usuários
                { duration: '1m', target: 50 },
            ],
        },
    },
    thresholds: {
        'http_req_duration': ['p(95)<900'], // 95% das requisições devem ser menores que 900ms
        'http_req_failed': ['rate<0.05'], // Taxa de falha menor que 5%
    },
}

export default function spike_test (){
    group('Fluxo Completo - Teste de Pico', () => {
        fluxo_completo();

        sleep(1);
    });
}