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
        fuamca: {
            vus: 5,
            duration: '30s',
            thresholds: {
                http_req_duration: ['p(95) < 1000'],
                http_req_failed: ['rate < 0.05'],
                checks: ['rate > 0.95']
            }
        },

        carga: {
            stages: [
                { duration: '1m', target: 50 },
                { duration: '2m', target: 150 },
                { duration: '1m', target: 0 },
            ],
            thresholds: {
                http_req_duration: ['p(95) < 1000'],
                http_req_failed: ['rate < 0.05'],
                checks: ['rate > 0.95']
            }
        },

        pico: {
            stages: [
                { duration: '1m', target: 50 },
                { duration: '1m', target: 250 },
                { duration: '1m', target: 50 },
            ],
            thresholds: {
                http_req_duration: ['p(95) < 1000'],
                http_req_failed: ['rate < 0.05'],
                checks: ['rate > 0.95']
            }
        },

        estresse: {
            stages: [
                { duration: '1m', target: 50 },
                { duration: '1m', target: 150 },
                { duration: '1m', target: 300 },
                { duration: '1m', target: 400 },
                { duration: '1m', target: 0 },
            ],
            thresholds: {
                http_req_duration: ['p(95) < 1000'],
                http_req_failed: ['rate < 0.05'],
                checks: ['rate > 0.95']
            }
        },

        resistencia: {
            stages: [
                { duration: '1m', target: 50 },
                { duration: '1m', target: 150 },
                { duration: '1m', target: 250 },
                { duration: '2m', target: 300 },
                { duration: '1m', target: 0 },
            ],
            thresholds: {
                http_req_duration: ['p(95) < 1000'],
                http_req_failed: ['rate < 0.05'],
                checks: ['rate > 0.95']
            }
        },
    }
}