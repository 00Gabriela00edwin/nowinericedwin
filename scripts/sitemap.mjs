// Genera public/sitemap.xml con los productos activos. Uso: npm run sitemap
import { writeFile } from 'node:fs/promises';

const SITIO = 'https://nowinespecias.com';
const respuesta = await fetch('https://firestore.googleapis.com/v1/projects/nowin-86d07/databases/(default)/documents:runQuery', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    structuredQuery: {
      from: [{ collectionId: 'productos' }],
      where: { fieldFilter: { field: { fieldPath: 'activo' }, op: 'EQUAL', value: { booleanValue: true } } },
    },
  }),
});
if (!respuesta.ok) throw new Error(`No se pudo leer el catálogo (${respuesta.status}).`);

const ids = (await respuesta.json()).filter((fila) => fila.document).map((fila) => fila.document.name.split('/').pop()).sort();
if (!ids.length) throw new Error('El catálogo llegó vacío; se conserva el sitemap anterior.');

const rutas = ['/', '/about', '/producto/sal-marina-rosa', ...ids.map((id) => `/producto/${encodeURIComponent(id)}`)];
await writeFile(new URL('../public/sitemap.xml', import.meta.url), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${rutas.map((ruta) => `  <url><loc>${SITIO}${ruta}</loc></url>`).join('\n')}
</urlset>
`);
console.log(`sitemap.xml: ${rutas.length} páginas`);
