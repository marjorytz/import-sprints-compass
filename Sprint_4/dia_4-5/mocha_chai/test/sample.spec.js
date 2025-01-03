
import assert from 'assert'
import { expect } from "chai"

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

