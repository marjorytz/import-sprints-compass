export const testConfig = {
    environment: {
        hml: {
            url: 'http://localhost:3000'
        },

        dev: {
            url: 'http://localhost:3333'
        }
    },

    options: {
        setupTimeout: '4000s',
        fumaca: {
            vus: 5,
            duration: '30s',
            thresholds: {
                http_req_duration: ['p(95) < 1000'],
                http_req_failed: ['rate < 0.05'],
                checks: ['rate > 0.95']
            }
        },

        carga: {
            setupTimeout: '3000s',
            teardownTimeout: '4000s',
            stages: [
                { duration: '30s', target: 50 },
                { duration: '1m', target: 250 },
                { duration: '30s', target: 0 },
            ],
            thresholds: {
                http_req_duration: ['p(95) < 1000'],
                http_req_failed: ['rate < 0.05'],
                checks: ['rate > 0.95']
            }
        },

        pico: {
            setupTimeout: '4000s',
            teardownTimeout: '4000s',
            stages: [
                { duration: '1m', target: 200 },
                { duration: '30s', target: 50 },
            ],
            thresholds: {
                http_req_duration: ['p(95) < 1000'],
                http_req_failed: ['rate < 0.05'],
                checks: ['rate > 0.95']
            }
        },

        estresse: {
            setupTimeout: '6000s',
            teardownTimeout: '6000s',
            stages: [
                { duration: '1m', target: 100 },
                { duration: '2m', target: 150 },
                { duration: '30s', target: 0 },
            ],
            thresholds: {
                http_req_duration: ['p(95) < 1000'],
                http_req_failed: ['rate < 0.05'],
                checks: ['rate > 0.95']
            }
        },

        resistencia: {
            setupTimeout: '4000s',
            teardownTimeout: '4000s',
            stages: [
                { duration: '1m', target: 100 },
                { duration: '1m', target: 150 },
                { duration: '30s', target: 0 },
            ],
            thresholds: {
                http_req_duration: ['p(95) < 1000'],
                http_req_failed: ['rate < 0.05'],
                checks: ['rate > 0.95']
            }
        },

        // Options para Carrinhos
        loadCarts: {
            setupTimeout: '4000s',
            teardownTimeout: '4000s',
            stages: [
                { duration: '1m', target: 50 },   
                { duration: '2m', target: 100 },   
                { duration: '30s', target: 0 }, 
            ],
            thresholds: {
                http_req_duration: ['p(95)<2000'],
                http_req_failed: ['rate<0.05'],
                checks: ['rate>0.95']
            }
        },

        smokeCarts: {
            setupTimeout: '3000s',
            teardownTimeout: '4000s',
            stages: [
                { duration: '10s', target: 5 }, 
                { duration: '20s', target: 10 }, 
                { duration: '10s', target: 0 }, 
            ],
            thresholds: {
                http_req_duration: ['p(95)<2000'],
                http_req_failed: ['rate<0.05'],
                checks: ['rate>0.95']
            }
        },

        spikeCarts: {
            setupTimeout: '4000s',
            teardownTimeout: '4000s',
            stages: [
                { duration: '40s', target: 100 },   
                { duration: '10s', target: 0 }, 
            ],
            thresholds: {
                http_req_duration: ['p(95)<2000'],
                http_req_failed: ['rate<0.05'],
                checks: ['rate>0.95']
            }
        }
    }
}