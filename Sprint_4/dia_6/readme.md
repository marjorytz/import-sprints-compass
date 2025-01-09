## Dia 6

### Automação de testes de API com Postman + Projeto de testes - Udemy

#### **Seção 7: Usando Newman CLI**

**Executando coleções via linha de comando**
* Executa coleções do Postman via linha de comando;

* Facilmente integrável com servidores de integração contínua;

* Precisa do `node.js` instalado;

* Gera report em HTML.

**Instalando o Newman**
* Instalar o node.js

* `npm install -g newman`: Faz a instalação global do Newman;

* `npm install -g newman-reporter-html`: Instala o módulo de geração de reports em HTML.

**Comandos básicos do Newman**
* `newman run {{caminho_colecao_json}}`: Executa uma coleção json;

* `newman run {{url_da_colecao}}`: Executa uma coleção via url;

* `newman run colecao_postman.json -e testEnv.json`: Executa coleção com arquivos de variáveis.

**CI com Postman API**

**Integração contínua**
* Integração Contínua (CI) é uma pratica que visa integrar o processo de build de código e testes automatizados;

* Reduz o trabalho manual no processo de integração;

* Garante que a solução está funcionando após cada atualização.

**Integrando com Jenkins**
* Servidor de automação open source;

* Ajuda no processo de desenvolvimento de software automatizando o deploy e testes;

* Pode executar comandos shell, DOS, maven, Ant...;

* Suporte a diversos plugins;

* Pode executar jobs de formas automáticas.

#### **Seção 8: Gerando relatórios HTML com Newman**

**Newman HTML Reporter**
* Gera relatórios padrões de execuções no newman;

* Layout padrão simples;

* Pode utilizar templates externos.

**Sintaxe**
* `newman run *coleção_executar* -r html`: Gera report HTML no template padrão, na pasta do newman;

* `newman run *coleção_executar* --reporters cli,html --reporter-html-template *caminho_template* --reporter-html-export *report_exportado.html*`: Cria um report baseado com um template.

**Newman HTML Reporter Extra**
* Instalação via node.js (`npm install -g newman-reporter-htmlextra`);

* Gerador de relatórios do newman que possibilita customizar os relatórios;

* Layout com dashboard e abas com detalhes das execuções;

* Diversos parâmetros extrar para configurar o relatório.

**Sintaxe**
* `newman run *coleção_executar* -r htmlextra`: Gera report HTML com o Newman HTML Reporter Extra.