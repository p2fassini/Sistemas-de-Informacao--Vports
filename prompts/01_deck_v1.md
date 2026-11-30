# 01 · Tema, pesquisa e deck v1 (20 a 27/10/2026)

**Quem:** Antônio · **Ferramenta:** Claude (chat com pesquisa na web e editor de slides)
Prompts transcritos do histórico da conversa; entre colchetes, o que foi anexado ou um resumo quando o texto exato não foi guardado.

---

## Prompt 1 · pedir a proposta
> faça um apresentação mostrando uma proposta de um trabalho de consultoria que vai se propor a se debruçar sobre um caso real de engenharia do mercado, usando conhecimentos de Sistema de Informação. A ideia aqui é que usemos diagramas meio estilo BPMN, linguagem como atores, processos, etc.
>
> A empresa de engenharia deve ser a Vports (privatizada no leilão do Tarcisio) e o problema que queremos resolver usando sistemas de informação é leitura de navios, cargas, etc. (usa você seu conhecimento para entender o que cabe melhor aqui. Eu sei que eles enquanto donos da autoridade portuária usam algum sistema para monitoramento dos navios, mas vamos discutindo).
>
> Use as cores da Vports e faça uma apresentação de 3 páginas. É fundamental que exista um slide com esse diagrama da foto uploadeada.
>
> [anexo: foto do quadro da aula de 20/10]

**Técnica:** zero-shot, com objetivo, domínio, contexto e formato de saída; deixa a definição do problema aberta ("usa você seu conhecimento").
**O que saiu:** pesquisa (VTMIS de Vitória com Navi-Harbor, Porto Sem Papel do Serpro, dados da Vports) e deck de 3 slides: proposta, quadro G·O·T → SI e processo em estilo BPMN com 4 raias.
**O que o modelo declarou que chutou:** cores da marca (não achou o manual), leitura de G·O·T como Gestão, Organização e Tecnologia, e a numeração do ciclo do quadro.
**Revisão humana:** conferimos a leitura do quadro com a aula; mantivemos o problema como *hipótese a validar*.

## Prompt 2 · contexto da empresa
> [pedido para acrescentar um slide inicial "Quem é a Vports", com histórico e números]

**O que saiu:** slide com linha do tempo (Codesa → leilão de 2022 → resultados 2024–2026) e perfil dos três portos.

## Prompt 3 · entender o domínio
> O que é o VTMIS? Me dá um contexto maior sobre o problema e o que queremos resolver
>
> (resposta seguinte: "por aqui mesmo" / "pelo texto", isto é, explicar no chat, sem mexer nos slides)

**O que saiu:** analogia com a torre de controle de aeroporto; a vida de uma escala em 7 passos; "o VTMIS sabe *onde* o navio está, o Porto Sem Papel sabe *o que* ele traz, o terminal sabe *quando* consegue operar".
**Uso no trabalho:** virou o fio condutor do diagnóstico ("três verdades") e da pergunta-chave.

## Prompt 4 · glossário
> O problema é que tem muitas siglas nos slides. Não estou acompanhando 100%. Me explica o que significa cada uma delas: DUV, AIS, TOS, CCO/VTS

**O que saiu:** definições e a relação "VTS é o serviço, VTMIS é o sistema, CCO é o lugar".
**Lição:** o LLM escreve para quem já sabe; pedir glossário cedo evita slides que só o autor entende.
