import { useEffect } from "react";

export function SmoothScroll() {
  useEffect(() => {
    let destroy = () => {};
    let frame = 0;

    (async () => {
      const [{ default: Lenis }, { gsap }, { ScrollTrigger }] = await Promise.all([
        import("lenis"),
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);

      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      gsap.registerPlugin(ScrollTrigger);

      const lenis = new Lenis({
        duration: 1.15,
        easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
      });

      const raf = (time: number) => {
        lenis.raf(time);
        frame = requestAnimationFrame(raf);
      };
      frame = requestAnimationFrame(raf);

      lenis.on("scroll", ScrollTrigger.update);
      ScrollTrigger.refresh();

      destroy = () => {
        lenis.destroy();
      };
    })();

    return () => {
      cancelAnimationFrame(frame);
      destroy();
    };
  }, []);

  return null;
}
