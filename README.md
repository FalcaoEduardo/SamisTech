# SamisTech · site imersivo

Site estático (HTML, CSS e JS, sem instalação). A página conta uma história: Terra à noite, cidade, celular de quem procura, projetos reais, um site se montando, planos e o sol nascendo.

## Abrir
Dê dois cliques em `ABRIR site SamisTech.bat`, na pasta `sites-imersivos`. Endereço: http://127.0.0.1:8771

## Editar
Textos, planos, projetos, WhatsApp e links ficam em `content.js`. Título e descrição para Google e redes ficam em `index.html`.
Cores: início de `style.css`.
Depois de mudar um arquivo `.js` ou `.css`, aumente o número do `?v=` dele em `index.html`.

## Atualizar as fotos dos projetos
Dentro de `ferramentas/`: `python capturar.py` (todos) ou `python capturar.py ximiteraa` (um só). Para incluir um projeto, acrescente em `PROJETOS` (capturar.py) e em `projetos.itens` (content.js).

## Refazer as imagens
`python preparar.py` trata as fotos; `python logo.py` vetoriza o logo. Precisam de pillow, numpy e opencv-python-headless.

## Origem das imagens (originais em `ferramentas/originais/`)
| Uso | Origem | Licença |
|---|---|---|
| Logo e símbolo | SamisTech | da própria marca |
| `noite` (luzes das cidades) | NASA iss035e017619 | domínio público; crédito no rodapé |
| `cidade` (Curitiba à noite) | NASA iss067e176745 | idem |
| `sol` (nascer do sol em órbita) | NASA iss065e018683 | idem |
| `flores`, `flores1` a `flores3` | StockSnap IV7EK6TSJS, AMPI6YOIXM, DZZYLTTYU0, VSLJ6ZRK5Z | CC0 |
| Telas dos projetos | capturas dos sites no ar em 23/12/2026 | dos clientes |
| Fontes Anybody e Onest | Google Fonts | OFL |

"Sua Floricultura" é uma loja inventada, só para o exemplo.

## Publicar
O GitHub Pages publica a raiz da branch `main` em https://samistech.com.br. Enviou para a `main`, em poucos minutos está no ar.
- Não apague `CNAME` (domínio), `.nojekyll`, `prilinda.html` com `imgpri/`, nem `iceshot.html`: são o endereço do site e outras páginas.
- O Pixel da Meta só liga em samistech.com.br; na prévia local ele fica desligado.