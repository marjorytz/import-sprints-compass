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

# Planejamento de Testes - API ServeRest

## **1. Objetivo**
Garantir a validação completa das funcionalidades das rotas `/usuarios`, `/login`, `/produtos` e `/carrinhos` da API ServeRest, cobrindo cenários críticos e fluxos de negócio, bem como assegurar a conformidade com os critérios de aceitação definidos.

---

## **2. Escopo**

Os testes abrangem as seguintes rotas e funcionalidades:
* Rota `/usuarios`: Cadastro, listagem, atualização e exclusão de usuários.

* Rota `/login`: Autenticação com geração e validação de token.

* Rota `/produtos`: Cadastro, listagem, atualização e exclusão de produtos.

* Rota `/carrinhos`: Cadastro, listagem, atualização e exclusão de carrinhos.

---

## **3. Estratégia de Testes**

### **Tipos de Testes:**
* **Testes Funcionais:** Validação de regras de negócio e critérios de aceitação.

* **Testes de API:** Validação dos endpoints com ferramentas como Postman.

* **Testes Automatizados:** Implementação de scripts automatizados para cenários críticos e repetitivos.

* **Testes Exploratórios:** Identificação de comportamentos não documentados ou erros de borda.

### **Ferramentas Utilizadas:**
* Postman para execução manual.

* Documentação do ServeRest para análise dos endpoints.

---

## **4. Cenários Macro**

Os cenários abaixo representam os fluxos principais de testes, organizados por funcionalidade:

### **4.1. Cadastro e Autenticação de Usuário**
* Cadastro de um novo usuário válido.

* Listagem e validação de usuários cadastrados.

* Login com credenciais válidas.

* Login com credenciais inválidas (e-mail ou senha incorretos).

* Validação de token Bearer gerado após login.

### **4.2. Gestão de Usuários**
* Atualização de um usuário existente.

* Exclusão de usuários cadastrados.

* Validação de restrições, como:
  * E-mails duplicados.

  * Campos obrigatórios ausentes.

  * Senhas fora do padrão.

### **4.3. Acesso Não Autenticado**
* Tentativa de acessar qualquer rota protegida sem autenticação.

* Validação de retorno de status 401 para rotas protegidas.

### **4.4. Cadastro e Gerenciamento de Produtos**
* Cadastro de um produto com dados válidos.

* Listagem de produtos cadastrados.

* Atualização e exclusão de produtos existentes.

* Validação de restrições, como:
  * Nome duplicado.

  * Exclusão de produtos vinculados a carrinhos.

### **4.5. Validação de Token**
* Uso de token válido para acessar rotas protegidas.

* Validação de expiração do token após 10 minutos.

* Tentativa de acesso com token expirado.

### **4.6. Cadastro e Gerenciamento de Carrinhos**
* Criar um carrinho com produtos válidos.

* Tentar criar um carrinho sem produtos.

* Enviar dados inválidos (ex.: ID do produto inexistente).

* Recuperar todos os carrinhos com sucesso.

* Recuperar detalhes de um carrinho específico existente.

* Recuperar carrinho com ID inexistente.

### **4.7. Exclusão de Carrinhos**

* Enviar dados incompletos ou inválidos.

* Excluir um carrinho existente com sucesso.

* Tentar excluir um carrinho inexistente.

---

## **5. Priorização dos Cenários**
Os testes foram priorizados com base em criticidade e impacto no sistema:

| Prioridade | Cenário                                                                      |
|------------|------------------------------------------------------------------------------|
| Alta       | Cadastro e autenticação de usuários; Acesso não autenticado                  |
| Alta       | Cadastro e gerenciamento de produtos; Validação de token                     |
| Alta       | Cadastro e Gerenciamento de Carrinhos                                        |
| Média      | Atualização e exclusão de recursos; Restrições de cadastro                   |
| Média      | Exclusão de Carrinhos                                                        |
| Baixa      | Casos de borda e validações adicionais (e-mails inválidos, campos faltantes) |

---

## **6. Testes Candidatos à Automação**
Os seguintes testes serão automatizados inicialmente:

### **6.1. Rota `/usuarios`**
* Cadastro de usuário válido.

* Cadastro de usuário com e-mail duplicado.

* Atualização e exclusão de usuários existentes.

* Listagem de usuários cadastrados.

### **6.2. Rota `/login`**
* Login com credenciais válidas.

* Login com e-mail não cadastrado.

* Login com senha inválida.

* Validação de token expirado.

### **6.3. Rota `/produtos`**
* Cadastro de produto válido.

* Cadastro de produto com nome duplicado.

* Listagem de produtos.

* Exclusão de produtos vinculados a carrinhos.

### **6.4. Rota `/carrinhos`**
* Cadastro de carrinho válido.

* Cadastro de carrinho com nome duplicado.

* Listagem de carrinhos.

---

## **7. DoR e DoD**

### **Definition of Ready (DoR):**
* Documentação clara sobre os endpoints.

* Casos de teste definidos e revisados.

### **Definition of Done (DoD):**
* Todos os testes manuais e automatizados concluídos.

* Issues documentadas e relatadas.

* Critérios de aceitação atendidos.

---

## **8. Critérios de Aceitação**
Para cada funcionalidade, os seguintes critérios devem ser atendidos:
* Conformidade com a documentação (ServeRest).

* Cobertura mínima dos cenários principais.

* Evidências de execução dos testes, incluindo logs e capturas de tela.

* Relatórios de automação documentando os resultados.

---

## Planejamento de Testes de Performance - JMeter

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
    Começar com 20 usuários simultâneos.

* **Escalonamento:**
    Gradualmente aumentar a carga até 600 usuários simultâneos para verificar o comportamento da API sob cargas mais pesadas.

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

* Execução Inicial: Testar com 20 usuários simultâneos.

* Escalonamento Gradual: Aumentar a carga em incrementos de 20 usuários até atingir 600 usuários.

* Análise: Monitorar as métricas durante cada fase e ajustar conforme necessário.

---

### **7. Ferramentas Utilizadas**
* **JMeter:** Para execução dos testes de carga.

* **Postman:** Para testes de API.

---

### **8. Limitações**
Os testes iniciais serão limitados a 500 usuários na máquina local devido às restrições de hardware.

---

### **9. Cenários de Teste**

#### **9.1 Teste de Carga**
* Objetivo: Avaliar a capacidade da API em lidar com um número crescente de requisições simultâneas.

* Configuração:
  * Threads: 50 requisições simultâneas.

  * Ramp-Up: 180 segundos.

  * Duração: 2 minutos e 30 segundos.

* Métricas Avaliadas: Tempo de resposta, taxa de erros, throughput (requisições por segundo).

### **9.2 Teste de Estresse**
* Objetivo: Identificar o limite máximo da API e como ela se comporta sob carga extrema.

* Configuração:
  * Threads: 300 usuários simultâneos.

  * Ramp-Up: 120 segundos

  * Duração: 5 minutos.

* Métricas Avaliadas: Ponto de degradação, tempo médio de resposta, percentual de erros.

### **9.3 Teste de Pico**
* Objetivo: Testar a API com picos repentinos de requisições e avaliar sua recuperação.

* Configuração:
  * Threads: 200 usuários simultâneos.

  * Ramp-Up: 20 segundos.

  * Duração: 20 segundos.

* Métricas Avaliadas: Tempo de resposta após os picos, estabilidade da API, percentual de falhas.

### **9.4 Teste de Resistência**
* Objetivo: Avaliar a estabilidade da API sob carga contínua por um longo período.

* Configuração:
  * Threads: 20 usuários simultâneos.

  * Ramp-Up: 120 segundos.

  * Duração: 3 minutos e 30 segundos.

* Métrica-chave: Estabilidade da API ao longo do tempo, consumo de recursos do servidor

---

### **10. Conclusão**

Este planejamento visa garantir que a rota de usuários da ServeRest tenha um desempenho adequado sob diferentes cenários de carga. Os testes fornecerão insights valiosos para possíveis melhorias na aplicação.

---

## Planejamento de Testes de Performance - K6

### **1. Objetivo**
Realizar testes de performance utilizando K6 nas rotas `/usuarios`, `/login` e `/produtos` da ServeRest, abordando diferentes tipos de testes para avaliar o comportamento do sistema sob diferentes condições de carga.

---

### **2. Escopo**
Serão realizados testes individuais e fluxos abrangentes para analisar a performance das seguintes rotas:

* `/usuarios` (criação, listagem e remoção de usuários);

* `/login` (autenticação de usuários);

* `/produtos` (criação, listagem, e remoção de produtos).

---

### **3. Ferramentas Utilizadas**
* K6 - Para criação e execução dos testes de performance;

* Grafana - Para monitoramento e visualização de métricas;

* Postman - Para testes manuais.

---

### **4. Tipos de Testes**
Os seguintes testes serão aplicados:
* **Teste de Fumaça** - Verifica se as APIs principais estão respondendo corretamente com uma carga mínima.

* **Teste de Carga** - Mede o desempenho sob uma carga esperada de usuários simultâneos.

* **Teste de Pico** - Avalia o comportamento da aplicação quando submetida a picos de acesso.

* **Teste de Estresse** - Determina o limite do sistema, testando com uma carga além do esperado.

* **Teste de Resistência** - Simula falhas e reinicializações para avaliar a estabilidade.

---

### **5. Cenários de Teste**
* **Cenário 1 - Teste individual por rota:**
    * `/usuarios`: Criar um usuário, listar usuários, listar usuário por id e remover usuário.

    * `/login`: Realizar login com usuário válido.

    * `/produtos`: Criar um produto, listar produtos, listar produto por id e remover produto.

* **Cenário 2 - Fluxo abrangente:**
    1. Criar um usuário.

    2. Realizar login com esse usuário.

    3. Criar um produto com o usuário autenticado.

    4. Listar os produtos cadastrados.

    5. Excluir o produto.

    6. Excluir o usuário criado.

---

### **6. Métricas e Thresholds**
Os seguintes indicadores serão monitorados:
* **Tempo de resposta:** Tempo médio e percentil 95%.

* **Taxa de erro:** Percentual de requisições malsucedidas.

* **Throughput:** Quantidade de requisições processadas por segundo.

* **Tempo de conexão:** Latência entre requisição e resposta.

Os thresholds serão definidos para garantir que o tempo de resposta das rotas não ultrapasse 900 milissegundos para 95% das requisições e que a taxa de erro se mantenha abaixo de 5%.

---

### **7. Report das Execuções**

#### **7.1. Teste de Fumaça**
* **Para testes individuais:**
    * Usuários Virtuais: 10;

    * Duração: 30 segundos;

* **Para o fluxo completo:**
    * Usuários Virtuais: 10;

    * Duração: 30 segundos;

* **Objetivo:** Garantir que o sistema está operacional com carga mínima.

#### **Resultados:**
**Fluxo Completo:**

![Quantidade de Requisições](/Sprint_6/assets/smoke/reqs_smoke.jpg)

![Fluxo Completo - Smoke](/Sprint_6/assets/smoke/completo_smoke.jpg)

**Usuários:**

![Usuários - Smoke](/Sprint_6/assets/smoke/users_smoke.jpg)

**Produtos:**

![Produtos - Smoke](/Sprint_6/assets/smoke/prods_smoke.jpg)

**Login:**

![Login - Smoke](/Sprint_6/assets/smoke/login_smoke.jpg)

**Métricas Personalizadas:**

![Métricas - Smoke](/Sprint_6/assets/smoke/metrics_completo_smoke.jpg)

**HTML - Teste de Fumaça:**

[Link HTML - Fluxo Completo](/Sprint_6/challenge/fluxo_completo/smoke_test_completo.html)

[Link HTML - Fluxo Separados](/Sprint_6/challenge/fluxos/smoke_test.html)

---

#### **7.2. Teste de Carga**
* **Para testes individuais:**
    * Usuários Virtuais: 10 -> 50 -> 200 -> 0;

    * Duração: 4 minutos;

* **Para o fluxo completo:**
    * Usuários Simultâneos: 10 -> 20 -> 50 -> 20;

    * Duração: 2 minutos;

* **Objetivo:** Avaliar o desempenho do sistema sob carga esperada.

#### **Resultados:**
**Fluxo Completo:**

![Quantidade de Requisições](/Sprint_6/assets/load/reqs_load.jpg)

![Fluxo Completo - Load](/Sprint_6/assets/load/fluxo_completo_load.jpg)

**Usuários:**

![Usuários - Load](/Sprint_6/assets/load/users_load.jpg)

**Produtos:**

![Produtos - Load](/Sprint_6/assets/load/prods_load.jpg)

**Login:**

![Login - Load](/Sprint_6/assets/load/login_load.jpg)

**Métricas Personalizadas:**

![Métricas - Load](/Sprint_6/assets/load/metrics_completo_load.jpg)

**HTML - Teste de Carga:**

[Link HTML - Fluxo Completo](/Sprint_6/challenge/fluxo_completo/load_test_completo.html)

[Link HTML - Fluxo Separados](/Sprint_6/challenge/fluxos/load_test.html)

---

#### **7.3. Teste de Pico**
* **Para testes individuais:**
    * Usuários Simultâneos: Aumento repentino de 50 para 500 usuários;

    * Duração: 2 minutos;

* **Para o fluxo completo:**
    * Usuários Simultâneos: Aumento repentino de 50 para 200 usuários;

    * Duração: 2 minutos;

* **Objetivo:** Testar a resposta do sistema a picos abruptos de carga.

#### **Resultados:**
**Fluxo Completo:**

![Quantidade de Requisições](/Sprint_6/assets/spike/reqs_spike.jpg)

![Fluxo Completo - Spike](/Sprint_6/assets/spike/fluxo_completo_spike.jpg)

**Usuários:**

![Usuários - Spike](/Sprint_6/assets/spike/users_spike.jpg)

**Produtos:**

![Produtos - Spike](/Sprint_6/assets/spike/prods_spike.jpg)

**Login:**

![Login - Spike](/Sprint_6/assets/spike/login_spike.jpg)

**Métricas Personalizadas:**

![Métricas - Spike](/Sprint_6/assets/spike/metrics_completo_spike.jpg)

**HTML - Teste de Pico:**

[Link HTML - Fluxo Completo](/Sprint_6/challenge/fluxo_completo/spike_test.js)

[Link HTML - Fluxo Separados](/Sprint_6/challenge/fluxos/spike_test.html)

---

#### **7.4. Teste de Estresse**
* **Para testes individuais:**
    * Usuários Simultâneos: 50 -> 100 -> 200 -> 300 -> 400 -> 50;

    * Duração: 5 minutos;

* **Para o fluxo completo:**
    * Usuários Simultâneos: 50 -> 100 -> 150 -> 50;

    * Duração: 2 minutos e 30 segundos;

* **Objetivo:** Determinar o ponto de falha e recuperação do sistema.

#### **Resultados:**
**Fluxo Completo:**

![Quantidade de Requisições](/Sprint_6/assets/stress/reqs_stress.jpg)

![Fluxo Completo - Stress](/Sprint_6/assets/stress/fluxo_completo_stress.jpg)

**Usuários:**

![Usuários - Stress](/Sprint_6/assets/stress/users_stress.jpg)

**Produtos:**

![Produtos - Stress](/Sprint_6/assets/stress/prods_stress.jpg)

**Login:**

![Login - Stress](/Sprint_6/assets/stress/login_stress.jpg)

**Métricas Personalizadas:**

![Métricas - Stress](/Sprint_6/assets/stress/metrics_completo_stress.jpg)

**HTML - Teste de Estresse:**

[Link HTML - Fluxo Completo](/Sprint_6/challenge/fluxo_completo/stress_test.html)

[Link HTML - Fluxo Separados](/Sprint_6/challenge/fluxos/stress_test.html)

---

#### **7.5. Teste de Resistência**
* **Para testes individuais:**
    * Usuários Simultâneos: 50 -> 100 -> 200 -> 100;

    * Duração: 3 minutos e 30 segundos;

* **Para o fluxo completo:**
    * Usuários Simultâneos: 10 -> 30 -> 50 -> 100 -> 20;

    * Duração: 2 minutos e 30 segundos;

* **Objetivo:** Avaliar a estabilidade do sistema sob carga sustentada.

#### **Resultados:**
**Fluxo Completo:**

![Quantidade de Requisições](/Sprint_6/assets/soak/reqs_soak.jpg)

![Fluxo Completo - Stress](/Sprint_6/assets/soak/fluxo_completo_soak.jpg)

**Usuários:**

![Usuários - Soak](/Sprint_6/assets/soak/users_soak.jpg)

**Produtos:**

![Produtos - Soak](/Sprint_6/assets/soak/prods_soak.jpg)

**Login:**

![Login - Soak](/Sprint_6/assets/soak/login_soak.jpg)

**Métricas Personalizadas:**

![Métricas - Stress](/Sprint_6/assets/soak/metrics_completo_soak.jpg)

**HTML - Teste de Resistência:**

[Link HTML - Fluxo Completo](/Sprint_6/challenge/fluxo_completo/soak_test_completo.html)

[Link HTML - Fluxo Separados](/Sprint_6/challenge/fluxos/soak_test.html)

---