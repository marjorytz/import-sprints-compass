import http from 'k6/http';
import { check, sleep } from 'k6';
import { SharedArray } from 'k6/data';

const BASE_URL = 'http://localhost:3000';

export const options = {
    vus: 1,
    duration: '10s',
};

const data = new SharedArray('Users', function () {
    const jsonData = JSON.parse(open('../data/static/user.json'));
    console.log(jsonData);

    return jsonData.users;
});

export default () => {
    let usersIndex = __ITER % data.length;
    let user = data[usersIndex];

    const urlRes = http.post(`${BASE_URL}/login`, user);

    check(urlRes, {
        'is status 200': (r) => r.status === 200,
    });

    sleep(1);
}