# 02, DESIGN SYSTEM

> Fonte única de verdade visual. A implementação dos tokens está em
> `src/styles/tokens.css`; este documento explica **por que** cada escolha existe.

## Direção

**Editorial suíço claro.** Grid rígido, muito respiro, fio de 1px como elemento
estrutural, canto reto, seções numeradas (01, 02, 03…) como capítulos de revista.
A página deve parecer feita por um estúdio de design, porque o produto vendido
é justamente critério visual somado a engenharia.

## Cor

| Token | Valor | Uso |
|---|---|---|
| `--cor-papel` | `#F6F6F3` | Fundo base, branco quente |
| `--cor-papel-2` | `#EBEBE6` | Faixa alternada (Método, Dúvidas) |
| `--cor-tinta` | `#111318` | Texto e superfície invertida (Garantia, rodapé) |
| `--cor-tinta-78/65/20/12` | tinta com alfa | Texto secundário, apoio, bordas, fios |
| papel com alfa | `color-mix(in srgb, var(--cor-papel) N%, transparent)` | Texto e fios sobre superfície invertida |
| `--cor-acento` | `#2B44F0` | **Só o que converte**: CTA, números, ênfase |

**Regra do acento**: se ele estiver em toda parte, não chama atenção em lugar
nenhum. O azul marca o caminho da conversão e nada mais.

Contraste: tinta sobre papel ≈ 17.2:1 (AAA); texto do botão (papel sobre
acento) ≈ 6.1:1 e texto de apoio (tinta-65) ≈ 5.4:1 no pior fundo, ambos AA. Os tokens são nomeados por papel, não por valor: `papel` é
sempre superfície e `tinta` é sempre o oposto dela, então quem inverte a
polaridade (rodapé, cartão em destaque, seção da garantia) continua correto
sem tocar em componente nenhum.

## Tipografia

- **Display**: `Instrument Serif`, títulos, números e preços.
  Fallback real: `Iowan Old Style, Georgia, Times New Roman, serif`. A página foi
  verificada com a fonte externa bloqueada e continua legível e bem proporcionada.
- **Texto**: `Inter`, corpo, rótulos, botões. Fallback: pilha de sistema.
- **Escala fluida** (`clamp` com `min()` de largura e altura): o mesmo token
  serve celular e desktop, e em monitor baixo (1024x768, notebook 1366x768,
  uns 600px úteis) o título encolhe pela altura. Abaixo de 800px de altura,
  topo, aberturas de seção e cartões de pacote entram num modo compacto
  (`max-height: 50rem`) para o botão principal e o cartão inteiro caberem na tela.
- Rótulo de campo e etiqueta de seção: versalete com `--letra-etiqueta` (0.14em),
  em `--t-micro` (13px). **Texto corrido nunca desce de `--t-pequeno` (14px)**:
  dica de campo, aviso, legenda e rodapé incluídos.

## Espaço

Régua base de 8px (`--e-1` a `--e-10`). Respiro vertical de seção via
`--secao-y` (fluido, 3rem → 6rem; era 4.5rem → 9rem e deixava telas quase vazias). Margem lateral fluida via `--margem-lateral`.

## Forma e movimento

- Canto reto (`--raio-0`): é o padrão suíço; borda arredondada suavizaria demais.
- Fios de 1px (`--fio`) separam tudo, não há sombra nem cartão flutuante.
- Movimento: revelação no scroll (18px + fade, `--d-lenta` com ease de saída) e
  preenchimento do botão de baixo para cima. **`prefers-reduced-motion` zera
  todas as durações** e o conteúdo nunca depende de animação para aparecer.

## Componentes visuais

| Componente | Papel |
|---|---|
| `Secao` | Moldura: número + etiqueta + fio + respiro |
| `AberturaSecao` | Título e texto de abertura; com texto, vira duas colunas a partir de 60rem (título à esquerda, texto à direita) |
| `Botao` | `<a>` ou `<button>`; variantes primário/secundário/fantasma |
| `Revelar` | Revelação no scroll, com escalonamento opcional |
| `BarraFixa` | CTA fixo no rodapé do celular |
| `PreviaMensagem` | A mensagem do WhatsApp desenhada como conversa: exemplo no topo (marcado como exemplo), ao vivo no formulário |
| `CampoTexto` / `GrupoOpcoes` | Campos do formulário, com erro colado no campo |

## White-label

Trocar `tokens.css` re-skina a página inteira; trocar `src/constants/` troca a
marca e a oferta. Nenhum componente precisa ser aberto (ADR-002).
