## Dia 3
Realizar o curso da Udemy  - Performance Test - Primeiros passos com o K6

### Primeiros passos com K6

#### Tipos de teste de Performance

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
