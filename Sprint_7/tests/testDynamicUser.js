import http from 'k6/http';
import { check, sleep } from 'k6';
import { SharedArray } from 'k6/data';

const BASE_URL = 'http://localhost:3000';

// Carrega os dados do arquivo JSON gerado com Faker
const users = new SharedArray('users', function () {
    return JSON.parse(open('../data/dynamic/users.json'));
});

export const options = {
    vus: 1,
    duration: '30s', 
};

export default function () {
    const user = users[Math.floor(Math.random() * users.length)];

    console.log(user);

    const res = http.post(`${BASE_URL}/usuarios`, JSON.stringify(user), {
        headers: { 'Content-Type': 'application/json' },
    });

    check(res, {
        'status is 201': (r) => r.status === 201,
        'usuário criado com sucesso': (r) => r.json('message') === 'Cadastro realizado com sucesso',
    });

    sleep(1);
}
