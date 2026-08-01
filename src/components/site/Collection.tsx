import { motion } from "framer-motion";
import { signature } from "@/lib/site-data";
import { SectionHeading } from "./Chrome";
import { Reveal } from "./Reveal";

export function Collection() {
  return (
    <section id="collection" className="section-pad bg-muted/40">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-12">
        <SectionHeading
          label="Signature Collection"
          title="Four things we make better than anyone on this street"
          intro="A short list, revised every season. Each one is weighed, timed and tasted before it earns a place on the bar."
        />

        <div className="mt-16 grid gap-10 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4 lg:gap-8">
          {signature.map((item, index) => (
            <Reveal key={item.name} delay={index * 0.09}>
              <motion.article
                whileHover={{ y: -10 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="group flex h-full flex-col bg-card shadow-soft transition-shadow duration-500 hover:shadow-lift"
              >
                <div className="relative aspect-4/5 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.name}
                    width={1024}
                    height={1024}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-110"
                  />
                  <span className="absolute left-4 top-4 bg-background/85 px-3 py-1 text-[0.62rem] font-medium tracking-[0.2em] text-primary uppercase backdrop-blur-sm">
                    {item.note}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-7">
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="font-display text-2xl text-primary">{item.name}</h3>
                    <span className="text-sm font-semibold tracking-[0.08em] text-accent">
                      {item.price}
                    </span>
                  </div>
                  <p className="mt-4 flex-1 text-sm leading-relaxed text-secondary">
                    {item.description}
                  </p>
                  <span className="mt-6 h-px w-10 bg-accent transition-all duration-500 group-hover:w-20" />
                </div>
              </motion.article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
