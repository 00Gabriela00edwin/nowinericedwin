import React, { useEffect, useState } from 'react';
import { Check, Plus } from 'lucide-react';
import { Link } from 'react-router-dom'; // <-- NUEVO: Importamos Link
import ProductImage from './ProductImage';
import { hasPhotoBackground } from './imageOptimization';

const CardCondimento = ({ producto, alAgregar, alAbrir, badge }) => {
  const [agregado, setAgregado] = useState(0);
  useEffect(() => {
    if (!agregado) return undefined;
    const timeoutId = window.setTimeout(() => setAgregado(0), 1400);
    return () => window.clearTimeout(timeoutId);
  }, [agregado]);

  const agregar = () => {
    alAgregar(producto);
    setAgregado((actual) => actual + 1);
  };

  const tienePrecio = Number.isFinite(producto.price);
  const consultaHref = `https://wa.me/5493764141598?text=${encodeURIComponent(`Hola NOWIN! Quiero consultar por ${producto.title} y su disponibilidad.`)}`;
  const esMayorista =
    producto.category?.toLowerCase().includes('mayorista') ||
    /1\s?(kg|kilo)/i.test(producto.title);

  const abrirDesdeEnlace = (event) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    alAbrir(producto.id);
  };

  return (
    <div
      className={`card-condimento${hasPhotoBackground(producto) ? ' card-condimento--foto' : ''}`}
      onClick={(event) => {
        if (!event.target.closest('a, button')) alAbrir(producto.id);
      }}
    >
     <div className="card-header">
        {esMayorista && <span className="wholesale-badge">FORMATO 1 KG</span>}
        {badge && <span className="featured-badge">{badge}</span>}
        {/* Le damos flex y 100% al Link para que ocupe el header correctamente */}
        <Link 
          to={`/producto/${producto.id}`} 
          state={{ scrollToProduct: true }}
          onClick={abrirDesdeEnlace}
          style={{ display: 'flex', width: '100%', height: '100%', justifyContent: 'center' }}
        >
          <ProductImage
            src={producto.img}
            alt={producto.title}
            loading="lazy"
            decoding="async"
            className="card-img"
            style={{ width: '100%', height: '100%', objectFit: 'contain' }}
          />
        </Link>
      </div>
      <div className="card-body">
        <div>
          <div className="card-category">{producto.category}</div>
          {/* <-- NUEVO: Envolvemos el título en el Link (con estilos para que no se ponga azul/subrayado) */}
          <Link to={`/producto/${producto.id}`} state={{ scrollToProduct: true }} onClick={abrirDesdeEnlace} style={{ textDecoration: 'none', color: 'inherit' }}>
            <h3 className="card-title">{producto.title}</h3>
          </Link>
        </div>
        <div>
          {tienePrecio ? (
            <>
              <div className="card-price">${producto.price.toLocaleString('es-AR')}</div>
              <button className={`btn-agregar${agregado ? ' btn-agregar--listo' : ''}`} onClick={agregar} aria-label={`Agregar ${producto.title} al carrito`}>
                {agregado
                  ? <><Check size={18} aria-hidden="true" /> Agregado</>
                  : <><Plus size={18} aria-hidden="true" /> Agregar</>}
              </button>
            </>
          ) : (
            <>
              <div className="card-price card-price--consulta">Precio a consultar</div>
              <a className="btn-agregar" href={consultaHref} target="_blank" rel="noopener noreferrer" aria-label={`Consultar por ${producto.title} por WhatsApp`}>
                Consultar
              </a>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default CardCondimento;
