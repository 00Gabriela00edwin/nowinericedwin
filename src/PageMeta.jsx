import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const SITIO = 'https://nowinespecias.com';
const TITULO = 'Nowin | Especias, sales y condimentos con envío a todo el país';
const DESCRIPCION = 'Comprá sales saborizadas, especias y condimentos Nowin. Venta minorista y mayorista desde Posadas, Misiones, con envíos a todo el país.';

const TIENDA = {
  '@context': 'https://schema.org',
  '@type': 'Store',
  name: 'Nowin',
  url: `${SITIO}/`,
  image: `${SITIO}/img/compartir.jpg`,
  telephone: '+5493764141598',
  address: { '@type': 'PostalAddress', addressLocality: 'Posadas', addressRegion: 'Misiones', addressCountry: 'AR' },
  sameAs: ['https://www.instagram.com/nowin_especias'],
};

const recortar = (texto) => (texto.length > 155 ? `${texto.slice(0, 152).trimEnd()}...` : texto);

const getMeta = (pathname, productos) => {
  if (pathname === '/') return { titulo: TITULO, descripcion: DESCRIPCION, datos: TIENDA };
  if (pathname === '/about') {
    return { titulo: 'Sobre Nowin | Especias de Posadas, Misiones', descripcion: 'Conocé Nowin: especias, condimentos y sales saborizadas para hogares y comercios gastronómicos, desde Posadas, Misiones.' };
  }

  const id = pathname.match(/^\/producto\/([^/]+)$/)?.[1];
  if (id) {
    const producto = productos.find((item) => String(item.id) === decodeURIComponent(id));
    if (!producto) return { titulo: 'Producto | Nowin', descripcion: DESCRIPCION, privada: true };
    const descripcion = recortar(producto.description || `${producto.title} Nowin, con envíos a todo el país.`);
    return {
      titulo: `${producto.title} · ${producto.category} | Nowin`,
      descripcion,
      datos: Number.isFinite(producto.price) ? {
        '@context': 'https://schema.org',
        '@type': 'Product',
        name: producto.title,
        description: descripcion,
        image: producto.img ? new URL(producto.img, SITIO).href : undefined,
        category: producto.category,
        brand: { '@type': 'Brand', name: 'Nowin' },
        offers: { '@type': 'Offer', price: producto.price, priceCurrency: 'ARS', url: `${SITIO}${pathname}` },
      } : null,
    };
  }

  return { titulo: 'Nowin', descripcion: DESCRIPCION, privada: true };
};

const setTag = (selector, crear, atributo, valor) => {
  let tag = document.head.querySelector(selector);
  if (!tag) {
    tag = crear();
    document.head.appendChild(tag);
  }
  tag.setAttribute(atributo, valor);
};

const crearTag = (nombre, atributos) => () => Object.assign(document.createElement(nombre), atributos);

// Título, descripción y datos para buscadores de cada página.
const PageMeta = ({ productos, cargando }) => {
  const { pathname } = useLocation();

  useEffect(() => {
    if (cargando && pathname.startsWith('/producto/')) return;
    const { titulo, descripcion, datos, privada } = getMeta(pathname, productos);
    document.title = titulo;
    setTag('meta[name="description"]', crearTag('meta', { name: 'description' }), 'content', descripcion);
    setTag('link[rel="canonical"]', crearTag('link', { rel: 'canonical' }), 'href', `${SITIO}${pathname}`);
    setTag('meta[name="robots"]', crearTag('meta', { name: 'robots' }), 'content', privada ? 'noindex' : 'index, follow');

    document.getElementById('datos-estructurados')?.remove();
    if (datos) {
      const script = crearTag('script', { id: 'datos-estructurados', type: 'application/ld+json' })();
      script.textContent = JSON.stringify(datos);
      document.head.appendChild(script);
    }
  }, [pathname, productos, cargando]);

  return null;
};

export default PageMeta;
