Login de Usuário:

![Login](/Sprint_2/assets/dia_8/login_200.jpg)

1. Crie uma requisição Get para validar o retorno de usuários através da API;

Requisição no Postman:

![Retorno User](/Sprint_2/assets/dia_8/listar_users_200.jpg)

2. Crie uma requisição Post para cadastrar um novo usuário através da API;

Requisição no Postman:

![Cadastro](/Sprint_2/assets/dia_8/cadastrar_user_200.jpg)

3. Crie uma requisição Get para validar o retorno de um usuário apenas através da API (pode utilizar os IDs dos usuários que vocês irão criar);

Requisição no Postman:

![Retorna por ID](/Sprint_2/assets/dia_8/retorna_user_id_200.jpg)

4. Crie cenários alternativos no cadastro de usuários, explore possíveis erros que podem ocorrer e mapeie as requisições através do Postman;

**Cenário 1: Cadastro de usuário com e-mail inválido**

Descrição: Enviar um e-mail no formato inválido (e.g., "usuario@.com").

Erro esperado: API deve retornar um código de erro 400 e mensagem indicando formato inválido.

Requisição no Postman:

![Cenário 1](/Sprint_2/assets/dia_8/cenario1_cadastro.jpg)

**Cenário 2: Cadastro com senha fora dos limites permitidos**

Descrição: Enviar uma senha com menos de 5 caracteres ou mais de 10 caracteres.

Erro esperado: API deve retornar erro 400 e mensagem indicando limites de senha.

Requisição no Postman:

![Cenário 2](/Sprint_2/assets/dia_8/cenario2_cadastro.jpg)

Bug encontrado!

Ele deixa cadastrar mesmo fora dos padrões de senha impostos.

**Cenário 3: E-mail de provedor não permitido**

Descrição: Enviar e-mail com provedor gmail ou hotmail.

Erro esperado: API deve rejeitar o cadastro com erro 400.

Requisição no Postman:

![Cenário 3](/Sprint_2/assets/dia_8/cenario3_cadastro.jpg)

Bug encontrado!

Ele deixa cadastrar mesmo com Email de provedor não permitido.

5. Crie cenários alternativos na atualização de usuários, explore possíveis erros que podem ocorrer e mapeie as requisições através do Postman;

**Cenário 1: Atualização sem campos obrigatórios**

Descrição: Enviar a requisição com campos obrigatórios ausentes.

Erro esperado: API deve retornar erro 400 e mensagem de campos obrigatórios.

Requisição no Postman:

![Cenário 1](/Sprint_2/assets/dia_8/cenario1_edit.jpg)

6. Crie cenários alternativos na exclusão de usuários, explore possíveis erros que podem ocorrer e mapeie as requisições através do Postman.

Cenário 1: Exclusão de usuário inexistente

Descrição: Tentar deletar um ID não cadastrado.

Erro esperado: API deve retornar erro 404 indicando que o usuário não foi encontrado.

Requisição no Postman:

![Cenário 1](/Sprint_2/assets/dia_8/cenario1_excluir.jpg)

O retorno é 200, de que nenhum usuário foi excluido, pode melhorar na implementação.

