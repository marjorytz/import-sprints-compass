## Challenge

1) Com base nas perguntas levantadas na Atividade mandatória, adaptar o planejamento de testes* para adicionar o plano de testes de performance: o que será testado? qual volumetria? quais métricas serão acompanhadas? 
*o planejamento de testes contendo todas as rotas estudadas até o momento, ou seja, /usuarios /login /produtos e /carrinho.

2) Criar os primeiros testes utilizando JMeter em cima da api da ServeRest com uma rota a sua escolha, levando em consideração o levantamento feito no planejamento de testes (Levando em conta que irão executar da máquina de vocês, é ideal restringir o número de usuários para as requisições, explicar o número desejado e como foi executado devido às limitações de hardware). Quantos usuários foram levantados no plano de testes? e quantos foram utilizados na máquina local? 

---

## Planejamento de Testes de Performance

### **1. Objetivo do Teste**
Avaliar o desempenho das rotas principais da API ServeRest sob diferentes condições de carga para garantir que elas atendam aos requisitos de tempo de resposta e estabilidade.

---

### **2. Escopo**
Testar as seguintes rotas:

* `/usuarios`
* `/login`
* `/produtos`
* `/carrinho`

---

### **3. Volumetria (Carga de Usuários)**
* **Fase Inicial:**
    Começar com 10 usuários simultâneos.

* **Escalonamento:**
    Gradualmente aumentar a carga até 1000 usuários simultâneos para verificar o comportamento da API sob cargas mais pesadas.

---

### **4. Métricas Monitoradas**
* Tempo de Resposta Médio: Tempo médio que uma requisição leva para obter uma resposta.

* Taxa de Sucesso: Percentual de requisições que foram completadas com sucesso.

* Erros por Segundo: Número de erros encontrados por segundo durante o teste.

* Throughput: Número de requisições processadas por segundo.

---

### **5. Critérios de Aceitação**
* Tempo de Resposta: Não deve exceder 900 ms para 90% das requisições.

* Taxa de Sucesso: Deve ser de pelo menos 95%.

* Erro: Não mais do que 1 erro por segundo em média.

* Throughput: A API deve suportar pelo menos 50 requisições por segundo de forma consistente.

---

### **6. Plano de Execução**
* Preparação: Configurar o ambiente de testes, incluindo JMeter e scripts para cada rota.

* Execução Inicial: Testar com 10 usuários simultâneos.

* Escalonamento Gradual: Aumentar a carga em incrementos de 10 usuários até atingir 100 usuários.

* Análise: Monitorar as métricas durante cada fase e ajustar conforme necessário.

---

### **7. Ferramentas Utilizadas**
* **JMeter:** Para execução dos testes de carga.

* **Postman:** Para testes de API.

---

### **8. Limitações**
Os testes iniciais serão limitados a 500 usuários na máquina local devido às restrições de hardware.

---

### **9. Resultados**
Resultados dos testes com o JMeter.

#### **Como funciona a Exclusão**

Após cadastrar um novo usuário a váriavel _id é armazenada em *UserId* usando o *JSON Extractor*.

![JSON Extractor](/Sprint_5/assets/json_extractor.jpg)

Após isso é utilizada diretamente no caminho da requisição *DELETE*.

![Requisição](/Sprint_5/assets/userId.jpg)

E ao cadastrar o registro é excluido logo após.

![Exclusão](/Sprint_5/assets/cadastro_exclusão/como_funciona_a_exclusao.jpg)


### **9.1. 10 Usuários Simultâneos**

#### **Cadastro de 10 Usuários**

![10 Usuários](/Sprint_5/assets/cadastro_exclusão/cadastro_10_users.jpg)

#### **10 requisições de Login**

![10 Usuários Login](/Sprint_5/assets/login/login_10_users.jpg)

**Erro: Requisição lenta, maior que 900 ms**

![Requisição lenta](/Sprint_5/assets/login//erro_login_10.jpg)

#### **Exclusão de 10 Usuários**

![10 Usuários Delete](/Sprint_5/assets/cadastro_exclusão/deletar_10_users.jpg)

#### **Relatório**

![10 Usuários Relatório](/Sprint_5/assets/10_users_relatorio.jpg)

---

### **9.2. 40 Usuários Simultâneos**

#### **Cadastro e Exclusão de 40 Usuários**

![40 Usuários Relatório](/Sprint_5/assets/cadastro_exclusão/cadastro_exclusao_40_users_relatorio.jpg)

#### **40 requisições de Login**

![40 requisições de Login](/Sprint_5/assets/login/login_40_users_relatorio.jpg)

#### **40 Requisições de Listagem de Usuário**

![40 Requisições de Listagem de Usuário](/Sprint_5/assets/listagem/listagem_40_users_relatorio.jpg)

---

### **9.3. 100 Usuários Simultâneos**

#### **Cadastro e Exclusão de 100 Usuários**

![100 Usuários Relatório](/Sprint_5/assets/cadastro_exclusão/cadastro_exclusao_100_users_relatorio.jpg)

#### **100 Requisições de Login**

![100 Requisições de Login](/Sprint_5/assets/login/login_100_users_relatorio.jpg)

#### **100 Requisições de Listagem de Usuário**

![100 Requisições de Listagem de Usuário](/Sprint_5/assets/listagem/listagem_100_users_relatorio.jpg)

---

### **9.4. 200 Usuários Simultâneos**

#### **Cadastro e Exclusão de 200 Usuários**

![200 Usuários Relatório](/Sprint_5/assets/cadastro_exclusão/cadastro_exclusao_200_users_relatorio.jpg)

#### **200 Requisições de Login**

![200 Requisições de Login](/Sprint_5/assets/login/login_200_users_relatorio.jpg)

#### **200 Requisições de Listagem de Usuário**

![200 Requisições de Listagem de Usuário](/Sprint_5/assets/listagem/listagem_200_users_relatorio.jpg)

---

### **9.5. 500 Usuários Simultâneos**

Com 500 Usuários simultâneos o hardware chegou a 80% do uso da CPU, comprometendo o real funcionamento da API, deixando ela mais lenta, com isso várias requisições de Cadastro (POST) e Exclusão (DELETE) passaram de 900ms (tempo máximo definido para cada requisição).

#### **Cadastro e Exclusão de 500 Usuários**

![500 Usuários Relatório](/Sprint_5/assets/cadastro_exclusão/cadastro_exclusao_500_users_relatorio.jpg)

**Erro: Tempo maior que 900 ms**

![Erro cadastro e exclusão](/Sprint_5/assets/cadastro_exclusão/erro_cadastro_exclusao.jpg)

**Uso da CPU:**

![Uso da CPU](/Sprint_5/assets/uso_cpu_500.jpg)

#### **500 Requisições de Login**

![500 Requisições de Login](/Sprint_5/assets/login/login_500_users_relatorio.jpg)

#### **500 Requisições de Listagem de Usuário**

![500 Requisições de Listagem de Usuário](/Sprint_5/assets/listagem/listagem_500_users_relatorio.jpg)

---

### **9.6. 600 Usuários Simultâneos**

#### **600 Requisições de Login**

![600 Requisições de Login](/Sprint_5/assets/login/login_600_users_relatorio.jpg)

#### **600 Requisições de Listagem de Usuário**

![600 Requisições de Listagem de Usuário](/Sprint_5/assets/listagem/listagem_600_users_relatorio.jpg)

---

### **9.7. 100 Usuários fazendo 10 Iterações (1000 Requisições no total)**

#### **Cadastro e Exclusão**

#### **Login**

#### **Listagem**

---

### **9.8. 10 Usuários fazendo infinitas Iterações por 60 segundos**

#### **Cadastro e Exclusão**

#### **Login**

#### **Listagem**

---