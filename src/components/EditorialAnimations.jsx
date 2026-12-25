import { useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const MOTION_OK = '(prefers-reduced-motion: no-preference)';

const EditorialAnimations = ({ homeRef, productCount }) => {
  // Entrada de la portada y desplazamiento suave del carrusel.
  useEffect(() => {
    const media = gsap.matchMedia(homeRef);

    media.add(MOTION_OK, () => {
      gsap.timeline({ defaults: { ease: 'power4.out' } })
        .from('.hero-line > span', { yPercent: 110, duration: 1, stagger: 0.12 })
        .from('.hero-kicker, .hero-text p, .hero-cta', { y: 20, autoAlpha: 0, duration: 0.7, stagger: 0.09 }, 0.35);

      gsap.to('.hero-carousel', {
        yPercent: 12,
        ease: 'none',
        scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true },
      });
    });

    return () => media.revert();
  }, [homeRef]);

  // Los productos llegan de forma asíncrona: se prepara su aparición cuando ya están en pantalla.
  useEffect(() => {
    if (!productCount) return undefined;
    const media = gsap.matchMedia(homeRef);

    media.add(MOTION_OK, () => {
      gsap.from('[data-reveal]', {
        y: 36,
        autoAlpha: 0,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: { trigger: '[data-reveal]', start: 'top 90%', once: true },
      });
      gsap.set('[data-reveal-card]', { y: 48, opacity: 0 });
      ScrollTrigger.batch('[data-reveal-card]', {
        start: 'top 92%',
        once: true,
        onEnter: (cards) => gsap.to(cards, {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        }),
      });
    });

    return () => media.revert();
  }, [homeRef, productCount]);

  return null;
};

export default EditorialAnimations;
