import { calcularFrete, cepValido, formatarCep } from '../data/frete.js'

describe('frete', () => {
  it('formata o CEP enquanto a pessoa digita', () => {
    expect(formatarCep('86010')).toBe('86010')
    expect(formatarCep('86010000')).toBe('86010-000')
    expect(formatarCep('86a01-0000999')).toBe('86010-000')
  })

  it('só aceita CEP com 8 números', () => {
    expect(cepValido('8601-00')).toBe(false)
    expect(cepValido('86010-000')).toBe(true)
  })

  it('calcula frete e prazo só para CEP válido', () => {
    expect(calcularFrete('8601')).toBeNull()
    expect(calcularFrete('86010-000')).toEqual({ valor: 19, prazo: 7 })
    expect(calcularFrete('01001-000')).toEqual({ valor: 29, prazo: 10 })
  })
})
