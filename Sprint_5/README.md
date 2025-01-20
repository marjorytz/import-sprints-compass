## Challenge

1) Com base nas perguntas levantadas na Atividade mandatória, adaptar o planejamento de testes* para adicionar o plano de testes de performance: o que será testado? qual volumetria? quais métricas serão acompanhadas? 
*o planejamento de testes contendo todas as rotas estudadas até o momento, ou seja, /usuarios /login /produtos e /carrinho.

2) Criar os primeiros testes utilizando JMeter em cima da api da ServeRest com uma rota a sua escolha, levando em consideração o levantamento feito no planejamento de testes (Levando em conta que irão executar da máquina de vocês, é ideal restringir o número de usuários para as requisições, explicar o número desejado e como foi executado devido às limitações de hardware). Quantos usuários foram levantados no plano de testes? e quantos foram utilizados na máquina local? 

## Planejamento de Testes de Performance

### **1. Objetivo do Teste**
Avaliar o desempenho das rotas principais da API ServeRest sob diferentes condições de carga para garantir que elas atendam aos requisitos de tempo de resposta e estabilidade.

### **2. Escopo**
Testar as seguintes rotas:

* `/usuarios`
* `/login`
* `/produtos`
* `/carrinho`

### **3. Volumetria (Carga de Usuários)**
* **Fase Inicial:**
    Começar com 10 usuários simultâneos.

* **Escalonamento:**
    Gradualmente aumentar a carga até 100 usuários simultâneos para verificar o comportamento da API sob cargas mais pesadas.

### **4. Métricas Monitoradas**
* Tempo de Resposta Médio: Tempo médio que uma requisição leva para obter uma resposta.

* Taxa de Sucesso: Percentual de requisições que foram completadas com sucesso.

* Erros por Segundo: Número de erros encontrados por segundo durante o teste.

* Throughput: Número de requisições processadas por segundo.

### **5. Critérios de Aceitação**
* Tempo de Resposta: Não deve exceder 500 ms para 90% das requisições.

* Taxa de Sucesso: Deve ser de pelo menos 99%.

* Erro: Não mais do que 1 erro por segundo em média.

* Throughput: A API deve suportar pelo menos 50 requisições por segundo de forma consistente.

### **6. Plano de Execução**
* Preparação: Configurar o ambiente de testes, incluindo JMeter e scripts para cada rota.

* Execução Inicial: Testar com 10 usuários simultâneos.

* Escalonamento Gradual: Aumentar a carga em incrementos de 10 usuários até atingir 100 usuários.

* Análise: Monitorar as métricas durante cada fase e ajustar conforme necessário.

### **7. Ferramentas Utilizadas**
* **JMeter:** Para execução dos testes de carga.

* **Postman:** Para testes de API.

### **8. Limitações**
Os testes iniciais serão limitados a 20 usuários na máquina local devido às restrições de hardware.