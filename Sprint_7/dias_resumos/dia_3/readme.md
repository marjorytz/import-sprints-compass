# Dia 3

## Camada de serviços com K6

### Services
A camada de serviços do projeto com K6 é responsável por centralizar os verbos e demais métodos aceitos pela API. Essa centralização dos serviços nos ajuda a manter a consistência e a legibilidade do código, além de possibilitar a utilziação dos métodos em todos os outros scripts do projeto.

### Atividade 
Agora que já entendeu como criar a camada de serviços do projeto com K6, realize esta atividade em 2 etapas:
* Implemente os demais métodos como GET, DELETE... e outros verbos aceitos pela API da ServeRest (consulte a documentação para entender os demais verbos).
* Para validar que tudo está funcionando, crie novos scripts de teste utilizando os novos serviços criados.