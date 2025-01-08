## Dia 4-5
Instalação do NodeJS, do Mocha e do Chai, explicação sobre o que é o Mocha e o Chai.

### TDD com Mocha e Chai

#### **Mocha**

Ferramente para construir testes no nosso projeto usando javaScript, ele fornece uma estrutura para armar esses testes.

O describe é a descrição dos testes, o que vai ser escrito para depois testar, serie de validações dentro desse describe. Como se fosse o título de todos os testes.

#### **Chai**

O Chai serve para dar uma leitura mais dinâmica ao código, conseguir ler e interpretar mais facilmente.

---

# **Relatório: Testes feitos na classe Calculadora**

## **1. Introdução**
Este relatório descreve uma calculadora desenvolvida em JavaScript, que realiza operações matemáticas básicas e avançadas. Os testes das funcionalidades da calculadora foram implementados utilizando Mocha e Chai para garantir a correção das operações.

---

## **2. Descrição da Calculadora**
A classe Calculadora contém métodos estáticos para realizar as seguintes operações:

* Soma (soma(a, b)): Retorna a soma de dois números.

* Subtração (sub(a, b)): Retorna a subtração do segundo número do primeiro.

* Multiplicação (mult(a, b)): Retorna o produto de dois números.

* Divisão (div(a, b)): Retorna a divisão do primeiro número pelo segundo, lançando um erro se o divisor for zero.

* Potenciação (pot(a, b)): Retorna o resultado de elevar o primeiro número à potência do segundo.

* Fatorial (fatorial(n)): Retorna o fatorial de um número não negativo, lançando um erro para entradas negativas.

---

## **3. Testes com Mocha e Chai**
Os testes foram implementados para validar cada operação, incluindo cenários normais e casos de erro.

### **3.1 Testes de Soma**
* Caso Normal: Soma de números positivos e negativos.

* Resultado Esperado: Verifica se o resultado é o valor correto esperado.

### **3.2 Testes de Subtração**
* Caso Normal: Subtração de números positivos e negativos.

* Resultado Esperado: Verifica se o resultado é o valor correto esperado.

### **3.3 Testes de Multiplicação**
* Caso Normal: Multiplicação de números positivos e negativos, incluindo multiplicação por zero.

* Resultado Esperado: Verifica se o resultado é o valor correto esperado.

### **3.4 Testes de Divisão**
* Caso Normal: Divisão de números, incluindo divisão por zero.

* Resultado Esperado: Verifica se o resultado é o valor correto esperado ou se um erro é lançado no caso de divisão por zero.

### **3.5 Testes de Potenciação**
* Caso Normal: Potenciação de números positivos e negativos.

* Resultado Esperado: Verifica se o resultado é o valor correto esperado.

### **3.6 Testes de Fatorial**
* Caso Normal: Cálculo do fatorial para números não negativos.

* Resultado Esperado: Verifica se o resultado é o valor correto esperado ou se um erro é lançado para entradas negativas.

---

## **4. Conclusão**
A classe Calculadora foi implementada com sucesso e os testes demonstram que as operações funcionam conforme o esperado. Os testes cobrem uma variedade de cenários para garantir a robustez do código.