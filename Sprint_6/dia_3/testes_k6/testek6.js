import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  stages: [
    { duration: '30s', target: 20 }, // durante 30 segundos os usuários irão aumentar até 20
    { duration: '1m30s', target: 10 }, // durante 1 minuto e 30 segundos os usuários de 20 irão diminuir até 10
    { duration: '20s', target: 0 }, // por fim, durante 20 segundos os usuários irão zerar
  ],
};

export default function () {
  const res = http.get('https://quickpizza.grafana.com/');
  check(res, { 'status was 200': (r) => r.status == 200 }); // checa se o status code retorna 200 para todas as requisições
  sleep(1);
}