## Dia 5:
No quinto dia vimos sobre a cobertura de testes em APIs REST, ela é medida por critérios como Path Coverage, que avalia o número de endpoints testados; Operator Coverage, que verifica os métodos HTTP cobertos (GET, POST, etc.); e Parameter Coverage, que analisa os parâmetros de cada método. Outras métricas incluem Parameter Value Coverage (valores de booleanos e enums testados), Content-Type Coverage (formatos suportados como JSON e XML), Operation Flow (fluxos de operações), Response Properties Body Coverage (propriedades da resposta) e Status Code Coverage (status HTTP verificados). Também vimos sobre quais testes são candidatos à automação com base em prioridades do cliente, riscos identificados e tarefas repetitivas. Por fim vimos o curso da Udemy *Aprenda Postman em 1 Hora - Iniciante*, que ensina a como usar o Postman, seus principais parâmetros, de uma forma simplificada para iniciantes.

### Cobertura de testes de APIs

**Como medir a Cobertura de Testes de API Rest**<br>
A abordagem de Martin Lopes trata especificamente sobre cobrir a interface da API Rest.

Existe uma forma de calcular a cobertura de testes, que se baseia nos critérios de **cobertura de entrada** (Input Coverage) e **cobertura de saída** (Output Coverage).

**Path Coverage (input)**

Verifica a cobertura da suíte de testes de acordo com os endpoints que a API possui. 

A análise é realizada pela quantidade de URI( URL + URN (Resource name)) que a API possui *(se for a mesma URI para métodos diferentes, considera-se apenas um)*.

*O ideal é realizar ao menos uma requisição para verificar cada endpoint.*

Podemos notar 13 endpoints diferentes:

![EndPoints](/Sprint_2/assets/dia_4/endpoints.jpg)

Suponha que a automação desta API tenha apenas 6 desses endpoint implementados:

* **6/13 = 0,46 -> 46%**

**46%** dos testes de path estão **cobertos** pela automação.

**Operator Coverage (input)**

Confere a cobertura de testes de todos os métodos existentes na API REST (GET, POST, PUT, DELETE…).

O swagger abaixo tem o total de 19 operações:

![Operações Swagger](/Sprint_2/assets/dia_4/endpoints2.jpg)

Então, deve-se verificar quais métodos da API foram cobertos pela automação de testes. Vamos supor que dezesseis métodos tiveram testes automatizados implementados.

*Quantidade de operações da API estão automatizados / quantidade total de operações da API REST.*

* **16/19 = 0,84 -> 84%**

**84%** dos testes de operações cobertos.

**Parameter Coverage (input)**

Verifica a cobertura de uma suíte de testes conforme os parâmetros existentes em cada método da API.

*Parâmetros método GET*

![Método GET](/Sprint_2/assets/dia_4/parametro_get.jpg)

*Parâmetros método POST*

![Método POST](/Sprint_2/assets/dia_4/parametro_post.jpg)

*Parâmetros método DELETE*

![Método DELETE](/Sprint_2/assets/dia_4/parametro_delete.jpg)

Para atingir 100% de cobertura de testes é necessário testar todos os parâmetros de entrada de cada operação pelo menos uma vez. 

*Quantidade total de parâmetros cobertos na suítes de testes / quantidade total de parâmetros nos métodos da API.*

* **5/5 = 1 -> 100%**

**Parameter Value Coverage (input)**

Confere a cobertura da suíte de testes de parâmetros booleano e enum nas operações (se existirem).

*Quantidade total de valores diferentes enviados / quantidade total de valores que podem assumir.*

Para atingir 100% de cobertura cada parâmetro booleano e enum deve assumir todos os valores possíveis.

**Content-Type Coverage (input e output)**

Se for demonstrado nas opções do content-type de envio application/json e um application/xml, então duas opções do parâmetros de envio deveriam ser cobertas.

*Opções de content-type no swagger*

![Opções de content-type no swagger](/Sprint_2/assets/dia_4/content_type.jpg)

*Quantidade total de content-type em cada operação cobertos pela suíte de testes / Quantidade total de content-type em todas as operações da API.*

POST e PUT possuem cada um 2 opções de content-type, logo a API possui um total de 4 content-type a serem cobertos. A automação cobriu apenas uma opção, no POST e uma opção, no PUT. Sendo assim:

* **2/4 = 0,5 -> 50%**

**Operation Flow (input)**

Mede um conjunto de testes de acordo com as sequências de operações que é executado.

Por exemplo:

* Fluxo1: Post-Get(id)

* Fluxo2: Post-Put

* Fluxo3: Post-Delete

* Fluxo4: Post-Get(Query)

Se é possível criar 4 tipos de fluxos, mas sua automação possui apenas um, então terás apenas 25% de cobertura.

* **1/4 = 0,25 -> 25%**

**Response Properties Body Coverage (Output)**

Mede os parâmetros no corpo da resposta, então deve ser verificado se todas as propriedades da resposta estão cobertas pelo teste.

*número total de todas as propriedades de todos os objetos que pode ser obtido na resposta da API / número de propriedades da resposta que os testes estão cobrindo*.

**Status Code Coverage (Output)**

Verifica quais status codes existentes em cada endpoint estão cobertos pelos testes.

![Status Code](/Sprint_2/assets/dia_4/status_code.jpg)

Suponha que a API tenha um total de 25 status code, e na automação da API apenas 15 status code foram cobertos.

* **15/25 = 0,6 -> 60%**

### Testes candidatos à automação

**Como selecionar os testes que são candidatos a automação:**

* Comunicação franca e honesta com o cliente, quais são as necessidades e prioridades do cliente.

* Elaborar lista de prioridades, priorizar testes.

* Identificar os riscos, que determinada parte da aplicação poderia ter riscos de algo dar errado, priorizar esses casos.

* Tarefas repetitivas, testes que são feitos em todas as Sprints, a automação torna essa parte menos trabalhosa.