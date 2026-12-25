import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import ProductImage from './ProductImage';
import './BannerMarina.css';

const BannerMarina = () => {
  const sceneRef = useRef(null);
  const videoRef = useRef(null);
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);
  const [motionAllowed, setMotionAllowed] = useState(false);
  const [videoError, setVideoError] = useState(false);
  const [pageVisible, setPageVisible] = useState(() => !document.hidden);
  const message = encodeURIComponent('Hola NOWIN! Quiero consultar por la Sal Rosa y su disponibilidad.');

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updatePreference = () => setMotionAllowed(!preference.matches);
    updatePreference();
    preference.addEventListener('change', updatePreference);
    return () => preference.removeEventListener('change', updatePreference);
  }, []);

  // El texto acompaña el recorrido: --avance va de 0 (entra) a 1 (sale).
  useEffect(() => {
    const section = sectionRef.current;
    if (!motionAllowed) {
      section.style.removeProperty('--avance');
      return undefined;
    }
    let frame = 0;
    const update = () => {
      frame = 0;
      const { top, height } = section.getBoundingClientRect();
      const recorrido = height - window.innerHeight;
      const avance = recorrido > 0 ? Math.min(1, Math.max(0, -top / recorrido)) : 1;
      section.style.setProperty('--avance', avance.toFixed(3));
    };
    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, [motionAllowed]);

  useEffect(() => {
    const updateVisibility = () => setPageVisible(!document.hidden);
    document.addEventListener('visibilitychange', updateVisibility);
    return () => document.removeEventListener('visibilitychange', updateVisibility);
  }, []);

  useEffect(() => {
    if (!window.IntersectionObserver) {
      console.error('No se puede observar la visibilidad del video de Sal Rosa.');
      setVideoError(true);
      return undefined;
    }
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.1 });
    observer.observe(sceneRef.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || !visible || !motionAllowed || !pageVisible) return undefined;
    let active = true;
    const play = () => {
      video.play().catch((error) => {
        if (error.name === 'AbortError') {
          if (active) console.warn('Se interrumpió la reproducción del video de Sal Rosa.', error);
          return;
        }
        console.error('No se pudo reproducir el video de Sal Rosa.', error);
        setVideoError(true);
      });
    };
    play();
    window.addEventListener('focus', play);
    return () => {
      active = false;
      window.removeEventListener('focus', play);
      video.pause();
    };
  }, [visible, motionAllowed, pageVisible, videoError]);

  return (
    <section ref={sectionRef} className="marina-section" aria-labelledby="marina-title">
      <div ref={sceneRef} className="marina-escena">
        <div className="marina-medio">
          {videoError ? (
            <ProductImage src="/img/sal-rosa-portada.webp" alt="Sal Marina Rosa Nowin" className="marina-video" />
          ) : (
            <video
              ref={videoRef}
              className="marina-video"
              src={visible && motionAllowed && pageVisible ? '/videos/sal-rosa-hd.mp4' : undefined}
              poster="/img/sal-rosa-portada.webp"
              aria-label="Sal Marina Rosa Nowin cayendo del envase"
              autoPlay
              loop
              muted
              playsInline
              preload="metadata"
              onError={() => {
                console.error('No se pudo cargar el video de Sal Rosa.');
                setVideoError(true);
              }}
            >
              Tu navegador no admite video.
            </video>
          )}
        </div>
        <div className="marina-sombra" aria-hidden="true" />
        <div className="container marina-info">
          <h2 className="marina-titulo" id="marina-title">SAL<br />ROSA</h2>
          <p className="marina-desc">
            Descubrí la pureza en cada cristal. Un toque gourmet, natural y crujiente, ideal para realzar los sabores más exclusivos de tu cocina.
          </p>
          <a
            className="btn-marina"
            href={`https://wa.me/5493764141598?text=${message}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            CONSULTAR POR WHATSAPP <ArrowUpRight size={18} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default BannerMarina;
