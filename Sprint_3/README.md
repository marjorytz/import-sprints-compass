## Challenge Sprint 3:

O challenge será dividido em duas partes:

1) Criação de um planejamento de testes para a aplicação do [API ServeRest](https://compassuol.serverest.dev/), todo incremento de análise e criação de mapas mentais das Sprints anteriores poderá ser reaproveitado aqui, vocês deverão utilizar o arquivo README.md da branch da Sprint 3 para especificar a análise da API, mapa mental utilizado para análise e também um planejamento inicial para criação de testes automatizados para esta aplicação. Este planejamento deverá ser feito no início da Sprint, e poderá ter modificações ao longo da mesma. O Planejamento deverá incluir as rotas de /usuarios, /login, /produtos.

2) Realização dos testes manuais baseado no planejamento no Postman, os testes deverão ter evidências e como adicional, a aba "Scripts" pode ser explorada para criação de checks automáticos.

---

# Planejamento de Testes - ServeRest

## **Objetivo**
Planejar e implementar testes para as rotas da API [ServeRest](https://compassuol.serverest.dev/), garantindo a validação completa de suas funcionalidades e a confiabilidade das rotas:
- `/usuarios`
- `/login`
- `/produtos`

Este documento inclui a análise detalhada da API, cenários de teste planejados, exemplos de payloads, e o planejamento inicial para a automação dos testes.

---

## **1. Análise da API**

### **1.1. /usuarios**
- **Descrição:** Gerenciamento de usuários, incluindo cadastro, listagem, atualização e exclusão.  

- **Métodos Disponíveis:**  
  - **POST:** Cadastrar um novo usuário. 

  - **GET:** Listar todos os usuários cadastrados.  
  - **PUT:** Atualizar informações de um usuário existente.  
  - **DELETE:** Excluir um usuário existente.  

- **Campos obrigatórios:**  
  - `nome`: String.  

  - `email`: String (deve ser válido e único).  
  - `password`: String (mínimo 5 caracteres, máximo 10).  
  - `administrador`: Boolean.  

- **Restrições/Validações:**  
  - Não é permitido cadastrar usuários com e-mails duplicados ou inválidos.  

  - Apenas usuários existentes podem ser excluídos ou atualizados.  
  - E-mails de provedores `gmail` e `hotmail` não são permitidos.  

- **Exemplo de Payload:**  
```json
  {
    "nome": "Fulano da Silva",
    "email": "fulano@example.com",
    "password": "senha123",
    "administrador": true
  }
```

- **Status Codes Esperados:**
    - 201: Usuário criado com sucesso.

    - 400: Erro de validação (e-mail duplicado, formato inválido).

---

### **1.2. /login**
- **Descrição:** Autenticação de usuários com geração de token Bearer.

- **Métodos Disponíveis:**  
  - **POST:** Realizar login com credenciais válidas. 

- **Campos obrigatórios:**  
  - `email`: String (deve ser válido).  

  - `password`: String.

- **Restrições/Validações:**  
  - Usuários não cadastrados ou com senha inválida não poderão autenticar.

  - A resposta para falhas deve incluir o status code `401`.
  - O token gerado deve ter validade de 10 minutos.

- **Exemplo de Payload:**  
```json
{
  "email": "fulano@example.com",
  "password": "senha123"
}
```
- **Status Codes Esperados:**
    - 201: Login bem-sucedido, com retorno do token.

    - 401: Erro de autenticação (credenciais inválidas).

---

### **1.3. /produtos**
- **Descrição:** Gerenciamento de produtos no marketplace, incluindo cadastro, listagem, atualização e exclusão.

- **Métodos Disponíveis:**  
  - **POST:** Cadastrar um novo produto.

  - **GET:** Listar todos os produtos cadastrados.  
  - **PUT:** Atualizar informações de um produto existente.  
  - **DELETE:** Excluir um produto existente.  

- **Campos obrigatórios:**  
  - `nome`: String (único).  

  - `preco`: Number.  
  - `descricao`: String.
  - `quantidade`: Number.  

- **Restrições/Validações:**  
  - Apenas usuários autenticados podem acessar essa rota. 

  - Produtos com nomes duplicados não podem ser cadastrados. 
  - Produtos associados a carrinhos não podem ser excluídos.

- **Exemplo de Payload:**  
```json
{
  "nome": "Produto X",
  "preco": 99.90,
  "descricao": "Descrição do Produto X",
  "quantidade": 10
}
```
- **Status Codes Esperados:**
    - 201: Produto criado com sucesso.
    
    - 400: Erro de validação (nome duplicado).
    - 401: Acesso não autorizado (falta de token).
    - 403: Rota exclusiva para administradores (administrador = true).

---

## **2. Mapa Mental da Análise**

**Descrição**
O mapa mental foi criado para ilustrar as relações entre as rotas da API, suas dependências e cenários principais a serem testados.

---

## **3. Planejamento Inicial para Automação**

### **3.1. Etratégia de Automação**
- **Ferramentas:**
    - Postman para validação manual e exploratória inicial.

    - Cypress para testes automatizados de integração e interface de API.

- **Prioridades:**
    - Garantir a cobertura de cenários críticos (ex.: autenticação e cadastro de usuários/produtos).

    - Focar em validações específicas para regras de negócios.

### **3.2. Cenários Planejados**

**/usuarios**
1. Cadastro de usuário válido.

2. Tentativa de cadastro com e-mail duplicado.
3. Atualização de usuário inexistente (deve criar novo).
4. Exclusão de usuário existente.

**/login**
1. Login com credenciais válidas.

2. Login com e-mail inválido.
3. Login com senha inválida.
4. Expiração do token após 10 minutos.

**/produtos**
1. Cadastro de produto com autenticação válida.

2. Cadastro de produto com nome duplicado.
3. Listagem de produtos cadastrados.
4. Exclusão de produto associado a carrinhos (erro esperado).

### **3.3. Evidências**
