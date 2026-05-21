# Questões de NoSQL

## Com base nos Usuários listados

![Tabela de Usuários](/Sprint_1/assets/assets_nosql/tabela_usuarios.jpg)

1. Realizar uma consulta que conte o número de registros existentes.
```javascript
    db.usuarios.countDocuments();
```
![Exercício 1 - Usuários](/Sprint_1/assets/assets_nosql/exer1_usuario.jpg)

2. Realizar uma consulta para alterar o usuário com o nome "Teste Start" para "Teste Finish".
```javascript
    db.usuarios.updateOne(
    { nome: "Teste Start" }, 
    { $set: { nome: "Teste Finish" } }
    );
```
![Exercício 2 - Usuários](/Sprint_1/assets/assets_nosql/exer2_usuario.jpg)

3. Realizar uma consulta para encontrar o usuário com o nome "Bruce Wayne".
```javascript
    db.usuarios.findOne(
    { nome: "Bruce Wayne" } 
    );
```
![Exercício 3 - Usuários](/Sprint_1/assets/assets_nosql/exer3_usuario.jpg)

4. Realizar uma consulta para encontrar o usuário com o e-mail "ghost_silva@fantasma.com".
```javascript
    db.usuarios.findOne({
    email: "ghost_silva@fantasma.com",
    });
```
![Exercício 4 - Usuários](/Sprint_1/assets/assets_nosql/exer4_usuario.jpg)

5. Realizar uma consulta para deletar o usuário com e-mail "peterparker@marvel.com".
```javascript
db.usuarios.deleteOne(
  { email: "peterparker@marvel.com" } // Critério de busca
);
```
![Exercício 5 - Usuários](/Sprint_1/assets/assets_nosql/exer5_usuario.jpg)

## Com base nos Produtos listados

![Tabela de Produtos](/Sprint_1/assets/assets_nosql/tabela_produtos.jpg)

1. Realizar uma consulta que apresente produtos com descrição vazia;
```javascript
    db.produtos.find({ descricao: "" });
```
![Exercício 1 - Produtos](/Sprint_1/assets/assets_nosql/exer1_produtos.jpg)

2. Realizar uma consulta que apresente produtos com a categoria "games";
```javascript
    db.produtos.find({
    categoria: "games",
    });
```
![Exercício 2 - Produtos](/Sprint_1/assets/assets_nosql/exer2_produtos.jpg)

3. Realizar uma consulta que apresente produtos com preço "0";
```javascript
    db.produtos.find({ preco: 0 });
```
![Exercício 3 - Produtos](/Sprint_1/assets/assets_nosql/exer3_produtos.jpg)

4. Realizar uma consulta que apresente produtos com o preço maior que "100.00";
```javascript
    db.produtos.find({
    preco: { $gt: 100.0 },
    });
```
![Exercício 4 - Produtos](/Sprint_1/assets/assets_nosql/exer4_produtos.jpg)

5. Realizar uma consulta que apresente produtos com o preço entre "1000.00" e "2000.00";
```javascript
    db.produtos.find({
    preco: { $gte: 1000.0, $lte: 2000.0 },
    });
```
![Exercício 5 - Produtos](/Sprint_1/assets/assets_nosql/exer5_produtos.jpg)

6. Realizar uma consulta que apresente produtos em que o nome contenha a palavra "jogo".
```javascript
    db.produtos.find({
    nome: {
        $regex: "jogo",
    },
    });
```
![Exercício 6 - Produtos](/Sprint_1/assets/assets_nosql/exer6_produtos.jpg)