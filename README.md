# Agro-Viva · Apresentação do TFG

Apresentação animada do TFG **Agro-Viva**, centro agrotecnológico em Pedro de Toledo (Vale do Ribeira, SP).
Sérgio Yasuo Miyashiro · Arquitetura e Urbanismo · Universidade Anhembi Morumbi.

Este repositório é o histórico da apresentação publicada como artifact no Claude. Cada publicação vira um commit.

## Estrutura

```
index.html        casca: navegação, contador e menu; lê blocos.json e abre cada bloco num iframe
blocos.json       ordem dos blocos: {arquivo, nome, passos, fade}
blocos/b1–b13     um arquivo por bloco
blocos/gh.js/.css base comum dos blocos 7 a 13 (nodes, fios, sliders, mini-mapa, linha do tempo)
blocos/img4       camadas do bloco 4 · blocos/img6 imagens do bloco 6 · blocos/img figuras dos blocos 7 a 13
```

| # | Bloco | Passos |
|---|---|---|
| 1 | Capa | 1 |
| 2 | Pergunta | 1 |
| 3 | Trajetória da banana | 1 |
| 4 | Conceito e partido | 5 |
| 5 | Território e lote | 4 |
| 6 | Lote e intervenção | 8 |
| 7 | Programa | 4 |
| 8 | Implantação | 4 |
| 9 | Forma | 5 |
| 10 | Folha | 3 |
| 11 | Térreo | 4 |
| 12 | Cortes | 3 |
| 13 | Estrutura | 5 |

## Como ver

Abrir `index.html` por um servidor local (o index usa `fetch`):

```
python -m http.server 8000
```

e acessar `http://localhost:8000`. Um bloco isolado: `#b1` a `#b13` no fim do endereço.

Comandos: clique, →, espaço, Enter ou Page Down avançam; ← volta; **L** liga a narração; **G** (bloco aberto sozinho) mostra a grade para calibrar setas e destaques.

## Como editar

- Incluir, tirar ou reordenar blocos: só `blocos.json`.
- Setas e destaques sobre figuras (blocos 8, 11, 12 e 13): objeto `CFG`/`LAY` no topo do bloco, em coordenadas 0–1 da figura.
- Cores de setor dos blocos 7 a 13: `GH.SET` em `blocos/gh.js`.
