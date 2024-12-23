## Dia 4:

### Gestão de Issues

#### Estratégia de Teste

**Tipos de Issues**

**Melhoria:** É quando um determinado requisito é identificado no sistema que ainda não está implementado mas pode ser implementado para gerar um benefício ao cliente.

**Bug:** É quando uma determinada funcionalidade do sistema não está funcionando como foi definido pelo cliente.

**Status de execução de um caso de teste:**

* *Aberto:* Caso de teste criado que ainda não foi executado;

* *Em execução:* Está sendo executado (testado);

* *Passou:* Foi executado e está sem bugs, abertos vinculados ao fluxo;

* *Falhou:* Foi executado sendo encontrado bugs no fluxo (Todo status de falha deverá estar vinculado ao bug criado durante a execução);

* *Bloqueado:* Alguma ação externa está bloqueando a execução do fluxo;

* *Cancelado:* Não será executado, geralmente ocorre quando a funcionalidade foi retirada do escopo do projeto.

#### Report de Teste

**Tipos de Jira: Bug ou Issue de aceitação**

Quando estamos homologando o sistema criamos bugs para os problemas localizados durante a homologação. Durante a etapa de aceite o cliente vai abrir também solicitações do tipo bug para verificação. Podemos ativar no jira para essas solicitações do cliente o tipo issue de aceitação, assim fica mais fácil a rastreabilidade do que foi aberto pela equipe interna Compass ou cliente.

**Como identificar uma solicitação do cliente**

**O problema encontrado é um bug ou uma melhoria?**

Para responder a esse questionamento, lembre-se sempre que a melhoria deve ser sugerida para proporcionar algum benefício no software, enquanto o erro impactará na obtenção de um resultado diferente do esperado. Uma melhoria deverá ser avaliada pela gestão do projeto para verificação se será ou não implementada nessa etapa.

**Classificar o Bug**

Os bugs podem ocorrer devido a vários motivos e devemos localizar a causa raiz.

* **DEV:** O bug pode ter ocorrido devido a uma falha no desenvolvimento da demanda.

* **ANÁLISE:** Especificações funcionais e técnicas elaboradas erroneamente ou que não suprem a necessidade do cliente.

* **MASSA:** Inconsistência nos dados utilizados para testes.

* **AMBIENTE:** Falha no ambiente que está sendo utilizado para testes. Nesse caso pode ser necessário entrar em contato com a fornecedora do produto ou administrador do sistema. 

#### Processo de Gestão de Defeitos

![Erro, Defeito e Falha](/Sprint_3/assets/dia_4/erro_defeito_falha.jpg)

* **Erro (engano):** ação humana que produz resultados incorretos, como por exemplo, a implementação errada de um algoritmo;

* **Defeito (bug):** falha em um sistema que pode ocasionar uma anomalia ao tentar desempenhar sua devida função. Por exemplo, omissão de informações e cálculos incorretos;

* **Falha:** ação inesperada no software. Por exemplo, o sistema apresenta resultados diferentes do planejado.

#### Atividade Realizada

[Atividade dia 4](/Sprint_3/dia_4/atividade.md)
