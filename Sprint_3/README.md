## Challenge Sprint 3:

O challenge será dividido em duas partes:

1) Criação de um planejamento de testes para a aplicação do [API ServeRest](https://compassuol.serverest.dev/), todo incremento de análise e criação de mapas mentais das Sprints anteriores poderá ser reaproveitado aqui, vocês deverão utilizar o arquivo README.md da branch da Sprint 3 para especificar a análise da API, mapa mental utilizado para análise e também um planejamento inicial para criação de testes automatizados para esta aplicação. Este planejamento deverá ser feito no início da Sprint, e poderá ter modificações ao longo da mesma. O Planejamento deverá incluir as rotas de /usuarios, /login, /produtos.

2) Realização dos testes manuais baseado no planejamento no Postman, os testes deverão ter evidências e como adicional, a aba "Scripts" pode ser explorada para criação de checks automáticos.

---

# Planejamento de Testes - API ServeRest

## **1. Objetivo**
Garantir a validação completa das funcionalidades das rotas `/usuarios`, `/login` e `/produtos` da API ServeRest, cobrindo cenários críticos e fluxos de negócio, bem como assegurar a conformidade com os critérios de aceitação definidos.

---

## **2. Escopo**

Os testes abrangem as seguintes rotas e funcionalidades:
* Rota `/usuarios`: Cadastro, listagem, atualização e exclusão de usuários.

* Rota `/login`: Autenticação com geração e validação de token.

* Rota `/produtos`: Cadastro, listagem, atualização e exclusão de produtos.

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

---

## **5. Priorização dos Cenários**
Os testes foram priorizados com base em criticidade e impacto no sistema:

| Prioridade | Cenário                                                                      |
|------------|------------------------------------------------------------------------------|
| Alta       | Cadastro e autenticação de usuários; Acesso não autenticado                  |
| Alta       | Cadastro e gerenciamento de produtos; Validação de token                     |
| Média      | Atualização e exclusão de recursos; Restrições de cadastro                   |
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

---

## **7. Critérios de Aceitação**
Para cada funcionalidade, os seguintes critérios devem ser atendidos:
* Conformidade com a documentação (ServeRest).

* Cobertura mínima dos cenários principais.

* Evidências de execução dos testes, incluindo logs e capturas de tela.

* Relatórios de automação documentando os resultados.

---

## **8. Mapa Mental**
Mapas mentais auxiliares à análise e priorização de testes.

Mapa mental com as rotas `/login`, `/usuarios` e `/produtos` suas entradas e saídas e a Estratégia de Testes.

![Mapa Mental 1](/Sprint_3/assets/evidencias/API_ServeRest.jpeg)

[Link do Mapa](https://xmind.ai/d2XLlRSF)

Mapa mental com os Testes Candidatos à Automação, Critérios de Aceitação e Cenários Macro:

![Mapa mental 2](/Sprint_3/assets/evidencias/API_ServeRest_2.jpeg)

[Link do Mapa](https://xmind.ai/ZdFpckcD)

---

## **9. Kanbans de Organização**

### **Conteúdos da Sprint**

![Kanban de conteúdos](/Sprint_3/assets/evidencias/kanban_organizacao_sprint.jpg)

### **Testes do projeto feito no JIRA**

![Kanban dos testes](/Sprint_3/assets/evidencias/kanban_organizacao_testes.jpg)

---

## **10. Evidências**
Todos os testes dos Critérios de Aceitação passaram em todas as validações, sem nenhum bug, foram encontrados alguns bugs e melhorias buscando a fundo na API.

---

### **Testes de Login**

#### **Usuários não cadastrados não deverão conseguir autenticar**

Teste Funcional

Passou no Teste

![Usuários não cadastrados](/Sprint_3/assets/evidencias/login/usuario_nao_cadastrado.jpg)

#### **Usuários com senha inválida não deverão conseguir autenticar**

Teste Funcional

Passou no Teste

![Usuários com senha inválida](/Sprint_3/assets/evidencias/login/senha_invalida.jpg)

#### **Usuários existentes e com a senha correta deverão ser autenticados**

Teste Funcional

Passou no Teste

![Usuários com senha correta](/Sprint_3/assets/evidencias/login/usuario_valido.jpg)

---

### **Testes de Produto**

#### **Usuários não autenticados não devem conseguir realizar ações na rota de Produtos**

Teste Funcional

Passou no Teste

![Usuários não autenticados](/Sprint_3/assets/evidencias/produtos/usuario_nao_autorizado.jpg)

#### **Não deve ser possível realizar o cadastro de produtos com nomes já utilizados**

Teste Funcional

Passou no Teste

![Produtos com nomes já utilizados](/Sprint_3/assets/evidencias/produtos/prod_mesmo_nome.jpg)

#### **Não deve ser possível excluir produtos que estão dentro de carrinhos (dependência API Carrinhos)**

Teste Funcional

Passou no Teste

![Produtos que estão dentro de carrinhos](/Sprint_3/assets/evidencias/produtos/excluir_prod_carrinho.jpg)

#### **Caso não exista produto com o o ID informado na hora do UPDATE, um novo produto deverá ser criado**

Teste Funcional

Passou no Teste

![Novo produto criado](/Sprint_3/assets/evidencias/produtos/id_invalida_prod_criado.jpg)

#### **Produtos criados através do PUT não poderão ter nomes previamente cadastrados**

Teste Funcional

Passou no Teste

![Novo produto criado](/Sprint_3/assets/evidencias/produtos/id_invalida_mesmo_nome.jpg)

---

### **Testes que geraram Bugs**

#### **Cadastro de Imagens**

Na API ServeRest é possível cadastrar imagens, porém sem nenhuma validação de formato, pode-se cadastrar uma imagem do tipo String, como vídeo, etc...

![Cadastro de Imagem](/Sprint_3/assets/evidencias/bugs_melhorias/bug_cadastro_imagem.jpg)

**Como fica o cadastro do produto:**

![Cadastro do Produto](/Sprint_3/assets/evidencias/bugs_melhorias/retorno_produto.jpg)

#### **Preço sem validações de tipo String**

Ao cadastrar um produto o preço não tem nenhum tipo de validação se o valor for cadastrado como uma String, o banco de dados consegue reconhecer como um número, porém seria melhor exibir algum tipo de aviso para que isso não ocorra.

![Preço como String](/Sprint_3/assets/evidencias/bugs_melhorias/bug_preco_string.jpg)

---

### **Melhorias sugeridas**

* No cadastro de preço de um produto, apenas é permitido o cadastro como inteiro, seria melhor se o preço fosse um número float para valores em moeda.

  * **Sugestão de melhoria:** Mudar o valor para float, para que valores com centavos possam ser cadastrados, assim evitando problemas futuros.

![Preço como inteiro](/Sprint_3/assets/evidencias/bugs_melhorias/melhoria_preco_inteiro.jpg)

---

## **11. Gráficos e Bug Report**

### **Gráfico da Sprint 2 e 3 no JIRA**

![Gráfico Sprints](/Sprint_3/assets/evidencias/grafico_sprints.jpg)

---

### **Testes realizados**

![Testes realizados](/Sprint_3/assets/evidencias/testes_feitos.jpg)

### **Gráfico dos Testes realizados**

![Gráfico dos Testes](/Sprint_3/assets/evidencias/grafico_bugs.jpg)

---

### **Report de Bug**

![Bug Report 1](/Sprint_3/assets/evidencias/bug_report/bug_report_1.jpg)
![Bug Report 2](/Sprint_3/assets/evidencias/bug_report/bug_report_2.jpg)
![Bug Report 3](/Sprint_3/assets/evidencias/bug_report/bug_report_3.jpg)
![Bug Report 4](/Sprint_3/assets/evidencias/bug_report/bug_report_4.jpg)

### **Report de Bug na Extensão QAlity**

![Bug Report Extensão](/Sprint_3/assets/evidencias/bug_report/bug_extensao.jpg)

---