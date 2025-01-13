## Dia 3

### Linguagem de programação Javascript

#### **Variáveis**

* Um dos conceitos mais usados da programação;

* Serve para guardar um valor que será usado em alguma parte do programa.

```javascript
    let idade = 5;
    console.log(idade);
```

#### **Constantes**

* Ao contrário das variáveis que podem ser modificadas no decorrer do código, uma constante segue o mesmo valor até o final;

* Não podem ser alteradas.

#### **Tipos Primitivos**

**Por Valor**

```javascript
    let nome = 'Marjory' // string literal
    let idade = 20 // number literal
    let estaAprovado = true; // boolean
    let sobrenome = undefined // undefined
    let corSelecionada = null // redefinir um valor
```

**Por Referência**

* Objetos, arrays(vetores) e funções.

#### **Tipagem Dinâmica**

* Linguagem dinâmica;

* Não precisa definir o tipo da variável, ele descobre em tempo de execução.


#### **Objetos**

* Objetos são um tipo primitivo por *Referência*;

* Vai juntar informações em um lugar só, que você pode acessar pela propriedade daquele objeto.

```javascript
    let pessoa = {
        nome: 'Marjory',
        idade: 20,
        estaAprovado: true,
        sobrenome: 'Toazza',
        curso: 'Ciência da Computação',
        cidade: 'Ipiranga do Sul',
        altura: 1.70
    };
```

#### **Arrays**

* Conjunto de dados que pode ser acessado por um índice;

```javascript
    let familia = [26, 45, 'marjory', true]
```

#### **Funções**

* Faz parte da base de todo software;

* Controla o fluxo de execução.

```javascript
    let corSite = "azul";
    function resetaCor(){
        corSite = "";
    }
```

**Tipos de funções**

* Função que não tem retorno;

* Função que tem retorno (return).

#### **Operadores**

**Operador Aritmético(matemáticos)**

* Realiza operações matemáticas (+ | - | / | *).

**Operador de Atribuição**

* Atribui valores a variáveis (= | += | -=).

**Operador de Igualdade**

* Igualdade estrita:

Compara além do valor o tipo dele, número, string, etc.

```javascript
    console.log(1 === 1); // são iguais
    console.log('1' === 1); // não são iguais
```

* Igualdade solta:

Não compara o tipo, apenas o valor;

```javascript
    console.log(1 == 1); // são iguais
    console.log('1' == 1); // são iguais
```

**Operador Ternário**

* Comparações mais simples, sem código tripa;

```javascript
    let pontos = 200;
    let tipo = pontos > 100 ? 'premium' : 'comum'; // ? verdadeiro : falso
    console.log(tipo); // premium
```

**Operador Lógico**

* Toma decisões baseados em múltiplas decisões.

* Operador E (&&): Retorna TRUE se as duas condições avaliadas forem verdadeiras;

* Operador OU (||): Retorna TRUE se ao menos uma das condições forem verdadeiras;

* Operador NOT (!): Nega a afirmação.

#### **If e Else**

* Se isso for verdadeiro faça isso, se não faça aquilo.

```javascript
    if(condicao){
        // codigo a ser executado
    }
    else if(outraCondicao){
        // codigo a ser executado
    }
    else{
        // codigo a ser executado
    }
```

#### **Switch Case**

* Parecido com o if, porém mais compacto, sem uma condição muito grande.

```javascript
    switch(condicao){
        case 1:
            // codigo a ser executado
            break;
        case 2:
            // codigo a ser executado
            break
        default:
            // codigo a ser executado
    }
```

#### **Laço For**

* Laço de repetição.

```javascript
    for(let i = 0; i < 5; i++){
        // repete o código até i ser < que 5
    }
```

#### **Laço While**

* Laço de repetição.

```javascript
    let i = 0;

    while(i < 5){
        // repete o código até i ser < que 5
        i++
    }
```

#### **Do While**

* Executa uma vez antes de analisar a condição.

```javascript
    let i = 0;

    do{
        // repete o código até i ser < que 5
        i++
    } while(i < 5);
```
