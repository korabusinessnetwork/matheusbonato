import { montarMensagemPedido } from '../../lib/whatsapp.js'
import { separarNegrito } from '../../utils/formatar.js'
import { MARCA } from '../../constants/contato.js'
import './PreviaMensagem.css'

/**
 * A mensagem que chega no WhatsApp, desenhada como uma conversa.
 * Mostra o mecanismo da página em vez de só contar: o formulário vira um
 * pedido escrito. No topo usa um pedido de exemplo (e diz que é exemplo);
 * no formulário, o pedido que a pessoa está montando, ao vivo.
 */
export function PreviaMensagem({ pedido, rotulo, legenda, aoVivo = false, className = '' }) {
  const linhas = montarMensagemPedido(pedido).split('\n')

  return (
    <figure className={`previa ${className}`.trim()}>
      <div className="previa__barra">
        <span className="previa__avatar" aria-hidden="true">
          {MARCA.nome.charAt(0)}
        </span>
        <span className="previa__contato">
          <span className="previa__nome">{MARCA.nome}</span>
          <span className="previa__status">{rotulo}</span>
        </span>
      </div>

      <div className="previa__conversa" aria-live={aoVivo ? 'polite' : undefined}>
        <p className="previa__balao">
          {linhas.map((linha, indice) => (
            <span
              key={indice}
              className={linha ? 'previa__linha' : 'previa__linha previa__linha--vazia'}
            >
              {separarNegrito(linha).map((parte, posicao) =>
                parte.negrito ? (
                  <strong key={posicao}>{parte.texto}</strong>
                ) : (
                  <span key={posicao}>{parte.texto}</span>
                ),
              )}
            </span>
          ))}
        </p>
      </div>

      {legenda ? <figcaption className="previa__legenda">{legenda}</figcaption> : null}
    </figure>
  )
}
