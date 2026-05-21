## Atividade Dia 6:

Escolher um segmento e aplicação na internet, e criar lista de fluxos prioritários para validação seguindo os seguintes passos:

1. Apresentar a aplicação, o segmento e o objetivo principal do sistema;

2. Elaborar lista de fluxos de validação prioritários no sistema escopo;

3. Ordenar a lista de forma lógica, para a realização de fluxos completos na aplicação;

**Aplicação Escolhida:** Spotify.<br>
Segmento: Streaming de música e podcasts.

**Objetivo Principal do Sistema:**<br>
O Spotify oferece acesso a uma vasta biblioteca de músicas e podcasts via streaming. O objetivo principal é permitir que os usuários descubram, ouçam e organizem músicas e conteúdos de áudio de forma personalizada e conveniente.

Abaixo está a ordem lógica sugerida, considerando dependências entre os fluxos:

1. **Cadastro de novo usuário:**
Validações de campos obrigatórios, restrições de formato (e-mail válido, senha forte).

2. **Login de usuário existente:**
Validação de credenciais corretas e mensagens de erro em casos de falha.

3. **Busca de músicas/podcasts:**
Testar diferentes combinações de palavras-chave, resultados relevantes e filtros.

4. **Reprodução de música/podcast:**
Testar a reprodução em diferentes dispositivos e qualidades de áudio.

5. **Interações com conteúdo:**
Curtir/descurtir músicas, seguir playlists e artistas.

6. **Criação e gerenciamento de playlists:**
Adicionar músicas, renomear, excluir e compartilhar playlists.

7. **Funcionalidade de "Descobertas da Semana":**
Testar a geração de playlists personalizadas com base no histórico do usuário.

8. **Download de conteúdo para reprodução offline (usuários Premium):**
Validar o funcionamento de downloads e a reprodução offline.

9. **Alteração de configurações da conta:**
Atualização de dados pessoais, preferências e troca de plano.

10. **Encerramento da sessão (logout):**
Testar o logout e a limpeza de dados da sessão.