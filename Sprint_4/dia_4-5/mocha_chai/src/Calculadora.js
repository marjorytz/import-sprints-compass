
export default class Calculadora {
    static soma(a, b) {
        return a + b
    }

    static sub(a, b) {
        return a - b
    }

    static mult(a, b) {
        return a * b
    }

    static div(a, b) {
        if (b == 0) {
            throw new Error('Não é possível dividir por zero');
        }

        return a / b
    }

    static pot(a, b) {
        return a ** b
    }

    static fatorial(n) {
        if (n < 0){
            throw new Error('Entrada inválida, fatorial não aceita números negativos');
        }
        
        if (n === 0 || n === 1) return 1;

        let resultado = 1;
        for (let i = 2; i <= n; i++) {
            resultado *= i;
        }

        return resultado;
    }
}