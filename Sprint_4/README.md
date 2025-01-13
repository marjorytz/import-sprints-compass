## Challenge Sprint 4:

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

## **4. Critérios de Aceitação para a Rota /carrinhos**
**4.1. GET /carrinhos**
* A resposta deve retornar com o status 200 OK quando a lista de carrinhos for recuperada com sucesso.

* A lista de carrinhos deve conter todos os carrinhos cadastrados com detalhes dos produtos incluídos.

* Se for solicitado um carrinho específico por ID inexistente, a API deve retornar status 404 Not Found com a mensagem "Carrinho não encontrado".

**4.2. POST /carrinhos**
* A criação de um carrinho deve retornar status 201 Created com a mensagem "Cadastro realizado com sucesso" e o ID do carrinho.

* Se os dados enviados forem inválidos (por exemplo, sem produtos), a API deve retornar status 400 Bad Request com uma mensagem de erro adequada, como "Produto não informado".

**4.3. DELETE /carrinhos/:id**
* A exclusão de um carrinho existente deve retornar status 200 OK com a mensagem "Registro excluído com sucesso".

* Se o carrinho não existir, a API deve retornar status 404 Not Found com a mensagem "Carrinho não encontrado".

**4.4. Validações Comuns**
* Todos os campos obrigatórios devem ser validados adequadamente e retornar erros apropriados se estiverem ausentes.

* A API deve seguir os padrões RESTful em seus status codes e mensagens.

* O tempo de resposta deve ser razoável para operações de leitura, criação, atualização e exclusão.

## **5. Cenários Macro**

Os cenários abaixo representam os fluxos principais de testes, organizados por funcionalidade:

### **5.1. Cadastro e Autenticação de Usuário**
* Cadastro de um novo usuário válido.

* Listagem e validação de usuários cadastrados.

* Login com credenciais válidas.

* Login com credenciais inválidas (e-mail ou senha incorretos).

* Validação de token Bearer gerado após login.

### **5.2. Gestão de Usuários**
* Atualização de um usuário existente.

* Exclusão de usuários cadastrados.

* Validação de restrições, como:
  * E-mails duplicados.

  * Campos obrigatórios ausentes.

  * Senhas fora do padrão.

### **5.3. Acesso Não Autenticado**
* Tentativa de acessar qualquer rota protegida sem autenticação.

* Validação de retorno de status 401 para rotas protegidas.

### **5.4. Cadastro e Gerenciamento de Produtos**
* Cadastro de um produto com dados válidos.

* Listagem de produtos cadastrados.

* Atualização e exclusão de produtos existentes.

* Validação de restrições, como:
  * Nome duplicado.

  * Exclusão de produtos vinculados a carrinhos.

### **5.5. Validação de Token**
* Uso de token válido para acessar rotas protegidas.

* Validação de expiração do token após 10 minutos.

* Tentativa de acesso com token expirado.

### **5.6. Cadastro e Gerenciamento de Carrinhos**
* Criar um carrinho com produtos válidos.

* Tentar criar um carrinho sem produtos.

* Enviar dados inválidos (ex.: ID do produto inexistente).

* Recuperar todos os carrinhos com sucesso.

* Recuperar detalhes de um carrinho específico existente.

* Recuperar carrinho com ID inexistente.

### **5.7. Exclusão de Carrinhos**

* Enviar dados incompletos ou inválidos.

* Excluir um carrinho existente com sucesso.

* Tentar excluir um carrinho inexistente.

---

## **6. Priorização dos Cenários**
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

## **7. Testes Candidatos à Automação**
Os seguintes testes serão automatizados inicialmente:

### **7.1. Rota `/usuarios`**
* Cadastro de usuário válido.

* Cadastro de usuário com e-mail duplicado.

* Atualização e exclusão de usuários existentes.

* Listagem de usuários cadastrados.

### **7.2. Rota `/login`**
* Login com credenciais válidas.

* Login com e-mail não cadastrado.

* Login com senha inválida.

* Validação de token expirado.

### **7.3. Rota `/produtos`**
* Cadastro de produto válido.

* Cadastro de produto com nome duplicado.

* Listagem de produtos.

* Exclusão de produtos vinculados a carrinhos.

### **7.4. Rota `/carrinhos`**
* Cadastro de carrinho válido.

* Cadastro de carrinho com nome duplicado.

* Listagem de carrinhos.

---

## **8. DoR e DoD**

### **Definition of Ready (DoR):**
* Documentação clara sobre os endpoints.

* Casos de teste definidos e revisados.

### **Definition of Done (DoD):**
* Todos os testes manuais e automatizados concluídos.

* Issues documentadas e relatadas.

* Critérios de aceitação atendidos.

---

## **9. Critérios de Aceitação**
Para cada funcionalidade, os seguintes critérios devem ser atendidos:
* Conformidade com a documentação (ServeRest).

* Cobertura mínima dos cenários principais.

* Evidências de execução dos testes, incluindo logs e capturas de tela.

* Relatórios de automação documentando os resultados.

---

## **10. Kanbans de Organização**

### **Conteúdos da Sprint**

![Kanban de conteúdos](/Sprint_4/assets/kanban_organizacao_sprint.jpg)

### **Testes do projeto feito no JIRA**

![Kanban JIRA](/Sprint_4/assets/kanban_testes_jira.jpg)

---

## **11. Evidências**
Todos os testes dos Critérios de Aceitação passaram em todas as validações, sem nenhum bug, foram encontrados alguns bugs e melhorias buscando a fundo na API.

---

### **Testes de Carrinhos**

#### **Cadastrar Carrinho com produtos válidos e com token de autenticação**

Tipo de teste: Funcional.

Passou nos testes.

![Cadastrar Carrinhos](/Sprint_4/assets/testes_carrinhos/cadastro_valido.jpg)

#### **Não poder cadastrar mais de um Carrinho por pessoa**

Tipo de teste: Funcional.

Passou nos testes.

![Cadastrar Carrinhos](/Sprint_4/assets/testes_carrinhos/cadastro_mais_de_um_ok.jpg)

#### **Tentar cadastrar um Carrinho com autenticação inválida**

Tipo de teste: Segurança.

Passou nos testes.

![Cadastrar Carrinhos](/Sprint_4/assets/testes_carrinhos/cadastro_token_invalida.jpg)

#### **Cadastrar um Carrinho com produto com quantidade maior do que disponível**

Tipo de teste: Funcional.

Passou nos testes.

![Cadastrar Carrinhos](/Sprint_4/assets/testes_carrinhos/cadastrar_quant_maior.jpg)

#### **Cadastrar Carrinho com produto inexistente**

Tipo de teste: Funcional.

Passou nos testes.

![Cadastrar Carrinhos](/Sprint_4/assets/testes_carrinhos/cadastrar_prod_inexistente.jpg)

#### **Cadastrar Carrinho com produto duplicado**

Tipo de teste: Funcional.

Passou nos testes.

![Cadastrar Carrinhos](/Sprint_4/assets/testes_carrinhos/cadastrar_prod_duplicado.jpg)

---

#### **Listar Carrinhos**

Tipo de teste: Funcional.

Passou nos testes.

![Listar Carrinhos](/Sprint_4/assets/testes_carrinhos/listar_carrinhos_ok.jpg)

#### **Buscar Carrinho com ID Válida**

Tipo de teste: Funcional.

Passou nos testes.

![Buscar Carrinho](/Sprint_4/assets/testes_carrinhos/listar_id_valida_ok.jpg)

#### **Buscar Carrinho com ID Inválida**

Tipo de teste: Segurança.

Passou nos testes.

![Buscar Carrinho](/Sprint_4/assets/testes_carrinhos/buscar_id_invalida_ok.jpg)

---

#### **Cancelar compra com Carrinho válido**

Tipo de teste: Funcional.

Passou nos testes.

![Cadastrar Carrinhos](/Sprint_4/assets/testes_carrinhos/cancelar_compra_valido.jpg)

#### **Cancelar compra com Carrinho inexistente**

Tipo de teste: Funcional.

Passou nos testes.

![Cadastrar Carrinhos](/Sprint_4/assets/testes_carrinhos/cancelar_compra_inexistente.jpg)

#### **Concluir compra com Carrinho válido**

Tipo de teste: Funcional.

Passou nos testes.

![Cadastrar Carrinhos](/Sprint_4/assets/testes_carrinhos/concluir_compra_valido.jpg)

#### **Concluir compra com Carrinho inexistente**

Tipo de teste: Funcional.

Passou nos testes.

![Cadastrar Carrinhos](/Sprint_4/assets/testes_carrinhos/concluir_compra_inexistente.jpg)

---

### **Testes que geraram Bugs**

#### **Quantidade pode ser cadastrada como String**

Ao cadastrar um produto em um Carrinho a quantidade de itens comprados é informada, essa quantidade pode ser informada como *String*, deveria estar validando apenas para tipo *inteiro*, assim a quantidade concatena com a *quantidadeTotal* ao concluir o cadastro.

**Cadastro realizado:**

![Cadastro Realizado](/Sprint_4/assets/testes_carrinhos/bugs/cadastro_quantidade_string.jpg)

**Como fica ao buscar o Carrinho depois:**

![Como fica o Cadastro](/Sprint_4/assets/testes_carrinhos/bugs/cadastro_realizado_quant_string.jpg)

---

### **Melhorias sugeridas**

Ao buscar todos os carrinhos, a rota está exposta, qualquer pessoa pode ver qualquer carrinho, seria melhor se tivesse algum tipo de autenticação para ver apenas o meu carrinho.

* Melhoria Sugerida: Usuário poder ver somente o seu Carrinho cadastrado.

![Rota Buscar carrinhos](/Sprint_4/assets/testes_carrinhos/bugs/melhoria_rota_buscar.jpg)

---

## **12. Gráficos**

### **Visão Geral da Sprint**

![Visão Geral](/Sprint_4/assets/visao_geral_sprint.jpg)

### **Testes realizados**

![Testes Realizados](/Sprint_4/assets/testes_realizados.jpg)

### **Gráfico dos Testes realizados**

![Gráfico dos Testes](/Sprint_4/assets/grafico_testes.png)

---

# **Relatório: Testes feitos na classe Calculadora**

## **1. Introdução**
Este relatório descreve uma calculadora desenvolvida em JavaScript, que realiza operações matemáticas básicas e avançadas. Os testes das funcionalidades da calculadora foram implementados utilizando Mocha e Chai para garantir a correção das operações.

---

## **2. Descrição da Calculadora**
A classe Calculadora contém métodos estáticos para realizar as seguintes operações:

* **Soma (soma(a, b)):** Retorna a soma de dois números.

* **Subtração (sub(a, b)):** Retorna a subtração do segundo número do primeiro.

* **Multiplicação (mult(a, b)):** Retorna o produto de dois números.

* **Divisão (div(a, b)):** Retorna a divisão do primeiro número pelo segundo, lançando um erro se o divisor for zero.

* **Potenciação (pot(a, b)):** Retorna o resultado de elevar o primeiro número à potência do segundo.

* **Fatorial (fatorial(n)):** Retorna o fatorial de um número não negativo, lançando um erro para entradas negativas.

---

## **3. Testes com Mocha e Chai**
Os testes foram implementados para validar cada operação, incluindo cenários normais e casos de erro.

### **3.1 Testes de Soma**
* **Caso Normal:** Soma de números positivos e negativos.

* **Resultado Esperado:** Verifica se o resultado é o valor correto esperado.

### **3.2 Testes de Subtração**
* **Caso Normal:** Subtração de números positivos e negativos.

* **Resultado Esperado:** Verifica se o resultado é o valor correto esperado.

### **3.3 Testes de Multiplicação**
* **Caso Normal:** Multiplicação de números positivos e negativos, incluindo multiplicação por zero.

* **Resultado Esperado:** Verifica se o resultado é o valor correto esperado.

### **3.4 Testes de Divisão**
* **Caso Normal:** Divisão de números, incluindo divisão por zero.

* **Resultado Esperado:** Verifica se o resultado é o valor correto esperado ou se um erro é lançado no caso de divisão por zero.

### **3.5 Testes de Potenciação**
* **Caso Normal:** Potenciação de números positivos e negativos.

* **Resultado Esperado:** Verifica se o resultado é o valor correto esperado.

### **3.6 Testes de Fatorial**
* **Caso Normal:** Cálculo do fatorial para números não negativos.

* **Resultado Esperado:** Verifica se o resultado é o valor correto esperado ou se um erro é lançado para entradas negativas.

---

## **4. Links e Imagens**

### **Calculadora**

[Link para a Calculadora](/Sprint_4/dia_4-5/mocha_chai/src/Calculadora.js)

![Códgio da Calculadora](/Sprint_4/assets/calculadora_codigo.png)

### **Testes**

[Link para os Testes](/Sprint_4/dia_4-5/mocha_chai/test/calculadora.spec.js)

![Código dos testes](/Sprint_4/assets/testes_codigo.png)

---

## **5. Conclusão**
A classe Calculadora foi implementada com sucesso e os testes demonstram que as operações funcionam conforme o esperado. Os testes cobrem uma variedade de cenários para garantir a robustez do código.

