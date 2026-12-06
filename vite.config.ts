import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { defineConfig, type Plugin } from 'vite';
import { getPageMetadata, pages, siteUrl } from './src/data/pageMetadata';

const appRoot = path.dirname(fileURLToPath(import.meta.url));
const productionBase = new URL(siteUrl).pathname;
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${Object.keys(pages).map(page => `  <url><loc>${getPageMetadata(page).url}</loc></url>`).join('\n')}\n</urlset>\n`;
const robots = `User-agent: *\nAllow: /\nSitemap: ${siteUrl}sitemap.xml\n`;

const csp = [
  "default-src 'self'",
  "script-src 'self' https://cloud.umami.is",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data:",
  "connect-src 'self' https://formspree.io https://cloud.umami.is https://gateway.umami.is",
  "object-src 'none'",
  "base-uri 'none'",
  "form-action 'self' https://formspree.io",
  'upgrade-insecure-requests',
].join('; ');

function escapeHtml(text: string) {
  return text.replaceAll('&', '&amp;').replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;').replaceAll('>', '&gt;');
}

function renderHead(pathname: string, isBuild: boolean) {
  const { title, description, url, image } = getPageMetadata(pathname);
  return [
    `<title>${escapeHtml(title)}</title>`,
    `<meta name="description" content="${escapeHtml(description)}">`,
    url ? `<link rel="canonical" href="${url}">` : '<meta name="robots" content="noindex">',
    `<meta property="og:url" content="${url ?? ''}">`,
    '<meta property="og:locale" content="fr_FR">',
    '<meta property="og:type" content="website">',
    '<meta property="og:site_name" content="Futsal Drancy">',
    `<meta property="og:title" content="${escapeHtml(title)}">`,
    `<meta property="og:description" content="${escapeHtml(description)}">`,
    `<meta property="og:image" content="${image}">`,
    '<meta property="og:image:alt" content="Écusson du Futsal Drancy sur une photo du club">',
    '<meta property="og:image:width" content="1200">',
    '<meta property="og:image:height" content="630">',
    '<meta name="twitter:card" content="summary_large_image">',
    ...(pathname === '/' ? [heroPreload(isBuild ? productionBase : '/')] : []),
    isBuild ? `<meta http-equiv="Content-Security-Policy" content="${csp}">` : '',
  ].filter(Boolean).join('\n    ');
}

function heroPreload(base: string) {
  return `<link rel="preload" as="image" imagesrcset="${base}images/futsal-drancy-840.webp 840w, ${base}images/futsal-drancy-1440.webp 1440w, ${base}images/futsal-drancy-2400.webp 2400w" imagesizes="(min-width: 100rem) 100rem, 100vw" fetchpriority="high">`;
}

function staticPages(): Plugin {
  let outputDir: string;

  return {
    name: 'futsal-static-pages',
    configResolved(config) {
      outputDir = path.resolve(config.root, config.build.outDir);
    },
    configureServer(server) {
      server.middlewares.use(async (request, response, next) => {
        const requested = new URL(request.url ?? '/', 'http://localhost').pathname;
        if ((request.method === 'GET' || request.method === 'HEAD') && (requested === '/robots.txt' || requested === '/sitemap.xml')) {
          const isSitemap = requested === '/sitemap.xml';
          response.writeHead(200, { 'Content-Type': isSitemap ? 'application/xml; charset=utf-8' : 'text/plain; charset=utf-8' });
          response.end(request.method === 'HEAD' ? undefined : isSitemap ? sitemap : robots);
          return;
        }
        if (request.method !== 'GET' || !request.headers.accept?.includes('text/html') ||
            (path.posix.extname(requested) && !/\.html?$/i.test(requested)) ||
            requested === '/index.html' || getPageMetadata(requested).url) {
          next();
          return;
        }
        try {
          const template = await readFile(path.join(appRoot, 'index.html'), 'utf8');
          const html = await server.transformIndexHtml(requested, template);
          response.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
          response.end(html);
        } catch (error) {
          next(error);
        }
      });
    },
    transformIndexHtml(html, context) {
      const requested = new URL(context.originalUrl ?? '/', 'http://localhost').pathname;
      return html.replace('<!-- page-metadata -->', context.server ? renderHead(requested, false) : '<!-- built-page-metadata -->');
    },
    async closeBundle() {
      const template = await readFile(path.join(outputDir, 'index.html'), 'utf8');
      const writePage = async (file: string, pathname: string) => {
        const destination = path.join(outputDir, file);
        await mkdir(path.dirname(destination), { recursive: true });
        await writeFile(destination, template.replace('<!-- built-page-metadata -->', renderHead(pathname, true)));
      };

      await Promise.all([
        ...Object.keys(pages).map(page => writePage(page === '/' ? 'index.html' : `${page.slice(1)}/index.html`, page)),
        writePage('club/index.html', '/club'),
        writePage('404.html', '/404'),
        writeFile(path.join(outputDir, 'sitemap.xml'), sitemap),
        writeFile(path.join(outputDir, 'robots.txt'), robots),
      ]);
    },
  };
}

export default defineConfig(({ command, isPreview }) => ({
  base: command === 'build' || isPreview ? productionBase : '/',
  plugins: [react(), tailwindcss(), staticPages()],
  resolve: { alias: { '@': appRoot } },
  server: { cors: false },
  preview: { cors: false },
}));
