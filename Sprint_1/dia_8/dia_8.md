## Dia 8:
No oitavo dia teremos a linguagem NoSQL, é uma forma de trabalhar com bancos de dados não relacionais, ou seja, que armazenam dados de forma diferente das tabelas relacionais, fiz anotações sobre os principais comandos e a resolução dos exercícios.

### NOSQL
NoSQL é uma forma de trabalhar com bancos de dados não relacionais, ou seja, que armazenam dados de forma diferente das tabelas relacionais.

**Principais comandos:**
Principais comandos usados no NoSQL:

Inserir um dado:
```javascript
  db.usuarios.insertOne({
    nome: "Carlos",
    idade: 30,
    profissão: "Programador"
  });
```

Inserir vários dados:
```javascript
  db.usuarios.insertMany([
    { nome: "Carlos", idade: 30 },
    { nome: "Maria", idade: 45 },
  ]);
```

Contar quantos dados existem:
```javascript
  db.usuarios.countDocuments();
```

Achar um dado:
```javascript
  db.usuarios.findOne({
    nome: "Peter Parker"
  });
```

Achar vários dados:
```javascript
  db.usuarios.findMany({
    nome: "João"
  });
```

Mostrar os dados:
```javascript
  db.usuarios.find().pretty();
```

Atualizar um dado:
```javascript
  db.usuarios.updateOne(
    { nome: "Carlos" }, 
    { $set: { esta_empreago: true } })
```

Atualizar vários dados:
```javascript
  db.usuarios.updateMany(
    { }, 
    { $set: { salario: 3000 } })
```

Deletar um:
```javascript
  db.usuarios.deleteOne({
    email: "peterparker@marvel.com"
  });
```

Deletar vários:
```javascript
  db.usuarios.deleteMany({
    email: "peterparker@marvel.com"
  });
```

Deletar uma collection:
```javascript
  db.usuarios.drop();
```

**Operadores:**
* Maior que: `$gt:`
* Maior ou igual que: `$gte:`
* Menor que: `$lt:`
* Menor ou igual que: `$lte:`
* Incremento: `$inc:`

## Autor

Marjory Ane Toazza