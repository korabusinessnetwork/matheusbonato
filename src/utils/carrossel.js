/*
 * Contas do carrossel de pacotes. Funções puras: entram as medidas do
 * trilho, sai o estado dos botões e a distância de um passo.
 * Testadas em carrossel.test.js.
 */

/** Folga em px: o navegador arredonda a rolagem e o fim nunca bate exato. */
const FOLGA = 4

/**
 * Diz se dá para voltar e se dá para avançar.
 * `rolavel` é falso quando tudo cabe na tela (desktop largo): aí os botões
 * nem aparecem, porque não há para onde ir.
 */
export function estadoCarrossel({ scrollLeft = 0, scrollWidth = 0, clientWidth = 0 } = {}) {
  const rolavel = scrollWidth - clientWidth > FOLGA
  return {
    rolavel,
    podeVoltar: rolavel && scrollLeft > FOLGA,
    podeAvancar: rolavel && scrollLeft + clientWidth < scrollWidth - FOLGA,
  }
}

/** Um passo = a largura de um cartão mais o espaço entre cartões. */
export function passoCarrossel(larguraCartao = 0, espaco = 0) {
  return Math.max(0, larguraCartao + espaco)
}

/** Qual cartão está no começo do trilho agora (0, 1, 2…), para o "2 de 3". */
export function cartaoAtual(scrollLeft = 0, passo = 0, total = 1) {
  if (passo <= 0 || total <= 1) return 0
  return Math.min(total - 1, Math.max(0, Math.round(scrollLeft / passo)))
}
