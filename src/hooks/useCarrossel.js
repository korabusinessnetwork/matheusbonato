import { useCallback, useEffect, useRef, useState } from 'react'
import { estadoCarrossel, passoCarrossel, cartaoAtual } from '../utils/carrossel.js'

/**
 * Carrossel em cima de rolagem nativa: o dedo arrasta (e o snap do CSS
 * encaixa o cartão), e os botões só pedem para o trilho rolar um passo.
 * Nada de transform nem biblioteca: teclado, leitor de tela e trackpad
 * continuam funcionando como em qualquer lista.
 */
export function useCarrossel(total) {
  const trilho = useRef(null)
  const [estado, setEstado] = useState({ rolavel: false, podeVoltar: false, podeAvancar: false })
  const [atual, setAtual] = useState(0)

  const medirPasso = useCallback(() => {
    const el = trilho.current
    const primeiro = el?.firstElementChild
    if (!el || !primeiro) return 0
    const espaco = parseFloat(getComputedStyle(el).columnGap) || 0
    return passoCarrossel(primeiro.getBoundingClientRect().width, espaco)
  }, [])

  const atualizar = useCallback(() => {
    const el = trilho.current
    if (!el) return
    const novo = estadoCarrossel(el)
    setEstado(novo)
    // Com dois cartões à vista, o fim da fila chega antes do último cartão
    // encostar à esquerda: no fim, o contador mostra o último ("3 de 3").
    const fim = novo.rolavel && !novo.podeAvancar
    setAtual(fim ? total - 1 : cartaoAtual(el.scrollLeft, medirPasso(), total))
  }, [medirPasso, total])

  useEffect(() => {
    const el = trilho.current
    if (!el) return undefined
    atualizar()
    el.addEventListener('scroll', atualizar, { passive: true })
    window.addEventListener('resize', atualizar)
    return () => {
      el.removeEventListener('scroll', atualizar)
      window.removeEventListener('resize', atualizar)
    }
  }, [atualizar])

  const mover = useCallback(
    (direcao) => {
      const el = trilho.current
      if (!el) return
      const calmo = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
      el.scrollBy({ left: direcao * medirPasso(), behavior: calmo ? 'auto' : 'smooth' })
    },
    [medirPasso],
  )

  return {
    trilho,
    ...estado,
    atual,
    voltar: () => mover(-1),
    avancar: () => mover(1),
  }
}
