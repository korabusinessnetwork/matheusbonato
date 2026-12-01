import { describe, expect, it } from 'vitest'
import { SECOES } from './contato.js'
import * as conteudo from './conteudo.js'

describe('menu e seções falam a mesma língua', () => {
  it('cada item do menu tem o mesmo nome da etiqueta da seção', () => {
    const etiquetas = Object.values(conteudo)
      .filter((bloco) => bloco && typeof bloco === 'object' && 'etiqueta' in bloco && 'numero' in bloco)
      .map((bloco) => bloco.etiqueta)
    for (const secao of SECOES) {
      expect(etiquetas).toContain(secao.rotulo)
    }
  })

  it('não repete rótulo', () => {
    const rotulos = SECOES.map((secao) => secao.rotulo)
    expect(new Set(rotulos).size).toBe(rotulos.length)
  })
})
