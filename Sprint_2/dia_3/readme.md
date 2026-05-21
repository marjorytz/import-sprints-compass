## Dia 3:
No terceiro dia iremos ver sobre Validações e Boas práticas para testes de APIs, os conteúdos desse dia falam basicamente que testar APIs envolve validar métodos HTTP como GET, POST, PUT, PATCH e DELETE. As boas práticas incluem compreender o projeto, estudar a documentação, validar funcionalidades e verificar a segurança. Testes funcionais, focados na perspectiva do usuário, avaliam entradas, processamento e respostas, verificando o cumprimento de regras de negócio, como permissões específicas. Erros no back-end podem ser classificados por gravidade, prioridade e risco, e frequentemente surgem de documentação falha ou massa de dados inadequada, sendo essencial descrever suas características para rápida resolução.

### Validações e Boas práticas para testes de APIs

**Quais validações realizar em uma API**

* GET: Utilizado para obter dados e informações do servidor;

* POST: Utilizado para enviar ou criar dados no servidor;

* PUT: Utilizado para atualizar dados completamente;

* PATCH: Utilizado para atualizar dados parcialmente;

* DELETE: Utilizado para excluir dados do servidor.

**Boas práticas para testar APIs**

* Entender o projeto;

* Documentação;

* Validação;

* Segurança.

**Testes Funcionais** <br>
Também conhecidos como testes “caixa-preta”. Eles refletem a ótica do usuário, sem levar em conta os detalhes da construção do software. 

Testes que validam a função do software, função inclui: dados de entrada, processamento e dados de resposta.

Tentar validar se aquela função foi executada corretamente.

Dados são enviados e se obtém uma resposta.

Exemplo de Regra de Negócio:

**RN:** Apenas administradores podem registrar novas viagens.
* **Entrada:** Credencial (Administrador = Registrar, Usuário = Não Registrar, Inválida = Não Registrar, Expirada = Não Registrar)

### Tipos de erros (Back-End)

* Gravidade: Grau do dano em que o bug pode causar;

* Prioridade: O quão rápido ou o quão perfeitamente o bug é erradicado;

* Risco: Qualquer evento improvável ou incerto com qualquer impacto positivo ou negativo.

Quando qualquer erro for identificado, se deve descrever sua *Gravidade*, *Prioridade* e *Risco*.

* Causado por documentação: Documentação mal escrita, requisitos que geram dúvidas, entre outros.

* Causado por massa de dados: Usado para validar e avaliar a aceitabilidade dos limites operacionais.

**Testes Realizados:**

Os testes foram realizados com a API de Simple Book.

Disponível em: [Simple Books API](https://github.com/vdespa/introduction-to-postman-course/blob/main/simple-books-api.md)

![Simple Books](/Sprint_2/assets/dia_3/api_books.jpg)

*Gerar Status da API:*

![Status](/Sprint_2/assets/dia_3/get_status.jpg)

*Listar Livros disponíveis:*

![Listar Livros](/Sprint_2/assets/dia_3/listar_livros.jpg)

*Gerar Token para realizar o pedido de um livro:*

Sem a Token gerada não é possível realizar o pedido de um livro (ERRO 401).

![Gerar Token](/Sprint_2/assets/dia_3/gerar_token.jpg)

*Realizar pedido de um livro:*

**Sem** a Token de autorização gerada:

![Sem a Token](/Sprint_2/assets/dia_3/erro_token.jpg)

**Com** a Token de autorização:

![Com a Token](/Sprint_2/assets/dia_3/compra_livro.jpg)