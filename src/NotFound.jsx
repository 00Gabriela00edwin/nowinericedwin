import { Link } from 'react-router-dom';

const NotFound = ({ titulo = 'No encontramos esta página', texto = 'Puede que el enlace haya cambiado o esté mal escrito.' }) => (
  <main className="not-found">
    <h1>{titulo}</h1>
    <p>{texto}</p>
    <Link to="/" className="hero-cta">VER PRODUCTOS</Link>
  </main>
);

export default NotFound;
