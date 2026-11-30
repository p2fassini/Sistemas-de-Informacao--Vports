const L = require('./lib');
const { d, C, FONT, W, runs, P, Bullet, Kicker, H1, H2, cell, table, cards, callout, spacer, img, caption, footer, numbering, styles, page, noBorders, noB } = L;
const { Document, Packer, Paragraph, TextRun, Table, TableRow, AlignmentType, BorderStyle, WidthType, PageBreak, VerticalAlign } = d;
const fs = require('fs');

// ---------- CAPA (faixa azul) ----------
const cover = new Table({ width: { size: W, type: WidthType.DXA }, columnWidths: [W], rows: [new TableRow({ children: [L.cell([
  new Paragraph({ children: [new TextRun({ text: 'PROPOSTA COMERCIAL DE CONSULTORIA EM SISTEMAS DE INFORMAÇÃO', font: FONT, size: 17, bold: true, color: C.turq, characterSpacing: 30 })], spacing: { after: 160 } }),
  new Paragraph({ children: [new TextRun({ text: 'Um navio, três sistemas,', font: FONT, size: 46, bold: true, color: C.white })], spacing: { after: 0 } }),
  new Paragraph({ children: [new TextRun({ text: 'uma escala só', font: FONT, size: 46, bold: true, color: C.turq })], spacing: { after: 160 } }),
  new Paragraph({ children: runs('Plataforma da Escala Integrada para a **Vports**: integração do VTMIS, dos sistemas dos terminais (TOS) e do Porto Sem Papel, com apoio de IA sob decisão humana', { size: 22, color: 'BFD3E4' }), spacing: { after: 200, line: 276 } }),
  new Paragraph({ children: runs('Para: Vports Autoridade Portuária S.A. · Diretoria de Operações   |   De: Pedro Freitas Fassini (nº USP 12556571) e Antônio Freitas Fassini (nº USP 12551032)   |   Sistemas de Informação · Escola Politécnica da USP · 1º de dezembro de 2026 · Validade: 60 dias', { size: 16, color: 'E4EDF5' }), spacing: { after: 0, line: 252 } }),
], { w: W, fill: C.navy, mt: 360, mb: 320, ml: 360, mr: 360, borders: { top: noB, bottom: noB, left: noB, right: noB } })] })] });

const children = [];
const add = (...x) => children.push(...x);

add(cover, spacer(160));
add(Kicker('Sumário executivo'));
add(P('A Vports, primeira autoridade portuária privada do Brasil, programa as atracações de três portos capixabas a partir de informações que vivem em sistemas separados: o **VTMIS** sabe onde o navio está, o **Porto Sem Papel** sabe o que ele traz e se já tem anuências, e o **TOS** de cada terminal sabe quando o berço estará livre. Nenhum deles, sozinho, responde à pergunta que o centro de controle faz a cada escala: **quando este navio atraca, em qual berço e com o quê?** Hoje essa resposta é montada por pessoas, cruzando telas, telefonemas e planilhas.'));
add(P('Propomos construir, em **20 semanas**, uma camada única de dados da escala, que recebe os eventos dos três sistemas, os traduz para um modelo comum e os entrega num painel para o CCO, com um assistente de IA que **sugere** janelas de berço. Quem decide é sempre o operador. O trabalho segue o ciclo planejar, organizar, construir e controlar, termina com um piloto medido por metas acordadas e é remunerado por **preço fixo de R$ 1.186.000** (tributos inclusos), pago contra entregas, mais uma **parcela variável de até R$ 120.000** atrelada às metas.', { after: 140 }));
add(cards([
  { big: '20 sem.', label: 'do diagnóstico à operação assistida, em 4 fases', color: C.teal },
  { big: '28 → 8', label: 'ligações ponto a ponto substituídas por um hub', color: C.navy },
  { big: '−15%', label: 'meta de espera média no fundeio no piloto', color: C.orange },
  { big: 'R$ 1,19 mi', label: 'preço fixo, pago em 5 marcos de entrega', color: C.teal },
]));

// ---------- 1. CLIENTE E DOR ----------
add(H1('1', 'O cliente e o problema'));
add(P('A Vports é a antiga Companhia Docas do Espírito Santo (Codesa), concedida em março de 2022 ao fundo da Quadra Capital por 35 anos, no leilão-piloto da desestatização portuária. Como autoridade portuária no modelo **landlord**, ela não opera carga: administra canal, fundeio e berços, programa as atracações e monitora o tráfego dos portos de Vitória, Vila Velha (Capuaba) e Barra do Riacho. Em 2024 movimentou 8,4 milhões de toneladas (+15%), recebeu rating AAA(bra) da Fitch e, em 2025, teve receita líquida de R$ 312 milhões e EBITDA de R$ 220 milhões. No 1º semestre de 2026 bateu recorde de 4,1 Mt. Crescer volume sem crescer fila exige programar berço melhor, e é aí que está a dor.'));
add(H2('Diagnóstico AS-IS: três sistemas, três donos, três verdades'));
add(table([1500, 2713, 2713, 2712],
  ['', 'VTMIS', 'TOS dos terminais', 'Porto Sem Papel (PSP)'],
  [['**Dono**', 'Vports, no CCO/VTS', 'Cada arrendatário (sistema proprietário)', 'Ministério de Portos e Aeroportos; operado pelo Serpro'],
   ['**Sabe**', 'Posição, rumo e chegada real (radar + AIS); fundeio e manobras', 'Janela de berço, prancha, equipamentos e pátio', 'DUV, anuências (Receita, PF, Anvisa, Marinha) e estadia oficial'],
   ['**Fala**', 'AIS (ITU-R M.1371), software Navi-Harbor; interfaces de saída a levantar', 'Proprietário; em contêiner, EDIFACT (BAPLIE, COARRI)', 'Web services e, desde out/2026, as APIs do Integra PSP'],
   ['**Não sabe**', 'A carga, os documentos e o plano do terminal', 'Onde o navio está e se já tem anuência', 'O tempo real do navio e da operação']],
  { size: 17 }));
add(spacer(60));
add(P('Em termos de Laudon e Laudon (2022), o problema não é de tecnologia faltante, mas de **integração**: os dados já existem, só que em silos de donos diferentes. O custo dos silos aparece como navio esperando no fundeio sem berço confirmado, retrabalho do operador e decisão tomada com informação velha. Para o armador, cada dia de navio parado custa da ordem de US$ 50 mil (estimativa do Serpro); para a Vports, espera é capacidade ociosa e risco de reputação num porto que disputa carga com Santos e com os terminais privados do ES.'));
add(callout(['**Hipóteses a validar na Fase 1.** Não sabemos se a Vports já possui alguma integração interna entre esses sistemas, quais interfaces de saída o Navi-Harbor oferece nem como cada TOS expõe a agenda de berço. A proposta trata esses pontos como hipóteses, e o diagnóstico existe justamente para confirmá-los antes de qualquer construção.'], { fill: C.paleOr, bar: C.orange, size: 19 }));

// ---------- 2. SOLUÇÃO ----------
add(H1('2', 'A solução proposta'));
add(P('A solução é uma **Plataforma da Escala Integrada**: um hub de dados que ocupa o centro da arquitetura. Em vez de cada sistema conversar com cada outro (até 28 ligações ponto a ponto entre os oito atores e sistemas envolvidos), todos falam com a plataforma (8 ligações). Cada escala ganha um identificador único, formado pelo número IMO do navio e pelo número do DUV, e todos os acontecimentos dela viram eventos de uma mesma linha do tempo.'));
add(img('hub.png', 600, 256, { alt: 'Arquitetura TO-BE em hub' }));
add(caption('Figura 1 – Arquitetura TO-BE: atores à esquerda, sistemas à direita, e a plataforma no centro. Números = mensagens do diagrama de sequência.'));
add(H2('Os quatro componentes'));
add(table([2350, 7288], ['Componente', 'O que faz'],
  [['**Conectores**', 'Um adaptador por sistema de origem (PSP via Integra PSP, VTMIS, TOS via EDIFACT ou API), que traduz o dado de origem para o modelo canônico. Arquitetura orientada a serviços e serviços web, como em Laudon (p. 164).'],
   ['**Modelo canônico da escala**', 'Sete classes de domínio (Navio, Escala, Anuência, EventoEscala, JanelaBerco, Berco, Terminal), cada uma com um dono do dado definido. É a "língua comum" dos três sistemas.'],
   ['**Painel do CCO**', 'A visão única de cada escala: posição, documentos, anuências pendentes, janela proposta e indicadores. Substitui a montagem manual da informação.'],
   ['**Assistente de IA**', 'Lê DUV, manifestos e mensagens das agências, sinaliza pendências e sugere janelas de berço com nível de confiança. Nunca aprova: a janela só vale depois do "aprova" do operador, e toda sugestão fica registrada para auditoria.']],
  { size: 17 }));
add(spacer(40));
add(H2('Como o sistema se encaixa no modelo da disciplina'));
add(P('Lida pelo quadro **G·O·T → SI**, a proposta mexe nas três dimensões de um sistema de informação ao mesmo tempo. Na **Gestão**, a Vports assume o papel de dona dos dados da escala e passa a decidir com indicadores. Na **Organização**, CCO/VTS, agências, terminais e anuentes passam a compartilhar um processo, e não só telefonemas. Na **Tecnologia**, VTMIS, PSP e TOS continuam onde estão, ligados pela plataforma. Os **LLMs** entram sob controle humano, e cada solução abre uma nova rodada de desafios, que a Fase 4 já começa a medir.'));
add(H2('A chegada de um navio, de ponta a ponta'));
add(img('seq1.png', 560, 237, { alt: 'Diagrama de sequência parte 1' }));
add(caption('Figura 2 – Diagrama de sequência UML, parte 1 de 2: preparar a escala (mensagens 1 a 14).'));
add(P('O diagrama de sequência que desenhamos descreve 26 mensagens entre nove participantes. De forma resumida: (1) a agência cria o DUV no PSP e os órgãos anuentes liberam; (2) a plataforma recebe o DUV e as anuências pelo Integra PSP e responde à agência quando a papelada está liberada; (3) o VTMIS informa a previsão de chegada a partir do sinal AIS; (4) a plataforma consulta a agenda livre do berço no TOS, e a IA sugere uma janela; (5) o operador do CCO aprova, o terminal confirma e a janela é gravada no TOS e registrada no PSP; (6) com tudo pronto, o operador libera e o comandante recebe a autorização de entrada; (7) o VTMIS detecta a atracação, que é informada ao PSP. Dessas mensagens saem os **nove casos de uso** da plataforma (receber DUV e anuências, receber posição, consultar agenda, sugerir janela, aprovar janela, confirmar atracação, registrar no PSP e no TOS, autorizar a entrada e consultar a situação), e o caso "aprovar janela" **inclui** o "sugerir janela": não existe aprovação sem sugestão, nem sugestão que se aprove sozinha.'));
add(img('usecases.png', 520, 232, { alt: 'Casos de uso' }));
add(caption('Figura 3 – Casos de uso da plataforma: em laranja, a fronteira com os sistemas; em turquesa, a decisão.'));
add(P('Para que a integração funcione além da técnica, tratamos as quatro camadas de interoperabilidade do European Interoperability Framework: **jurídica** (quem pode ver cada dado, à luz da LGPD e do sigilo comercial dos terminais), **organizacional** (quem é dono de cada evento), **semântica** (todos usam os mesmos nomes, alinhados à norma IHO S-211 de mensagens portuárias) e **técnica** (APIs e eventos).'));

// ---------- 3. ESCOPO, ENTREGAS E METAS ----------
add(new Paragraph({ children: [new PageBreak()] }));
add(H1('3', 'Escopo, entregas e metas'));
add(P('**Dentro do escopo:** diagnóstico dos processos e sistemas da programação de berço; desenho da arquitetura e do modelo canônico; construção de um produto mínimo (conectores, painel e assistente de IA) e **piloto no Porto de Vila Velha com o TVV**, escolhido por já trocar mensagens EDIFACT padronizadas; operação assistida e medição. **Fora do escopo:** substituir o VTMIS, os TOS ou o PSP; operar carga; expandir para Vitória e Barra do Riacho, que fica como proposta de fase seguinte, precificada à parte depois do piloto.'));
add(H2('Entregas'));
add(table([700, 3600, 3638, 1700], ['#', 'Entrega', 'Critério de aceite', 'Fase'],
  [['E1', 'Relatório de diagnóstico AS-IS', 'Mapa dos 3 sistemas, interfaces confirmadas, linha de base dos indicadores', 'F1 · sem. 4'],
   ['E2', 'Caso de negócio e plano do piloto', 'Metas e linha de base assinadas pela Vports', 'F1 · sem. 4'],
   ['E3', 'Arquitetura TO-BE e modelo canônico', 'Diagramas UML (sequência, casos de uso, classes) aprovados', 'F2 · sem. 8'],
   ['E4', 'Acordos de dados com o TVV e regras de acesso', 'Termo de compartilhamento assinado; matriz de acesso (LGPD)', 'F2 · sem. 8'],
   ['E5', 'Conectores PSP, VTMIS e TOS', 'Eventos de escalas reais chegando ao modelo canônico', 'F3 · sem. 14'],
   ['E6', 'Painel do CCO e assistente de IA', 'Testes de aceite com operadores; trilha de auditoria ativa', 'F3 · sem. 16'],
   ['E7', 'Treinamento e manual de operação', '100% dos operadores do CCO treinados', 'F4 · sem. 18'],
   ['E8', 'Relatório de resultados do piloto', 'Indicadores medidos contra a linha de base de E1', 'F4 · sem. 20'],
   ['E9', 'Roteiro de expansão aos três portos', 'Escopo, prazo e preço da fase seguinte', 'F4 · sem. 20']],
  { size: 17 }));
add(H2('Metas do piloto'));
add(P('As metas são medidas sobre a linha de base levantada na Fase 1, nas escalas do TVV durante as quatro semanas de operação assistida. Elas também definem a parcela variável da remuneração (seção 5).', { after: 80 }));
add(table([3300, 1900, 4438], ['Indicador', 'Meta', 'Como medimos'],
  [['Tempo médio de espera no fundeio (atracou − chegou)', '−15%', 'Eventos do VTMIS na plataforma; exemplo: chegou 5h20, atracou 6h15 → 55 min'],
   ['Escalas com programação registrada na plataforma', '≥ 90%', 'Janelas aprovadas ÷ escalas do período'],
   ['Erro da previsão de chegada nas 12 h anteriores', '≤ 1 h', 'Previsão registrada × chegada real (VTMIS)'],
   ['Pendências documentais sinalizadas com 24 h de antecedência', '≥ 95%', 'Anuências pendentes detectadas antes da chegada'],
   ['Sugestões da IA aceitas pelo operador', '≥ 70%', 'Indicador de confiança no assistente, não obrigação'],
   ['Janelas aprovadas por um operador humano', '100%', 'Requisito de projeto: a IA nunca aprova sozinha']],
  { size: 17, boldCol: 1 }));

// ---------- 4. CRONOGRAMA ----------
add(H1('4', 'Metodologia e cronograma'));
add(P('O projeto segue o ciclo de quatro passos da administração (Laudon, Fig. 1.4, p. 20), que é também o ciclo da aula: **planejar** (entender o problema e fixar a linha de base), **organizar** (desenhar a solução e os papéis), **construir** (desenvolver e motivar as pessoas a adotar) e **controlar** (medir contra as metas e realimentar). Cada fase termina com um marco de aceite pela Vports, que libera o pagamento correspondente. Início previsto em 11 de janeiro de 2027 e término em 28 de maio de 2027.'));
// Gantt
(function gantt() {
  const lab = 3000, n = 20, cw = Math.floor((W - lab) / n), cols = [lab, ...Array(n).fill(cw)];
  const tw = lab + cw * n;
  const phases = [
    ['F1 · Planejamento: diagnóstico AS-IS e linha de base', 1, 4, C.teal],
    ['F2 · Organização: arquitetura TO-BE, modelo e acordos de dados', 5, 8, C.navy],
    ['F3 · Construção: conectores, painel, IA e testes', 9, 16, C.orange],
    ['F4 · Controle: operação assistida e medição', 17, 20, C.teal],
  ];
  const marks = { 4: 'M1', 8: 'M2', 16: 'M3', 20: 'M4' };
  const thin = { style: BorderStyle.SINGLE, size: 2, color: 'FFFFFF' };
  const bb = { top: thin, bottom: thin, left: thin, right: thin };
  const hdr = new TableRow({ children: [cell('Fase  /  semana', { w: lab, fill: C.navy, color: C.white, bold: true, size: 15, borders: bb }),
    ...Array.from({ length: n }, (_, i) => cell(String(i + 1), { w: cw, fill: C.navy, color: C.white, bold: true, size: 13, align: AlignmentType.CENTER, ml: 0, mr: 0, borders: bb }))] });
  const rows = phases.map(([t, a, b, col]) => new TableRow({ children: [cell(t, { w: lab, fill: C.pale, size: 15, borders: bb }),
    ...Array.from({ length: n }, (_, i) => { const on = i + 1 >= a && i + 1 <= b; return cell(on && marks[i + 1] && i + 1 === b ? marks[i + 1] : '', { w: cw, fill: on ? col : 'F6F8FA', color: C.white, bold: true, size: 12, align: AlignmentType.CENTER, ml: 0, mr: 0, va: VerticalAlign.CENTER, borders: bb }); })] }));
  const months = new TableRow({ children: [cell('Mês (2027)', { w: lab, size: 15, color: C.grey, borders: bb }),
    cell('jan', { w: cw * 3, span: 3, size: 14, color: C.grey, align: AlignmentType.CENTER, borders: bb }),
    cell('fev', { w: cw * 4, span: 4, size: 14, color: C.grey, align: AlignmentType.CENTER, borders: bb }),
    cell('mar', { w: cw * 5, span: 5, size: 14, color: C.grey, align: AlignmentType.CENTER, borders: bb }),
    cell('abr', { w: cw * 4, span: 4, size: 14, color: C.grey, align: AlignmentType.CENTER, borders: bb }),
    cell('mai', { w: cw * 4, span: 4, size: 14, color: C.grey, align: AlignmentType.CENTER, borders: bb })] });
  add(new Table({ width: { size: tw, type: WidthType.DXA }, columnWidths: cols, rows: [hdr, ...rows, months] }));
  add(caption('Figura 4 – Cronograma em semanas. M1 a M4 = marcos de aceite que liberam os pagamentos.'));
})();
add(H2('Equipe e governança'));
add(P('A equipe da consultoria tem seis papéis (tabela da seção 5). Do lado da Vports, pedimos um **patrocinador** na diretoria de operações, um **ponto focal** no CCO e acesso a um representante do TVV. Um comitê quinzenal de 1 hora acompanha cronograma, riscos e metas; mudanças de escopo passam por esse comitê e são precificadas à parte. O gerenciamento segue as variáveis clássicas de projeto de Laudon e Laudon (2022): escopo, prazo, custo, qualidade e risco.'));
add(H2('Principais riscos e como os tratamos'));
add(table([3000, 1200, 5438], ['Risco', 'Impacto', 'Resposta'],
  [['VTMIS sem interface de saída utilizável', 'Alto', 'Confirmar na F1 com o fornecedor; alternativa: ler o AIS por receptor próprio ou serviço externo'],
   ['Terminal não aderir (modelo landlord: a Vports não manda no TOS)', 'Alto', 'Piloto com um único terminal, acordo de dados com benefício claro para ele (agenda mais previsível)'],
   ['Dado sensível exposto entre concorrentes', 'Médio', 'Camada jurídica: matriz de acesso por papel, LGPD, registro de quem viu o quê'],
   ['IA sugerir janela errada', 'Médio', 'Decisão sempre humana, nível de confiança exibido, trilha de auditoria e revisão mensal das sugestões rejeitadas'],
   ['Mudança no Integra PSP (API recente, de out/2026)', 'Baixo', 'Conector isolado do resto do sistema, com testes de contrato']],
  { size: 17 }));

// ---------- 5. REMUNERAÇÃO ----------
add(H2('Gestão da mudança'));
add(P('Laudon e Laudon (2022) lembram que boa parte dos sistemas que falham falha na implantação, não na tecnologia: as pessoas resistem quando o sistema muda quem decide e quem vê o quê. Por isso a construção (Fase 3) inclui **motivar**: os operadores do CCO participam dos testes desde a primeira versão do painel, o TVV recebe de volta uma agenda mais previsível como contrapartida pelos dados e cada sugestão da IA vem com a justificativa e o nível de confiança, para que o operador confie no assistente sem depender dele. O processo antigo (telefone e planilha) continua disponível em paralelo até o fim da operação assistida.'));
add(new Paragraph({ children: [new PageBreak()] }));
add(H1('5', 'Investimento e remuneração'));
add(P('O preço é **fixo por escopo** (horas de cada papel × taxa, mais despesas repassadas e contingência): o risco de estouro de horas fica com a consultoria, e a Vports ganha previsibilidade. A parcela variável alinha os incentivos: só ganhamos a mais se o piloto entregar resultado.'));
add(H2('Planilha de custo'));
add(table([3000, 1100, 900, 900, 900, 900, 900, 1038],
  ['Papel', 'R$/hora', 'F1', 'F2', 'F3', 'F4', 'Horas', 'Total (R$)'],
  [['Gerente de projeto (sócio)', '420', '60', '60', '100', '60', '280', '117.600'],
   ['Arquiteto de integração', '360', '80', '160', '240', '60', '540', '194.400'],
   ['Analista de processos portuários', '240', '160', '120', '80', '80', '440', '105.600'],
   ['Engenheiro de software sênior', '300', '–', '80', '640', '120', '840', '252.000'],
   ['Engenheiro de dados e IA', '320', '40', '80', '480', '120', '720', '230.400'],
   ['Designer de experiência (painel)', '200', '–', '80', '120', '20', '220', '44.000'],
   ['**Honorários**', '', '**340**', '**580**', '**1.660**', '**460**', '**3.040**', '**944.000**'],
   ['Nuvem e API de LLM no piloto (repasse, 4 meses)', '', '', '', '', '', '', '24.000'],
   ['Viagens a Vila Velha (6 idas da equipe)', '', '', '', '', '', '', '21.000'],
   ['Contingência (10% dos honorários)', '', '', '', '', '', '', '94.400'],
   ['Subtotal antes de tributos', '', '', '', '', '', '', '1.083.400'],
   ['Tributos sobre serviços (ISS 5% + PIS/Cofins 3,65%)', '', '', '', '', '', '', '102.600'],
   ['**Preço fixo total**', '', '', '', '', '', '', '**1.186.000**']],
  { size: 16, align: [null, 2, 2, 2, 2, 2, 2, 2].map(a => a ? AlignmentType.RIGHT : AlignmentType.LEFT),
    rowFill: (ri) => ri === 6 ? C.paleTeal : ri === 12 ? C.paleOr : undefined }));
add(caption('Valores ilustrativos de mercado, para fins acadêmicos. Tributos calculados "por dentro" sobre o preço final; arredondamento para o milhar.'));
add(H2('Marcos de pagamento'));
add(table([3800, 1300, 2238, 2300], ['Marco', '% do fixo', 'Valor (R$)', 'Quando'],
  [['Assinatura e início (kick-off)', '15%', '177.900', 'jan/2027'],
   ['M1 · Diagnóstico e linha de base aceitos (E1, E2)', '15%', '177.900', 'fev/2027'],
   ['M2 · Arquitetura e acordos de dados aceitos (E3, E4)', '20%', '237.200', 'mar/2027'],
   ['M3 · Piloto em operação (E5, E6)', '30%', '355.800', 'mai/2027'],
   ['M4 · Resultados e roteiro entregues (E7 a E9)', '20%', '237.200', 'mai/2027'],
   ['**Total fixo**', '**100%**', '**1.186.000**', ''],
   ['Parcela variável: R$ 40.000 por meta atingida entre espera no fundeio, erro de previsão e programação registrada', 'até 10%', 'até 120.000', '30 dias após M4']],
  { size: 17, rowFill: (ri) => ri === 5 ? C.paleTeal : ri === 6 ? C.paleOr : undefined }));
add(new Paragraph({ children: [new PageBreak()] }));
add(H1('6', 'Retorno, condições e próximos passos'));
add(H2('Por que vale o investimento'));
add(P('O preço total equivale a cerca de **0,5% do EBITDA anual** da Vports (R$ 220 milhões em 2025). Uma hora de navio parado custa ao armador perto de US$ 2 mil (a partir da estimativa do Serpro de US$ 50 mil por dia); a cada 500 escalas com uma hora a menos de espera, são cerca de **US$ 1 milhão por ano** devolvidos à cadeia logística. Para a Vports, o ganho aparece como capacidade de berço liberada sem obra, porto mais competitivo para atrair carga e uma base de dados própria para negociar com os terminais e planejar a expansão. O caso de negócio com números reais da Vports é a entrega E2; se ele não se sustentar, a Vports pode encerrar o contrato no marco M1, pagando apenas as duas primeiras parcelas.', { after: 140 }));
add(cards([
  { big: '0,5%', label: 'do EBITDA anual de 2025 é o preço total', color: C.navy },
  { big: '~US$ 2 mil', label: 'custo de uma hora de navio parado', color: C.orange },
  { big: 'M1', label: 'ponto de saída sem custo extra, logo após o diagnóstico', color: C.teal },
]));
add(H2('Condições comerciais'));
add(Bullet('**Pagamento** em até 15 dias após o aceite formal de cada marco; a parcela variável é apurada 30 dias após M4, sobre o relatório E8.'));
add(Bullet('**Mudanças de escopo** são aprovadas no comitê quinzenal e orçadas pela mesma tabela de taxas da seção 5.'));
add(Bullet('**Propriedade:** os dados pertencem à Vports e aos seus donos de origem; o código dos conectores e do modelo canônico é licenciado à Vports sem restrição de uso.'));
add(Bullet('**Confidencialidade e LGPD:** acordo de confidencialidade com a Vports e com o TVV antes do início; dados pessoais tratados só para a finalidade do projeto.'));
add(Bullet('**Responsabilidades da Vports:** patrocinador e ponto focal designados, acesso aos sistemas e ao fornecedor do VTMIS em até 10 dias do início, e mediação junto ao TVV.'));
add(H2('Próximos passos'));
add(table([700, 6200, 2738], ['#', 'Passo', 'Prazo sugerido'],
  [['1', 'Apresentação desta proposta à diretoria de operações', '5 de dezembro de 2026'],
   ['2', 'Ajustes de escopo; assinatura do contrato e dos acordos de confidencialidade', 'até 18 de dezembro de 2026'],
   ['3', 'Indicação do patrocinador e do ponto focal; primeiro contato com o TVV', 'até 8 de janeiro de 2027'],
   ['4', 'Kick-off e início do diagnóstico (Fase 1)', '11 de janeiro de 2027']], { size: 17 }));
add(spacer(400));
add(new Table({ width: { size: W, type: WidthType.DXA }, columnWidths: [4569, 500, 4569], rows: [new TableRow({ children: [
  cell(['De acordo, pela Vports', 'Nome, cargo e data'], { w: 4569, size: 17, color: C.grey, borders: { top: { style: BorderStyle.SINGLE, size: 6, color: C.navy }, bottom: noB, left: noB, right: noB } }),
  cell('', { w: 500, borders: { top: noB, bottom: noB, left: noB, right: noB } }),
  cell(['Pela consultoria', 'Pedro Freitas Fassini · Antônio Freitas Fassini'], { w: 4569, size: 17, color: C.grey, borders: { top: { style: BorderStyle.SINGLE, size: 6, color: C.navy }, bottom: noB, left: noB, right: noB } })] })] }));
add(new Paragraph({ children: runs('**Referências.** LAUDON, K. C.; LAUDON, J. P. Sistemas de Informação Gerenciais. 17. ed. São Paulo: Pearson, 2022. · Vports, relatório 2024 e comunicados · Serpro, Porto Sem Papel · Agência iNFRA (06/10/2026), Integra PSP · Brazil Journal, Tribuna Online, A Gazeta, Datamar News · Comissão Europeia, European Interoperability Framework · IHO S-211.', { size: 15, color: C.grey }), spacing: { before: 300, after: 0, line: 240 } }));

const doc = new Document({ creator: 'Pedro e Antônio Fassini', title: 'Vports – Proposta de consultoria em SI', styles, numbering,
  sections: [{ properties: { page }, footers: { default: footer('Vports · Proposta de consultoria em Sistemas de Informação · Poli-USP · dez/2026') }, children }] });
Packer.toBuffer(doc).then(b => { fs.writeFileSync('Vports_Proposta_Comercial.docx', b); console.log('ok'); });
