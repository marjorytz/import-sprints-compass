const { faker } = require('@faker-js/faker');
const fs = require('fs');

function generateUser() {
    return {
        nome: faker.person.fullName(),
        email: faker.internet.email(),
        password: faker.internet.password(8),
        administrador: faker.datatype.boolean().toString()
    };
}

// Gerar múltiplos usuários
function generateUsers(qtd) {
    const users = [];
    for (let i = 0; i < qtd; i++) {
        users.push(generateUser());
    }
    return users;
}

// Salvar em um arquivo JSON
const users = generateUsers(50); // Gera 50 usuários
fs.writeFileSync('dynamic/users.json', JSON.stringify(users, null, 2));

console.log('Arquivo de usuários gerado com sucesso!');
