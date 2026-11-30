# Vports · Proposta de consultoria em Sistemas de Informação

Trabalho da disciplina de Sistemas de Informação (PCS3869) da Escola Politécnica da USP, 3º quadrimestre de 2026.

**Grupo:** Pedro Freitas Fassini (nº USP 12556571) e Antônio Freitas Fassini (nº USP 12551032)

**O caso.** A Vports, primeira autoridade portuária privada do Brasil (portos de Vitória, Vila Velha e Barra do Riacho, ES), programa as atracações a partir de três sistemas que não conversam: o **VTMIS** (posição dos navios, radar + AIS), os **TOS** dos terminais (agenda de berço e operação) e o **Porto Sem Papel** (documentos e anuências). A proposta é uma **Plataforma da Escala Integrada**: um hub de dados com modelo canônico, painel para o centro de controle e um assistente de IA que sugere janelas de berço, sempre com decisão humana.

## Como navegar

| Pasta / arquivo | O que tem |
|---|---|
| [`DIARIO.md`](DIARIO.md) | **Livro diário do grupo**: o que foi feito, quando, por quem e com quais documentos |
| [`apresentacao/`](apresentacao) | Deck final em PDF e HTML, e as notas do apresentador |
| [`diagramas/fontes/`](diagramas/fontes) | Os "códigos" dos diagramas: PlantUML (sequência, casos de uso, classes, objetos) e o script Python do BPMN do processo do grupo |
| [`diagramas/png/`](diagramas/png) | Imagem de cada slide/diagrama |
| [`prompts/`](prompts) | Prompts principais usados com LLMs, com o que saiu e o que corrigimos |
| [`relatorios/`](relatorios) | Proposta comercial (7 p.) e processo, atores e papéis (3 p.), em .docx e .pdf, e o código que os gera |
| [`FONTES.md`](FONTES.md) | Fontes consultadas |

## Como renderizar os diagramas

- **PlantUML** (`.puml`): cole o arquivo em <https://www.plantuml.com/plantuml> ou rode `java -jar plantuml.jar diagramas/fontes/*.puml`.
- **BPMN do processo do grupo**: `python3 diagramas/fontes/processo_do_grupo_bpmn.py` (precisa de `matplotlib`).
- **Relatórios**: `cd relatorios/codigo && node proposta.js && node processo.js` (precisa do pacote npm `docx`; as figuras recortadas do deck ficam na mesma pasta).

## Referência principal

LAUDON, Kenneth C.; LAUDON, Jane P. *Sistemas de Informação Gerenciais*. 17. ed. São Paulo: Pearson, 2022.
