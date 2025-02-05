## Challenge

Fazendo uso dos conhecimento adquiridos sobre o K6 e do planejamento de testes voltados para a performance da aplicação ServeRest criados nas Sprints anteriores, criem os scripts do K6 com o foco nas rotas /usuarios, /login e /produtos. 

O que será considerado na avaliação?
* Cenários criados (se fazem sentido, estão fáceis de ler, etc); 

* Cobertura atingida dentro dos cenários propostos (proposto vs atingido);
* Qualidade do código criado para os scripts K6;
* Report gerado com as execuções dos testes;
* Organização do plano de testes;
* Organização do projeto com os scritps de testes do K6;
* Uso dos conteúdos aprendidos na Sprint nos scripts do K6 (ex: thresholds, options, etc);
* Utilizar 5 tipos de teste de sua escolha de acordo com o estudado no K6 para as rotas individuais e um fluxo completo;

---

<br>

# Planejamento de Testes de Performance com K6 - ServeRest

## **1. Objetivo**
Realizar testes de performance utilizando K6 nas rotas `/usuarios`, `/login` e `/produtos` da ServeRest, abordando diferentes tipos de testes para avaliar o comportamento do sistema sob diferentes condições de carga.

---

## **2. Escopo**
Serão realizados testes individuais e fluxos abrangentes para analisar a performance das seguintes rotas:

* `/usuarios` (criação, listagem e remoção de usuários);

* `/login` (autenticação de usuários);

* `/produtos` (criação, listagem, e remoção de produtos).

---

## **3. Ferramentas Utilizadas**
* K6 - Para criação e execução dos testes de performance;

* Grafana - Para monitoramento e visualização de métricas;

* Postman - Para testes manuais.

---

## **4. Tipos de Testes**
Os seguintes testes serão aplicados:
* **Teste de Smoke** - Verifica se as APIs principais estão respondendo corretamente com uma carga mínima.

* **Teste de Carga** - Mede o desempenho sob uma carga esperada de usuários simultâneos.

* **Teste de Pico** - Avalia o comportamento da aplicação quando submetida a picos de acesso.

* **Teste de Stress** - Determina o limite do sistema, testando com uma carga além do esperado.

* **Teste de Resistência** - Simula falhas e reinicializações para avaliar a estabilidade.

---

## **5. Cenários de Teste**
* **Cenário 1 - Teste individual por rota:**
    * /usuarios: Criar um usuário, listar usuários, listar usuário por id e remover usuário.

    * /login: Realizar login com usuário válido.

    * /produtos: Criar um produto, listar produtos, listar produto por id e remover produto.

* **Cenário 2 - Fluxo abrangente:**
    1. Criar um usuário.

    2. Realizar login com esse usuário.

    3. Criar um produto com o usuário autenticado.

    4. Listar os produtos cadastrados.

    5. Excluir o produto.

    6. Excluir o usuário criado.

---

## **6. Métricas e Thresholds**
Os seguintes indicadores serão monitorados:
* Tempo de resposta: Tempo médio e percentil 95%.

* Taxa de erro: Percentual de requisições malsucedidas.

* Throughput: Quantidade de requisições processadas por segundo.

* Tempo de conexão: Latência entre requisição e resposta.

Os thresholds serão definidos para garantir que o tempo de resposta das rotas não ultrapasse 900 milissegundos para 95% das requisições e que a taxa de erro se mantenha abaixo de 5%.

---

## **7. Report das Execuções**

### **7.1. Smoke Test**
* Usuários Simultâneos: 10;

* Duração: 30 segundos;

* Objetivo: Garantir que o sistema está operacional com carga mínima.

```javascript
smoke_test: {
    executor: 'constant-vus',
    vus: 10, // Pequeno número de usuários
    duration: '30s', // Teste rápido
},
```

#### **Resultados:**
**HTML - Smoke Test:**

[Link HTML - Smoke](/Sprint_6/challenge/fluxos/smoke_test.html)

---

### **7.2. Load Test**
* Usuários Simultâneos: 10 a 200;

* Duração: 4 minutos;

* Objetivo: Avaliar o desempenho do sistema sob carga esperada.

```javascript
load_test: {
    executor: 'ramping-vus',
    startVUs: 10,
    stages: [
        { duration: '1m', target: 50 }, // Aumenta gradualmente para 50 usuários
        { duration: '2m', target: 200 }, // Mantém a carga
        { duration: '1m', target: 0 },  // Reduz a carga
    ],
},
```

#### **Resultados:**
**HTML - Load Test:**

[Link HTML - Load](/Sprint_6/challenge/fluxos/load_test.html)

---

### **7.3. Spike Test**
* Usuários Simultâneos: Aumento repentino de 50 para 300 usuários;

* Duração: 2 minutos;

* Objetivo: Testar a resposta do sistema a picos abruptos de carga.

```javascript
spike_test: {
    executor: 'constant-vus',
    startVUs: 50,
    stages: [
        { duration: '1m', target: 300 }, // Aumento repentino de usuários
        { duration: '1m', target: 50 },
    ],
},
```

#### **Resultados:**
**HTML - Spike Test:**

[Link HTML - Spike](/Sprint_6/challenge/fluxos/smoke_test.html)

---

### **7.4. Stress Test**
* Usuários Simultâneos: 50 a 400;

* Duração: 5 minutos;

* Objetivo: Determinar o ponto de falha e recuperação do sistema.

```javascript
stress_test: {
    executor: 'ramping-vus',
    startVUs: 50,
    stages: [
        { duration: '1m', target: 100 }, // Aumenta para 200 usuários
        { duration: '1m', target: 200 }, 
        { duration: '1m', target: 300 }, 
        { duration: '1m', target: 400 }, // Carga extrema
        { duration: '1m', target: 50 }, // Reduz rapidamente
    ],
},
```

#### **Resultados:**
**HTML - Stress Test:**

[Link HTML - Stress](/Sprint_6/challenge/fluxos/stress_test.html)

---

### **7.5. Soak Test**
* Usuários Simultâneos: 20 a 400;

* Duração: 12 minutos;

* Objetivo: Avaliar a estabilidade do sistema sob carga sustentada.

```javascript
soak_test: {
    executor: 'ramping-vus',
    startVUs: 20,
    stages: [
        { duration: '1m', target: 100 }, // Mantém carga constante
        { duration: '2m', target: 200 },  
        { duration: '2m', target: 400 },
        { duration: '4m', target: 400 }, // Teste prolongado
        { duration: '3m', target: 20 },
    ],
},
```

#### **Resultados:**
**HTML - Soak Test:**

[Link HTML - Soak](/Sprint_6/challenge/fluxos/smoke_test.html)

---