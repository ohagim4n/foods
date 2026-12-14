import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react';
import { TESTIMONIALS } from '../data/restaurantData';
import { createSmoothReveal } from '../utils/smoothAnimations';

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const sectionRef = useRef(null);
  const stageContentRef = useRef(null);

  const currentReview = TESTIMONIALS[activeIndex];

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray('.testimonials__anim').forEach((el, index) => {
        createSmoothReveal(el, {
          trigger: sectionRef.current,
          distance: 24,
          scale: 0.99,
          duration: 0.95,
          delay: index * 0.07,
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (!stageContentRef.current) return undefined;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        stageContentRef.current,
        { opacity: 0, y: 14, scale: 0.99 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.75,
          ease: 'power3.out',
          force3D: true,
        }
      );
    }, stageContentRef);

    return () => ctx.revert();
  }, [activeIndex]);

  useEffect(() => {
    if (paused) return undefined;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 6000);
    return () => window.clearInterval(timer);
  }, [paused]);

  return (
    <section id="testimonials" ref={sectionRef} className="section section--secondary">
      <div className="container">
        <div className="section-header section-header--center">
          <div className="eyebrow testimonials__anim">Guest Voices</div>
          <h2 className="section-title testimonials__anim">
            Cherished Around Our Tables
          </h2>
          <p className="section-subtitle testimonials__anim">
            Kind reflections from culinary writers, designers, and neighbors who make
            Maison Sienne part of their evening rituals.
          </p>
        </div>

        <div
          className="testimonials__wrapper testimonials__anim"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <div className="testimonial-stage" aria-live="polite">
            <div ref={stageContentRef}>
              <Quote size={38} className="testimonial-stage__quote-icon" />

              <div
                className="testimonial-stage__stars"
                aria-label={`${currentReview.rating} out of 5 stars`}
              >
                {Array.from({ length: currentReview.rating }).map((_, idx) => (
                  <Star key={idx} size={18} fill="currentColor" strokeWidth={1.5} />
                ))}
              </div>

              <blockquote className="testimonial-stage__quote">
                “{currentReview.quote}”
              </blockquote>

              <div className="testimonial-stage__author">{currentReview.name}</div>
              <div className="testimonial-stage__meta">{currentReview.role}</div>
              <span className="testimonial-stage__dish">
                Ordered: {currentReview.dish}
              </span>
            </div>
          </div>

          <div className="testimonials__controls">
            <button
              type="button"
              className="testimonials__nav-btn"
              onClick={handlePrev}
              aria-label="Previous testimonial"
            >
              <ChevronLeft size={20} />
            </button>

            <div className="testimonials__dots" role="tablist" aria-label="Select testimonial">
              {TESTIMONIALS.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={idx === activeIndex}
                  aria-label={`Show review by ${item.name}`}
                  className={`testimonials__dot ${
                    idx === activeIndex ? 'testimonials__dot--active' : ''
                  }`}
                  onClick={() => setActiveIndex(idx)}
                />
              ))}
            </div>

            <button
              type="button"
              className="testimonials__nav-btn"
              onClick={handleNext}
              aria-label="Next testimonial"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
