import { group, sleep } from "k6";
import { htmlReport } from "https://raw.githubusercontent.com/benc-uk/k6-reporter/main/dist/bundle.js";
import get_usuarioID from '../scenarios/usuarios/get_usuarioID.js';
import get_usuarios from '../scenarios/usuarios/get_usuarios.js';
import post_del_usuario from '../scenarios/usuarios/post_del_usuario.js';
import get_produtoID from '../scenarios/produtos/get_produtoID.js';
import get_produtos from '../scenarios/produtos/get_produtos.js';
import post_del_produto from '../scenarios/produtos/post_del_produtos.js';
import post_login from '../scenarios/login/post_login.js';

export const metrics = {
   ...get_usuarioID.metrics,
   ...get_usuarios.metrics,
   ...post_del_usuario.metrics,
   ...get_produtoID.metrics,
   ...get_produtos.metrics,
   ...post_del_produto.metrics,
   ...post_login.metrics,
}

export function handleSummary(data) {
    return {
      "load_test.html": htmlReport(data),
   };
}

export const options = {
    scenarios: {
        load_test: {
            executor: 'ramping-vus',
            startVUs: 10,
            stages: [
                { duration: '1m', target: 50 }, // Aumenta gradualmente para 50 usuários
                { duration: '2m', target: 200 }, // Mantém a carga
                { duration: '1m', target: 0 },  // Reduz a carga
            ],
        },
    },
    thresholds: {
        'http_req_duration': ['p(95)<900'], // 95% das requisições devem ser menores que 900ms
        'http_req_failed': ['rate<0.05'], // Taxa de falha menor que 5%
    },
}

export default function load_test(){
    group('Endpoint Usuarios - API ServeRest', () => {
        get_usuarios();
        post_del_usuario();
        get_usuarioID();

        sleep(1);
    });
    group('Endpoint Produtos - API ServeRest', () => {
        get_produtos();
        post_del_produto();
        get_produtoID();

        sleep(1);
    });
    group('Endpoint Login - API ServeRest', () => {
        post_login();

        sleep(1);
    })
}