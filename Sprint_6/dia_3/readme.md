## Dia 3
Realizar o curso da Udemy - Performance Test - Primeiros passos com o K6

## Udemy - Primeiros passos com K6

### Tipos de teste de Performance

![Tipos de teste](/Sprint_6/assets/dia_3/grafico_testes_performance.jpg)

O ideal é começar executando o Smoke Test antes de qualquer outro teste, para verificar se o sistema está rodando de forma satisfatória.

* **Testes de fumaça (Smoke tests)** validam que seu script funciona e que o sistema funciona adequadamente sob carga mínima;

* **Testes de carga média (Average-load test)** avaliam como seu sistema funciona em condições normais esperadas;

* **Testes de estresse (Stress tests)** avaliam o desempenho de um sistema em seus limites quando a carga excede a média esperada;

* **Testes de imersão (Soak tests)** avaliam a confiabilidade e o desempenho do seu sistema por períodos prolongados;

* **Testes de pico (Spike tests)** validam o comportamento e a sobrevivência do seu sistema em casos de aumentos repentinos, curtos e massivos na atividade;

* **Testes de ponto de interrupção (Breakpoint tests)** aumentam gradualmente a carga para identificar os limites de capacidade do sistema.

| Tipo       | VUs/Throughput        | Duração                       |
-------------|-----------------------|-------------------------------|
| Smoke      | Baixa                 | Pequena (segundos ou minutos) |
| Load       | Produção média        | Média (5-60 minutos)          |
| Stress     | Alta (acima da média) | Média (5-60 minutos)          |
| Soak       | Média                 | Longa (horas)                 |
| Spike      | Muito alta            | Pequena (alguns minutos)      |
| Breakpoint | Aumenta até quebrar   | O quanto for necessário       |

### Métricas
As métricas medem como um sistema funciona sob condições de teste.

As métricas se enquadram em quatro tipos:
* **Counters** somam valores.

* **Gauges** medem os valores mínimos, máximos e mais recentes.

* **Rates** medem a frequência com que um valor diferente de zero ocorre.

* **Trends** calculam estatísticas para múltiplos valores (como média, moda ou percentil).

Métricas mais importantes de saber sobre o K6:

**Iterations:** Número de iterações.

**VUs:** Virtual Users (Usuários virtuais).

**VUs_Max:** O número máximo de usuários virtuais.

**AVG:** Média dos valores.
* *(1, 3, 5, 7, 8) AVG = 4,8*

**MED:** Número que aparece no meio. 
* *(1, 3, 5, 7, 8) MED = 5*

**Percentil**: Se o percentil for declarado como 90%, por exemplo, 90% das requisições devem ter menos de 4 segundos. Numa faixa de 10 números (1, 2, 3, 4, 4, 5, 3, 6, 7, 8), o 9° número será nosso 90%, ou seja será o número 7, 90% das requisições tiveram o tempo de 7 segundos, o que não atende ao requisito que era 4 segundos.

**Checks:** Validam condições dentro do seu teste, por exemplo, se o Status Code resultante é igual a 200

```javascript
import { check } from 'k6';
import http from 'k6/http';

export default function () {
const res = http.get('http://test.k6.io/');
check(res, {
    'is status 200': (r) => r.status === 200,
});
}
```
<br>

**Thresholds:** São os critérios de aprovação/reprovação que você define para suas métricas de teste. <br>
Este script de amostra especifica dois Thresholds. Um Thresholds avalia a taxa de erros HTTP (http_req_failed). O outro avalia se 95% das respostas acontecem dentro de uma determinada duração (http_req_duration).

```javascript
import http from 'k6/http';

export const options = {
  thresholds: {
    http_req_failed: ['rate<0.01'], // http errors should be less than 1%
    http_req_duration: ['p(95)<200'], // 95% of requests should be below 200ms
  },
};

export default function () {
  http.get('https://test-api.k6.io/public/crocodiles/1/');
}
```
<br>