import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import heroImage from "@/assets/hero.jpg";
import { RevealText } from "./Reveal";

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.12]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section ref={ref} id="top" className="relative h-[100svh] min-h-[640px] overflow-hidden">
      <motion.div style={{ y, scale }} className="absolute inset-0">
        <img
          src={heroImage}
          alt="Barista pouring espresso at the Cafe Issus travertine bar at dusk"
          width={1920}
          height={1280}
          fetchPriority="high"
          className="h-full w-full object-cover"
        />
      </motion.div>

      <div
        aria-hidden
        className="absolute inset-0 bg-gradient-to-b from-espresso/75 via-espresso/45 to-espresso/85"
      />

      <div className="relative z-10 mx-auto flex h-full max-w-[1400px] flex-col justify-end px-6 pb-28 lg:px-12 lg:pb-32">
        <motion.span
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.6, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="label-eyebrow text-accent"
        >
          Cafe Issus — Est. 2014
        </motion.span>

        <h1 className="mt-8 max-w-4xl font-display text-[clamp(2.75rem,8vw,7rem)] leading-[0.98] tracking-[-0.015em] text-cream">
          <RevealText text="Coffee Crafted for" delay={1.7} />
          <br />
          <span className="italic text-accent">
            <RevealText text="Every Moment" delay={1.95} />
          </span>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.3, duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="mt-8 max-w-xl text-base leading-relaxed text-cream/80 sm:text-lg"
        >
          Hand-roasted beans, handcrafted drinks, fresh pastries, and unforgettable experiences.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.5, duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="mt-11 flex flex-wrap items-center gap-4"
        >
          <a href="#collection" className="btn-solid">
            Explore Menu
          </a>
          <a href="#reserve" className="btn-outline-light">
            Reserve Table
          </a>
        </motion.div>
      </div>

      <motion.div
        style={{ opacity: fade }}
        className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2"
        aria-hidden
      >
        <div className="flex flex-col items-center gap-3">
          <span className="text-[0.62rem] font-medium tracking-[0.3em] text-cream/60 uppercase">
            Scroll
          </span>
          <div className="h-14 w-px overflow-hidden bg-cream/25">
            <motion.div
              className="h-6 w-full bg-accent"
              animate={{ y: ["-100%", "240%"] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
            />
          </div>
        </div>
      </motion.div>
    </section>
  );
}
