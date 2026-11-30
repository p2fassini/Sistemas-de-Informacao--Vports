// Helpers comuns aos dois relatórios
const d = require('docx');
const { Paragraph, TextRun, Table, TableRow, TableCell, WidthType, ShadingType, AlignmentType,
  BorderStyle, ImageRun, VerticalAlign, LevelFormat, Footer, Header, PageNumber, TabStopType } = d;

const C = { navy: '0A2A55', teal: '007C89', turq: '3FD0DC', orange: 'E08A2C', ink: '1F2D3D',
  grey: '6A7A8C', pale: 'EEF3F7', paleTeal: 'E1F5F7', paleOr: 'FCEFE1', white: 'FFFFFF', line: 'C9D4DF' };
const FONT = 'Arial';
const W = 9638; // largura útil A4 com margens de 2 cm (11906 - 2*1134)

function runs(text, base = {}) {
  // **negrito** simples
  const parts = String(text).split(/(\*\*[^*]+\*\*)/g).filter(Boolean);
  return parts.map(p => p.startsWith('**')
    ? new TextRun({ text: p.slice(2, -2), bold: true, font: FONT, ...base })
    : new TextRun({ text: p, font: FONT, ...base }));
}
const P = (text, o = {}) => new Paragraph({ children: runs(text, { size: o.size || 21, color: o.color || C.ink, italics: o.italics }),
  spacing: { after: o.after ?? 100, before: o.before ?? 0, line: o.line || 264 }, alignment: o.align || AlignmentType.JUSTIFIED,
  keepNext: o.keepNext });
const Bullet = (text, o = {}) => new Paragraph({ children: runs(text, { size: o.size || 21, color: C.ink }),
  numbering: { reference: 'bul', level: 0 }, spacing: { after: o.after ?? 50, line: 252 }, alignment: AlignmentType.LEFT });
const Kicker = (text) => new Paragraph({ children: [new TextRun({ text: text.toUpperCase(), font: FONT, size: 16, bold: true, color: C.teal, characterSpacing: 40 })],
  spacing: { before: 0, after: 20 }, keepNext: true });
function H1(num, text) {
  return new Paragraph({ children: [
      new TextRun({ text: num ? num + '  ' : '', font: FONT, size: 30, bold: true, color: C.teal }),
      new TextRun({ text, font: FONT, size: 30, bold: true, color: C.navy })],
    spacing: { before: 200, after: 120 }, keepNext: true,
    border: { bottom: { style: BorderStyle.SINGLE, size: 8, color: C.turq, space: 4 } } });
}
const H2 = (text) => new Paragraph({ children: [new TextRun({ text, font: FONT, size: 23, bold: true, color: C.navy })],
  spacing: { before: 140, after: 70 }, keepNext: true });

const noB = { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' };
const noBorders = { top: noB, bottom: noB, left: noB, right: noB, insideHorizontal: noB, insideVertical: noB };
const thin = { style: BorderStyle.SINGLE, size: 4, color: C.line };
const thinBorders = { top: thin, bottom: thin, left: thin, right: thin };

function cell(children, o = {}) {
  if (!Array.isArray(children)) children = [children];
  children = children.map(c => typeof c === 'string' ? cellP(c, o) : c);
  return new TableCell({ children, width: { size: o.w, type: WidthType.DXA },
    shading: o.fill ? { fill: o.fill, type: ShadingType.CLEAR, color: 'auto' } : undefined,
    margins: { top: o.mt ?? 70, bottom: o.mb ?? 70, left: o.ml ?? 110, right: o.mr ?? 110 },
    verticalAlign: o.va || VerticalAlign.TOP, borders: o.borders || thinBorders, columnSpan: o.span });
}
function cellP(text, o = {}) {
  return new Paragraph({ children: runs(text, { size: o.size || 18, color: o.color || C.ink, bold: o.bold }),
    alignment: o.align || AlignmentType.LEFT, spacing: { after: 0, line: 240 } });
}
// Tabela genérica: header + linhas
function table(cols, header, rows, o = {}) {
  const hdr = new TableRow({ tableHeader: true, children: header.map((h, i) => cell(h, { w: cols[i], fill: o.hfill || C.navy, color: C.white, bold: true, size: o.size || 18, align: (o.align || [])[i] })) });
  const body = rows.map((r, ri) => new TableRow({ cantSplit: true, children: r.map((t, i) => cell(t, {
    w: cols[i], fill: (o.rowFill && o.rowFill(ri)) || (ri % 2 ? C.pale : C.white), size: o.size || 18,
    bold: (o.boldCol === i) || (o.boldRow && o.boldRow(ri)), align: (o.align || [])[i] })) }));
  return new Table({ width: { size: cols.reduce((a, b) => a + b, 0), type: WidthType.DXA }, columnWidths: cols, rows: [hdr, ...body] });
}
// Linha de "cartões" coloridos (KPIs, números)
function cards(items, o = {}) {
  const n = items.length, gap = 0; const w = Math.floor((o.width || W) / n);
  const cols = items.map(() => w);
  const row = new TableRow({ children: items.map((it, i) => cell([
      new Paragraph({ children: [new TextRun({ text: it.big, font: FONT, size: o.bigSize || 34, bold: true, color: it.color || C.teal })], spacing: { after: 30 } }),
      new Paragraph({ children: runs(it.label, { size: o.size || 17, color: C.ink }), spacing: { after: 0, line: 240 } })],
    { w, fill: it.fill || C.pale, mt: 110, mb: 110, ml: 150, mr: 120,
      borders: { top: { style: BorderStyle.SINGLE, size: 18, color: it.color || C.teal }, bottom: noB, left: noB, right: { style: BorderStyle.SINGLE, size: 24, color: C.white } } })) });
  return new Table({ width: { size: w * n, type: WidthType.DXA }, columnWidths: cols, rows: [row] });
}
// Caixa de destaque com barra lateral
function callout(paras, o = {}) {
  return new Table({ width: { size: o.width || W, type: WidthType.DXA }, columnWidths: [o.width || W], rows: [new TableRow({ children: [
    cell(paras.map(t => typeof t === 'string' ? new Paragraph({ children: runs(t, { size: o.size || 20, color: C.ink }), spacing: { after: 60, line: 252 } }) : t),
      { w: o.width || W, fill: o.fill || C.paleTeal, mt: 120, mb: 80, ml: 200, mr: 160,
        borders: { left: { style: BorderStyle.SINGLE, size: 36, color: o.bar || C.teal }, top: noB, bottom: noB, right: noB } })] })] });
}
const spacer = (after = 80) => new Paragraph({ children: [], spacing: { after, before: 0, line: 200 } });
function img(path, wPx, hPx, o = {}) {
  const fs = require('fs');
  return new Paragraph({ children: [new ImageRun({ type: 'png', data: fs.readFileSync(path), transformation: { width: wPx, height: hPx },
    altText: { title: o.alt || 'figura', description: o.alt || 'figura', name: o.alt || 'figura' } })],
    alignment: AlignmentType.CENTER, spacing: { after: 40, before: 40 } });
}
const caption = (t) => new Paragraph({ children: runs(t, { size: 16, color: C.grey, italics: true }), alignment: AlignmentType.CENTER, spacing: { after: 120 } });

function footer(label) {
  return new Footer({ children: [new Paragraph({
    children: [new TextRun({ text: label, font: FONT, size: 15, color: C.grey }),
      new TextRun({ text: '\t', font: FONT, size: 15 }),
      new TextRun({ children: [PageNumber.CURRENT], font: FONT, size: 15, color: C.grey, bold: true })],
    tabStops: [{ type: TabStopType.RIGHT, position: W }],
    border: { top: { style: BorderStyle.SINGLE, size: 4, color: C.line, space: 4 } } })] });
}
const numbering = { config: [{ reference: 'bul', levels: [{ level: 0, format: LevelFormat.BULLET, text: '▪', alignment: AlignmentType.LEFT,
  style: { paragraph: { indent: { left: 340, hanging: 220 } }, run: { color: C.teal } } }] },
  { reference: 'num', levels: [{ level: 0, format: LevelFormat.DECIMAL, text: '%1.', alignment: AlignmentType.LEFT,
  style: { paragraph: { indent: { left: 360, hanging: 260 } }, run: { color: C.teal, bold: true } } }] }] };
const styles = { default: { document: { run: { font: FONT, size: 21 } } } };
const page = { size: { width: 11906, height: 16838 }, margin: { top: 1020, bottom: 1020, left: 1134, right: 1134, footer: 500 } };

module.exports = { d, C, FONT, W, runs, P, Bullet, Kicker, H1, H2, cell, cellP, table, cards, callout, spacer, img, caption, footer, numbering, styles, page, noBorders, noB };
