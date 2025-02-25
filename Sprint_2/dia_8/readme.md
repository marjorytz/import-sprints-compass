## Dia 8:
O Postman é uma ferramenta poderosa para testar e interagir com APIs, oferecendo suporte a chamadas REST, SOAP e HTTP. Ele permite organizar requisições em collections para melhor estruturação, criar ambientes com variáveis para reduzir a repetição de testes, e realizar validações de respostas. Além disso, facilita a elaboração de testes com recursos como integração contínua, automação e depuração, suportando diversos métodos de autenticação e possibilitando colaboração em equipe através do workspace.

### Introdução ao Postman

**O que é?**

ferramenta utilizada para testar comunicações com APIs, ele possui ambiente para documentação,testes e todo tipo de requisições em geral.

**Vantagens**

* Suporta qualquer tipo de chamada de API, sendo ela REST, SOAP ou HTTP;

* Fácil acesso;

* Criação de collections, faz com que você possa organizar muito melhor suas requisições, dentro de pastas referentes a cada uma, e utilizá-las mais facilmente;

* Criação de ambientes, diminui a necessidade de repetição de testes, podendo também, usar  as mesmas coleções em ambientes diferentes;

* Facilita a elaboração dos seus testes com pontos de verificação, validação de responses integração contínua, automações, depuração e entre outros.

**Collection e organização**

O uso de *collections* permite que a pessoa mantenha uma boa organização das requisições e tenha uma boa visualização das rotas e casos cobertos.

![Collections](/Sprint_2/assets/dia_8/collection.jpg)

**Ambientes e variáveis**

![Ambientes e variáveis](/Sprint_2/assets/dia_8/amb_var.jpg)

**Workspace**

Permite organizar as APIs, collections, ambientes, mocks e outras entidades. Dessa maneira, o estado dos recursos se mantém atualizado com as últimas modificações e sincronizado entre todos os colaboradores.

**Corpo da requisição**

Requisições podem exigir o envio de dados em seu corpo (body), (Principalmente requisições POST) e podem retornar uma resposta contendo um body com dados.Considerando esse funcionamento básico, Postman nos permite criar um body de envio e verificar um recebido como resposta.

**Autenticação básica**

Postman permite usar diferentes métodos de autenticação. A escolha do método de autenticação deve ser em função do tipo de autenticação utilizada pela API em questão. Além disso ela pode ser feita de maneiras diferentes.

**Atividade**

1. Crie uma requisição Get para validar o retorno de usuários através da API;

2. Crie uma requisição Post para cadastrar um novo usuário através da API;

3. Crie uma requisição Get para validar o retorno de um usuário apenas através da API (pode utilizar os IDs dos usuários que vocês irão criar);

4. Crie cenários alternativos no cadastro de usuários, explore possíveis erros que podem ocorrer e mapeie as requisições através do Postman;

5. Crie cenários alternativos na atualização de usuários, explore possíveis erros que podem ocorrer e mapeie as requisições através do Postman;

6. Crie cenários alternativos na exclusão de usuários, explore possíveis erros que podem ocorrer e mapeie as requisições através do Postman.

Atividades feitas em: [Atividade](/Sprint_2/dia_8/atividade.md)