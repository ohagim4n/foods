import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowUpRight } from 'lucide-react';
import { ABOUT_DATA } from '../data/restaurantData';
import { createSmoothParallax, createSmoothReveal } from '../utils/smoothAnimations';

export default function About() {
  const sectionRef = useRef(null);
  const imgWrapRef = useRef(null);
  const imgRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      createSmoothReveal(imgWrapRef.current, {
        distance: 28,
        scale: 0.97,
        duration: 1.1,
      });

      createSmoothParallax(imgRef.current, sectionRef.current, {
        yFrom: -7,
        yTo: 7,
        scaleFrom: 1.12,
        scaleTo: 1.02,
        scrub: 1.35,
      });

      gsap.utils.toArray('.about__stagger').forEach((el, index) => {
        createSmoothReveal(el, {
          distance: 22,
          scale: 1,
          duration: 0.9,
          delay: index * 0.045,
          start: 'top 92%',
          end: 'bottom 6%',
        });
      });

      createSmoothReveal('.about__badge-card', {
        trigger: '.about__visual',
        distance: 22,
        scale: 0.96,
        duration: 1.0,
        delay: 0.15,
      });

      gsap.to('.about__badge-card', {
        y: -6,
        duration: 2.8,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="about" ref={sectionRef} className="section">
      <div className="container about__grid">
        <div className="about__visual">
          <div ref={imgWrapRef} className="reveal-frame about__image-frame">
            <img
              ref={imgRef}
              src={ABOUT_DATA.image}
              alt="Chef finishing a signature plate with microherbs at Maison Sienne"
            />
          </div>

          <div className="about__badge-card">
            <div className="about__badge-year">Est. 2014</div>
            <p className="about__badge-text">
              Wood-fired heritage cooking & seasonal farm-sourced pantry.
            </p>
          </div>
        </div>

        <div className="about__content">
          <div className="eyebrow about__stagger">{ABOUT_DATA.eyebrow}</div>
          <h2 className="section-title about__stagger">{ABOUT_DATA.title}</h2>
          <p className="about__lead about__stagger">{ABOUT_DATA.lead}</p>

          <div className="about__copy about__stagger">
            {ABOUT_DATA.paragraphs.map((text, idx) => (
              <p key={idx}>{text}</p>
            ))}
          </div>

          <blockquote className="about__quote about__stagger">
            <p className="about__quote-text">{ABOUT_DATA.quote}</p>
            <footer className="about__quote-author">{ABOUT_DATA.chefName}</footer>
          </blockquote>

          <div className="about__metrics about__stagger">
            {ABOUT_DATA.metrics.map((metric) => (
              <div key={metric.label}>
                <div className="about__metric-num">{metric.number}</div>
                <div className="about__metric-label">{metric.label}</div>
              </div>
            ))}
          </div>

          <div className="about__stagger" style={{ marginTop: '2rem' }}>
            <a href="#popular" className="btn btn--primary">
              <span>Explore Signature Dishes</span>
              <ArrowUpRight size={17} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
