# Sprint 2

## Apresentação da Challenge

**O que deve conter:**
* O planejamento de testes (resumo da estratégia, cenários macro na suíte e testes candidatos à automação);

* Os cenários de teste levantados, explicando os cenários mais importantes e o valor que eles geram;

* O mapa mental criado como auxiliar na análise;

* Os issues criados no Gitlab (bugs e melhorias);

* Os requests criados no Postman (contendo validações simples caso tenham sido implementadas na aba Tests).

### Planejamento de testes:

**Resumo da Estratégia**

O planejamento de testes se baseia em garantir a conformidade com os critérios de aceitação e as regras de negócio da API de cadastro de usuários (vendedores) no Marketplace do ServeRest. A abordagem utilizada combina testes manuais para cenários críticos e de borda, com automação para validação contínua e repetitiva dos fluxos principais.

**Níveis de Teste:**

1. Testes Funcionais: Validar todas as operações (CRIAR, ATUALIZAR, LISTAR, DELETAR) com dados válidos e inválidos.

2. Testes Negativos: Garantir que a API bloqueie ações fora das regras estabelecidas.

3. Testes Exploratórios: Verificar cenários alternativos e limites.

4. Automação: Focar em cenários repetitivos e críticos, utilizando ferramentas como Postman para execução e geração de evidências.

5. Cobertura Completa: Basear os testes na documentação Swagger, ampliando para cenários além do especificado.

**Ferramentas:**

Postman: Para execução de testes manuais e automação inicial.

ServeRest: Para consulta da documentação e mapeamento de endpoints.

**Cenários Macro na Suíte:**

**Cadastro de Usuário (POST):**

*Entradas:*

* Nome (obrigatório);

* Email (formato válido, único);

* Senha (5 a 10 caracteres);

* Administrador (true ou false);

*Saídas:*

* 201: Cadastro com sucesso.

* 400: E-mail já cadastrado.

**Listagem de Usuários (GET):**

*Entradas:*

Listagem por ID:
* ID válida de um Usuário.

*Saídas:*

* 200: Mostra a lista de usuários cadastrados.

Listagem por ID:
* 200: Usuário encontrado.

* 400: Usuário não encontrado.

**Atualização de Usuário (PUT):**

*Entradas:*
* ID (identificador do Usuário);

* Nome (obrigatório);

* Email (formato válido, único);

* Senha (5 a 10 caracteres);

* Administrador (true ou false);

*Saídas:*
* 200: Registro alterado com sucesso.

* 201: Registro criado com sucesso.

* 400: Este email já está sendo usado.

**Exclusão de Usuário (DELETE):**

*Entradas:*
* ID (identificador do Usuário);

*Saídas:*
* 200: Registro excluído com sucesso | Nenhum registro excluído.

* 400: Não é permitido excluir usuário com carrinho cadastrado.

**Testes Candidatos à Automação:**

1. Validações de formato de e-mail e senha.

2. Fluxos de CRUD para usuários com dados válidos e inválidos.

3. Cenários de erros, como duplicidade de e-mails ou ausência de campos obrigatórios.

4. Respostas da API, incluindo códigos de status HTTP e mensagens de erro.

### Cenários de Teste levantados:

**Cadastro de Usuário (POST):**

*Cenários Positivos:*

Cadastro de um vendedor com dados válidos (NOME, E-MAIL, PASSWORD, ADMINISTRADOR).

*Cenários Negativos:*

Tentativa de cadastro com:
* Nome vazio ou inválido.

* E-mail já cadastrado.

* E-mail de provedores proibidos (gmail, hotmail).

* E-mail fora do padrão válido.

* Senha com menos de 5 ou mais de 10 caracteres.

* Campo ADMINISTRADOR ausente ou inválido.

**Listagem de Usuários (GET):**

*Cenários Positivos:*
* Listar todos os usuários cadastrados.

* Filtrar usuários por ID válida.

*Cenários Negativos:*
* Tentativa de listar com parâmetros inválidos.

* Tentativa de listar usuário com ID inválida.

**Atualização de Usuário (PUT):**

*Cenários Positivos:*
* Atualizar dados de um usuário existente com informações válidas.

* Criar um novo usuário ao atualizar com ID inexistente, utilizando dados válidos.

*Cenários Negativos:*

Tentativa de atualização com:
* E-mail duplicado.

* E-mail de provedores proibidos.

* Senha fora do limite permitido.

* Campos ausentes ou inválidos.

**Exclusão de Usuário (DELETE):**

*Cenários Positivos:*

* Excluir um usuário existente pelo ID válido.

*Cenários Negativos:*

Tentativa de exclusão com:
* ID inexistente.

* ID inválido.

**Mapas Mentais:**

![Mapa Mental - Resumo](/Sprint_2/assets/dia_7/mapa_mental_pt1.jpeg)

![Mapa Mental - Cenários](/Sprint_2/assets/dia_7/mapa_mental_pt2.jpeg)

**Issues no GitLab:**

Board para oganização da Sprint:

![Issues 1](/Sprint_2/assets/dia_1/boards_gitlab.jpg)

Board para os Bugs encontrados:

![Issues 2](/Sprint_2/assets/dia_1/boards_gitlab_atualizado.jpg)

**Requests criados no Postman:**

Atividade feita no oitavo dia:

[Atividade dia 8](/Sprint_2/dia_8/atividade.md)