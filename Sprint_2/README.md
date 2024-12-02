# Arquivo README - Marjory

## Conteúdos vistos durante a Sprint 2:
Aqui estarão alguns resumos sobre os conteúdos vistos durante os 10 dias da Sprint 2.

## Dia 1:

### User Stories & Issues
Visualização dos materiais sobre Gerenciamento de projetos no Gitlab e leitura sobre DoR e Acceptance Criteria.

**Vídeo: Gerenciamento de Projetos de Software com Gitlab - Boards, Issues e Labels**

*Boards, Issues e Rótulos*

* Boards: Muito parecidas com a ferramenta trello, *To do, Doing e Review*. 

* Issues: Tarefas que criamos no nosso projeto. Descrição da Issue: Como? Quero e Para que?, a descrição pode ser cheia de detalhes, imagens, listas para o que fazer e o que puder inserir.

* Rótulos: Rótulos das tarefas, de que tipo é cada tarefa, por exemplo, rótulos de backend, frontend, desing, entre outros. Servem principalmente para filtrar tarefas.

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
*Interface de Programação de Aplicações* refere-se a serviços que são uma forma de **integrar sistemas** possibilitando benefícios como a segurança dos dados, facilidade no intercâmbio entre informações com diferentes linguagens de programação e a monetização de acessos.

*Vantagens ao usar APIs*
* Melhoria na Comunicação: Reforça e padroniza a maneira de comunicação dentro da empresa;

* Redução de Custos: Não necessta de muitas aplicações para se conectar com outros serviços;

* Volume de dados: Consegue acessar somente informações necessárias entre aplicações;

* Segurança: Permite que apenas informações específicas sejam acessadas pelos usuários;

* Controle de Acessos: Possibilita identificar todos os acessos da aplicação.

*REST vs RESTful*

* REST: *Representational State Transfer* é um estilo de arquitetura que define padrões que facilitam a comunicação entre sistemas via Web, permite que o cliente e o servidor sejam implementados independentemente, sem a necessidade que um tenha conhecimento da implementação do outro. Usa o protocolo HTTP e é baseado em contrato.

* RESTful: possui os mesmos princípios de REST. A diferença é que a API implementada precisa estar de acordo com todas regras e restrições definidas para a construção de APIs REST. Em resumo a API precisa ter um grau de maturidade alto para cumprir todos os critérios de uma API REST.

**Introdução ao HTTP**
HTTP ou *Hyper Text Transfer Protocol*, é um protocolo usado para obter recursos, como por exemplo documentos HTML que vemos e utilizamos diariamente na WEB e além disso servem também para intermediar a comunicação com API.

* Requests: São criadas pelo cliente;

* Responses: Retorno do servidor, acompanhadas de status code e informações solicitadas (json);

* HTTP e HTTPS: HTTP é um protocolo baseado em texto, HTTPS garente a segurança das informações através de chaves.

*Verbos HTTP e Status Code*

**Verbos HTTP**
![Verbos HTTP](/Sprint_2/assets/dia_1/status_code.jpg)
*Função de cada verbo*

**Famílias Status Code**
![Famílias Status Code](/Sprint_2/assets/dia_1/status_code.jpg)

### Análise de Requisitos de Software com Histórias de Usuários
Como criar as Histórias de Usuários.

**O que são Histórias de Usuário**
Descrição resumida do que você irá implementar para o seu cliente.

Uma História de Usuário precisa ser:
* Independente: Contém todas as informações necessárias sem necessidade de ser complementada por outra história;

* Mensurável: Podemos determinar o quanto de esforço terá que ser aplicado para sua conclusão;

* Testável: Possui critérios de aceitação e exemplos que validem esses critérios.

**O que é Example Mapping (Mapeamento de Exemplos)**

