import { defineConfig } from 'vite';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const page = (p) => fileURLToPath(new URL(p, import.meta.url));

// Prévia (rianfernandesdev.github.io/site/): BASE_PATH=/site/ e sem INDEXAR → noindex.
// Domínio (rianfernandes.com.br): BASE_PATH=/ e INDEXAR=1.
const base = process.env.BASE_PATH ?? '/';
const indexar = process.env.INDEXAR === '1';

// Cabeçalho e rodapé num lugar só: <!--parte:nome--> vira o conteúdo de partes/nome.html.
// {{base}} vira o caminho base (links internos funcionam na prévia e no domínio).
function partes() {
  return {
    name: 'partes',
    transformIndexHtml: {
      order: 'pre',
      handler(html) {
        html = html.replace(/<!--parte:([a-z-]+)-->/g, (_, nome) => readFileSync(page(`./partes/${nome}.html`), 'utf8'));
        html = html.replaceAll('{{base}}', base);
        if (!indexar) html = html.replace('</head>', '  <meta name="robots" content="noindex">\n</head>');
        return html;
      },
    },
  };
}

export default defineConfig({
  base,
  plugins: [partes()],
  build: {
    target: 'es2020',
    rollupOptions: {
      input: {
        main: page('./index.html'),
        perfil: page('./perfil-do-google/index.html'),
        site: page('./site/index.html'),
        privacidade: page('./privacidade/index.html'),
        agendas: page('./claude-agendas/index.html'),
        erro: page('./404.html'),
      },
    },
  },
});
