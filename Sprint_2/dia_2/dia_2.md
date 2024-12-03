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

![Exemplo de Requisição](/Sprint_2/assets/dia_2/exemplo_requisicao.jpg)

**O que é o Swagger?** <br>
Documentação da API Rest, descrição dos recursos que podem ser utilizados dentro de uma API.

*Parâmetro Path*<br>
Sem as chaves.

Exemplos:
```bash
    GET /users/{id}
    GET /cars/{carId}/drivers/{driverId}
    GET /report.{format}
```

*Parâmetro Query* <br>
Após o ponto de interrogação (?).

Exemplos:
```bash
    GET /pets/findByStatus?status=available
    GET /notes?offset=100&limit=50
```

*Parâmetro Body* <br>
Informações que o usuário da API deve fornecer para que ela possa processar a requisição.

Exemplo:
```json
{ 
    "name": "Thiago", 
    "age": 18, 
    "email": "thiago@mail.com"
}
```

*Parâmetro Header*

Exemplo:
```bash
    GET /ping HTTP/1.1
    Host: example.com
    X-Request-ID: 77e1c83b-7bb0-437b-bc50-a7a58e5660ac
```

**Catálogo de APIs Governamentais**

![Catálogo de APIs Governamentais](/Sprint_2/assets/dia_2/catalogo_apis_governo.jpg)

Link para acesso: [Catálogo](https://www.gov.br/conecta/catalogo/)

**Site de APIs Públicas** 

Várias APIs de domínio público.

Link para acesso: [Public APIs — Dev Resources](https://publicapis.dev)