## Dia 1-2

### Vídeo - Conceitos de Performance

### **Requisitos não Funcionais**

#### **O que é requisito não funcional?**
* Não interferem diretamente no desenvolvimento do sistema;

* Pode impactar em atender o propósito da aplicação;

* São requisitos relacionados ao uso da aplicação.

#### **Importante lembrar:**

**Requisito Funcional: O que?**
* Regras de Negócio;

* Definição dos fluxos da aplicação;

* O que o sistema deve fazer.

**Requisito não Funcional: Como?**
* Comportamento da aplicação.

#### **Qual a importância?**
* Prevenção de problemas;

* Direcionamento para Desenvolvimento:
    * Guiar arquitetura para atender necessidades dos clientes.

* Visibilidade do Impacto no negócio:
    * Janelas de processamento;

    * Visão sistemica da funcionalidade.

* Evitar:
    * Retrabalhos;

    * Restruturação na arquitetura da aplicação;

### **Testes de Performance**

#### **O que é?**
* Teste não Funcional;

* Base:
    * Quantidade de Usuários Simultâneos;

#### **Experimentações**
* Eliminar obstáculos de desempenho;

* Entender melhores configurações;

* Entender necessidades de hardware para atender os requisitos de performance.

#### **Princípios**
* Alinhar as expectativas de todos os envolvidos:
    * Objetivo;

    * Contexto;

    * Riscos;

    * Escopo;

    * Critérios de Aceite.

* Reprodutiveis:
    * Massa de dados.

#### **Tipos de Teste de Performance**
* **Carga ou Volume:** Analisar a aplicação quando o sistema é submetido a aumento de carga;

* **Capacidade:** Avaliar e descobrir o limite da aplicação;

* **Escalabilidade:** Avaliar a capacidade do sistema se expandir;

* **Stress:** Avaliar o comportamento da aplicação com cargas próximas/superiores ao limite;

* **Pico:** Avaliar o comportamento da aplicação após rajadas repentinas;

* **Resistência:** Avaliar o comportamento da aplicação com maior volume em períodos mais longos;

* **Concorrência:** Avaliar impactos na aplicação em execuções simultâneas;

#### **Quais métricas utilizar?**
* Tempo de resposta:
    * Unidade de tempo;

    * Média do tempo da resposta;

    * Percentuais;

    * Mínimo e Máximo.

* Throughput:
    * Quantidade de registro em uma *Unidade de Tempo*;

    * Transações por segundo: TPS;

    * Diferença - Threads x Throughput: Tempo resposta 500 ms -> 1 Thread -> 2 TPS;

* Latência:
    * Atraso (tempo) que uma solicitação leva para ser transferida de um ponto para outro.

#### **Falhas comuns**
* Resposta lenta sob todos os níveis de carga:
    * Implementação;

    * Modelagem;

    * Latência.

* Resposta lenta sob níveis de carga moderada a pesada:
    * Itens acima;

    * Recursos de Hardware.

* Resposta degradada ao longo do tempo:
    * Vazamento de memória;

    * Fragmentação de disco;

    * Aumento de carga de rede ao longo do tempo;

    * Gravação em disco.

* Tratamento inadequado de erros sob carga pesada ou acima do limite:
    * Divergências de configurações;

    * Timeout;

    * Funcional.

### **Skills**

#### **Hard Skills:**
* Conceitos de Banco de Dados;

* Conceitos de Performance e Teste de Performance;

* Aprofundar na arquitetura da aplicação;

* Analisar métricas para construção de relatório;

* Conhecer alguma linguagem para aplicar no script;

* Monitoramento.

#### **Soft Skills:**
* Comunicação;

* Flexibilidade;

* Resistência;

* Cooperação.

### **Processos de Teste de Performance**
* Maior desafios/dúvidas:
    * Como encontrar as métricas? -> Mapear padrões de acordo com o perfil da aplicação;

    * Entender com análise de Dados -> Métricas coletadas em PRD.

* Sugestões de Implementação:
    * Pré-Requisitos: Priorizar, Definir métricas, Ambiente, Ferramentas;

    * Estrutura: Pensar em performance desde o início, Entendimento de demanda, Criação de Scripts, Execução do Teste, Análise dos insumos coletados no Teste.

---

### Vídeo - Por que eu deveria testar a performance da minha API?

#### **Quando deveria testar performance?**
* Alteração/Melhoria em APIs que já trabalha com volume;

* Nova API desenvolvida com projeção de volume;

* Processamentos com volume que:
    * Possuem grade de fechamento;

    * Janelas específicas;

    * Possuem Prazo de Expiração.

* Concorrência:
    * Muitos usuários simultâneos;

    * Muitos Requests.

* Previsão de aumento de acesso;

* Garantir se auto scaling está funcionando como esperado;

* Levar em consideração:
    * Criticidade;

    * Riscos;

    * Contexto.

#### **Por que teria problemas em negligenciar requisitos de performance?**
* Falta de Direcionamento para o Desenvolvimento:
    * Implementações Erradas;

    * Modelagem de Banco de Dados;

    * Decisões erradas de Infra-Estrutura.

* Falta de visibilidade do impacto do negócio:
    * Janelas de Processamento;

    * Riscos de perdas clientes/receita.

#### **Por que eu deveria testar a performance da minha API?**
* Prevenção de problemas;

* Direcionamento da melhor arquitetura para atender as necessidades de negócio;

* Evitar retrabalhos;

* Zelar pela reputação da aplicação;

* Não causar danos aos clientes/usuários;

* Garantir responsabilidade legal.

---

### Curso - JMeter - Testes de performance (Seção 10)

### **Seção 10 - Conceitos de Testes de Performance**

Teste onde submetemos aplicações a cargas e condições específicas por tempo determinado a fim de observar e avaliar os diferentes comportamentos que essas condições e cargas vão proporcionar.

#### **Protocolo HTTP**
HTTP é um protocolo baseado em *streams* de texto. Muito resumidamente, o cliente abre um scoket para falar com o servidor e, nesse socket, envia requisições (*requests*), as quais o servidor responderá com respostar (*responses*).

#### **Status Code**
É uma lista de códigos de status de resposta HTTP, os códigos de status são emitidos por um servidor em resposta à solicitação de um cliente feita ao servidor, o primeiro dígito do código de status especifica uma das cinco classes padrão de respostas.

#### **Categorias**
Dentro de cada categoria há subdivisões que significam coisas diferentes.

* 1xx Resposta informativa - A solicitação foi recebida, continuando o processo;

* 2xx Sucesso - A solicitação foi recebida, compreendida e aceita com êxito;

* 3xx Redirecionamento - É necessário executar outras ações para concluir a solicitação;

* 4xx Erro no client - A solicitação contém sintaxe incorreta ou não pode ser atendida;

* 5xx Erro no server - O servidor falhou ao atender uma solicitação aparentemente válida.

#### **Modelos de Testes de Performance**

**Teste de carga (Load test)**
* A aplicação é submetida a uma determinada carga e tem seu comportamente observado;

* A carga submetida deve ser a carga esperada em produção.

**Teste de estresse (Stress test)**
* Exercitar o sistema sob condições hostis ao seu funcionamento, volume excessivo de dados, restrições de hardware ou software, sob ataques de segurança.

**Teste de pico (Peak test)**
* A mesma definição de Teste de carga no entanto é realizado onde a aplicação está passando por um momento de pico, Black Friday por exemplo.

**Testes de continuidade (Soak test)**
* Visa usar uma carga próxima à esperada em produção, mantendo essa carga por um longo período de tempo, semanas por exemplo;

* Usado para identificar falhas como memory leak resultante de uma garbage collector mau configurada, ou restrição de banda do provedor.

#### **Ambiente, volume e cenários**

**Ambiente**
* O ambiente deve ser o mais próximo do ambiente de produção possível. Se não for o caso, pode-se aplicar um cálculo de escala;

* **Horizontalmente (adicionando novas máquinas):** Seu ambiente de produção tem vinte máquinas por exemplo, você pode simular um micro ambiente de produção com duas máquinas de "imaginar" que seu teste vai escalar algo em torno de seis a oito vezes;

* **Verticalmente (adicionando recursos como memória e CPU):** Você pode simular um ambiente parecido com o de performance mas com a infraestrutura mais básica;

* Caso tenha a oportunidade de executar uma ferramenta de acompanhamento da performance em produção, como New Relic, use-a para atender qual é a relação entre a performance de produção e do seu ambiente emulado.

**Volumetria**
* Planejar um volume de dados o que se espera da aplicação, considerando o dia do release, seis meses depois do release, um ano depois do release e dois anos depois do release;

* **Exemplo:** Se estivermos pensando em uma loja virtual temos que prever qual é o número de lojas, quantos produtos, quantos usuários, quantas peças de cada produto, quantas vendas, etc, para cada um dos nossos marcos de teste.

**Cenários**
* Elaborar os cenários pensando em situações semelhantes às reais;

* Os cenários em geral devem estar aderentes aos requisitos da aplicação, mas também visando a qualidade refletida ao usuário final;

* Também podem ser considerados cenários relacionados a otimização da infraestrutura em nuvem, visando diminuir custos.

#### **Indicadores**

**Indicadores orientados a serviço**
* Percebidos pelo usuário final, indicam quão bem a aplicação provê seus serviços para seu usuário final.

* **Disponibilidade:**
    * Capacidade da aplicação manter-se operando sobre a carga durante um período x de tempo.

* **Tempo de resposta:**
    * Tempo que a aplicação leva para dar um feedback ao usuário.

**Indicadores orientados a eficiência**
Percepção interna, indicam quão bem a aplicação usa os recursos internos.

* **Vazão (Throughput):**
    * Quantidade de dados processados em um determinado espaço de tempo.

* **Utilização de recursos:**
    * Otimização de infraestrutura e custos de escalabilidade vertical e horizontal.

#### **Terminologias**

**Baseline**
* A criação de uma linha de base é o processo de execução de um conjunto de testes para capturar dados de métricas de desempenho.

* O objetivo é avaliar a eficácia das alterações subsequentes de melhoria de desempenho do sistema ou aplicativo.

**Benchmarking**
* É o processo de comparar o desempenho do seu sistema com uma linha de base que você criou internamente ou com um padrão da indústria aprovado por alguma outra organização.

* Serve para que a análise seja feita sobre valores realistas e a comparação dos resultados seja palpável de execução.

**Métricas**
* São medidas obtidas por meio da execução de testes de desempenho expressos em uma escala comumente compreendida.

* Algumas métricas comumente obtidas por meio de testes de desempenho incluem a utilização do processador ao longo do tempo e o uso da memória por carga.

**Workload**
* É o estímulo aplicado a um sistema, aplicativo ou componente para simular um padrão de uso em relação à simultaneidade e/ou entradas de dados.

* A carga de trabalho inclui o número total de usuários, usuários ativos simultâneos, volumes de dados e volumes de transações, junto com a combinação de transações.

**Think Time**
* Corresponde ao intervalo de tempo entre duas requisições do usuário, durante este período, o servidor não faz processamento algum para o usuário em questão.

* É o tempo que o usuário passa lendo os dados da tela e tomando as ações para seguir no fluxo de um sistema.

**Ramp Up**
* É o aumento gradual de carga de usuários em um determinado teste.

* Durante o Ramp Up o nosso throughput será crescente devido ao aumento repentino de carga e nesse momento as métricas estarão apontando diversos picos.

**Steady State**
* Intervalo de tempo onde podemos ter os melhores dados para análise dos resultados, ele é iniciado após o período de Ramp Up.

* Nesse ponto temos carga estável no sistema e podemos realizar uma análise detalhada do resultado, se aproximando muito do uso real do sistema.

#### **Possíveis defeitos**

**Categorias:**
* **Permormance:** Performance do sistema para o usuário final;

* **Funcionais:** Encontrados em testes de performance que impactam parte funcional do sistema;

* **Estruturais:** Causados por alguma falha de arquitetura ou falha de programação;

* **Segurança:** Relacionados a brechas ou falhas de segurança.