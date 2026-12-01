import { PROVAS } from '../../constants/conteudo.js'
import { Secao, AberturaSecao } from '../shared/Secao.jsx'
import { Revelar } from '../shared/Revelar.jsx'
import './Provas.css'

/**
 * Print dentro de uma moldura de navegador, com o endereço real em cima.
 * Com `url`, a barra inteira é um link que abre o site de verdade em outra
 * aba: quem duvida do print confere na hora.
 */
function Print({ imagem }) {
  const bolinhas = (
    <span className="print__bolinhas" aria-hidden="true">
      <i />
      <i />
      <i />
    </span>
  )

  return (
    <figure className="print">
      <div className="print__moldura">
        {imagem.url ? (
          <a
            className="print__barra print__barra--link"
            href={imagem.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${PROVAS.abrirSite}: ${imagem.endereco}, abre em outra aba`}
          >
            {bolinhas}
            <span className="print__endereco">{imagem.endereco}</span>
            <span className="print__abrir" aria-hidden="true">
              {PROVAS.abrirSite}
            </span>
          </a>
        ) : (
          <div className="print__barra">
            {bolinhas}
            <span className="print__endereco">{imagem.endereco}</span>
          </div>
        )}
        <img
          className="print__imagem"
          src={imagem.src}
          alt={imagem.alt}
          width="1920"
          height="1200"
          loading="lazy"
          decoding="async"
        />
      </div>
      <figcaption className="print__legenda">{imagem.legenda}</figcaption>
    </figure>
  )
}

export function Provas() {
  const comPrint = PROVAS.projetos.filter((projeto) => projeto.imagens?.length)
  const soTexto = PROVAS.projetos.filter((projeto) => !projeto.imagens?.length)
  const temCases = PROVAS.cases.lista.length > 0

  return (
    <Secao id="provas" numero={PROVAS.numero} etiqueta={PROVAS.etiqueta}>
      <AberturaSecao id="provas" titulo={PROVAS.titulo} texto={PROVAS.texto} />

      {comPrint.map((projeto) => (
        <Revelar
          key={projeto.nome}
          className={`destaque ${projeto.imagens.length === 1 ? 'destaque--um-print' : ''}`.trim()}
        >
          <div className="destaque__texto">
            <span className="projeto__tipo">{projeto.tipo}</span>
            <h3 className="projeto__nome">{projeto.nome}</h3>
            <p className="projeto__texto">{projeto.texto}</p>
          </div>
          <div className="destaque__prints">
            {projeto.imagens.map((imagem) => (
              <Print key={imagem.src} imagem={imagem} />
            ))}
          </div>
        </Revelar>
      ))}

      <ul className="projetos">
        {soTexto.map((projeto, indice) => (
          <Revelar key={projeto.nome} como="li" className="projeto" atraso={indice % 3}>
            <div className="projeto__cabeca">
              <h3 className="projeto__nome">{projeto.nome}</h3>
              <span className="projeto__tipo">{projeto.tipo}</span>
            </div>
            <p className="projeto__texto">{projeto.texto}</p>
          </Revelar>
        ))}
      </ul>

      {/* Sem case real, nada aparece aqui: o convite para virar o primeiro case
          mora junto da oferta, na seção de pacotes. */}
      {temCases ? (
        <Revelar className="cases">
          <h3 className="cases__titulo">{PROVAS.cases.titulo}</h3>
          <ul className="cases__lista">
            {PROVAS.cases.lista.map((caso) => (
              <li key={caso.cliente} className="caso">
                <span className="caso__resultado">{caso.resultado}</span>
                <span className="caso__cliente">{caso.cliente}</span>
                <p className="caso__detalhe">{caso.detalhe}</p>
              </li>
            ))}
          </ul>
        </Revelar>
      ) : null}
    </Secao>
  )
}
