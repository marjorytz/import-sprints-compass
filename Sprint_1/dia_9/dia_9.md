## Dia 9:
Finalizando a Sprint no dia 9 veremos mais alguns cursos, um disponibilizado pela Compass, *Fundamento da Segurança da Informação*, outros disponibilizado pela Udemy, que são os seguintes: *Segurança com Cloud*, *OWASP Top 10*, *AI e Segurança*, *Wi-Fi Doméstico. Riscos e dicas para seu dia a dia*, *Secure Coding Best Practices Veracode*.

### Fundamento da Segurança da Informação

**Módulo 0 - Pilares e as políticas de Segurança da informação**

*O que é segurança da informação?* <br>
A segurança da Informação é a proteção de informações contra usos não autorizados.

*Pilares da segurança da informação*
* Confidencialidade: Proteger a informação de acessos não autorizados, evitando situações de ataques por acesso indevido.

* Integridade: Manter as características originais dos dados, conforme sua criação.

* Disponibilidade: Dados disponíveis para o que for necessário, quando for necessário.

*Política de Segurança da Informação (PSI)*<br>
Boas práticas para proteger as informações.

**Módulo 1 - Classificação da Informação**

*A classificação da informação tem como obtivo definir níveis de proteção que cada informação deve receber*

Toda e qualquer informação deve ser classificada, de acordo com sua sensibilidade, criticidade e valor. A classificação deve tratar as informações durante sua criação, edição, compartilhamentos, armazenamento e descarte.

*Por que classificar?*<br>
Para aplicar a devida proteção das informações e reduzir a probabilidade de ocorrer incidentes.

*Níveis de Classificação*
* Confidencial: Informações sigilosas que não podem ser divulgadas para evitar danos.

* Restrita: Informações exclusivas de alguns profissionais ou determinadas áreas. Nem todos têm acesso à elas, apenas quem é de sua confiança.

* Interna: Informações de dentro da empresa que competem aos prestadores de serviços da empresa.

* Pública: Informações que podem ser divulgadas sem restrição para o público em geral. Não oferecem risco algum à empresa.

**Módulo 2 - Engenharia Social**

É a habilidade de conseguir acesso a informações ou áreas importantes de algo ou alguém através de habilidades de persuasão.

*Por que a engenharia social funciona?*<br>
O ser humano confia e coopera por natureza, praticamente qualquer pessoa pode ser induzida a compartilhas informações.

*Táticas de abordagem*<br>
As abordagens variam de acordo com a exposição do atacante, mais comuns:

* *Baiting*: Isca física ou digital, como um *pendrive* ou *downloads*, podem trazer um malware para o computador.

* *Phishing*: Criação de conteúdo enganoso muito próximo de algo legítimo e confiável.

* *Dumpster Diving*: Encontro de dados internos, com informações de todos os níveis de classificação.

**Módulo 3 - Boas práticas e diretrizes**

*Compartilhamento de acesso*<br>
As credenciais são de responsabilidade do próprio profissional.

*Não compartilhamos escova de dentes, assim também devemos fazer com credenciais de acesso*

*Armazenamento*<br>
Informações devem ser armazenadas nos repositórios oficiais, onde estarão seguras.

*Softwares e malwares*<br>
Softwares maliciosos e malwares são comuns em arquivos baixados da internet, necessário ter cautela.

*Senha segura*<br>
Criar sempre uma senha forte sem nomes ou sobrenomes, datas de aniversários, entre outros. É bom criar senhas diferentes para cada site.

*Uso da Internet*<br>
Respeitar todas as diretrizes e normas de segurança e privacidade.

*Multi-factor Authenticator (MFA)*<br>
É um controle de segurança que demanda dois ou mais elementos de autentificação, afim de dificultar acessos não autorizados.

**Módulo 4 - Segurança em IA Generativa**

*O que é IA Generativa?*<br>
É um subcampo da IA que se concentra na criação de novos conteúdos, como texto, imagens, vídeos, músicas ou códigos, a partir de um conjunto de entradas existentes. O algoritmo de IA aprende com os dados fornecidos.

*Como proteger os dados e informações*<br>
É vital lembrar de proteger as informações quando buscar apoio de uma IA generativa.

*Controles mínimos de segurança*<br>
Todas as ferramentas de IA devem atender requisitos mínimos de segurança.

### Segurança com Cloud

**Principais Pilares**
* Proteção de Dados Sensíveis;
* Conformidade Regulatória;
* Provenção de Acesso Não Autorizado.

**Desafios básicos de segurança em Cloud**
1. Gerenciamento de Identidade;
2. Proteção contra Ameaças Cibernéticas;
3. Privacidade e Compliance.

*9 entre 10 erros acontecem por falha humana*

**Os recursos mais atacados**
* AWS Lambda;
* AWS S3;
* AWS RDS;
* AWS EC2.

**Criptografia de dados em Cloud**
1. Encriptação Fim a Fim: Técnicas de encriptação forte;
2. Gerenciamento de chaves: Essencial para evitar acessos não autorizados.

A AWS tem um programa chamado Quick Wins, é o básico bem feito, fala sobre todas as ferramentas da AWS.

### OWASP Top 10
**O que é?**<br>
*The Open Web Application Security Project* (OWASP), é uma organização que tem o objetivo de aprimorar a segurança de software.

**Como funciona**<br>
Apresenta um índice de ocorrência de ataques em determinados riscos e de acordo com as maiores recorrências aponta detalhes.

**Casos de Uso**<br>
A implementação ocasional de práticas seguras no desing, revisão do código e testes, incluindo testes de penetração, equilibra a segurança ao longo do ciclo de vida.

**Categorias**
* A01 - Controle de Acesso: Acessos indevidos, visualizar ou editar a conta de outra pessoa;

* A02 - Falhas criptográficas: Algoritmos de criptografia fracos;

* A03 - Injeção de Código: Não validação de dados externos;

* A04 - Design Inseguro: Design de controle ausente ou ineficas;

* A05 - Configurações de Segurança: Contas padrões e suas senhas ainda estão ativadas e inalteradas, software desatualizado ou vulnerável;

* A06 - Componentes vulneráveis: Desconhecimento das versões de componentes usados, uso de software vulnerável;

* A07 - Identificação e autenticação: Problemas de gerenciamento de sessões que levam a ataques relacionados à autenticação;

* A08 - Integridade de software e dados: Falhas de integridade de software e dados;

* A09 - Registro e monitoramento de segurança: Registros e o monitoramento de seguranças insuficientes, sem registro de monitoramento, as violações não podem ser detectadas;

* A10 - Falsificação de solicitação do lado do servidor: Ocorre sempre que uma aplicação web está buscando um recurso remoto sem validar a URL fornecida pelo usuário.

### AI e Segurança
Proteção da informação ao usar Inteligência Artificial.

**AI -> ML -> DL**

![Diferenças entre AI, ML e DL](/assets/AI-ML-DL.jpg)


**Generative AI**<br>
Área dentro da Inteligência Artificial. É uma técnica de Machine Learning que se concentra na geração de novos conteúdos que não existem.

*Benefícios*
* Criatividade e inovação;
* Eficiência e automação;
* Personalização e experiência do usuário;
* Aprendizado e melhoria contínua.

**Proteção em Camadas**
* *Treinamentos*
* *Tecnologia*
* *Processo*

### Wi-Fi Doméstico. Riscos e dicas para seu dia a dia
Wi-fis gratuitos nem sempre são seguros, o aconselhável é nunca usar redes gratuitas fora da sua residência ou trabalho.
O roteador vem com uma senha padrão, é bom alterar essa senha para que ataques não ocorram, não use senhas genéricas.

**Nome da rede (SSID)**
* Não revele a marca ou o modelo do roteador; 
* Evite qualquer informação pessoal;
* Não use nomes semelhantes a locais públicos;
* Um nome não genérico pode manter invasores afastados da rede.

**Criptografia do Wi-fi**
Há diferentes tipos de protocolos de segurança sem fio para redes domésticas, como:
* WEP: Esqueça-o, pode-se quebrar a senha em segundos;
* WPA;
* WPA2;
* WPA3: O mais seguro e mais aconselhável de se ter.

### Secure Coding Best Practices Veracode
1. Verify for Security Early and Often: Planeje a segurança nos primeiros estágios do ciclo de vida do desenvolvimento de software;

2. Parameterize Queries: Não utilizar concatenação de strings para executar Queries;

3. Encode Data: Output Encoding é uma técnica que visa traduzir caracteres especiais que possam ser perigosos em equivalências menos perigosas;

4. Validate All Inputs: Toda entrada de informação deve ser analisada, validada e tratada antes de ser processada;

5. Implement Identity and Authentication Controls: Implementar gerenciamento de sessões, autenticação, credenciais e secrets;

6. Implement Access Controls: Assegure que todas as requisições possuem ao menos um controle de acesso;

7. Protect Data: Utilize a criptografia para armazenar todo e qualquer dado utilizado na aplicação;

8. Implement Loggin and Intrusion Detection: Implemente uma boa rotina para registrar os fluxos da aplicação e mapear ações realizadas;

9. Leverage Security Frameworks and Libraries: Estipule um critério mínimo para a adição de um novo framework ou lib na aplicação;

10. Monitor Error and Exception Handling: Não retorne mensagens de erro com informações relevantes sobre a aplicação, versões de servidor, framework, parâmetros esperados, entre outros.


## Autor

Marjory Ane Toazza