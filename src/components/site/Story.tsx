import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import storyImage from "@/assets/story.jpg";
import { AnimatedDivider } from "./Chrome";
import { Reveal, RevealText } from "./Reveal";

const stats = [
  { value: "12", label: "Origins poured each year" },
  { value: "5am", label: "The ovens come on" },
  { value: "2014", label: "First cup on Almond Row" },
];

export function Story() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);

  return (
    <section id="story" className="section-pad relative overflow-hidden">
      <div className="mx-auto grid max-w-[1400px] items-center gap-14 px-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24 lg:px-12">
        <div ref={ref} className="relative h-[520px] overflow-hidden lg:h-[760px]">
          <motion.img
            style={{ y }}
            src={storyImage}
            alt="Hands sorting freshly roasted coffee beans over linen at Cafe Issus"
            width={1024}
            height={1408}
            loading="lazy"
            className="h-[112%] w-full object-cover"
          />
          <div className="absolute bottom-6 left-6 right-6 glass-card px-6 py-5">
            <p className="font-display text-2xl text-primary">Roasted on Almond Row</p>
            <p className="mt-1 text-sm text-secondary">Twelve kilos at a time, twice a week.</p>
          </div>
        </div>

        <div>
          <span className="flex items-center gap-3 label-eyebrow text-secondary">
            <span className="h-px w-8 bg-accent" aria-hidden />
            Our Story
          </span>

          <h2 className="mt-7 font-display text-[clamp(2.25rem,4.6vw,4rem)] leading-[1.04] tracking-[-0.01em] text-primary">
            <RevealText text="A quiet room built around one arched window" />
          </h2>

          <Reveal delay={0.15} className="mt-8 space-y-6 text-base leading-relaxed text-secondary sm:text-[1.0625rem]">
            <div>
              <p>
                Cafe Issus began as a single roaster in a borrowed garage, three streets from where
                we stand today. We wanted a place where coffee was treated with the same care as a
                good meal — measured, tasted, and served without ceremony.
              </p>
              <p className="mt-6">
                A decade later the ritual has not changed. We buy small lots directly from growers we
                have visited, roast them ourselves, and let the room stay quiet enough that you can
                hear the grinder from the far table.
              </p>
              <p className="mt-6">
                Everything here is made to be lingered over: the light in the late afternoon, the
                cultured butter in the croissants, the second cup nobody asked you to hurry through.
              </p>
            </div>
          </Reveal>

          <AnimatedDivider className="mt-12" />

          <dl className="mt-10 grid grid-cols-3 gap-6">
            {stats.map((stat, index) => (
              <Reveal key={stat.label} delay={0.1 * index}>
                <dt className="font-display text-4xl text-accent">{stat.value}</dt>
                <dd className="mt-2 text-xs leading-relaxed tracking-[0.06em] text-secondary uppercase">
                  {stat.label}
                </dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
