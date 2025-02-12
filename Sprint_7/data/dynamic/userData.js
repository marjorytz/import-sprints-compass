import faker from "https://cdnjs.cloudflare.com/ajax/libs/Faker/3.1.0/faker.min.js";

export const fakerUserData = () => ({
    nome: faker.name.firstName() + ' ' + faker.name.lastName(), // Gera o nome completo
    email: new Date().getTime() + faker.internet.email(), // Gera email aleatório com base na hora
    password: faker.internet.password(), // Gera uma senha aleatória
    administrador: 'true',
});