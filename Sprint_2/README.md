# Arquivo README - Marjory

## Conteúdos vistos durante a Sprint 2:
Aqui estarão alguns resumos sobre os conteúdos vistos durante os 10 dias da Sprint 2.

## Dia 1:
No primeiro dia da Sprint 2 vimos sobre gerenciamento de projetos, como Boards, Issues, e rótulos no GitLab, além de técnicas como Definition of Ready (DoR) para preparar histórias de usuários. Foi destacada a diferença entre monolitos e microsserviços, as vantagens de APIs, os conceitos REST e RESTful, verbos HTTP e status codes, essenciais para entender requisições e respostas.

### User Stories & Issues
Visualização dos materiais sobre Gerenciamento de projetos no Gitlab e leitura sobre DoR e Acceptance Criteria.

**Vídeo: Gerenciamento de Projetos de Software com Gitlab - Boards, Issues e Labels**

*Boards, Issues e Rótulos*

* Boards: Muito parecidas com a ferramenta trello, *To do, Doing e Review*;

* Issues: Tarefas que criamos no nosso projeto;

* Rótulos: Rótulos das tarefas, de que tipo é cada tarefa;

**Definition of Ready (DoR) – Mais qualidade no Product Backlog**

Significa a “Definição de preparado”, Basicamente são pré-requisitos de um backlog, para que seja considerado apto para iniciar o desenvolvimento. 

*Obs -* Definition of Done (DoD) tem objetivos diferentes, DoD são os critérios para considerar uma história como concluída. Já DoR são os critérios necessários para que uma história possa ser iniciada. 

* A responsabilidade de definir o DoR é de todas as pessoas no time. 

* A responsabilidade por tornar um critério ready é das lideranças do projeto.

### Conceitos HTTP, API REST & JSON

**Microsserviços vc Monolito**
As principais diferenças entre os dois e qual seria considerado melhor para cada projeto.

*Monolithic*
* Vantagens: Fácil de entender, curva de aprendizado;
* Desvantagens: Escalabilidade, dependência entre componentes.

*Microservices*
* Vantagens: Manutenção, escalabilidade;
* Desvantagens: Complexidade adicional, entendimento da arquitetura.

![Monolito e Microsserviços](/Sprint_2/assets/dia_1/monolithic-microservices.jpg)

**Introdução a APIs**

![APIs](/Sprint_2/assets/dia_1/APIs.jpg)

*O que é?* <br>
*Interface de Programação de Aplicações* refere-se a serviços que são uma forma de **integrar sistemas**.

*Vantagens ao usar APIs*
* Melhoria na Comunicação;

* Redução de Custos;

* Volume de dados;

* Segurança;

* Controle de Acessos;

*REST vs RESTful*

* REST: *Representational State Transfer* é um estilo de arquitetura que define padrões que facilitam a comunicação entre sistemas via Web.

* RESTful: possui os mesmos princípios de REST.

**Introdução ao HTTP**
HTTP ou *Hyper Text Transfer Protocol*, é um protocolo usado para obter recursos.

* Requests;

* Responses;

* HTTP e HTTPS;

*Verbos HTTP e Status Code*

**Verbos HTTP**
![Verbos HTTP](/Sprint_2/assets/dia_1/verbos_http.jpg)<br>
*Função de cada verbo*

**Famílias Status Code**
![Famílias Status Code](/Sprint_2/assets/dia_1/status_code.jpg)

1. Respostas Informativas (1xx):

    1.1. *100 Continue;*
    
    1.2. *101 Switching Protocols;*


2. Respostas Bem-Sucedidas (2xx):

    2.1. *200 OK;* 

    2.2. *201 Created;* 

    2.3. *202 Accepted;* 

    2.4. *204 No Content;*

3. Mensagens de Redirecionamento (3xx):

    3.1. *301 Moved Permanently;* 

    3.2. *302 Found;* 

    3.3. *304 Not Modified;* 

4. Erros do Cliente (4xx):

    4.1. *400 Bad Request;* 

    4.2. *401 Unauthorized;* 

    4.3. *403 Forbidden;*

    4.4. *404 Not Found;* 

5. Erros do Servidor (5xx):

    5.1. *500 Internal Server Error;*

    5.2. *502 Bad Gateway;* 

    5.3. *503 Service Unavailable;* 

### Análise de Requisitos de Software com Histórias de Usuários

**O que são Histórias de Usuário**

Uma História de Usuário precisa ser:
* Independente;

* Mensurável;

* Testável;

**O que é Example Mapping (Mapeamento de Exemplos)**
Técnica utilizada para identificar as coisas que estão ocultas na história de usuários, conceito dos 3 amigos:

* Cliente;

* Desenvolvedor;

* Testador

3 visões diferentes que devem trabalhar em conjunto.

Exemplo de uma história de usuário no *Example Mapping*.
![Exemplo de História](/Sprint_2/assets/dia_1/mapping.jpg)

## Dia 2:
No segundo dia vimos sobre o Swagger, que é uma descrição dos recursos que podem ser utilizados dentro de uma API, aprofundamento dos conhecimentos sobre APIs Rest.

### Testes Estáticos (Swagger)​​​​​​​

**APIs Rest**<br>
O usuário usa uma aplicação, um site, algo do gênero, e essa aplicação conversa com a API por meio de envio de requisições.

![Requisição](/Sprint_2/assets/dia_2/requisicao.jpg)

* Método: O que o usuário deseja fazer;

* URI: Caminho de acesso do que queremos acessar;

* Cabeçalho: Informações técnicas, como o token que representa a autenticação de cada usuário;

* Corpo: Métodos com a intenção de inserir ou alterar, qual objeto você quer adicionar.

**O que é o Swagger?** <br>
Documentação da API Rest, descrição dos recursos que podem ser utilizados dentro de uma API.

**Catálogo de APIs Governamentais**

Link para acesso: [Catálogo](https://www.gov.br/conecta/catalogo/)

**Site de APIs Públicas** 

Link para acesso: [Public APIs — Dev Resources](https://publicapis.dev)