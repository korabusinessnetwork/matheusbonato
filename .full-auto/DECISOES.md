# Decisões tomadas no lugar do Matheus

- **Sem frentes paralelas.** Todas as tarefas mexem em tokens.css e em componentes compartilhados; paralelizar só geraria conflito.
- **Ciclo spec, build, review feito em linha por tarefa**, sem invocar o /ciclo dez vezes: a rodada é de layout em um repositório pequeno, e cada invocação recarregaria o contexto inteiro. O critério de pronto de cada tarefa está em TAREFAS.md e foi verificado com captura de tela.
- **Prova visual só com print real.** O CLAUDE.md do site proíbe inventar prova; tela de mentira com número fictício seria isso. Uso prints de sistemas que estão públicos; o que não tiver print fica só com texto.
- **Prévia da mensagem no hero** usa um pedido de exemplo marcado como exemplo; mostra o mecanismo, não um cliente.
- **Linha do tempo (2023 para 2026):** é fato da sua história, não mudei; ficou como pendência.
- **Não fiz merge na main** (a Vercel publica a main em produção). Fica na branch para você revisar.
