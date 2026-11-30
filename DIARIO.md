# Livro diário do grupo

Registro do que foi feito em cada etapa, com os documentos associados. Granularidade: uma entrada por marco de trabalho.
Legenda: 👤 quem fez · 📎 documentos · 🤖 uso de LLM

---

### 20/10/2026 · Aula: o modelo G·O·T → SI e o enunciado
- O professor apresentou no quadro o modelo Desafios → G·O·T (Gestão, Organização, Tecnologia) → SI → Soluções, com LLMs sob controle humano e o ciclo planejar, organizar, construir/motivar e controlar.
- Enunciado: proposta de consultoria em SI para um caso real de engenharia.
- 👤 Dupla · 📎 foto do quadro (reproduzida no slide 4)

### 20 a 27/10 · Escolha do tema e deck v1
- Tema escolhido: **Vports** (autoridade portuária privatizada em 2022) e o problema de "ler" navios e cargas.
- Pesquisa: VTMIS de Vitória (desde 2017, Navi-Harbor desde 2020), Porto Sem Papel (Serpro), dados financeiros e operacionais da Vports.
- Enquadramento do problema como **integração** entre VTMIS, Porto Sem Papel e sistemas dos terminais (hipótese a validar).
- Deck v1 com 3 slides (proposta, quadro G·O·T → SI, processo em estilo BPMN), depois 4 com o slide "Quem é a Vports".
- Glossário de siglas (DUV, AIS, TOS, CCO/VTS) discutido para alinhar a dupla.
- 👤 Antônio · 🤖 Claude (pesquisa e rascunho do deck) · 📎 [`prompts/01_deck_v1.md`](prompts/01_deck_v1.md)

### 03/11/2026 · Requisitos da entrega final (lousa)
- Entrega em 01/12: (a) proposta de consultoria de 7 páginas, com objetivo, cronograma, atividades e preço (planilha de custo); (b) livro diário no GitHub; (c) processo, atores e papéis em 3 páginas.
- Técnicas de prompt citadas: zero-shot, few-shot, chain of thought; estrutura: objetivo, domínio, contexto, persona, atividades, definições, formato de saída e descrição da entrada. Auditoria: usar mais de um LLM e prompts com persona de auditor.
- 👤 Antônio (transcrição) · 📎 nota da aula

### 03 a 23/11 · Duas frentes em paralelo
- **Planejamento** em diagrama de atividades UML com raias por pessoa (slide 5): fork depois do tema, dependência explícita entre as frentes e revisão cruzada em 24/11.
- **Frente Pedro:** pesquisa de fontes e diagnóstico AS-IS, "três sistemas, três donos, três verdades" (slide 6), incluindo a novidade do Integra PSP (APIs do Porto Sem Papel, out/2026).
- **Frente Antônio:** diagrama de sequência da chegada de um navio em 26 mensagens (slides 7–8), casos de uso UC1–UC9 (slide 9), modelo canônico de classes (slide 10), exemplo de objetos com dados fictícios (slide 11) e arquitetura TO-BE em hub, 28 → 8 ligações (slide 12).
- 👤 Pedro e Antônio · 🤖 Claude (rascunhos de diagramas e textos, sempre revisados) · 📎 [`diagramas/`](diagramas), [`prompts/02_frentes.md`](prompts/02_frentes.md)

### 10/11/2026 · Aula de acompanhamento
- Levada a apresentação com a evolução do projeto.
- 👤 Dupla · 📎 deck intermediário

### 24/11/2026 · Revisão cruzada
- Conferência da rastreabilidade: diagnóstico ↔ sequência ↔ casos de uso ↔ classes. Regra adotada: cada caso de uso aponta para mensagens numeradas da sequência, e cada mensagem que toca a plataforma está em algum caso de uso.
- 👤 Dupla · 📎 deck final, [`apresentacao/notas_do_apresentador.md`](apresentacao/notas_do_apresentador.md)

### Apresentação em sala · retorno do professor
- Faltou o lado **comercial** da proposta: metas, remuneração, entregas e cronograma.
- 👤 Dupla

### 29/11 a 01/12/2026 · Relatórios e livro diário
- Proposta comercial de 7 páginas: dor, solução, escopo, 9 entregas, metas do piloto, cronograma de 20 semanas, planilha de custo (R$ 1.186.000 fixo + até R$ 120.000 variável) e marcos de pagamento.
- Relatório de 3 páginas: processo do grupo em BPMN, atores e matriz ator × papel.
- Montagem deste repositório.
- 👤 Antônio · 🤖 Claude (redação e diagramação, revisadas pela dupla) · 📎 [`relatorios/`](relatorios), [`prompts/03_relatorios.md`](prompts/03_relatorios.md)

### 05/12/2026 · Apresentação final
- 👤 Dupla · 📎 [`apresentacao/`](apresentacao)
