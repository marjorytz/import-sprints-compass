## Challenge

1) Com base nas perguntas levantadas na Atividade mandatória, adaptar o planejamento de testes* para adicionar o plano de testes de performance: o que será testado? qual volumetria? quais métricas serão acompanhadas? 
*o planejamento de testes contendo todas as rotas estudadas até o momento, ou seja, /usuarios /login /produtos e /carrinho.

2) Criar os primeiros testes utilizando JMeter em cima da api da ServeRest com uma rota a sua escolha, levando em consideração o levantamento feito no planejamento de testes (Levando em conta que irão executar da máquina de vocês, é ideal restringir o número de usuários para as requisições, explicar o número desejado e como foi executado devido às limitações de hardware). Quantos usuários foram levantados no plano de testes? e quantos foram utilizados na máquina local? 

---

# Planejamento de Testes - API ServeRest

## **1. Objetivo**
Garantir a validação completa das funcionalidades das rotas `/usuarios`, `/login`, `/produtos` e `/carrinhos` da API ServeRest, cobrindo cenários críticos e fluxos de negócio, bem como assegurar a conformidade com os critérios de aceitação definidos.

---

## **2. Escopo**

Os testes abrangem as seguintes rotas e funcionalidades:
* Rota `/usuarios`: Cadastro, listagem, atualização e exclusão de usuários.

* Rota `/login`: Autenticação com geração e validação de token.

* Rota `/produtos`: Cadastro, listagem, atualização e exclusão de produtos.

* Rota `/carrinhos`: Cadastro, listagem, atualização e exclusão de carrinhos.

---

## **3. Estratégia de Testes**

### **Tipos de Testes:**
* **Testes Funcionais:** Validação de regras de negócio e critérios de aceitação.

* **Testes de API:** Validação dos endpoints com ferramentas como Postman.

* **Testes Automatizados:** Implementação de scripts automatizados para cenários críticos e repetitivos.

* **Testes Exploratórios:** Identificação de comportamentos não documentados ou erros de borda.

### **Ferramentas Utilizadas:**
* Postman para execução manual.

* Documentação do ServeRest para análise dos endpoints.

---

## **4. Cenários Macro**

Os cenários abaixo representam os fluxos principais de testes, organizados por funcionalidade:

### **4.1. Cadastro e Autenticação de Usuário**
* Cadastro de um novo usuário válido.

* Listagem e validação de usuários cadastrados.

* Login com credenciais válidas.

* Login com credenciais inválidas (e-mail ou senha incorretos).

* Validação de token Bearer gerado após login.

### **4.2. Gestão de Usuários**
* Atualização de um usuário existente.

* Exclusão de usuários cadastrados.

* Validação de restrições, como:
  * E-mails duplicados.

  * Campos obrigatórios ausentes.

  * Senhas fora do padrão.

### **4.3. Acesso Não Autenticado**
* Tentativa de acessar qualquer rota protegida sem autenticação.

* Validação de retorno de status 401 para rotas protegidas.

### **4.4. Cadastro e Gerenciamento de Produtos**
* Cadastro de um produto com dados válidos.

* Listagem de produtos cadastrados.

* Atualização e exclusão de produtos existentes.

* Validação de restrições, como:
  * Nome duplicado.

  * Exclusão de produtos vinculados a carrinhos.

### **4.5. Validação de Token**
* Uso de token válido para acessar rotas protegidas.

* Validação de expiração do token após 10 minutos.

* Tentativa de acesso com token expirado.

### **4.6. Cadastro e Gerenciamento de Carrinhos**
* Criar um carrinho com produtos válidos.

* Tentar criar um carrinho sem produtos.

* Enviar dados inválidos (ex.: ID do produto inexistente).

* Recuperar todos os carrinhos com sucesso.

* Recuperar detalhes de um carrinho específico existente.

* Recuperar carrinho com ID inexistente.

### **4.7. Exclusão de Carrinhos**

* Enviar dados incompletos ou inválidos.

* Excluir um carrinho existente com sucesso.

* Tentar excluir um carrinho inexistente.

---

## **5. Priorização dos Cenários**
Os testes foram priorizados com base em criticidade e impacto no sistema:

| Prioridade | Cenário                                                                      |
|------------|------------------------------------------------------------------------------|
| Alta       | Cadastro e autenticação de usuários; Acesso não autenticado                  |
| Alta       | Cadastro e gerenciamento de produtos; Validação de token                     |
| Alta       | Cadastro e Gerenciamento de Carrinhos                                        |
| Média      | Atualização e exclusão de recursos; Restrições de cadastro                   |
| Média      | Exclusão de Carrinhos                                                        |
| Baixa      | Casos de borda e validações adicionais (e-mails inválidos, campos faltantes) |

---

## **6. Testes Candidatos à Automação**
Os seguintes testes serão automatizados inicialmente:

### **6.1. Rota `/usuarios`**
* Cadastro de usuário válido.

* Cadastro de usuário com e-mail duplicado.

* Atualização e exclusão de usuários existentes.

* Listagem de usuários cadastrados.

### **6.2. Rota `/login`**
* Login com credenciais válidas.

* Login com e-mail não cadastrado.

* Login com senha inválida.

* Validação de token expirado.

### **6.3. Rota `/produtos`**
* Cadastro de produto válido.

* Cadastro de produto com nome duplicado.

* Listagem de produtos.

* Exclusão de produtos vinculados a carrinhos.

### **6.4. Rota `/carrinhos`**
* Cadastro de carrinho válido.

* Cadastro de carrinho com nome duplicado.

* Listagem de carrinhos.

---

## **7. DoR e DoD**

### **Definition of Ready (DoR):**
* Documentação clara sobre os endpoints.

* Casos de teste definidos e revisados.

### **Definition of Done (DoD):**
* Todos os testes manuais e automatizados concluídos.

* Issues documentadas e relatadas.

* Critérios de aceitação atendidos.

---

## **8. Critérios de Aceitação**
Para cada funcionalidade, os seguintes critérios devem ser atendidos:
* Conformidade com a documentação (ServeRest).

* Cobertura mínima dos cenários principais.

* Evidências de execução dos testes, incluindo logs e capturas de tela.

* Relatórios de automação documentando os resultados.

---

## Planejamento de Testes de Performance - JMeter

### **1. Objetivo do Teste**
Avaliar o desempenho das rotas principais da API ServeRest sob diferentes condições de carga para garantir que elas atendam aos requisitos de tempo de resposta e estabilidade.

---

### **2. Escopo**
Testar as seguintes rotas:

* `/usuarios`
* `/login`
* `/produtos`
* `/carrinho`

---

### **3. Volumetria (Carga de Usuários)**
* **Fase Inicial:**
    Começar com 10 usuários simultâneos.

* **Escalonamento:**
    Gradualmente aumentar a carga até 1000 usuários simultâneos para verificar o comportamento da API sob cargas mais pesadas.

---

### **4. Métricas Monitoradas**
* Tempo de Resposta Médio: Tempo médio que uma requisição leva para obter uma resposta.

* Taxa de Sucesso: Percentual de requisições que foram completadas com sucesso.

* Erros por Segundo: Número de erros encontrados por segundo durante o teste.

* Throughput: Número de requisições processadas por segundo.

---

### **5. Critérios de Aceitação**
* Tempo de Resposta: Não deve exceder 900 ms para 90% das requisições.

* Taxa de Sucesso: Deve ser de pelo menos 95%.

* Erro: Não mais do que 1 erro por segundo em média.

* Throughput: A API deve suportar pelo menos 50 requisições por segundo de forma consistente.

---

### **6. Plano de Execução**
* Preparação: Configurar o ambiente de testes, incluindo JMeter e scripts para cada rota.

* Execução Inicial: Testar com 10 usuários simultâneos.

* Escalonamento Gradual: Aumentar a carga em incrementos de 10 usuários até atingir 100 usuários.

* Análise: Monitorar as métricas durante cada fase e ajustar conforme necessário.

---

### **7. Ferramentas Utilizadas**
* **JMeter:** Para execução dos testes de carga.

* **Postman:** Para testes de API.

---

### **8. Limitações**
Os testes iniciais serão limitados a 600 usuários na máquina local devido às restrições de hardware.

---

### **9. Resultados**
Resultados dos testes com o JMeter, descobrindo o máximo da CPU.

#### **Como funciona a Exclusão**

Após cadastrar um novo usuário a váriavel _id é armazenada em *UserId* usando o *JSON Extractor*.

![JSON Extractor](/Sprint_5/assets/json_extractor.jpg)

Após isso é utilizada diretamente no caminho da requisição *DELETE*.

![Requisição](/Sprint_5/assets/userId.jpg)

E ao cadastrar o registro é excluido logo após.

![Exclusão](/Sprint_5/assets/cadastro_exclusão/como_funciona_a_exclusao.jpg)


### **9.1. 10 Usuários Simultâneos**

#### **Cadastro de 10 Usuários**

![10 Usuários](/Sprint_5/assets/cadastro_exclusão/cadastro_10_users.jpg)

#### **10 requisições de Login**

![10 Usuários Login](/Sprint_5/assets/login/login_10_users.jpg)

**Erro: Requisição lenta, maior que 900 ms**

![Requisição lenta](/Sprint_5/assets/login/erro_login_10.jpg)

#### **Exclusão de 10 Usuários**

![10 Usuários Delete](/Sprint_5/assets/cadastro_exclusão/deletar_10_users.jpg)

#### **Relatório**

![10 Usuários Relatório](/Sprint_5/assets/10_users_relatorio.jpg)

---

### **9.2. 40 Usuários Simultâneos**

#### **Cadastro e Exclusão de 40 Usuários**

![40 Usuários Relatório](/Sprint_5/assets/cadastro_exclusão/cadastro_exclusao_40_users_relatorio.jpg)

#### **40 requisições de Login**

![40 requisições de Login](/Sprint_5/assets/login/login_40_users_relatorio.jpg)

#### **40 Requisições de Listagem de Usuário**

![40 Requisições de Listagem de Usuário](/Sprint_5/assets/listagem/listagem_40_users_relatorio.jpg)

---

### **9.3. 100 Usuários Simultâneos**

#### **Cadastro e Exclusão de 100 Usuários**

![100 Usuários Relatório](/Sprint_5/assets/cadastro_exclusão/cadastro_exclusao_100_users_relatorio.jpg)

#### **100 Requisições de Login**

![100 Requisições de Login](/Sprint_5/assets/login/login_100_users_relatorio.jpg)

#### **100 Requisições de Listagem de Usuário**

![100 Requisições de Listagem de Usuário](/Sprint_5/assets/listagem/listagem_100_users_relatorio.jpg)

---

### **9.4. 200 Usuários Simultâneos**

#### **Cadastro e Exclusão de 200 Usuários**

![200 Usuários Relatório](/Sprint_5/assets/cadastro_exclusão/cadastro_exclusao_200_users_relatorio.jpg)

#### **200 Requisições de Login**

![200 Requisições de Login](/Sprint_5/assets/login/login_200_users_relatorio.jpg)

#### **200 Requisições de Listagem de Usuário**

![200 Requisições de Listagem de Usuário](/Sprint_5/assets/listagem/listagem_200_users_relatorio.jpg)

---

### **9.5. 500 Usuários Simultâneos**

Com 500 Usuários simultâneos o hardware chegou a 80% do uso da CPU, comprometendo o real funcionamento da API, deixando ela mais lenta, com isso várias requisições de Cadastro (POST) e Exclusão (DELETE) passaram de 900ms (tempo máximo definido para cada requisição).

#### **Cadastro e Exclusão de 500 Usuários**

![500 Usuários Relatório](/Sprint_5/assets/cadastro_exclusão/cadastro_exclusao_500_users_relatorio.jpg)

**Erro: Tempo maior que 900 ms**

![Erro cadastro e exclusão](/Sprint_5/assets/cadastro_exclusão/erro_cadastro_exclusao.jpg)

**Uso da CPU:**

![Uso da CPU](/Sprint_5/assets/uso_cpu_500.jpg)

#### **500 Requisições de Login**

![500 Requisições de Login](/Sprint_5/assets/login/login_500_users_relatorio.jpg)

#### **500 Requisições de Listagem de Usuário**

![500 Requisições de Listagem de Usuário](/Sprint_5/assets/listagem/listagem_500_users_relatorio.jpg)

---

### **9.6. 600 Usuários Simultâneos**

#### **600 Requisições de Login**

![600 Requisições de Login](/Sprint_5/assets/login/login_600_users_relatorio.jpg)

#### **600 Requisições de Listagem de Usuário**

![600 Requisições de Listagem de Usuário](/Sprint_5/assets/listagem/listagem_600_users_relatorio.jpg)

---

### **10. Cenários de Teste**

#### **10.1 Teste de Carga**
* Objetivo: Avaliar a capacidade da API em lidar com um número crescente de requisições simultâneas.

* Configuração:
  * Threads: 50 requisições simultâneas.

  * Ramp-Up: 180 segundos.

  * Duração: 2 minutos e 30 segundos.

* Métricas Avaliadas: Tempo de resposta, taxa de erros, throughput (requisições por segundo).

### **10.2 Teste de Estresse**
* Objetivo: Identificar o limite máximo da API e como ela se comporta sob carga extrema.

* Configuração:
  * Threads: 300 usuários simultâneos.

  * Ramp-Up: 120 segundos

  * Duração: 30 segundos.

* Métricas Avaliadas: Ponto de degradação, tempo médio de resposta, percentual de erros.

### **10.3 Teste de Pico**
* Objetivo: Testar a API com picos repentinos de requisições e avaliar sua recuperação.

* Configuração:
  * Threads: 200 usuários simultâneos.

  * Ramp-Up: 20 segundos.

  * Duração: 20 segundos.

* Métricas Avaliadas: Tempo de resposta após os picos, estabilidade da API, percentual de falhas.

### **10.4 Teste de Resistência**
* Objetivo: Avaliar a estabilidade da API sob carga contínua por um longo período.

* Configuração:
* Threads: 20 usuários simultâneos

Ramp-Up Period: 120 segundos

Duração: 3 minutos e 30 segundos

Métrica-chave: Estabilidade da API ao longo do tempo, consumo de recursos do servidor
---

### **11. Resultados dos Cenários de Teste**

#### **11.1 Teste de Carga**

![Relatório](/Sprint_5/assets/teste_carga_relatorio.jpg)

![Gráfico](/Sprint_5/assets/teste_carga.jpg)


#### **11.2 Teste de Estresse**

![Relatório](/Sprint_5/assets/teste_estresse_relatorio.jpg)

![Gráfico](/Sprint_5/assets/teste_estresse.jpg)

#### **11.3 Teste de Pico**

![Relatório](/Sprint_5/assets/teste_pico_relatorio.jpg)

![Gráfico](/Sprint_5/assets/teste_pico.jpg)

#### **11.4 Teste de Resistência**

![Relatório](/Sprint_5/assets/teste_resistencia_relatorio.jpg)

![Gráfico](/Sprint_5/assets/teste_resistencia.jpg)

---

### **12. Conclusão**

Este planejamento visa garantir que a rota de usuários da ServeRest tenha um desempenho adequado sob diferentes cenários de carga. Os testes fornecerão insights valiosos para possíveis melhorias na aplicação.
