# Dia 1
Vamos iniciar um projeto de testes de performance com K6 e Serverest, configuração de pastas do projeto, controle de massas de dados, Services e muito mais.

## Iniciando projeto base com K6 e Serverest
Estruturação da base do projeto, todas as pastas e pra que cada uma irá servir.

### Vídeos assistidos do Sharepoint
* 01 Projeto base;

* 02 Estruturando o projeto base;

* 03 Massas de dados estáticas.

### Atividade 
Agora que entendeu o funcionamento das massas estáticas, procure criar geração de massas dinâmicas com o faker.
1. Dentro da pasta data/ crie uma nova pasta com o nome dynamic.
2. Dentro da pasta dynamic, crie arquivo e implemente a geração de massas de dados para usuários utilizando o faker.
3. Crie um novo script de teste e utilize a geração de massas dinâmicas

# Dia 2
Vamos entender sobre o ciclo de vida dos testes e o funcionamento  das funções Setup() & Teardown().

## Ciclo de vida dos testes com Setup e Teardown
No momento dos testes, é importante seguir um ciclo de vida que garanta a qualidade e a eficiência do processo. O ciclo de vida dos testes é composto por diferentes fases, que vão desde o planejamento até a execução e o encerramento dos testes. Cada fase tem seus próprios objetivos, atividades e entregáveis, que devem ser alinhados com as necessidades e expectativas de quem vai usar ou se beneficiar do produto. Vamos entender o funcionamento do ciclo de vida de testes com k6.

### Vídeos assistidos do Sharepoint
* 04 Ciclo de vida dos testes;

* 05 Setup e Teardown na prática.

# Dia 3
## Camada de serviços com K6
### Services
A camada de serviços do projeto com K6 é responsável por centralizar os verbos e demais métodos aceitos pela API. Essa centralização dos serviços nos ajuda a manter a consistência e a legibilidade do código, além de possibilitar a utilziação dos métodos em todos os outros scripts do projeto.

### Vídeos assistidos do Sharepoint
* 06 Configurando baseService;

* 07 Configurando baseRest.

### Atividade 
Agora que já entendeu como criar a camada de serviços do projeto com K6, realize esta atividade em 2 etapas:
* Implemente os demais métodos como GET, DELETE... e outros verbos aceitos pela API da ServeRest (consulte a documentação para entender os demais verbos).
* Para validar que tudo está funcionando, crie novos scripts de teste utilizando os novos serviços criados.

# Dia 4
## Centralizando as validações com BaseChecks
### Validações com Checks
Os Checks do K6 são ótimos para verifica asserções relacionadas às requisições e respostas HTTP, como status code,  tempo de resposta, tamanho do corpo da requisição etc.

### Vídeos assistidos do Sharepoint
* 08 Configurando baseChecks;

* 09 Configurando baseTest.

### Atividade 
Agora que você já sabe como usar os checks do K6 para validar as requisições e respostas HTTP, busque implementar mais checks para aprimorar o seu projeto.

Nesta atividade, você deve implementar ao menos quatro checks diferentes, usando a função check() do K6 e passando um objeto com as condições booleanas que você quer verificar. Alguns exemeplos de checks que você pode fazer:
* Verificar se o tamanho da resposta é igual ou menor que um valor esperado;

* Verificar se o tempo de resposta é igual ou menor que um limite definido.

Para manter a consistência e legibilidade do código, é muito importante que você siga o padrão de escrita do projeto. Você pode nomear os métodos de acordo com o que eles fazem, usando nomes claros e descritivos, como por exemplo:
* checkResponseSize

* checkResponseTime

# Dia 5
## Constants e Environment

### Vídeos assistidos do Sharepoint

* 10 Configurando constants;

* 11 Environments.

### Atividade
Com base nos conhecimentos adquiridos até aqui, crie novas thresholds, stages etc.. no seu arquivo environment.js, utilize de sua criatividade para criar essas validações de métricas e stages, visando atender os diferentes tipos de script como load, stress, smoke, etc...