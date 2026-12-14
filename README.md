# rianfernandes.com.br

Site do Rian pra **dono de pequeno negócio** (clínica, consultório, escritório, serviço local): destino do link da bio e lugar onde o lead confere quem é o Rian antes de responder o WhatsApp. É AI-Ready de verdade, porque ele mesmo é a prova do que é vendido. Visual no sistema Edição (`segundo-cerebro/conteudo/identidade-visual.md`), texto na voz do Rian (`conteudo/a-voz-do-rian.md`). **Sem preço**: preço só na proposta.

## Páginas

| Rota | O quê |
|---|---|
| `/` | Topo com foto e WhatsApp, o problema (ilustração de busca no Maps com nomes tarjados), os 2 serviços (mais os dois juntos e o plano mensal), como funciona, showcases, quem faz, perguntas e contato |
| `/perfil-do-google/` | O que entra, como é a entrega, o que não entra, perguntas |
| `/site/` | O que entra, como é a entrega, o que não entra, perguntas |
| `/privacidade/` | Política de privacidade do site |
| `/claude-agendas/` | Política do app pessoal Claude Agendas (Agenda e Tasks), exigida pelo Google no Branding do Google Cloud. Sem link no site, com `noindex` e fora do sitemap |
| `/presenca-ai-ready/`, `/site-ai-ready/`, `/politica-de-privacidade/` | Endereços antigos: redirecionam pros novos (`public/`) |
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
O push na `main` publica no GitHub Pages pelo `.github/workflows/pages.yml` (Settings → Pages → Source: **GitHub Actions**), em **rianfernandes.com.br** (`public/CNAME`, custom domain no Settings → Pages). O workflow builda com `BASE_PATH=/` e `INDEXAR=1`.

**DNS (Hostinger, 01/12/2026):** 4 registros A no `@` pros IPs do GitHub Pages (185.199.108-111.153), `www` em CNAME pra `rianfernandesdev.github.io`. E-mail no Google Workspace: `MX @ SMTP.GOOGLE.COM` e SPF `v=spf1 include:_spf.google.com ~all`. Ficam também a verificação do Google, a do `openai-business-profile` e o `_dmarc`.

## Trocar coisas
- **Fotos:** `public/img/rian.webp` (topo, 800×1000) e `public/img/rian-conedi.webp` ("Quem faz", 720×900), as duas em 4:5. Pra trocar, substitui o arquivo com o mesmo nome e a mesma proporção.
- **WhatsApp ou mensagem pronta:** links `wa.me` em `partes/` e nos botões de cada página.
- **Atalhos das bios:** `rianfernandes.com.br/whatsapp` (Instagram) e `/tiktok` (TikTok), em `public/`, abrem o WhatsApp com mensagem própria ("Oi Rian, vim pelo Instagram..." ou "pelo TikTok..."), pra saber de onde veio o contato. Existem porque o Instagram estraga os códigos do link `wa.me`. Fora do sitemap e com `noindex`.
- **Capas dos showcases:** copiadas de `showcases/public/capas/`.
- **Página nova:** criar a pasta com `index.html`, registrar em `vite.config.js` (`rollupOptions.input`) e no `public/sitemap.xml`.
