import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import reserveImage from "@/assets/reserve.jpg";
import { RevealText } from "./Reveal";

export function Reservation() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);

  return (
    <section id="reserve" ref={ref} className="relative overflow-hidden">
      <motion.img
        style={{ y }}
        src={reserveImage}
        alt="Candlelit evening dining room at Cafe Issus"
        width={1600}
        height={912}
        loading="lazy"
        className="absolute inset-0 h-[120%] w-full object-cover"
      />
      <div aria-hidden className="absolute inset-0 bg-espresso/72" />

      <div className="relative z-10 mx-auto max-w-3xl px-6 py-32 text-center lg:py-44">
        <span className="label-eyebrow text-accent">Reservations</span>
        <h2 className="mt-7 font-display text-[clamp(2.4rem,5.4vw,4.75rem)] leading-[1.02] text-cream">
          <RevealText text="Keep a table by the arched window" />
        </h2>
        <p className="mx-auto mt-8 max-w-xl text-base leading-relaxed text-cream/80 sm:text-lg">
          Evening service runs Thursday through Sunday with a short seasonal menu and a rotating
          filter flight. Parties of two to twelve, courtyard weather permitting.
        </p>
        <div className="mt-11 flex flex-wrap items-center justify-center gap-4">
          <a href="tel:+15125507788" className="btn-solid">
            Reserve a table
          </a>
          <a href="#visit" className="btn-outline-light">
            Opening hours
          </a>
        </div>
      </div>
    </section>
  );
}
