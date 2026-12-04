"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Hero entrance (copy and graphic) with a slight cursor follow on the red circle,
 * and the timeline line filling as the visitor scrolls through it.
 */
export default function PageMotion() {
  useEffect(() => {
    let cleanup = () => {};
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.from(".hero-copy > *", { opacity: 0, y: 18, duration: 0.9, stagger: 0.09, ease: "power3.out", delay: 0.1 });
      // Hero graphic: the circle settles in, the bar rises, then the circle follows the cursor slightly.
      gsap.from(".hg-a", { scale: 0.86, opacity: 0, duration: 1.1, ease: "power3.out", delay: 0.15 });
      gsap.from(".hg-b", { yPercent: 100, duration: 0.9, ease: "power3.out", delay: 0.05 });
      gsap.from(".hg-vs", { yPercent: 40, opacity: 0, duration: 0.9, ease: "power3.out", delay: 0.35 });
      if (window.matchMedia("(hover: hover)").matches) {
        const x = gsap.quickTo(".hg-a", "x", { duration: 0.8, ease: "power3.out" });
        const y = gsap.quickTo(".hg-a", "y", { duration: 0.8, ease: "power3.out" });
        const onMove = (e: PointerEvent) => {
          x((e.clientX / window.innerWidth - 0.5) * 28);
          y((e.clientY / window.innerHeight - 0.5) * 20);
        };
        window.addEventListener("pointermove", onMove, { passive: true });
        cleanup = () => window.removeEventListener("pointermove", onMove);
      }
      gsap.fromTo(
        ".timeline-fill",
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: "none",
          scrollTrigger: { trigger: ".timeline-list", start: "top 70%", end: "bottom 60%", scrub: true }
        }
      );
    });

    return () => {
      cleanup();
      ctx.revert();
    };
  }, []);

  return null;
}
