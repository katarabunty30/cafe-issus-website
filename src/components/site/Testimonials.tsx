import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { testimonials } from "@/lib/site-data";
import { SectionHeading } from "./Chrome";

export function Testimonials() {
  return (
    <section className="section-pad">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-12">
        <SectionHeading
          label="In Their Words"
          title="Regulars, and the reasons they return"
          align="center"
        />

        <div className="mt-16 grid gap-6 lg:mt-20 lg:grid-cols-3 lg:gap-8">
          {testimonials.map((item, index) => (
            <motion.blockquote
              key={item.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{ duration: 0.9, delay: index * 0.12, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -8 }}
              className="glass-card flex flex-col rounded-2xl p-8 lg:p-10"
            >
              <div className="flex gap-1 text-accent" aria-label="Five out of five stars">
                {Array.from({ length: 5 }).map((_, starIndex) => (
                  <Star key={starIndex} className="h-4 w-4 fill-current" aria-hidden />
                ))}
              </div>
              <p className="mt-7 flex-1 font-display text-xl leading-[1.5] text-primary lg:text-2xl">
                “{item.quote}”
              </p>
              <footer className="mt-8">
                <p className="text-sm font-semibold tracking-[0.06em] text-primary">{item.name}</p>
                <p className="mt-1 text-xs tracking-[0.2em] text-secondary uppercase">{item.role}</p>
              </footer>
            </motion.blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
