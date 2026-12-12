import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Compass } from 'lucide-react';
import { HERO_DATA } from '../data/restaurantData';

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const heroRef = useRef(null);
  const imageRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out', force3D: true } });

      tl.from('.hero__eyebrow', {
        y: 20,
        opacity: 0,
        duration: 0.9,
      })
        .from(
          '.hero__title-line',
          {
            y: 38,
            opacity: 0,
            duration: 1.05,
            stagger: 0.14,
          },
          '-=0.55'
        )
        .from(
          '.hero__description',
          {
            y: 22,
            opacity: 0,
            duration: 0.9,
          },
          '-=0.65'
        )
        .from(
          '.hero__buttons .btn',
          {
            y: 18,
            opacity: 0,
            duration: 0.85,
            stagger: 0.12,
          },
          '-=0.6'
        )
        .from(
          '.hero__stat',
          {
            y: 18,
            opacity: 0,
            duration: 0.8,
            stagger: 0.1,
          },
          '-=0.55'
        )
        .from(
          '.hero__scroll-cue',
          {
            opacity: 0,
            x: 14,
            duration: 0.75,
          },
          '-=0.5'
        );

      // Gentle infinite float on scroll cue
      gsap.to('.hero__scroll-cue', {
        y: 6,
        duration: 2.0,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      // Silky damped scrub parallax on background photograph
      gsap.to(imageRef.current, {
        yPercent: 18,
        scale: 1.08,
        ease: 'none',
        force3D: true,
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 1.35,
        },
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="hero" ref={heroRef} className="hero">
      <div className="hero__media" aria-hidden="true">
        <img
          ref={imageRef}
          src={HERO_DATA.image}
          alt="Artisanal dining table at Maison Sienne"
          className="hero__image"
        />
        <div className="hero__scrim" />
      </div>

      <div className="container">
        <div className="hero__content">
          <div className="hero__eyebrow">
            <span className="hero__eyebrow-dot" />
            <span>{HERO_DATA.eyebrow}</span>
          </div>

          <h1 className="hero__title">
            <span className="hero__title-line" style={{ display: 'block' }}>
              {HERO_DATA.headlineTop}
            </span>
            <span className="hero__title-line hero__title-accent">
              {HERO_DATA.headlineAccent}
            </span>
          </h1>

          <p className="hero__description">{HERO_DATA.description}</p>

          <div className="hero__buttons">
            <a href="#menu" className="btn btn--cream">
              <span>{HERO_DATA.primaryCta}</span>
              <ArrowRight size={17} />
            </a>
            <a href="#about" className="btn btn--ghost-light">
              <Compass size={17} />
              <span>{HERO_DATA.secondaryCta}</span>
            </a>
          </div>

          <div className="hero__stats">
            {HERO_DATA.highlights.map((item) => (
              <div key={item.label} className="hero__stat">
                <div className="hero__stat-value">{item.value}</div>
                <div className="hero__stat-label">{item.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <a href="#about" className="hero__scroll-cue" aria-label="Scroll to our story">
        <span className="hero__scroll-line" />
        <span>Scroll to Savor</span>
      </a>
    </section>
  );
}
