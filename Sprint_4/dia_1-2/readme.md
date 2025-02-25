## Dia 1-2

### Curso: Testes Exploratórios - Udemy

#### **Seção 1: Introdução**

**Automatizado Vs Manual**

*Testes manuais* são mais lentos de serem executados, levam mais esforço e tempo para realizar todos os testes. Já os *Testes automatizados* tem uma grande vantagem em cima dos testes manuais, tendo mais esforço para serem realizados no início, porém ao decorrer do tempo eles começam a se padronizar e consumir menos que os manuais.

*Testes manuais* são bons para os primeiros testes a serem feitos dentro de uma API, por exemplo, mas durante a execução de novos testes acabam ficando mais demorados para serem feitos, já que a cada nova iteração seria preciso repassar em todas já feitas, nos *testes automatizados* o primeiro teste leva muito esforço, mas para os demais não, já que os anteriores serão testados automaticamente. 

*"Se os testes forem julgados pela quantidade de vezes que serão realizados, automação ganhará sempre. Se o julgamento for baseado na qualidade dos testes executados, os manuais levam alguma vantagem"*

**Roteiros Vs Exploratórios**

Testes de *Script* (Roteiros) são testes que seguem uma rota pré definida de execução, um exemplo real é o GPS que você apenas segue o roteiro que ele te dá, já os *Testes exploratórios*, significam realmente o que o nome diz, são explorações que você faz dentro de um código, uma API, algo do tipo, ao mesmo tempo que você clica em todas as funcionalidades, você já está ao mesmo tempo testando elas.

| Roteiros                                                                              | Exploratórios                                    |
|---------------------------------------------------------------------------------------|--------------------------------------------------|
| Executado seguindo um roteiro                                                         | Executado de acordo com o propósito definido     |
| Os passos são bem definidos                                                           | Apenas um direcionamento inicial                 |
| A fase de planejamento se dá na criação dos roteiros, não durante a execução do teste | O planejamento se dá durante a execução do teste |
| Leva o tempo necessário para executar todos os passos                                 | Possui um limite de tempo pré-determinado        |
| Previne erros                                                                         | Encontra erros                                   |
| Pode ser automatizado                                                                 | Não pode ser automatizado (ainda)                |
| Como resultado final, temos *"Sucesso"* ou *"Falha"*                                  | Como resultado, temos: *"Sucesso"* ou *"Falha"*, dúvidas e observações realizadas, mais entendimento e ideias para outras execuções                                                                 |

**Automação é nossa amiga**

Execuções automatizadas e manuais andam juntas, uma pode ajudar a outra em diferentes aspectos. A automação é usada para tarefas repetitivas e que custam muito tempo se forem feitas manualmente, pode-se usar uma automação para chegar em um certo local, para depois realizar testes manuais.

Feito um teste exploratório -> Achou algo que pode ser otimizado -> Cria uma automação para esse ponto -> Garantia que não terá mais problemas nesse ponto

*"Use automação para as atividades que o computador é bom (Tarefas repetitívas) e use humanos para o que nós somos bons (ver, pensar e lidar com o inesperado)"*

**Gerenciamento de massa de dados**

O que é um teste?

Basicamente:<br>
Entrada + Ação = Resultado

A *Entrada* e a *Ação* dependem do **Ambiente**, nem sempre a mesma entrada e a mesma ação darão o mesmo resultado, dependem de como a aplicação está.

Esse resultado é dividido em duas partes:
* **Resultado Esperado:** o que se espera desse teste que vai ser feito.

* **Resultado Obtido:** o que realmente foi retornado do teste.

**Quando parar?**

**1. Deadlines:** quando o prazo acabar, o que foi feito está feito.

**2. Fim dos Recursos:** esgotamento dos recursos disponíveis.

**3. Cobertura de testes atingir a meta:** meta de testes que foi estabelecida é batida.

**4. Taxa de erros reduzir até um determinado patamar:** erros começam a diminuir, assim sendo possível fazer a entraga para o cliente.

**5. Alpha / Beta / RC:** testes são feitos em etapas.

Existem 3 pilares no desenvolvimento: Tempo, Qualidade e Dinheiro.

Os projetos normalmente precisam sacrificar um desses pilares, quase impossível ter os 3 juntos.

Se você escolher uma aplicação barata e boa você estará sacrificando o tempo de desenvolvimento, será lento.

Se for escolhido uma aplicação barata e rápida, a qualidade será comprometida.

Por fim, se a aplicação for rápida e boa, ela provavelmente será cara.

***Foque na qualidade***

**Planejamento de testes**

* Planeje antecipadamente
    * Caso de teste
    * O que, como, por que?

* Crie sessões com tempo pré-determinado

* Evite distrações

**Como** um usuário / perfil / papel <br>
**Eu quero** fazer uma determinada ação <br>
**Para** atingir algum objetivo qualquer

**Explorar** uma funcionalidade / componente / módulo <br>
**Com** alguma estratégia / recurso / condição <br>
**Para descobrir** alguma determinada informação

**Fluxo de um Teste Exploratório**

Idéia -> Cenários a serem testados -> Execução desses cenários (explorações) -> Relatório

De tudo isso podem aparecer erros, novas ideias que recomeçarão o ciclo, observações, dúvidas, entre outros.

#### **Seção 2: Estratégias iniciais**

**Baseado em Cenários**

Uma vez que se tem um caso de uso, se pode entender o fluxo dele e a partir daí se faz algumas variações.

* Adicionar Passos;

* Remover Passos;
* Alterar Passos;
* Repetir Passos;
* Substituir Passos;
* Executar igual, mas diferente.

**Baseado em Feedback**

Não te traz novos cenários, mas sim onde você pode buscar esses novos cenários.

* Densidade de erros reportados;

* Priorização do especialista;
* Criticidade de cenários;
* Cobertura.

**Baseado em Técnicas**

O universo de possibilidades é infinito e você nunca vai conseguir testar tudo, porém existe um conjunto de técnicas que nos ajuda a reduzir essa quantidade infinita de possibilidades para um subconjunto menor e baseado na técnica ela vai tentar ajudar a mapear massas que atendam a um grupo mais de dados.

*"Testar é selecionar um conjunto finito de cenários que representem um conjunto infinito de possibilidades"*

**Técnica: Classe de Equivalência**

Tenta mapear um conjunto infinito de possibilidades em um subconjunto finito para poder testá-los.

As regras de negócio fazem com que essas possibilidades se dividam em grupos, sendo assim mais fáceis de serem testadas.

As classes de equivalência vão se adaptar com a regra que está sendo aplicada, por exemplo, o país é dividido em 26 estados, desses estados pode se eleger um representante de cada estado para os testes.

**Técnica: Valor Limite**

Complementa a Classe de Equivalência, pega os limites das divisões de um conjunto. 

**Técnica: Transição de Estados**

A funcionalidade ou o módulo que você irá testar pode ser mapeada em uma máquina como se fosse uma máquina de estados. O sistema deve ter um número finito de estados e ações.

**Tabela de Decisão**

Tabela com os cenários possíveis baseadas nas regras.

**Exemplo:**

| Variáveis / Cenários | 1 | 2 | 3 | 4 |
|----------------------|---|---|---|---|
| Usuário Válido?      | V | V | F | F |
| Senha Correta?       | V | F | V | F |
| **Resultados:**                     |
| Login com Sucesso   | X |   |   |   |
| Falha no Login      |   | X | X | X |

**Array Ortogonal**

Tenta reduzir um conjunto maior em um conjunto menor, pensando na tabela de decisão.

#### **Seção 3: Personas**

Persona é uma ferramente que vai te ajudar a conscientemente adotar hábitos e pensamentos de outras pessoas. É uma forma de tentar agrupar essa população mundial em pequenos grupos.

Como criar uma persona:
* Dar um nome de fácil relação com o perfil;

* Criar um breve background;

* Levantar um conjunto de características;

* Anexar uma fotografia (ajuda a fixar melhor);

* Mapear os hábitos e necessidades da persona e como ela poderia interagir com o sistema.

#### **Seção 4: Soap Opera Scenarios**

**Soap Opera Testing**

*"Assim como novelas, esses testes são exagerados em termos de atividades, e condensados em termos de tempo"*

O Soap Opera tenta agrupar vários objetivos em um cenário apenas, assim conseguindo ver o relacionamento entre esses cenários.

* Testes devem ser engraçados e agressivos;

* Escreva cenários improváveis, mas possíveis;

* Escreva cenários exagerados e condensados;

* Possui fase de design e execução separadas.

#### **Seção 5: Turismo**

**Tours**

*"Testes exploratórios sem uma boa estratégia é como um turista vagando pela cidade atrás de boas atrações. As técnicas são baseadas no conceito de Tours, generalizando procura-se aconselhar testadores de forma de se explorar uma aplicação da mesma forma que um guia turístico cria roteiros para os turistas conhecerem as principais atrações de uma cidade"*

#### **Seção 6: Outras Estratégias**

**Shoe Test**

Espancar o teclado com um sapato. Algumas aplicações tem um comportamento estranho quando se aperta muitas teclas de uma vez.

**Null, Zero, Vazio**

Testar todos os campos com Null, zero, vazio, espaço, coisas do tipo.

**Get one, Take one**

Abrir duas instâncias, testar de um lado e testar simultaneamente do outro. Para testar quando, por exemplo, dois usuários estão acessando no mesmo momento.

**Bookmark**

Em aplicações web tem o link com a URL da aplicação, essa URL muda conforme você navega na aplicação. O bookmark seria o ato de armazenar informações dessas URLs.

**Sabotagem**

Entender o funcionamento da aplicação e quais são a suas dependências e tentar retirá-las e ver como a aplicação vai se comportar.

**Ferramentas do Desenvolvedor**

Ferramentas de desenvolvedor (inspecionar a página em outras palavras) que os browsers dão para as pessoas.

**Requisições**

Interações com a aplicação que serão enviadas para o backend dessa aplicação, o backend irá processar e irá retornar com uma resposta.

**Responsividade e Acessibilidade**

Para uma aplicação ter um layout responsivo, quer dizer que independente da resolução da tela, do tamanho que tenho disponível, os elementos dessa tela vão se adequar.

**Segurança**

Como se consegue proteger a aplicação de ataques?

Devemos verificar todos os possíveis ataques que existem, na aplicação, para conseguir evita-los.

**Banco de Dados**

Olhando a aplicação e vendo como que os itens estão se relacionando, é possível que você possa inferir uma estrutura de banco de dados.