import { render } from './conteudo/render.mjs';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [{
    name: 'eko-layout',
    transformIndexHtml: {
      order: 'pre',
      handler(html, ctx) {
        return render(html, ctx.path.replace(/index\.html$/, ''));
      }
    }
  }],
  appType: 'mpa',
  build: {
    rollupOptions: {
      input: [
        'index.html',
        'equipe/index.html',
        'dentista-no-geisel/index.html',
        'sedacao-consciente-joao-pessoa/index.html',
        'implante-dentario-joao-pessoa/index.html',
        'extracao-de-siso-joao-pessoa/index.html',
        'odontopediatria-joao-pessoa/index.html',
        '404.html',
      ],
    },
  },
});
