import { useState } from 'react';
import { Check, Plus } from 'lucide-react';
import CardCondimento from './CardCondimento';
import { normalizeSearchText } from './searchText';
import './CocinaHoy.css';

// Sugerencias editables: los nombres deben coincidir con los del catálogo.
const COMIDAS = [
  { id: 'Asado', frase: 'Fuego, sal y un buen chimichurri.', fondo: '#a3200f', texto: '#ffffff', productos: ['Sal de Campo', 'Chimichurri', 'Sal Ahumada', 'Sal Picante'] },
  { id: 'Pizza', frase: 'El aroma de pizzería, en tu horno.', fondo: '#1f6b32', texto: '#ffffff', productos: ['Orégano', 'Adobo para Pizzas', 'Sal con Ajo', 'Provenzal'] },
  { id: 'Pollo', frase: 'Dorado por fuera, lleno de sabor por dentro.', fondo: '#f09a1a', texto: '#1a1200', productos: ['Sal con Romero y Tomillo', 'Pimentón', 'Provenzal', 'Sal Cebolla y Ajo'] },
  { id: 'Papas', frase: 'Al horno o fritas, que no quede ni una.', fondo: '#ffc400', texto: '#1a1200', productos: ['Sal Cebolla y Ajo', 'Provenzal', 'Sal Picante', 'Pimentón'] },
  { id: 'Arroz', frase: 'Color y sabor para el plato de todos los días.', fondo: '#b0440c', texto: '#ffffff', productos: ['Condimento Arroz', 'Laurel', 'Pimienta Molida', 'Perejil'] },
  { id: 'Dulces', frase: 'Para que la casa huela a recién horneado.', fondo: '#6f3a22', texto: '#ffffff', productos: ['Canela', 'Coco Rallado', 'Clavo de olor', 'Polvo para hornear'] },
];

const buscarProductos = (nombres, productos) => nombres
  .map((nombre) => productos.find((producto) =>
    (producto.category === 'Sales' || producto.category === 'Esenciales') &&
    normalizeSearchText(producto.title) === normalizeSearchText(nombre)
  ))
  .filter(Boolean);

const CocinaHoy = ({ productos, alAgregar, alAgregarVarios, alAbrir }) => {
  const [activa, setActiva] = useState(COMIDAS[0].id);
  const [agregada, setAgregada] = useState(null);
  const comidas = COMIDAS
    .map((comida) => ({ ...comida, items: buscarProductos(comida.productos, productos) }))
    .filter((comida) => comida.items.length >= 2);
  const comida = comidas.find((opcion) => opcion.id === activa) ?? comidas[0];

  if (!comida) return null;

  const total = comida.items.reduce((suma, producto) => suma + producto.price, 0);
  const listo = agregada === comida.id;

  return (
    <section className="cocina" style={{ '--cocina-fondo': comida.fondo, '--cocina-texto': comida.texto }} aria-labelledby="cocina-title">
      <div className="container cocina-interior">
        <h2 id="cocina-title">¿Qué vas a cocinar hoy?</h2>
        <div className="cocina-opciones" role="group" aria-label="Elegí una comida">
          {comidas.map((opcion) => (
            <button
              type="button"
              key={opcion.id}
              aria-pressed={opcion.id === comida.id}
              onClick={() => {
                setActiva(opcion.id);
                setAgregada(null);
              }}
            >
              {opcion.id}
            </button>
          ))}
        </div>

        <div className="cocina-contenido" key={comida.id}>
          <div className="cocina-resumen" aria-live="polite">
            <p className="cocina-palabra">{comida.id}</p>
            <p className="cocina-frase">{comida.frase}</p>
            <button
              type="button"
              className="cocina-combo"
              onClick={() => {
                alAgregarVarios(comida.items);
                setAgregada(comida.id);
              }}
              disabled={listo}
            >
              {listo
                ? <><Check size={20} aria-hidden="true" /> Ya están en tu carrito</>
                : <><Plus size={20} aria-hidden="true" /> Agregar los {comida.items.length} · ${total.toLocaleString('es-AR')}</>}
            </button>
          </div>
          <div className="cocina-productos">
            {comida.items.map((producto, index) => (
              <div key={producto.id} style={{ '--orden': index }}>
                <CardCondimento producto={producto} alAgregar={alAgregar} alAbrir={alAbrir} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CocinaHoy;
