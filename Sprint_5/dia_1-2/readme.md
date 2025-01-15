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