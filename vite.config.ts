import { defineConfig } from 'vite';
import type { Plugin } from 'vite';
import { viteSingleFile } from 'vite-plugin-singlefile';
import { existsSync, readFileSync, readdirSync, renameSync, rmSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { resolve } from 'node:path';

const cvPath = resolve(__dirname, 'public/cv.pdf');
// El botón de CV solo se renderiza si public/cv.pdf existe al momento del build/dev.
const hasCv = existsSync(cvPath);

/**
 * Política de seguridad (CSP) para el sitio publicado. GitHub Pages no permite cabeceras HTTP propias,
 * así que va como <meta>. Solo se ejecuta código propio y la página no se conecta a ningún servidor.
 * Los estilos en línea se permiten porque los sprites y colores usan atributos style.
 */
const CSP_SITE = [
  "default-src 'self'",
  "script-src 'self'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data:",
  "font-src 'self' data:",
  "connect-src 'none'",
  "media-src 'none'",
  "object-src 'none'",
  "frame-src 'none'",
  "worker-src 'none'",
  "base-uri 'none'",
  "form-action 'none'",
  'upgrade-insecure-requests',
].join('; ');

const securityMeta = (csp: string): string =>
  `<meta http-equiv="Content-Security-Policy" content="${csp}" />\n    <meta name="referrer" content="no-referrer" />`;

/** Agrega CSP y política de referrer al compilar el sitio (no en desarrollo: Vite usa scripts en línea). */
const securityHeaders: Plugin = {
  name: 'pedro-desk-security',
  apply: 'build',
  transformIndexHtml(html) {
    return html.replace('<meta charset="UTF-8" />', `<meta charset="UTF-8" />\n    ${securityMeta(CSP_SITE)}`);
  },
};

/** Nunca publicar otros PDF de public/ (por ejemplo, un respaldo del CV con teléfono): solo cv.pdf. */
function onlyPublicCv(outDir: string): Plugin {
  return {
    name: 'pedro-desk-only-public-cv',
    apply: 'build',
    closeBundle() {
      if (!existsSync(outDir)) return;
      for (const f of readdirSync(outDir)) if (/\.pdf$/i.test(f) && f !== 'cv.pdf') rmSync(resolve(outDir, f));
    },
  };
}

/**
 * Modo "single" (npm run build:html): todo en un único PedroDesk.html que se abre con doble click.
 * Fuentes, sprites, favicon y CV van embebidos dentro del archivo.
 */
function singleFileExtras(outDir: string): Plugin {
  const favicon = readFileSync(resolve(__dirname, 'public/favicon.svg'), 'utf8');
  return {
    name: 'pedro-desk-single-extras',
    transformIndexHtml(html) {
      return html
        .replace('href="/favicon.svg"', `href="data:image/svg+xml,${encodeURIComponent(favicon)}"`)
        .replace(/\s*<meta property="og:image[^>]*>/g, '')
        .replace(/\s*<meta name="twitter:card"[^>]*>/, '');
    },
    closeBundle() {
      const from = resolve(outDir, 'index.html');
      if (!existsSync(from)) return;
      // CSP del archivo único: el script va en línea, así que se habilita solo ese script por su hash
      let html = readFileSync(from, 'utf8');
      const hashes = [...html.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/g)]
        .map((m) => m[1] ?? '')
        .filter((code) => code.trim())
        .map((code) => `'sha256-${createHash('sha256').update(code).digest('base64')}'`);
      const csp = [
        "default-src 'none'",
        `script-src ${hashes.join(' ')}`,
        "style-src 'unsafe-inline'",
        'img-src data:',
        'font-src data:',
        "connect-src 'none'",
        "base-uri 'none'",
        "form-action 'none'",
      ].join('; ');
      html = html.replace(/<meta charset="UTF-8"\s*\/?>/i, (m) => `${m}\n    ${securityMeta(csp)}`);
      writeFileSync(from, html);
      renameSync(from, resolve(outDir, 'PedroDesk.html'));
    },
  };
}

export default defineConfig(({ mode }) => {
  const single = mode === 'single';
  const outDir = resolve(__dirname, single ? 'dist-html' : 'dist');
  // URL pública del sitio (la pone el workflow de GitHub Pages): la imagen de Open Graph necesita ruta absoluta
  const siteUrl = process.env.SITE_URL ?? '';
  const absoluteOg: Plugin = {
    name: 'pedro-desk-absolute-og',
    transformIndexHtml(html) {
      return siteUrl ? html.replace('content="og.png"', `content="${siteUrl}og.png"`) : html;
    },
  };
  return {
    // Para GitHub Pages: BASE=/nombre-del-repo/ npm run build
    base: single ? './' : (process.env.BASE ?? '/'),
    publicDir: single ? false : 'public',
    define: {
      __HAS_CV__: JSON.stringify(hasCv),
      __CV_DATA__: JSON.stringify(
        single && hasCv ? `data:application/pdf;base64,${readFileSync(cvPath).toString('base64')}` : '',
      ),
    },
    plugins: single ? [viteSingleFile({ removeViteModuleLoader: true }), singleFileExtras(outDir)] : [absoluteOg, securityHeaders, onlyPublicCv(outDir)],
    build: {
      target: 'es2020',
      outDir,
      emptyOutDir: true,
      assetsInlineLimit: single ? 100_000_000 : 4096,
      rollupOptions: {
        input: single
          ? { main: resolve(__dirname, 'index.html') }
          : {
              main: resolve(__dirname, 'index.html'),
              notFound: resolve(__dirname, '404.html'),
            },
      },
    },
    test: {
      include: ['tests/**/*.test.ts'],
    },
  };
});
