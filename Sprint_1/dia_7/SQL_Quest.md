# Questões de SQL

## Com base na tabela de Usuários

![Tabela Usuários](/Sprint_1/assets/assets_sql/tabela_usuarios.jpg)

1. Realizar uma consulta que conte o número de registros na tabela.
```sql
SELECT COUNT(*) AS total_registros FROM usuarios;
```
![Exercício 1 - Usuários](/Sprint_1/assets/assets_sql/exer1_user.jpg)

2. Realizar uma consulta para encontrar o usuário com o id 10.
```sql
SELECT * FROM usuarios WHERE id = 10;
```
![Exercício 2 - Usuários](/Sprint_1/assets/assets_sql/exer2_user.jpg)

3. Realizar uma consulta para encontrar o usuário com o nome "Bruce Wayne".
```sql
SELECT * FROM usuarios WHERE nome = 'Bruce Wayne';
```
![Exercício 3 - Usuários](/Sprint_1/assets/assets_sql/exer3_user.jpg)

4. Realizar uma consulta para encontrar o usuário com o e-mail "ghost_silva@fantasma.com".
```sql
SELECT * FROM usuarios WHERE email = 'ghost_silva@fantasma.com';
```
![Exercício 4 - Usuários](/Sprint_1/assets/assets_sql/exer4_user.jpg)

5) Realizar uma consulta para deletar o usuário com e-mail "peterparker@marvel.com".
```sql
DELETE FROM usuarios WHERE email = 'peterparker@marvel.com';
```
![Exercício 5 - Usuários](/Sprint_1/assets/assets_sql/exer5_user.jpg)

## Com base na tabela de Produtos

![Tabela Produtos](/Sprint_1/assets/assets_sql/tabela_produtos.jpg)

1. Realizar uma consulta que apresente produtos com descrição vazia;
```sql
SELECT * FROM produtos WHERE descricao = '';
```
![Exercício 1 - Produtos](/Sprint_1/assets/assets_sql/exer1_prod.jpg)

2. Realizar uma consulta que apresente produtos com a categoria "games";
```sql
SELECT * FROM produtos WHERE categoria = 'games';
```
![Exercício 2 - Produtos](/Sprint_1/assets/assets_sql/exer2_prod.jpg)

3. Realizar uma consulta que apresente produtos com preço "0";
```sql
SELECT * FROM produtos WHERE preco = 0.0;
```
![Exercício 3 - Produtos](/Sprint_1/assets/assets_sql/exer3_prod.jpg)

4. Realizar uma consulta que apresente produtos com o preço maior que "100.00";
```sql
SELECT * FROM produtos WHERE preco > 100.0;
```
![Exercício 4 - Produtos](/Sprint_1/assets/assets_sql/exer4_prod.jpg)

5. Realizar uma consulta que apresente produtos com o preço entre "1000.00" e "2000.00";
```sql
SELECT * FROM produtos WHERE preco > 1000.0 and preco < 2000.0;
```
![Exercício 5 - Produtos](/Sprint_1/assets/assets_sql/exer5_prod.jpg)

6. Realizar uma consulta que apresente produtos em que o nome contenha a palavra "jogo";
```sql
SELECT * FROM produtos WHERE nome LIKE '%jogo%';
```
![Exercício 6 - Produtos](/Sprint_1/assets/assets_sql/exer6_prod.jpg)