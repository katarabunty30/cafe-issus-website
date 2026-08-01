import { useEffect, useRef } from "react";
import { experiences } from "@/lib/site-data";
import { AnimatedDivider, SectionHeading } from "./Chrome";
import { Reveal, RevealText, ScaleIn } from "./Reveal";

export function Experience() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let cleanup = () => {};
    (async () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([
        import("gsap"),
        import("gsap/ScrollTrigger"),
      ]);
      gsap.registerPlugin(ScrollTrigger);

      const ctx = gsap.context(() => {
        gsap.utils.toArray<HTMLElement>("[data-parallax-image]").forEach((element) => {
          gsap.fromTo(
            element,
            { yPercent: -8 },
            {
              yPercent: 8,
              ease: "none",
              scrollTrigger: {
                trigger: element.parentElement,
                start: "top bottom",
                end: "bottom top",
                scrub: true,
              },
            },
          );
        });
      }, rootRef);

      cleanup = () => ctx.revert();
    })();

    return () => cleanup();
  }, []);

  return (
    <section id="experience" ref={rootRef} className="section-pad">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-12">
        <SectionHeading
          label="The Experience"
          title="Coffee, food, atmosphere, community"
          intro="Four parts of the same afternoon. Each one shaped by the same rule: do less, and do it properly."
          align="center"
        />

        <div className="mt-20 space-y-24 lg:mt-28 lg:space-y-36">
          {experiences.map((item, index) => {
            const reversed = index % 2 === 1;
            return (
              <div
                key={item.label}
                className={`grid items-center gap-10 lg:grid-cols-2 lg:gap-20 ${
                  reversed ? "lg:[&>*:first-child]:order-2" : ""
                }`}
              >
                <ScaleIn className="relative h-[380px] overflow-hidden lg:h-[560px]">
                  <img
                    data-parallax-image
                    src={item.image}
                    alt={item.title}
                    width={1400}
                    height={1000}
                    loading="lazy"
                    className="h-[118%] w-full object-cover"
                  />
                </ScaleIn>

                <div className={reversed ? "lg:pr-6" : "lg:pl-6"}>
                  <span className="label-eyebrow text-accent">{item.label}</span>
                  <h3 className="mt-6 font-display text-[clamp(1.9rem,3.4vw,3rem)] leading-[1.08] text-primary">
                    <RevealText text={item.title} />
                  </h3>
                  <Reveal
                    direction={reversed ? "right" : "left"}
                    delay={0.12}
                    className="mt-7"
                  >
                    <p className="max-w-xl text-base leading-relaxed text-secondary sm:text-[1.0625rem]">
                      {item.body}
                    </p>
                  </Reveal>
                  <AnimatedDivider className="mt-9 max-w-sm" />
                  <p className="mt-5 text-xs tracking-[0.2em] text-secondary uppercase">
                    {item.meta}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
