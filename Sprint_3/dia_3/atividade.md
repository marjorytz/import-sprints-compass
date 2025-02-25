#### User Story

**Título:**

Receber lembretes sobre lançamentos de artistas favoritos

**Descrição:**

*Como* um usuário do Spotify, <br>
*Quero* configurar lembretes para lançamentos de novos álbuns ou músicas de artistas favoritos, <br>
*Para* que eu seja notificado e nunca perca os novos conteúdos. 

#### Definition of Ready (DoR)

A tarefa será considerada pronta para desenvolvimento quando:

* A documentação da API do Spotify estiver atualizada e detalhando os endpoints relacionados a notificações ou gerenciamento de favoritos. 

* A equipe entender como funciona o armazenamento de artistas favoritos e a lógica de notificação.

* Um ambiente de testes esteja configurado com credenciais para acessar a API do Spotify.

* Os requisitos de autenticação do usuário forem definidos.

#### Definition of Done (DoD)

A funcionalidade será considerada completa quando:

* Um endpoint ou parâmetro na API permitir que o usuário configure lembretes para lançamentos de artistas.

* O usuário puder acessar uma lista de artistas para os quais os lembretes foram configurados.

* A API enviar notificações para os usuários configurados no momento do lançamento.

* Todos os testes (unitários, integração e de carga) forem realizados e aprovados.

* A documentação da API for atualizada com exemplos de uso.

#### Acceptance Criteria

1. Um endpoint /users/{user_id}/reminders deve permitir requisições POST para configurar lembretes para um ou mais artistas favoritos.

    1.1. Exemplo: Enviar um array com IDs dos artistas no corpo da requisição.

2. O endpoint /users/{user_id}/reminders deve permitir requisições GET para listar todos os artistas com lembretes configurados para o usuário autenticado.

3. Quando um novo álbum ou música for lançado por um artista favoritado, a API deve enviar uma notificação ou incluir o lançamento em uma seção personalizada chamada "Lembretes" no Spotify do usuário.

4. O usuário deve ser autenticado e autorizado para gerenciar lembretes (ex.: permissões de escopo como user-library-modify).

5. Mensagens de erro apropriadas devem ser retornadas para casos como:
    
    5.1. 401 Unauthorized: Quando o token do usuário estiver ausente ou inválido.

    5.2. 404 Not Found: Quando o ID de um artista for inválido.