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

## Dia 3:
No terceiro dia iremos ver sobre Validações e Boas práticas para testes de APIs, os conteúdos desse dia falam basicamente que testar APIs envolve validar métodos HTTP como GET, POST, PUT, PATCH e DELETE. As boas práticas incluem compreender o projeto, estudar a documentação, validar funcionalidades e verificar a segurança. Testes funcionais, focados na perspectiva do usuário, avaliam entradas, processamento e respostas, verificando o cumprimento de regras de negócio, como permissões específicas. Erros no back-end podem ser classificados por gravidade, prioridade e risco, e frequentemente surgem de documentação falha ou massa de dados inadequada, sendo essencial descrever suas características para rápida resolução.

### Validações e Boas práticas para testes de APIs

**Quais validações realizar em uma API**

* GET: Obter dados e informações do servidor;

* POST: Enviar ou criar dados no servidor;

* PUT: Atualizar dados completamente;

* PATCH: Atualizar dados parcialmente;

* DELETE: Excluir dados do servidor.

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

### Tipos de erros (Back-End)

* Gravidade: Grau do dano em que o bug pode causar;

* Prioridade: O quão rápido ou o quão perfeitamente o bug é erradicado;

* Risco: Qualquer evento improvável ou incerto com qualquer impacto positivo ou negativo.

Quando qualquer erro for identificado, se deve descrever sua *Gravidade*, *Prioridade* e *Risco*.

* Causado por documentação: Documentação mal escrita, requisitos que geram dúvidas, entre outros.

* Causado por massa de dados: Usado para validar e avaliar a aceitabilidade dos limites operacionais.

## Dia 4:
No quarto dia vimos sobre o Planejamento de Testes, principalmente sobre o Plano de Teste. O Plano de Teste é um documento que orienta as atividades do processo de testes, definindo objetivos, motivos, cronogramas, responsáveis e recursos necessários. Ele ajuda a alinhar as ações da equipe de testes e a comunicar a estratégia para stakeholders externos. Um plano de teste inclui informações como nome do projeto, resumo, funcionalidades a serem testadas, local e recursos necessários, critérios, riscos, cronograma e como os resultados serão divulgados. 

### Planejamento de testes

**O que é Plano de Teste** <br>
Documento feito para explicitar algumas atividades do processo de testes. Não tem a execução do teste.

Podem haver vários tipos de testes.

Segue a base de:
* O que?

* Por que?

* Quando?

* Quem?

* Onde?

* Quando?

**Por que criar um Plano de Teste** <br>
Porque o plano de teste vai orientar as ações das pessoas envolvidas no teste. Representa um livro de regras que tem que ser seguido.

O plano também pode ajudar as pessoas que estão fora da equipe de testes à entender como os testes serão feitos e como as coisas acontecem.

**Sugestão de Conteúdo de Plano de Teste**
1. Nome do projeto;

2. Resumo;

3. Pessoas envolvidas;

4. Funcionalidades ou Módulos a serem testados;

5. Local dos testes;

6. Recursos encessários;

7. Critérios usados;

8. Riscos;

9. Cronograma;

10. Como os resultados do teste serão divulgados.

## Dia 5:
No quinto dia vimos sobre a cobertura de testes em APIs REST, ela é medida por critérios como Path Coverage, que avalia o número de endpoints testados; Operator Coverage, que verifica os métodos HTTP cobertos (GET, POST, etc.); e Parameter Coverage, que analisa os parâmetros de cada método. Outras métricas incluem Parameter Value Coverage (valores de booleanos e enums testados), Content-Type Coverage (formatos suportados como JSON e XML), Operation Flow (fluxos de operações), Response Properties Body Coverage (propriedades da resposta) e Status Code Coverage (status HTTP verificados). Também vimos sobre quais testes são candidatos à automação com base em prioridades do cliente, riscos identificados e tarefas repetitivas. Por fim vimos o curso da Udemy *Aprenda Postman em 1 Hora - Iniciante*, que ensina a como usar o Postman, seus principais parâmetros, de uma forma simplificada para iniciantes.

### Cobertura de testes de APIs

**Como medir a Cobertura de Testes de API Rest**<br>
A abordagem de Martin Lopes trata especificamente sobre cobrir a interface da API Rest.

Existe uma forma de calcular a cobertura de testes, que se baseia nos critérios de **cobertura de entrada** (Input Coverage) e **cobertura de saída** (Output Coverage).

**Path Coverage (input)**

Verifica a cobertura da suíte de testes de acordo com os endpoints que a API possui. 

**Operator Coverage (input)**

Confere a cobertura de testes de todos os métodos existentes na API REST (GET, POST, PUT, DELETE…).

**Parameter Coverage (input)**

Verifica a cobertura de uma suíte de testes conforme os parâmetros existentes em cada método da API.

**Content-Type Coverage (input e output)**

Se for demonstrado nas opções do content-type de envio application/json e um application/xml, então duas opções do parâmetros de envio deveriam ser cobertas.

**Operation Flow (input)**

Mede um conjunto de testes de acordo com as sequências de operações que é executado.

**Status Code Coverage (Output)**

Verifica quais status codes existentes em cada endpoint estão cobertos pelos testes.

### Testes candidatos à automação

**Como selecionar os testes que são candidatos a automação:**

* Comunicação franca e honesta com o cliente, quais são as necessidades e prioridades do cliente.

* Elaborar lista de prioridades, priorizar testes.

* Identificar os riscos, que determinada parte da aplicação poderia ter riscos de algo dar errado, priorizar esses casos.

* Tarefas repetitivas, testes que são feitos em todas as Sprints, a automação torna essa parte menos trabalhosa.

## Dia 6:
No sexto dia vimos sobre atividades de análise de testes, que falou basicamente sobre a responsabilidade de um QA (Quality Assurance), que é garantir a qualidade do processo de desenvolvimento de software, analisando de forma ampla as etapas do projeto. Também vimos sobre a priorização de testes, o objetivo é definir quais os fluxos prioritários do sistema, foram dados exemplos como: E-commerce da Natura, seus fluxos essenciais envolvem cadastro, login, adição ao carrinho, entre outros fluxos que envolvem o processo de realização de compras. Por fim uma atividade foi realizada para fixar nossos conhecimentos sobre fluxos de testes.

### Introdução às atividades de análise de teste

**Como ser um Analista QA de Sucesso! - Vídeo**

*QA = Quality Assurance*<br>
Ele é responsável por garantir o a qualidade do processo de desenvolvimento do software.

Esse profissional precisa de:

* Domínio de Arquitetura do Projeto;

* Planejar a estratégia de testes;

* Executar testes funcionais;

* Analise de prós e contras dos planos de testes;

* Analise e revisão de códigos;

* Catalogar, periciar e documentar evidências;

* Configurar e criar processor;

* Conhecimentos técnicos da infra estrutura;

* Analise e documentação, questões e feedbacks.

*QC = Quality Control*<br>
Esses analista controla a qualidade do software. Identifica defeitos e pode corrigi-los.

Para se tornar um Analista de sucesso é necessário conhecimentos sobre:

* *Test Driven Development (TDD);*

* *Behavior Driven Development (BDD);*

* *Domain Driven Development (DDD);*

Saber validar testes exploratórios e de regressão vão fazer parte da vida do analista.

Não esqueça:

* QA = Analisa o processo.

* Tester = Analisa o produto.

### Priorização em diferentes aplicações

Priorizações de testes em diferentes aplicações, como cada fluxo de teste funciona, quais as tarefas mais importantes a serem feitas para serem priorizadas.

* *Qual é o principal objetivo da minha aplicação?*

* *Por que determinar os fluxos prioritários?*

* *Qual é o principal objetivo de um E-commerce de varejo?*

* *O fluxo que eu estou abordando bloqueia ou dificulta muito a realização do objetivo principal daquela aplicação?*

## Dia 7:
No sétimo dia vimos sobre a Análise HTTP e API REST, onde foi falado basicamente sobre a API Usuários disponibilizada, explicando suas principais funcionalidades, também vimos sobre a criação de mapas mentais utilizando a plataforma XMind, a cooleração de ideias, quais os melhores tópicos para se utilizar no seu Mapa mental, vimos um cuso na Udemy aprofundando esses assuntos, também foi passada uma atividade que está mais detalhada no [readme.md](/Sprint_2/dia_7/readme.md) do sétimo dia da Sprint 2.

### Análise HTTP e API REST

Explicações sobre a API Usuários disponibilizada para manipulação no postman, o que cada requisição executa.

### Mapa metal

Diagramas estruturados e simplificados de um determinado conceito ou ideia, formas gráficas para uma apresentação mais resumida.

**1. Mapa Mental:**

![Mapa mental 1](/Sprint_2/assets/dia_7/mapa_mental_pt1.jpeg)


**2. Mapa Mental:**

![Mapa mental 2](/Sprint_2/assets/dia_7/mapa_mental_pt2.jpeg)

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
