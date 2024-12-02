## Dia 6:
O sexto dia será sobre o Back-End desses fundamentos de software . Teremos a pirâmide de testes, que tem função de definir os níveis de testes e a quantidade de testes que deveria ter em cada um desses níveis. Os níveis existentes na pirâmide de testes são: teste unitário (analisar a menor unidade do código), teste de integração (testam funcionalidades) e teste E2E ou teste de ponta a ponta (testa todo o código escrito).

### Fundamentos do Teste de software - Back-End

![Ciclo de desenvolvimento juntamente com o ciclo de testes](/Sprint_1/assets/testes_desenvolvimento.jpg)

* Planejamento de Projeto: Planejar os testes desde o início do projeto;

* Enquanto o time de desenvolvimento está produzindo o projeto, o pessoal de testes irá testar em conjunto, andam lado a lado na produção.

**Pirâmide de Testes**

![Pirâmide de Testes](/Sprint_1/assets/piramide_de_testes.jpg)

* Teste unitário: Verificam o funcionamento da menor unidade de código testado da aplicação.

* Teste de integração: avalia a funcionalidade de vários módulos quando integrados para formar uma única unidade, são testes que testam funcionalidades, e não o sistema como um todo. 

* Teste E2E (ponta a ponta): Simulam um ambiente real, isto é, sobem a aplicação ou abrem o navegador, preenchem formulários, clicam em botões e, por fim, verificam se aconteceu o que era esperado. Vai testar desde o início até o fim do projeto costumam demorar um tempo considerável pra rodar.

É importante sempre lembrar que a base da pirâmide é mais fácil de fazer e mais rápida para rodar enquanto o topo é mais difícil e lento.

## Dia 7:
No sétimo dia vimos sobre a linguagem para trabalhar com banco de dados a SQL, para isso veremos uma playlist no youtube com todas as funções explicadas, como ela funciona, como os bancos são criados, criação de tabelas, inserts, joins, deletes, consultas nas tabelas que retornam algo específico que desejamos, entre outras funcionalidades. Iremos manipular uma tabela de usuários com usuários cadastrados e uma tabela de produtos com produtos cadastrados, manipulei elas com consultas como nas questões propostas.

### SQL
**O que é SQL?**
SQL (*Structured Query Language*) é um conjunto de comandos de manipulação de banco de dados, para criar e manter a estrutura desse banco, além de incluir, excluir, modificar e pesquisar informações nas suas tabelas.
É uma linguagem declarativa, especifica-se o que deve ser feito e não como deve ser feito.

* DDL (Data Definition Language) <br>
`CREATE TABLE`
`ALTER TABLE`
`DROP TABLE`

* DML (Data Manipulation Language) <br>
`INSERT`
`DELETE`
`UPDATE`

* DQL (Data Query Language) <br>
`SELECT`

Criando um Tabela:
```sql
CREATE TABLE nome_da_tabela (
    atributo1 tipo_de_dado,
    atributo2 tipo_de_dado,
    atributo3 tipo_de_dado,
);
```

Apagando a tabela:
```sql
DROP TABLE nome_da_tabela;
```

Inserindo registros:
```sql
INSERT INTO nome_da_tabela(coluna1, coluna2) VALUES(valor1, valor2);
```

Atualizando registros:
```sql
UPDATE nome_da_tabela SET coluna1 = valor1, coluna2 = valor2
WHERE condicao
```

Removendo registros:
```sql
DELETE FROM nome_da_tabela WHERE condicao;
```

O que é uma chave primária (primary key)?
É um campo ou uma combinação de campos que define exclusivamente um registro;
Uma tabela possui uma única chave primária, nenhum dos campos podem ser **NULOS**.

Criar uma chave primária:
```sql
CREATE TABLE usuarios (
  id int PRIMARY KEY,
  nome varchar(100) NOT NULL,
  email varchar(100) NOT NULL UNIQUE
);
```

```sql
ALTER TABLE usuarios
ADD CONSTRAINT usuarios_pk PRIMARY KEY(id);
```

Remover uma chave primária:
```sql
ALTER TABLE usuarios
DROP CONSTRAINT usuarios_pk;
```

**Relacionamentos:**
* Um-Para_Um: Um registro numa tabela só pode ter um registro equivalente na outra tabela;
* Um-Para_Muitos: Um registro numa tabela pode ter muitos registros na outra tabela, uma chave primária vira chave estrangeira;
* Muitos-Para-Muitos: Muitos registros numa tabela podem ter muitos registros na outra tabela, uma tabela de junção para juntar duas tabelas (join table).

Ordenando as tabelas:
```sql
SELECT * FROM nome_da_tabela order by coluna_que_quiser;
```
Exemplo:
* Ordenar por ID (forma crescente):
```sql
SELECT * FROM nome_da_tabela order by id;
```

* Ordenar por ID (forma decrescente):
```sql
SELECT * FROM nome_da_tabela order by id desc;
```
**Joins**
Esse recurso permite juntarmos dados de tabelas distintas, a fim de enriquecer os dados retornados pros usuários.

* Inner Join:<br>
![Inner Join](/assets/assets_sql/inner_join.jpg)
* Left Join:<br>
![Left Join](/assets/assets_sql/left_join.jpg)
* Right Join:<br>
![Right Join](/assets/assets_sql/right_join.jpg)
* Full Join:<br>
![Full Join](/assets/assets_sql/full_join.jpg)

## Autor

Marjory Ane Toazza