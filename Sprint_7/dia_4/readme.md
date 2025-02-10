# Dia 4
Os Checks do K6 são ótimos para verifica asserções relacionadas às requisições e respostas HTTP, como status code,  tempo de resposta, tamanho do corpo da requisição etc.

## Centralizando as validações com BaseChecks

### Atividade 
Agora que você já sabe como usar os checks do K6 para validar as requisições e respostas HTTP, busque implementar mais checks para aprimorar o seu projeto.

Nesta atividade, você deve implementar ao menos quatro checks diferentes, usando a função check() do K6 e passando um objeto com as condições booleanas que você quer verificar. Alguns exemeplos de checks que você pode fazer:
* Verificar se o tamanho da resposta é igual ou menor que um valor esperado;
* Verificar se o tempo de resposta é igual ou menor que um limite definido.

Para manter a consistência e legibilidade do código, é muito importante que você siga o padrão de escrita do projeto. Você pode nomear os métodos de acordo com o que eles fazem, usando nomes claros e descritivos, como por exemplo:
* checkResponseSize
* checkResponseTime