
import assert from 'assert'
import { expect } from "chai"
import Calculadora from '../src/Calculadora.js'

describe('Testes de Soma', () => {
    it('Deve somar 4 e 5 resultando em 9', () => {
        let resultado = Calculadora.soma(4, 5)
       expect(resultado).to.be.equals(9)
    })
    it('Deve somar -4 e 5 resultando em 1', () => {
        let resultado = Calculadora.soma(-4, 5)
       expect(resultado).to.be.equals(1)
    })
    it('Deve somar -4 e -4 resultando em -8', () => {
        let resultado = Calculadora.soma(-4, -4)
       expect(resultado).to.be.equals(-8)
    })
})

describe('Testes de Subtração', () => {
    it('Deve subtrair 4 e 5 resultando em -1', () => {
        let resultado = Calculadora.sub(4, 5)
       expect(resultado).to.be.equals(-1)
    })
    it('Deve subtrair -4 e 5 resultando em -9', () => {
        let resultado = Calculadora.sub(-4, 5)
       expect(resultado).to.be.equals(-9)
    })
    it('Deve subtrair -4 e -4 resultando em 0', () => {
        let resultado = Calculadora.sub(-4, -4)
       expect(resultado).to.be.equals(0)
    })
})

describe('Testes de Multiplicação', () => {
    it('Deve multiplicar 1 e 2 resultando em 2', () => {
        let resultado = Calculadora.mult(1, 2)
       expect(resultado).to.be.equals(2)
    })
    it('Deve multiplicar -4 e 2 resultando em -8', () => {
        let resultado = Calculadora.mult(-4, 2)
       expect(resultado).to.be.equals(-8)
    })
    it('Deve multiplicar -4 e 0 resultando em 0', () => {
        let resultado = Calculadora.mult(-4, 0)
       expect(resultado).to.be.equals(0)
    })
})

describe('Testes de Divisão', () => {
    it('Deve dividir 8 por 2 resultando em 4', () => {
        let resultado = Calculadora.div(8, 2)
       expect(resultado).to.be.equals(4)
    })
    it('Deve dividir -4 por 2 resultando em -2', () => {
        let resultado = Calculadora.div(-4, 2)
       expect(resultado).to.be.equals(-2)
    })
    it('Deve dividir 5 por 0 resultando em Erro', () => {
        let resultado = Calculadora.div(-4, 0)
       expect(resultado).to.throw("Não é possível dividir por zero")
    })
})

/*
Testes feitos como aprendizado
describe('Meu primeiro teste', () => {
    it.only('Verificar a variável "aux"', () => {
        let aux = 2
        //assert.strictEqual(aux, 2)
        expect(aux).to.be.equals(2).and.to.be.a('number')
    })
    it.only('Verificar outra variável', () => {
        let aux = 'carro'
        //assert.strictEqual(aux, 'carro')
        expect(aux).to.be.equals('carro').and.not.equals('chevete')
    })
})

describe('Meu segundo teste', () => {
    it('Verificar uma igualdade', () => {
        let aux = 2
        //assert.notStrictEqual(aux, '2')
    })
    it('Verificar uma desigualdade', () => {
        let aux = 'carro'
        //assert.notStrictEqual(aux, 'charrete')
    })
})
*/
