# Challenge
Você deverá criar os scripts do K6 com foco nas rotas /usuarios, /login, /produtos e /carrinhos. Seguindo a estrutura de projeto desta sprint, dividam os testes em duas categorias:
* Criar scripts de testes individuais sendo um tipo de teste (smoke, load, stress etc..), por rota da API. exemplo: (smoke para rota de login, load para rota de login, stress para rota de login etc...);

* Scripts que envolvam fluxos mais abrangentes, indo da criação do usuário ao carrinho. (exemplo: criar um usuário, realizar login com este usuário, criar um produto, add o produto criado ao carrinho).

O que será considerado na avaliação?
* Estrutura de projeto aprendida;

* Cenários criados (se fazem sentido, legibilidade do código etc);

* Utilização de massas de dados, estáticas e dinâmicas (para usuários e produtos);

* Criação dos métodos dentro da baseRest;

* Criação dos checks dentro do baseChecks;

* Padronização do projeto (escrita de métodos etc...);

* Utilização do arquivo environmente.js configurando métricas, thresholds etc...

* Cobertura atingida dentro dos cenários propostos (proposto vs atingido);

* Qualidade do código criado para os scripts K6 seguindo os padrões estabelecidos no projeto;

* Report gerado com as execuções dos testes;

* Organização do plano de testes;

* Organização do projeto com os scritps de testes do K6;

* Uso dos conteúdos aprendidos na Sprint nos scripts do K6 (ex: thresholds, options, etc);

* Criação de arquivo README.md seguindo sempre as boas práticas aprendidas na Sprint 1;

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

## Planejamento de Testes de Performance - K6

### **1. Objetivo**
Realizar testes de performance utilizando K6 nas rotas `/usuarios`, `/login`, `/produtos` e `/carrinhos` da ServeRest, abordando diferentes tipos de testes para avaliar o comportamento do sistema sob diferentes condições de carga.

---

### **2. Escopo**
Serão realizados testes individuais e fluxos abrangentes para analisar a performance das seguintes rotas:

* `/usuarios` (criação, listagem, edição e remoção de usuários);

* `/login` (autenticação de usuários);

* `/produtos` (criação, listagem, edição e remoção de produtos).

* `/carrinhos` (criação, listagem, concluir compra)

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
    * `/usuarios`: Criar um usuário, listar usuários, listar usuário por id, editar um usuário e remover usuário.

    * `/login`: Realizar login com usuário válido.

    * `/produtos`: Criar um produto, listar produtos, listar produto por id, editar um produto e remover produto.

    * `/carrinhos`: Criar um carrinho, listar carrinhos, listar carrinho por id e concluir compra.

* **Cenário 2 - Fluxo abrangente:**
    1. Criar um usuário.

    2. Realizar login com esse usuário;

    3. Criar um produto com o usuário autenticado;

    4. Criar um carrinho com o produto cadastrado;

    5. Concluir compra com o carrinho (deletar);

    6. Excluir o produto criado;

    7. Excluir o usuário criado.

---

### **6. Métricas e Thresholds**
Os seguintes indicadores serão monitorados:
* **Tempo de resposta:** Tempo médio e percentil 95%.

* **Taxa de erro:** Percentual de requisições malsucedidas.

* **Throughput:** Quantidade de requisições processadas por segundo.

* **Tempo de conexão:** Latência entre requisição e resposta.

Os thresholds serão definidos para garantir que o tempo de resposta das rotas não ultrapasse 1000 milissegundos para 95% das requisições e que a taxa de erro se mantenha abaixo de 5%. Para os carrinhos o tempo de resposta da rota teve que subir para 2000 milissegundos, para que a taxa de erro não ficasse tão alta.

---

### **7. Report das Execuções**

#### **7.1. Teste de Fumaça**
* **Configuração:**
    * Usuários Virtuais: 5;

    * Duração: 30 segundos;

* **Configuração para Carrinhos:**
    * Usuários Virtuais: 5 -> 10 -> 0;

    * Duração: 40 segundos;

* **Objetivo:** Garantir que o sistema está operacional com carga mínima.

#### **Resultados:**
**Fluxo Completo:**

![Fluxo completo - Smoke](/Sprint_7/assets/fluxo/fluxo_smoke.jpg)

**POST - Usuários:**

![Usuários - Smoke](/Sprint_7/assets/users/users_smoke.jpg)

**Login:**

![Login - Smoke](/Sprint_7/assets/login/login_smoke.jpg)

**POST - Produtos:**

![Produtos - Smoke](/Sprint_7/assets/prods/prods_smoke.jpg)

**POST - Carrinhos:**

![Carrinhos - Smoke](/Sprint_7/assets/carts/carts_smoke.jpg)

---

#### **7.2. Teste de Carga**
* **Configuração:**
    * Usuários Virtuais: 0 -> 50 -> 250 -> 0;

    * Duração: 2 minutos;

* **Configuração para Carrinhos:**
    * Usuários Virtuais: 0 -> 50 -> 100 -> 0;

    * Duração: 3 minutos e 30 segundos;

* **Objetivo:** Avaliar o desempenho do sistema sob carga esperada.

#### **Resultados:**
**Fluxo Completo:**

![Fluxo completo - Load](/Sprint_7/assets/fluxo/fluxo_load.jpg)

**DELETE - Usuários:**

![Usuários - Load](/Sprint_7/assets/users/users_load.jpg)

**Login:**

![Login - Load](/Sprint_7/assets/login/login_load.jpg)

**DELETE - Produtos:**

![Produtos - Load](/Sprint_7/assets/prods/prods_load.jpg)

**DELETE - Carrinhos:**

![Carrinhos - Load](/Sprint_7/assets/carts/carts_load.jpg)

---

#### **7.3. Teste de Pico**
* **Configuração:**
    * Usuários Virtuais: Aumento repentino de 0 para 200 usuários;

    * Duração: 1 minuto e 30 segundos;

* **Configuração para Carrinhos:**
    * Usuários Virtuais: 0 -> 100 -> 0;

    * Duração: 50 segundos

* **Objetivo:** Testar a resposta do sistema a picos abruptos de carga.

#### **Resultados:**
**Fluxo Completo:**

![Fluxo completo - Spike](/Sprint_7/assets/fluxo/fluxo_spike.jpg)

**PUT - Usuários:**

![Usuários - Spike](/Sprint_7/assets/users/users_spike.jpg)

**Login:**

![Login - Spike](/Sprint_7/assets/login/login_spike.jpg)

**PUT - Produtos:**

![Produtos - Spike](/Sprint_7/assets/prods/prods_spike.jpg)

**POST - Carrinhos:**

![Carrinhos - Spike](/Sprint_7/assets/carts/carts_spike.jpg)

---

#### **7.4. Teste de Estresse**
* **Configuração:**
    * Usuários Virtuais: 0 -> 100 -> 150 -> 0;

    * Duração: 3 minuto e 30 segundos;

* **Objetivo:** Determinar o ponto de falha e recuperação do sistema.

#### **Resultados:**
**Fluxo Completo:**

![Fluxo completo - Stress](/Sprint_7/assets/fluxo/fluxo_stress.jpg)

**GET - Usuários:**

![Usuários - Stress](/Sprint_7/assets/users/users_stress.jpg)

**Login:**

![Login - Stress](/Sprint_7/assets/login/login_stress.jpg)

**GET - Produtos:**

![Produtos - Stress](/Sprint_7/assets/prods/prods_stress.jpg)

**GET - Carrinhos:**

![Carrinhos - Stress](/Sprint_7/assets/carts/carts_stress.jpg)

---

#### **7.5. Teste de Resistência**
* **Configuração:**
    * Usuários Virtuais: 0 -> 100 -> 150 -> 0;

    * Duração: 2 minutos e 30 segundos;

* **Objetivo:** Avaliar a estabilidade do sistema sob carga sustentada.

#### **Resultados:**
**Fluxo Completo:**

![Fluxo completo - Soak](/Sprint_7/assets/fluxo/fluxo_soak.jpg)

**GET ID - Usuários:**

![Usuários - Soak](/Sprint_7/assets/users/users_soak.jpg)

**Login:**

![Login - Soak](/Sprint_7/assets/login/login_soak.jpg)

**GET ID - Produtos:**

![Produtos - Soak](/Sprint_7/assets/prods/prods_soak.jpg)

**GET ID - Carrinhos:**

![Carrinhos - Soak](/Sprint_7/assets/carts/carts_soak.jpg)

--- 