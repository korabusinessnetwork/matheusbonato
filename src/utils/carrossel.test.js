import { describe, expect, it } from 'vitest'
import { estadoCarrossel, passoCarrossel, cartaoAtual } from './carrossel.js'

describe('estadoCarrossel', () => {
  it('no começo: não volta, avança', () => {
    expect(estadoCarrossel({ scrollLeft: 0, scrollWidth: 1000, clientWidth: 400 })).toEqual({
      rolavel: true,
      podeVoltar: false,
      podeAvancar: true,
    })
  })

  it('no meio: volta e avança', () => {
    const estado = estadoCarrossel({ scrollLeft: 300, scrollWidth: 1000, clientWidth: 400 })
    expect(estado.podeVoltar).toBe(true)
    expect(estado.podeAvancar).toBe(true)
  })

  it('no fim, mesmo com arredondamento de 1px: volta, não avança', () => {
    const estado = estadoCarrossel({ scrollLeft: 599, scrollWidth: 1000, clientWidth: 400 })
    expect(estado.podeVoltar).toBe(true)
    expect(estado.podeAvancar).toBe(false)
  })

  it('tudo cabe na tela: não é rolável e nenhum botão age', () => {
    expect(estadoCarrossel({ scrollLeft: 0, scrollWidth: 1100, clientWidth: 1100 })).toEqual({
      rolavel: false,
      podeVoltar: false,
      podeAvancar: false,
    })
  })

  it('sem medidas (antes de montar) não quebra', () => {
    expect(estadoCarrossel().rolavel).toBe(false)
  })
})

describe('passoCarrossel', () => {
  it('soma cartão e espaço, nunca negativo', () => {
    expect(passoCarrossel(320, 12)).toBe(332)
    expect(passoCarrossel(-5, 0)).toBe(0)
  })
})

describe('cartaoAtual', () => {
  it('arredonda para o cartão mais próximo e respeita os limites', () => {
    expect(cartaoAtual(0, 332, 3)).toBe(0)
    expect(cartaoAtual(340, 332, 3)).toBe(1)
    expect(cartaoAtual(5000, 332, 3)).toBe(2)
    expect(cartaoAtual(100, 0, 3)).toBe(0)
  })
})
