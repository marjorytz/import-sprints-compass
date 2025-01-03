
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
