# Site da Eko Dental

Site institucional da Eko Dental (Ernesto Geisel, João Pessoa), no modelo do site da Eko Clínica (`ekoversobr/templatehugo`). Vite gera páginas estáticas; a hospedagem é o Cloudflare (Worker `ekodental` com assets estáticos).

## Comandos
- `npm install` uma vez.
- `npm run dev`: prévia local com recarga.
- `npm run build`: gera `dist/`.
- `npm run deploy`: gera e publica no Worker `ekodental` (https://ekodental.ekoversobr.workers.dev).

## Onde editar
- `conteudo/clinica.mjs`: WhatsApp, endereço, CEP, CNPJ, link do mapa.
- `conteudo/equipe.mjs`: dentistas (CRO, áreas, bio, foto). Não publique ninguém sem confirmação.
- `conteudo/render.mjs`: cabeçalho, rodapé, GTM, barra lateral das páginas de serviço e a lista de equipe. Marcadores nas páginas: `<!--cabecalho-->`, `<!--rodape-->`, `<!--lateral-->`, `<!--providers-->`, `<!--partners-->`, `<!--directory-->`, `<!--wa:mensagem-->`, `<!--wa-icone-->`.
- Páginas novas: `index.html`, `equipe/`, `dentista-no-geisel/`, `sedacao-consciente-joao-pessoa/`, `implante-dentario-joao-pessoa/`, `extracao-de-siso-joao-pessoa/`, `odontopediatria-joao-pessoa/`, `404.html`. Toda página nova entra também em `vite.config.mjs` e em `public/sitemap.xml`.

## Rastreio (não mudar sem ok)
- GTM `GTM-P57ZS496` em todas as páginas (inserido pelo `render.mjs`).
- `site.js`: código de atendimento `ED…` + `gclid` na mensagem do WhatsApp e na planilha (Apps Script), evento `whatsapp_click` no dataLayer.

## Páginas mantidas como estavam (`public/`)
- Landing pages dos anúncios: `sedacao-consciente/`, `implantes-dentarios/`, `extracao-de-siso/`, `tratamento-de-canal/`, `facetas-em-resina/` (decisão de 2026-12-15: LPs enxutas).
- `links/` (bio do Instagram), `privacidade/`, `assets/` e os `.html` antigos que redirecionam mantendo o `gclid`. Não apagar.

## Gerador antigo
`_fonte/gerar_site.py` gerava a versão anterior (GitHub Pages). Nesta branch ele não deve ser rodado: escreveria HTML na raiz. Sai depois da aprovação do site novo.
