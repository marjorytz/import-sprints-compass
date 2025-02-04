
export const options = {
    scenarios: {
        smoke_test: {
            executor: 'constant-vus',
            vus: 5, // Pequeno número de usuários
            duration: '30s', // Teste rápido
        },
        load_test: {
            executor: 'ramping-vus',
            startVUs: 10,
            stages: [
                { duration: '2m', target: 50 }, // Aumenta gradualmente para 50 usuários
                { duration: '3m', target: 50 }, // Mantém a carga
                { duration: '1m', target: 0 },  // Reduz a carga
            ],
        },
        stress_test: {
            executor: 'ramping-vus',
            startVUs: 50,
            stages: [
                { duration: '3m', target: 200 }, // Aumenta para 200 usuários
                { duration: '2m', target: 300 }, // Carga extrema
                { duration: '1m', target: 0 },  // Reduz rapidamente
            ],
        },
        spike_test: {
            executor: 'constant-vus',
            vus: 200, // Pico repentino
            duration: '30s',
        },
        soak_test: {
            executor: 'ramping-vus',
            startVUs: 20,
            stages: [
                { duration: '3m', target: 100 }, // Mantém carga constante
                { duration: '5m', target: 100 }, // Teste prolongado
                { duration: '3m', target: 0 },  // Finaliza o teste
            ],
        },
    },
    thresholds: {
        'http_req_duration': ['p(95)<900'], // 95% das requisições devem ser menores que 900ms
        'http_req_failed': ['rate<0.05'], // Taxa de falha menor que 5%
    },
};