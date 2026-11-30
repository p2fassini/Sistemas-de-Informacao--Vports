import matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as plt
from matplotlib.patches import FancyBboxPatch, Rectangle, Circle, Polygon, FancyArrowPatch

NAVY = '#0A2A55'; TEAL = '#007C89'; OR = '#E08A2C'; GREY = '#6A7A8C'
plt.rcParams['font.family'] = 'DejaVu Sans'
W, H = 9.5, 9.4
fig, ax = plt.subplots(figsize=(W, H), dpi=220)
ax.set_xlim(0, W); ax.set_ylim(0, H); ax.axis('off')

TOP = H - 0.15; HDR = 0.5; BOT = 0.25
cols = [('Pedro', 1.475), ('Dupla (juntos)', 3.725), ('Antônio', 5.975), ('LLM · Claude\n(ferramenta)', 8.3)]
edges = [0.35, 2.6, 4.85, 7.1, W - 0.05]
for i, (name, xc) in enumerate(cols):
    x0, x1 = edges[i], edges[i + 1]
    llm = 'LLM' in name
    ax.add_patch(Rectangle((x0, BOT), x1 - x0, TOP - BOT, fc='#E1F5F7' if llm else ('#F6F8FA' if i % 2 else 'white'), ec='#9FB2C6', lw=0.8))
    ax.add_patch(Rectangle((x0, TOP - HDR), x1 - x0, HDR, fc=TEAL if llm else '#DCE4EC', ec=NAVY, lw=1))
    ax.text((x0 + x1) / 2, TOP - HDR / 2, name, ha='center', va='center', fontsize=10, fontweight='bold', color='white' if llm else NAVY)
ax.add_patch(Rectangle((edges[0], BOT), edges[-1] - edges[0], TOP - BOT, fill=False, ec=NAVY, lw=2.1))

def task(x, y, text, color=NAVY, fill='white', w=2.05, h=0.56):
    ax.add_patch(FancyBboxPatch((x - w / 2, y - h / 2), w, h, boxstyle='round,pad=0.01,rounding_size=0.08', fc=fill, ec=color, lw=1.5))
    ax.text(x, y, text, ha='center', va='center', fontsize=8.4, color=NAVY, linespacing=1.12)

def arrow(p, q, color=NAVY, ls='-', lw=1.3):
    ax.add_patch(FancyArrowPatch(p, q, arrowstyle='-|>', mutation_scale=10, color=color, lw=lw, linestyle=ls, shrinkA=0, shrinkB=0))

def poly(pts, color=NAVY, ls='-', lw=1.3):
    for a, b in zip(pts[:-2], pts[1:-1]):
        ax.plot([a[0], b[0]], [a[1], b[1]], color=color, lw=lw, ls=ls)
    arrow(pts[-2], pts[-1], color=color, ls=ls, lw=lw)

def lbl(x, y, t, color, ha='center'):
    ax.text(x, y, t, fontsize=8, color=color, style='italic', ha=ha, va='center')

xP, xD, xA, xL = [c[1] for c in cols]
h2 = 0.28
y = {'s': 8.55, 'tema': 7.95, 'lousa': 7.2, 'fork': 6.65, 'p1': 6.1, 'p2': 5.3, 'seq': 4.5, 'uc': 3.7, 'join': 3.15, 'rev': 2.65, 'gw': 1.95, 'deck': 1.25, 'ens': 0.62}
ax.add_patch(Circle((xD, y['s']), 0.13, fc='white', ec=NAVY, lw=2.1))
task(xD, y['tema'], 'Escolher tema e contexto\n(20–27/10)')
arrow((xD, y['s'] - 0.13), (xD, y['tema'] + h2))
task(xL, y['tema'], 'Pesquisar contexto e\nrascunhar o deck v1', color=TEAL, fill='#C9EEF2', w=2.1)
arrow((xD + 1.025, y['tema'] + 0.1), (xL - 1.05, y['tema'] + 0.1), color=TEAL); lbl(xA, y['tema'] + 0.22, 'prompt', TEAL)
arrow((xL - 1.05, y['tema'] - 0.1), (xD + 1.025, y['tema'] - 0.1), color=TEAL, ls='--'); lbl(xA, y['tema'] - 0.22, 'rascunho → revisão humana', TEAL)
task(xD, y['lousa'], 'Registrar os requisitos\nda lousa (03/11)')
arrow((xD, y['tema'] - h2), (xD, y['lousa'] + h2))
# fork
ax.add_patch(Rectangle((xP - 0.4, y['fork'] - 0.05), (xA + 0.4) - (xP - 0.4), 0.1, fc=NAVY))
arrow((xD, y['lousa'] - h2), (xD, y['fork'] + 0.05))
task(xP, y['p1'], 'Pesquisar fontes\ne dados', w=1.75)
arrow((xP, y['fork'] - 0.05), (xP, y['p1'] + h2))
task(xP, y['p2'], 'Diagnóstico AS-IS:\n3 verdades', w=1.75)
arrow((xP, y['p1'] - h2), (xP, y['p2'] + h2))
task(xA, y['seq'], 'Diagrama de sequência\n(chegada do navio)', color=TEAL, fill='#E1F5F7')
arrow((xA, y['fork'] - 0.05), (xA, y['seq'] + h2))
poly([(xP + 0.875, y['p2']), (xA - 0.35, y['p2']), (xA - 0.35, y['seq'] + h2)], color=OR, ls='--')
lbl((xP + xA) / 2 - 0.3, y['p2'] + 0.15, 'quem são os sistemas', OR)
task(xA, y['uc'], 'Casos de uso, classes,\nobjetos e hub')
arrow((xA, y['seq'] - h2), (xA, y['uc'] + h2))
task(xL, (y['seq'] + y['uc']) / 2, 'Gerar rascunhos\nde diagramas\ne textos', color=TEAL, fill='#C9EEF2', w=2.1, h=0.75)
arrow((xA + 1.025, y['seq']), (xL - 1.05, y['seq']), color=TEAL); lbl(xA + 1.06, y['seq'] + 0.14, 'prompt', TEAL, 'left')
arrow((xL - 1.05, y['uc']), (xA + 1.025, y['uc']), color=TEAL, ls='--'); lbl(xA + 1.06, y['uc'] - 0.15, 'revisão', TEAL, 'left')
# join
ax.add_patch(Rectangle((xP - 0.4, y['join'] - 0.05), (xA + 0.4) - (xP - 0.4), 0.1, fc=NAVY))
arrow((xP, y['p2'] - h2), (xP, y['join'] + 0.05))
arrow((xA, y['uc'] - h2), (xA, y['join'] + 0.05))
task(xD, y['rev'], 'Revisão cruzada (24/11)')
arrow((xD, y['join'] - 0.05), (xD, y['rev'] + h2))
g = 0.3
ax.add_patch(Polygon([(xD, y['gw'] + g), (xD + g, y['gw']), (xD, y['gw'] - g), (xD - g, y['gw'])], fc='white', ec=NAVY, lw=1.5))
ax.text(xD, y['gw'], '×', ha='center', va='center', fontsize=12, fontweight='bold', color=NAVY)
ax.text(xD + g + 0.08, y['gw'] + 0.12, 'coerente?', fontsize=8.5, color=NAVY, va='center')
arrow((xD, y['rev'] - h2), (xD, y['gw'] + g))
poly([(xD - g, y['gw']), (edges[0] + 0.15, y['gw']), (edges[0] + 0.15, y['fork']), (xP - 0.4, y['fork'])], color=OR, ls='--')
ax.text(edges[0] + 0.25, (y['gw'] + y['fork']) / 2 - 1.0, '[não] cada um ajusta a sua parte', fontsize=8, color=OR, style='italic', rotation=90, va='center')
task(xD, y['deck'], 'Deck, relatórios e\nlivro diário (01/12)')
arrow((xD, y['gw'] - g), (xD, y['deck'] + h2)); lbl(xD + 0.25, y['deck'] + h2 + 0.17, '[sim]', NAVY, 'left')
task(xL, y['deck'], 'Auditar: 2º olhar com\npersona de auditor', color=TEAL, fill='#C9EEF2', w=2.1)
arrow((xD + 1.025, y['deck'] + 0.1), (xL - 1.05, y['deck'] + 0.1), color=TEAL)
arrow((xL - 1.05, y['deck'] - 0.1), (xD + 1.025, y['deck'] - 0.1), color=TEAL, ls='--')
task(xD, y['ens'], 'Ensaiar e apresentar\n(05/12)', w=2.05, h=0.46)
arrow((xD, y['deck'] - h2), (xD, y['ens'] + 0.23))
ax.add_patch(Circle((xD + 1.35, y['ens']), 0.11, fc='white', ec=NAVY, lw=3))
arrow((xD + 1.025, y['ens']), (xD + 1.24, y['ens']))
plt.savefig('bpmn_v.png', bbox_inches='tight', pad_inches=0.03, facecolor='white')
print('ok')
