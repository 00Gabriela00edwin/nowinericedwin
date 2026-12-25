import { useEffect, useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import './WhatsAppFloat.css';

const WhatsAppFloat = () => {
  const { pathname } = useLocation();
  const [coveredSectionVisible, setCoveredSectionVisible] = useState(false);
  const isPublicRoute =
    pathname === '/' ||
    pathname === '/cart' ||
    pathname === '/about' ||
    /^\/producto\/[^/]+$/.test(pathname);

  useEffect(() => {
    if (!isPublicRoute || typeof IntersectionObserver === 'undefined') return undefined;

    // Se oculta donde taparía contenido que ya ofrece contacto o información de compra.
    const sections = document.querySelectorAll('.retailer-section, .store-assurance');
    if (!sections.length) return undefined;

    const visibleSections = new Set();
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) visibleSections.add(entry.target);
        else visibleSections.delete(entry.target);
      });
      setCoveredSectionVisible(visibleSections.size > 0);
    });
    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, [isPublicRoute, pathname]);

  if (!isPublicRoute) return null;

  const message = 'Hola NOWIN! Quisiera consultar disponibilidad, envíos, medios de pago y opciones mayoristas.';

  return (
    <a
      className={`whatsapp-float${coveredSectionVisible ? ' whatsapp-float-hidden' : ''}`}
      href={`https://wa.me/5493764141598?text=${encodeURIComponent(message)}`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Consultar disponibilidad, envíos, medios de pago y compras mayoristas por WhatsApp"
      aria-hidden={coveredSectionVisible}
      tabIndex={coveredSectionVisible ? -1 : undefined}
    >
      <MessageCircle size={22} aria-hidden="true" />
      <span>Consultas</span>
    </a>
  );
};

export default WhatsAppFloat;
