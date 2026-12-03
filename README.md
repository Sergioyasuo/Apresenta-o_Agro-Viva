# Agro-Viva · Apresentação do TFG

Apresentação animada do TFG **Agro-Viva**, centro agrotecnológico em Pedro de Toledo (Vale do Ribeira, SP).
Sérgio Yasuo Miyashiro · Arquitetura e Urbanismo · Universidade Anhembi Morumbi.

Este repositório é o histórico da apresentação publicada como artifact no Claude. Cada publicação vira um commit.

## Estrutura

```
index.html        casca: navegação, contador e menu; lê blocos.json e abre cada bloco num iframe
blocos.json       ordem dos blocos: {arquivo, nome, passos, fade}
blocos/b1–b13     um arquivo por bloco
blocos/gh.js/.css base comum dos blocos 7 a 13 (título, linha do tempo, figuras, setas; nodes do bloco 9)
blocos/imp.js     planta de implantação com setas e manchas (blocos 7 e 8)
blocos/cena.js    modelo 3D ilustrativo e câmeras (blocos 8 a 13): caixas, cobertura, sheds, pórticos
blocos/img4       camadas do bloco 4 · blocos/img6 imagens do bloco 6 · blocos/img figuras dos blocos 7 a 13
```

| # | Bloco | Passos |
|---|---|---|
| 1 | Capa | 1 |
| 2 | Pergunta | 1 |
| 3 | Trajetória da banana | 1 |
| 4 | Conceito e partido | 5 |
| 5 | Território e lote | 4 |
| 6 | Programa (`b8.html`) | 4 |
| 7 | Lote e intervenção (`b6.html`) | 8 |
| 8 | Implantação (`b7.html`) | 4 |
| 9 | Forma | 5 |
| 10 | Folha | 3 |
| 11 | Térreo | 4 |
| 12 | Cortes | 2 |
| 13 | Estrutura | 5 |

## Como ver

Abrir `index.html` por um servidor local (o index usa `fetch`):

```
python -m http.server 8000
```

e acessar `http://localhost:8000`. Um bloco isolado: `#b1` a `#b13` no fim do endereço.

Comandos: clique, →, espaço, Enter ou Page Down avançam; ← volta; **L** liga a narração; **G** (bloco aberto sozinho) mostra a grade para calibrar setas e destaques.

## Passagens entre blocos

Cada bloco começa exatamente no último quadro do anterior (mesmas imagens, posições e título) e transforma esse desenho no próximo. Programa e Lote e intervenção começam com o bloco anterior carregado e congelado no último quadro (`GH.congela`), que se dissolve.

A ordem segue o `blocos.json`; os nomes dos arquivos não indicam a posição. Ao mexer no fim de um bloco, conferir o começo do seguinte.

## Como editar

- Incluir, tirar ou reordenar blocos: só `blocos.json`.
- Setas e manchas da implantação: `CFG` em `blocos/imp.js` (coordenadas 0–1 da Fig. 59).
- Destaques do térreo: `CFG` em `blocos/b11.html`; posições nos cortes: `CENA.CORTE` em `blocos/cena.js`; camadas da explodida: `LAY` em `blocos/b13.html`.
- Cores de setor: `GH.SET` em `blocos/gh.js`.
