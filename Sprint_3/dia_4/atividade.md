## Atividade dia 4:

1. Crie um bug baseado em testes exploratórios da API ServeRest;

2. Priorize o bug que foi criado;

3. Faça o vínculo do bug no Epic e Story correspondentes;

4. Faça a classificação da causa do bug em dev/análise/massa/ambiente.

## Resolução:

### Bug Report: API ServeRest permite cadastro de e-mails com domínios bloqueados

#### Título:

API ServeRest permite o cadastro de usuários com e-mails de domínios proibidos (hotmail e gmail).

#### Descrição:

Durante testes exploratórios na rota /usuarios, foi identificado que a API permite o cadastro de e-mails com domínios proibidos, como hotmail e gmail. Esses domínios deveriam ser bloqueados conforme as regras de negócio.

#### Passos para Reproduzir:

1. Enviar um **POST** para a rota `/usuarios` com o seguinte:

```json
{
    "nome": "Usuário Teste",
    "email": "usuario@hotmail.com",
    "password": "senha123",
    "administrador": "true"
}
```

2. Observar a resposta retornada pela API.

#### Resultado Esperado:

A API deve validar o campo **email** e bloquear qualquer e-mail que tenha o domínio **hotmail** ou **gmail**, retornando:

* **Status:** *400 Bad Request*

* **Mensagem:** *"E-mails com domínio hotmail e gmail não são permitidos."*

#### Resultado Obtido:

A API retorna **status 201 Created**, permitindo o cadastro de e-mails com domínios proibidos.

**Resposta Retornada:**

```json
{
   "message": "Cadastro realizado com sucesso",
   "_id": "ID_GERADO"
}
```

#### Evidências:

![Bug Email](/Sprint_3/assets/dia_4/bug_email.jpg)

### Priorização do Bug

**Critérios de Priorização:**

* **Impacto:** Médio-Alto (quebra regra de negócio e pode permitir dados inconsistentes no sistema).

* **Probabilidade:** Alta (é facilmente reproduzido).

* **Urgência:** Alta (regra importante para a conformidade do sistema).

**Prioridade Final: Alta**

### Vínculo do Bug ao Epic e Story Correspondentes

**Epic:** Cadastro de Usuários na API ServeRest

**User Story:** "Sendo um vendedor de uma loja, gostaria de poder me cadastrar no Marketplace do ServeRest, não deverá ser possível cadastrar usuários com e-mails de provedor gmail e hotmail."

### Classificação da Causa do Bug

**Causa:** Desenvolvimento

* **Justificativa:** A lógica de validação para bloquear e-mails com domínios específicos (hotmail e gmail) não foi implementada ou está com falha.