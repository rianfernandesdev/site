# rianfernandes.com.br

Site do Rian pra **dono de clínica**: destino do link da bio e lugar onde o lead confere quem é o Rian antes de responder o WhatsApp. É AI-Ready de verdade, porque ele mesmo é a prova do que é vendido. Visual no sistema Edição (`segundo-cerebro/conteudo/identidade-visual.md`), texto na voz do Rian (`conteudo/a-voz-do-rian.md`). **Sem preço**: preço só na proposta.

## Páginas

| Rota | O quê |
|---|---|
| `/` | Topo com foto e WhatsApp, o problema (ilustração de resposta de IA com nomes tarjados), os 2 serviços, como funciona, exemplos (Raio-X fictício + showcases), quem faz, perguntas e contato |
| `/presenca-ai-ready/` | O que entra, como tu vê que funcionou, o que não entra, perguntas |
| `/site-ai-ready/` | O que entra, como é a entrega, o que não entra, perguntas |
| `404.html` | Página não encontrada |

Cabeçalho, rodapé e preload das fontes ficam em `partes/` e entram em todas as páginas no build (`<!--parte:nome-->`). Links internos usam `{{base}}`.

## Pronto pro Google e pras IAs
- Dados estruturados em cada página: `ProfessionalService` + `Person` + `WebSite` + `FAQPage` na home; `Service` + `BreadcrumbList` + `FAQPage` nos serviços.
- `public/robots.txt` libera tudo, inclusive os robôs de busca e de treino das IAs.
- `public/llms.txt`, `public/sitemap.xml`, Open Graph (`public/img/og.png`).
- **Regra do texto:** nada de promessa de posição ou citação (obrigação de meio), nada de travessão, "tu" e nunca "você".

Medido em 29/11/2026 (Lighthouse mobile): 99 em desempenho, 100 em acessibilidade e boas práticas, CLS 0. Auditoria do Lead Hunter: zero lacuna.

## Rodar
```bash
npm install
npm run dev                         # http://localhost:5173
npm run build                       # prévia: com noindex
INDEXAR=1 npm run build             # domínio: sem noindex
BASE_PATH=/site/ npm run build      # se publicar em rianfernandesdev.github.io/site/
```
O push na `main` publica no GitHub Pages pelo `.github/workflows/pages.yml` (Settings → Pages → Source: **GitHub Actions**). As variáveis `BASE_PATH` e `INDEXAR` vão no passo de build do workflow.

## Trocar coisas
- **Foto:** pôr o arquivo em `public/img/rian.webp` (4:5, uns 800×1000) e trocar o conteúdo do `<div class="foto-img" data-foto>` em `index.html` por `<img src="{{base}}img/rian.webp" width="800" height="1000" alt="Rian Fernandes">`.
- **WhatsApp ou mensagem pronta:** links `wa.me` em `partes/` e nos botões de cada página.
- **Raio-X de exemplo:** gerado pelo `comercial/lead-hunter/src/raiox.mjs` com a "Clínica Exemplo" (fictícia), convertido pra `public/img/raio-x-exemplo.webp`.
- **Capas dos showcases:** copiadas de `showcases/public/capas/`.
- **Página nova:** criar a pasta com `index.html`, registrar em `vite.config.js` (`rollupOptions.input`) e no `public/sitemap.xml`.
