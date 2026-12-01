import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function initSmoothScroll() {
  const lenis = new Lenis({ duration: 1.15, smoothWheel: true, wheelMultiplier: 0.9 });
  let rafId;
  const raf = (time) => { lenis.raf(time); rafId = requestAnimationFrame(raf); };
  rafId = requestAnimationFrame(raf);
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.lagSmoothing(0);
  return () => { cancelAnimationFrame(rafId); lenis.destroy(); };
}

export function initPageAnimations() {
  const ctx = gsap.context(() => {
    gsap.from(".hero-copy > *", {
      y: 28, opacity: 0, duration: 0.9, stagger: 0.12, ease: "power3.out", delay: 0.12
    });
    gsap.from(".hero-visual", {
      scale: 0.88, opacity: 0, rotate: 5, duration: 1.2, ease: "power3.out", delay: 0.25
    });
    gsap.utils.toArray(".reveal").forEach((element) => {
      gsap.from(element, {
        y: 38, opacity: 0, duration: 0.85, ease: "power3.out",
        scrollTrigger: { trigger: element, start: "top 88%", once: true }
      });
    });
    gsap.utils.toArray(".service-card, .project-card, .process-card").forEach((card, i) => {
      gsap.from(card, {
        y: 24, opacity: 0, duration: 0.65, delay: (i % 4) * 0.08,
        scrollTrigger: { trigger: card, start: "top 92%", once: true }
      });
    });
  });
  return () => ctx.revert();
}
