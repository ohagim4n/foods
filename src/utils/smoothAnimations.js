import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

ScrollTrigger.config({
  limitCallbacks: true,
  ignoreMobileResize: true,
});

/**
 * Attaches a silky directional ScrollTrigger reveal that replays smoothly
 * when scrolling both down and back up, always using decelerating out-eases.
 */
export function createSmoothReveal(
  target,
  {
    trigger,
    distance = 24,
    scale = 0.985,
    duration = 1.0,
    exitDuration = 0.6,
    delay = 0,
    start = 'top 90%',
    end = 'bottom 8%',
  } = {}
) {
  const el = typeof target === 'string' ? document.querySelector(target) : target;
  if (!el) return null;

  gsap.set(el, {
    opacity: 0,
    y: distance,
    scale,
    force3D: true,
  });

  const enter = (customDelay = delay) => {
    gsap.to(el, {
      opacity: 1,
      y: 0,
      scale: 1,
      duration,
      delay: customDelay,
      ease: 'power3.out',
      overwrite: 'auto',
      force3D: true,
    });
  };

  const leaveTop = () => {
    gsap.to(el, {
      opacity: 0,
      y: -16,
      scale: 0.99,
      duration: exitDuration,
      ease: 'power2.out',
      overwrite: 'auto',
      force3D: true,
    });
  };

  const leaveBottom = () => {
    gsap.to(el, {
      opacity: 0,
      y: distance,
      scale,
      duration: exitDuration,
      ease: 'power2.out',
      overwrite: 'auto',
      force3D: true,
    });
  };

  return ScrollTrigger.create({
    trigger: trigger || el,
    start,
    end,
    onEnter: () => enter(delay),
    onEnterBack: () => enter(delay * 0.5),
    onLeave: leaveTop,
    onLeaveBack: leaveBottom,
  });
}

/**
 * Attaches damped scrub parallax to an image element inside a section or card.
 */
export function createSmoothParallax(
  imgEl,
  triggerEl,
  { yFrom = -6, yTo = 6, scaleFrom = 1.1, scaleTo = 1.02, scrub = 1.35 } = {}
) {
  if (!imgEl || !triggerEl) return null;

  return gsap.fromTo(
    imgEl,
    { yPercent: yFrom, scale: scaleFrom, force3D: true },
    {
      yPercent: yTo,
      scale: scaleTo,
      ease: 'none',
      force3D: true,
      scrollTrigger: {
        trigger: triggerEl,
        start: 'top bottom',
        end: 'bottom top',
        scrub,
      },
    }
  );
}

/**
 * Adds silky GSAP-driven hover elevation without conflicting CSS transform transitions.
 */
export function attachHoverLift(elements, liftY = -7) {
  const cleanups = [];

  elements.forEach((el) => {
    const onEnter = () => {
      gsap.to(el, {
        y: liftY,
        duration: 0.45,
        ease: 'power3.out',
        overwrite: 'auto',
        force3D: true,
      });
    };

    const onLeave = () => {
      gsap.to(el, {
        y: 0,
        duration: 0.55,
        ease: 'power3.out',
        overwrite: 'auto',
        force3D: true,
      });
    };

    el.addEventListener('mouseenter', onEnter);
    el.addEventListener('mouseleave', onLeave);
    cleanups.push(() => {
      el.removeEventListener('mouseenter', onEnter);
      el.removeEventListener('mouseleave', onLeave);
    });
  });

  return () => cleanups.forEach((fn) => fn());
}
