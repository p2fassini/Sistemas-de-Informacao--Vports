const L = require('./lib');
const { d, C, FONT, W, runs, P, Bullet, Kicker, H1, H2, cell, table, cards, callout, spacer, img, caption, footer, numbering, styles, page, noB } = L;
const { Document, Packer, Paragraph, TextRun, Table, TableRow, AlignmentType, WidthType, PageBreak } = d;
const fs = require('fs');

const children = []; const add = (...x) => children.push(...x);
add(new Table({ width: { size: W, type: WidthType.DXA }, columnWidths: [W], rows: [new TableRow({ children: [cell([
  new Paragraph({ children: [new TextRun({ text: 'RELATÓRIO 2 DE 2 · PROJETO VPORTS · SISTEMAS DE INFORMAÇÃO', font: FONT, size: 16, bold: true, color: C.turq, characterSpacing: 30 })], spacing: { after: 80 } }),
  new Paragraph({ children: [new TextRun({ text: 'Processo de trabalho, atores e papéis', font: FONT, size: 38, bold: true, color: C.white })], spacing: { after: 80 } }),
  new Paragraph({ children: runs('Pedro Freitas Fassini (nº USP 12556571) · Antônio Freitas Fassini (nº USP 12551032) · Escola Politécnica da USP · 1º de dezembro de 2026', { size: 16, color: 'E4EDF5' }), spacing: { after: 0 } }),
], { w: W, fill: C.navy, mt: 220, mb: 200, ml: 300, mr: 300, borders: { top: noB, bottom: noB, left: noB, right: noB } })] })] }));

add(H1('1', 'O processo que usamos'));
add(P('Aplicamos ao nosso próprio trabalho o mesmo ciclo que propusemos à Vports: **planejar, organizar, construir e controlar** (Laudon e Laudon, 2022, Fig. 1.4). Depois de definir juntos o tema, o trabalho se dividiu em duas frentes paralelas, uma por pessoa, que se reencontram numa revisão cruzada. A dependência entre as frentes é explícita: o diagrama de sequência só começa quando o diagnóstico diz quem são os sistemas e o que cada um sabe. O LLM (Claude) aparece numa raia própria porque foi usado em várias etapas, mas sempre como **ferramenta**: recebe um prompt, devolve um rascunho, e um de nós revisa antes de qualquer coisa entrar no trabalho.'));
add(img('bpmn_v.png', 560, 582, { alt: 'Processo BPMN do grupo' }));
add(caption('Figura 1 – Processo de trabalho do grupo em BPMN simplificado (raias = atores; a raia do LLM representa uma ferramenta, não um ator).'));
add(table([1900, 1500, 3138, 3100], ['Etapa (fase do ciclo)', 'Quem', 'O que foi feito', 'Artefato no livro diário'],
  [['Tema e contexto (planejar) · 20–27/10', 'Dupla + LLM', 'Escolha da Vports e do problema; pesquisa do caso; deck v1 com o quadro G·O·T → SI', 'Deck v1, fontes, prompts iniciais'],
   ['Requisitos (planejar) · 03/11', 'Dupla', 'Transcrição da lousa: entregas, prazos e técnicas de prompt', 'Nota da aula de 03/11'],
   ['Diagnóstico AS-IS (organizar) · até 23/11', 'Pedro', 'Fontes e dados; quadro das três verdades (VTMIS, TOS, PSP)', 'Slide 5 e fontes consultadas'],
   ['Modelagem TO-BE (construir) · até 23/11', 'Antônio + LLM', 'Sequência (26 mensagens), casos de uso, classes, objetos e hub', 'Fontes dos diagramas UML'],
   ['Revisão cruzada (controlar) · 24/11', 'Dupla', 'Conferência: diagnóstico ↔ sequência ↔ casos de uso ↔ classes', 'Lista de ajustes'],
   ['Entrega e apresentação · 01 e 05/12', 'Dupla + LLM', 'Relatórios, livro diário, auditoria final, ensaio e apresentação', 'Relatórios, deck final, prompts']],
  { size: 16 }));

add(H1('2', 'Atores'));
add(P('Atores são os agentes reais que executaram o processo. Tratamos o professor como **cliente e avaliador** do trabalho, e o LLM como ferramenta operada pelos atores, porque ele não toma decisão nem responde pelo resultado.'));
add(table([2300, 7338], ['Ator', 'Quem é e como participou'],
  [['**Pedro Freitas Fassini**', 'Membro do grupo. Conduziu a pesquisa de fontes e o diagnóstico AS-IS (as "três verdades" sobre o mesmo navio), participou da escolha do tema, da revisão cruzada, dos relatórios e da apresentação.'],
   ['**Antônio Freitas Fassini**', 'Membro do grupo. Conduziu a modelagem TO-BE em UML (sequência, casos de uso, classes, objetos e arquitetura em hub), operou o LLM nessas etapas e participou do tema, da revisão cruzada, dos relatórios e da apresentação.'],
   ['Professor da disciplina', 'Cliente simulado e avaliador: definiu o problema-modelo (G·O·T → SI), os requisitos da entrega e deu o retorno da apresentação, que motivou o lado comercial da proposta.'],
   ['Claude (LLM) · ferramenta', 'Pesquisa assistida, rascunhos de texto, de diagramas e dos slides, e revisão com persona de auditor. Toda saída passou pela revisão de um dos atores.']],
  { size: 17 }));

add(H1('3', 'Papéis'));
add(P('Papel é a função desempenhada no processo, independente de quem a exerce. A matriz abaixo mostra as duas regras que a disciplina pede para observar: **um papel pode ter mais de um ator** (a revisão cruzada, por exemplo, é sempre dos dois) e **um ator pode ter vários papéis** (cada um de nós acumulou de quatro a sete).'));
add(table([2500, 4338, 1400, 1400], ['Papel', 'Responsabilidade', 'Pedro', 'Antônio'],
  [['Coordenador do projeto', 'Planejar etapas e prazos, manter o livro diário, garantir a entrega', '●', '●'],
   ['Pesquisador de domínio', 'Levantar fontes sobre a Vports, o VTMIS, o PSP e os terminais', '●', '○'],
   ['Analista de negócio (AS-IS)', 'Descrever sistemas, donos, dados e lacunas do processo atual', '●', '○'],
   ['Arquiteto e modelador UML (TO-BE)', 'Desenhar sequência, casos de uso, classes, objetos e hub', '○', '●'],
   ['Operador de LLM (engenharia de prompt)', 'Escrever prompts com objetivo, contexto, persona e formato de saída', '○', '●'],
   ['Revisor e auditor', 'Conferir a coerência entre diagramas e checar fatos e fontes', '●', '●'],
   ['Redator comercial', 'Escrever a proposta, a precificação e este relatório', '●', '●'],
   ['Designer da apresentação', 'Montar e padronizar o deck', '○', '●'],
   ['Apresentador', 'Defender a proposta em sala', '●', '●']],
  { size: 16, align: [null, null, AlignmentType.CENTER, AlignmentType.CENTER] }));
add(new Paragraph({ children: runs('● responsável · ○ apoio', { size: 16, color: C.grey }), spacing: { before: 40, after: 80 } }));

add(H1('4', 'Ferramentas, controle e lições'));
add(P('**Ferramentas.** Claude para pesquisa, rascunhos e construção do deck; Notion para registrar a lousa e as decisões; Todoist para os prazos; GitHub para o livro diário (prompts, apresentações, fontes e os códigos dos diagramas); e o livro-texto de Laudon e Laudon como fio condutor dos conceitos.'));
add(P('**Controle de qualidade.** Três mecanismos: a dependência explícita entre as frentes (a sequência só nasce do diagnóstico); a regra de rastreabilidade entre diagramas, em que cada caso de uso aponta para mensagens numeradas da sequência e cada mensagem que toca a plataforma está em algum caso de uso; e a revisão humana de toda saída do LLM, com uma auditoria final em que o modelo recebe a persona de auditor e procura inconsistências e afirmações sem fonte.'));
add(callout([
  '**O que aprendemos sobre o processo.** Dividir por frentes com uma dependência bem marcada funcionou melhor do que dividir slides: cada um sabia o que precisava receber do outro e quando. O LLM acelerou muito a pesquisa e os rascunhos, mas tende a afirmar com segurança coisas que não verificou; por isso tratamos como hipótese tudo o que não conseguimos confirmar em fonte (por exemplo, como cada terminal expõe a agenda de berço). A lição que levamos para a proposta é a mesma do nosso trabalho: a ferramenta sugere, a pessoa decide.'], { size: 19 }));
add(new Paragraph({ children: runs('Referência: LAUDON, K. C.; LAUDON, J. P. Sistemas de Informação Gerenciais. 17. ed. São Paulo: Pearson, 2022.', { size: 15, color: C.grey }), spacing: { before: 100 } }));

const doc = new Document({ creator: 'Pedro e Antônio Fassini', title: 'Vports – Processo, atores e papéis', styles, numbering,
  sections: [{ properties: { page }, footers: { default: footer('Vports · Processo de trabalho, atores e papéis · Poli-USP · dez/2026') }, children }] });
Packer.toBuffer(doc).then(b => { fs.writeFileSync('Vports_Processo_Atores_Papeis.docx', b); console.log('ok'); });
