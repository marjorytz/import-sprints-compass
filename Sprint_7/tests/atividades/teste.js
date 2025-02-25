import http from 'k6/http';
import { check, sleep } from 'k6';
import { SharedArray } from 'k6/data';

const BASE_URL = 'http://localhost:3000';

export const options = {
    vus: 1,
    duration: '1s',
};

const data = new SharedArray('Users', function () {
    const jsonData = JSON.parse(open('../data/static/user.json'));
    console.log(jsonData);

    return jsonData.users;
});

const payload = {
    "nome": "Fulano da Silva",
    "email": "beltrano@qa.com",
    "password": "teste",
    "administrador": "true" 
}

export function setup() {
    const res = http.post(`${BASE_URL}/usuarios`, payload);
    
    check(res, {
        'is status 201': (r) => r.status === 201
    })

    return { responseData: res.json() }
}

export default () => {
    let usersIndex = __ITER % data.length;
    let user = data[usersIndex];

    const urlRes = http.post(`${BASE_URL}/login`, user);

    check(urlRes, {
        'is status 200': (r) => r.status === 200,
    });

    sleep(1);
}

export function teardown (responseData) {
    const userId = responseData.responseData._id;

    const res = http.del(`${BASE_URL}/usuarios/${userId}`)
    
    check(res, {
        'is status 200': (r) => r.status === 200
    })
}