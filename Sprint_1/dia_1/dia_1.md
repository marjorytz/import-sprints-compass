## Dia 1:
No primeiro dia foram feitos resumos sobre a Matriz de Eisenhower e a utilização do Git, mostrando seus principais comandos, funcionalidade e postagens no GitHub ou GitLab.

### Matriz de Eisenhower
**O que é:**
* Ferramenta utilizada para priorização de tarefas;

* Representada em um plano cartesiano para categorizar as atividades que precisam ser feitas de acordo com dois critérios básicos: urgência e importância;

* Evita a perda de tempo com as tarefas que possuem menos importância ou menos urgentes;

![Matriz de Eisenhower](/Sprint_1/assets/Matriz-de-Eisenhower.png)

**Vantagens:**
* Priorização de tarefas mais urgentes e importantes para a empresa;

* Melhoria nos índices de produtividade;

* Maior organização e clareza das atividades;

* Resolução de eventuais problemas;

* Maior agilidade na execução de tarefas;

* Desenvolvimento de pessoas altamente eficazes;

* Favorecimento da razão em detrimento da emoção;

* Tomadas de decisão mais assertivas.

**Divisão:**
* Importante e Urgente: tarefas que são importantes e urgentes devem ser tratadas imediatamente;

* Importante, mas Não Urgente: tarefas importantes, mas que não tem um prazos eminente;

* Urgente, mas Não Importante: tarefas que são urgentes, mas não contribuem significativamente, devem ser delegadas, automatizadas ou minimizadas;

* Não Importante e Não Urgente: tarefas que não são importantes nem urgentes, devem ser evitadas ou realizadas apenas quando o tempo permite.

### Git e GitLab
* **Git:** Git é um sistema distribuído opensource (software de livre utilização) de controle de versão. Ferramenta fundamental para otimização de projetos, usado para registrar o histórico de edições de qualquer tipo de arquivo, seu objetivo é registrar todas as mudanças feitas no código-fonte de um projeto, evitando que algo importante se perca no meio do caminho.

* **Comandos do Git:** Comandos mais usados do Git.

Entra nas configurações do Git:
`git config - -global -e`

É possível obter o status completo do repositório (diretório onde os arquivos do seu projeto serão armazenados), com o:
`git status`

Para começar um projeto que ainda não seja um repositório. Cria um repositório vazio ou transforma uma pasta em um repositório:
`git init`

Comando para baixar o código-fonte existente de um repositório remoto. Quando você clonar um repositório, o código é copiado para a o seu computador e continua linkado ao original.
`git clone <https://url-do-link>`

Para desvincular a cópia:
`git remote rm origin`

Com as branches (ou ramificações), vários desenvolvedores podem trabalhar paralelamente no mesmo projeto. A cada alteração realizada no código, cria-se um novo ponto de ramificação, sem interferir nos arquivos originais.

Criar uma branch local:
`git branch <nome-da-branch>`

Upar a nova branch para o repositório remoto:
`git push -u <remote> <nome-da-branch>`

Para ver as ramificações:
`git branch`
ou
`git branch --list`

Deletar uma branch:
`git branch -d <nome-da-branch>`

Para trabalhar com uma branch você precisa mudar para ela. O principal objetivo do git checkout é ajudar você a mudar de uma branch para outra ou então verificar arquivos e commits:
`git checkout <nome-da-ramificação>`

Há ainda um comando de atalho que te permite criar e ir para um branch de uma vez só:
`git checkout -b <nome-da-branch>`

Caso você queira, por exemplo, saber exatamente o que você alterou (e não apenas quais arquivos foram alterados), o melhor a se fazer é utilizar o comando:
`git diff`
Ele mostra quais linhas foram adicionadas e removidas.

Para incluir as alterações de um arquivo em nosso próximo commit, será preciso usar o comando `git add`.

Para adicionar apenas um arquivo:
`git add <arquivo>`

Para adicionar todos os arquivos de uma vez:
`git add -A`

O `git commit` visa definir um ponto de verificação no processo de desenvolvimento, para o qual você pode voltar mais tarde, se necessário.
`git commit -m "mensagem explicando a mudança no código"`

Após confirmar as alterações, a próxima coisa que você deseja fazer é enviar as alterações para o servidor remoto usando o comando `git push`:
`git push <remote> <nome-do-branch>`

Se seu branch for criado recentemente, você também precisará fazer upload do branch com o seguinte comando:
`git push -u origin <nome-do-branch>`

O `git pull` é usado para obter atualizações do repositório remoto. 

Este comando é uma combinação de git fetch (baixa as alterações do repositório remoto, mas não as mescla com o seu) e git merge (que mescla tudo junto).

Isso significa que, quando usamos o `git pull`, ele recebe as atualizações do repositório remoto (`git fetch`) e aplica imediatamente as alterações mais recentes no seu local (`git merge`).
`git pull <remote>`

Uma maneira segura de desfazer os commits é usando `git revert`.
`git revert 'número do hash'`

O número do hash pode ser conseguido pelo comando:
`git log --oneline`

Mesclar as branches, isso é feito com o comando git merge. Esse comando vai mesclar, no seu repositório local, todas as alterações feitas.
`git merge <nome-da-branch>`

## Autor

Marjory Ane Toazza