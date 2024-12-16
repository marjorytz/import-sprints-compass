## Dia 1-2
No dia 1 e 2 vimos o curso disponível na trilha da Udemy *Início Rápido em Testes e QA*, um curso que já tinhamos visto uma parte na Sprint 1, voltamos para ver a trilha que cobrem os temas de análise e planejamento de testes, conteúdos que irão auxíliar na realização do challenge proposto nessa Sprint.

### Refinando conhecimentos análise e planejamento de testes


### Conteúdo complementar: Gherkin

**Gherkin: Introduzindo seus conceitos e benefícios**

O teste automatizado, automatiza rotinas repetitivas de teste para que o testador não precise gastar tanto tempo fazendo todo o fluxo manualmente.

**O Gherkin**

O Gherkin é um dos elementos principais quando se trata de BDD em automação. Sua função é padronizar a forma de descrever especificações de cenários, baseado na regra de negócio.

**O padrão Gherkin**

No Gherkin existem *palavras-chave* a serem utilizadas para especificar a forma como cada passo interage com o sistema.

* **Dado (Given):** Espeficica uma pré condição, validação de uma condição antes de se prosseguir para os próximos passos.

* **Quando (When):** Utilizado quando será executada uma ação de que se espera uma reação vinda do sistema, será validada no próximo passo.

* **Então (Then):** Valida se o esperado aconteceu. Sempre segue um passo do tipo *Quando*, pois aqui é validada a reação da ação recebida.

* **E (And):** Caso seja necessário mais uma interação com o sistema para completar um fluxo, não necessariamente se trata de uma ação ou reação.

* **Mas (But):** Mesma funcionalidade do *And*, porém é normalmente utilizada após uma validação negativa depois do *Then*.

Exemplo:

**Dado** que “Fulano” possui uma conta no sistema; <br>
**E** ele acessa a página de login;<br>
**E** ele preenche suas credenciais válidas;<br>
**Quando** ele aciona a opção de realizar login;<br>
**Então** ele deve ser redirecionado para a página inicial logado.<br>

**Features do Gherkin**

O arquivo no formato *.feature* é o que contém os Gherkins. Em uma feature existem outras keywords, que descrevem características da funcionalidade.

* **Funcionalidade (Feature):** Serve para nomear a funcionalidade a ser testada nesta feature;

* **Contexto (Background):** Quando existem mais cenários em uma feature que possuem a mesma pré condição, essa pré condição pode ser definida dentro de um único contexto para ser executada sempre antes da execução de qualquer cenário da feature, reaproveitando o mesmo passo em vários cenários diferentes;

* **Cenário (Scenario):** ambém chamado de exemplo. Descreve o comportamento esperado (*Then*) dado as pré condições (*Given*) e ação (*When*) especificada.

**Arquivos Feature**

*Caso simples de Login:*

```feature
Funcionalidade: Login
    Como um usuário do sistema XPTO
    Fulano quer completar o Login
    Para que ele tenha acesso às funcionalidades de usuário logado

Cenário: Login Válido
    Dado que "Fulano" possui uma conta no sistema
    E ele acessa a página de login
    E ele preenche suas credenciais válidas
    Quando ele aciona a opção para logar
    Então ele deve ser redirecionado para a página inicial de usuário logado
```

*A função principal do Gherkin é ser fácil de entender para qualquer tipo de usuário, seja ele técnico ou não.*

* Quem ele é -> Usuário do sistema XPTO;

* O que ele quer fazer -> Completar o login;

* O porquê ele quer fazer -> Acessar funcionalidades restritas ao usuário logado.

Após a descrição da funcionalidade de forma geral, vêm os cenários de negócio. Caso exista um contexto (uma pré condição a ser verdadeira para todos os cenários dessa feature), ele é o primeiro step a vir dentro da feature.

```feature
Funcionalidade: Login
    Como um usuário do sistema XPTO
    Fulano quer completar o Login
    Para que ele tenha acesso às funcionalidades de usuário logado

Contexto:
    Dado que "Fulano" possui uma conta no sistema

Cenário: Login Válido
    E ele acessa a página de login
    E ele preenche suas credenciais válidas
    Quando ele aciona a opção para logar
    Então ele deve ser redirecionado para a página inicial de usuário logado
```

A partir daqui, podemos adicionar novos cenários nessa mesma feature, *uma vez que esteja dentro do mesmo contexto*, por exemplo:

```feature
Funcionalidade: Login
    Como um usuário do sistema XPTO
    Fulano quer completar o Login
    Para que ele tenha acesso às funcionalidades de usuário logado

Contexto:
    Dado que "Fulano" possui uma conta no sistema

Cenário: Login Válido
    E ele acessa a página de login
    E ele preenche suas credenciais válidas
    Quando ele aciona a opção para logar
    Então ele deve ser redirecionado para a página inicial de usuário logado

Cenário: Login com senha incorreta
    E ele acessa a página de login
    E ele preenche suas credenciais com senha incorreta
    Quando ele aciona a opção para logar
    Então uma mensagem de aviso de senha incorreta deve ser exibida
```

**Tags**

Os cenários de uma feature também podem ser separados por tags. As tags servem para organizar os cenários utilizando os critérios mais diversos possíveis, como por exemplo prioridade do teste, se é negativo ou positivo, etc.

Para isso, basta adicionar o parâmetro de tags na hora da execução dos testes:

*— tags @tag-desejada or @segunda-tag-desejada and not @tag-nao-desejada*

```feature
@login
Funcionalidade: Login
    Como um usuário do sistema XPTO
    Fulano quer completar o Login
    Para que ele tenha acesso às funcionalidades de usuário logado

Contexto:
    Dado que "Fulano" possui uma conta no sistema

@positivo
Cenário: Login Válido
    E ele acessa a página de login
    E ele preenche suas credenciais válidas
    Quando ele aciona a opção para logar
    Então ele deve ser redirecionado para a página inicial de usuário logado

@negativo
Cenário: Login com senha incorreta
    E ele acessa a página de login
    E ele preenche suas credenciais com senha incorreta
    Quando ele aciona a opção para logar
    Então uma mensagem de aviso de senha incorreta deve ser exibida
```