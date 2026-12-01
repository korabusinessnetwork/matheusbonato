# Opções de identidade (rodada de layout v2, 01/12/2026)

Escolha do dono em 01/12/2026: **paleta D (Branco e azul elétrico) com a
tipografia 1 (Instrument Serif e Inter)**, já aplicada. As demais ficam como referência. Para trocar, mude só `src/styles/tokens.css` (e o
link de fontes no `index.html`). As capturas de cada opção aplicada ao site estão
no provador publicado junto da rodada.

## Paletas

Os tokens `--cor-tinta-78/65/20/12` e `--cor-acento-10` são a tinta e o acento com
alfa: ao trocar a paleta, recalcule-os com o rgb da nova tinta e do novo acento.

| Opção | papel | papel-2 | tinta | acento | acento-escuro | texto/fundo | botão |
|---|---|---|---|---|---|---|---|
| A, Grafite e lima (atual) | #23272b | #2e3439 | #eef1ec | #b8f14a | #96c92c | 13,2 | 11,3 |
| B, Noite e âmbar (sugestão) | #0f1a2b | #172539 | #edf0f5 | #ffb547 | #e89a22 | 15,3 | 9,9 |
| C, Papel e tijolo | #f3efe6 | #e8e2d5 | #1c1b19 | #b83f16 | #962f0d | 15,0 | 4,9 |
| D, Branco e azul elétrico | #f6f6f3 | #ebebe6 | #111318 | #2b44f0 | #1c31c4 | 17,2 | 6,1 |
| E, Vinho e rosa | #2a1620 | #36202b | #f7edf0 | #ff94b4 | #f06f96 | 14,9 | 8,2 |

Nas paletas claras (C e D) o `:focus-visible` do global.css usa o acento como anel,
que passa; confira só as superfícies invertidas (garantia, rodapé, cartão em destaque).

## Tipografia

| Opção | Display | Texto | Peso do título | Observação |
|---|---|---|---|---|
| 1, Instrument Serif e Inter (atual, sugestão) | Instrument Serif | Inter | 400 | Estreita: o topo cabe numa tela |
| 2, Fraunces e Inter | Fraunces | Inter | 400 | Mais calorosa, ocupa mais largura |
| 3, Space Grotesk e IBM Plex Sans | Space Grotesk | IBM Plex Sans | 500 | Larga: a prévia do topo sai da primeira tela |
| 4, DM Serif Display e DM Sans | DM Serif Display | DM Sans | 400 | Alto contraste, combina com C e D |
| 5, Bricolage Grotesque e Figtree | Bricolage Grotesque | Figtree | 600 | A mais marcante; também empurra a prévia |

As opções 3 e 5 pedem um token novo `--peso-display` (hoje os títulos herdam 400 do global.css).
