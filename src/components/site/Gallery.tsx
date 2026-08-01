import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { useEffect, useState } from "react";
import { gallery } from "@/lib/site-data";
import { SectionHeading } from "./Chrome";
import { Reveal } from "./Reveal";

export function Gallery() {
  const [active, setActive] = useState<number | null>(null);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActive(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <section id="gallery" className="section-pad bg-muted/40">
      <div className="mx-auto max-w-[1400px] px-6 lg:px-12">
        <SectionHeading
          label="Gallery"
          title="Moments from the room"
          intro="Photographed over one season — mornings, service, and the hour when the light turns amber."
        />

        <div className="mt-16 grid auto-rows-[190px] grid-cols-2 gap-4 sm:auto-rows-[240px] lg:mt-20 lg:grid-cols-4 lg:gap-6">
          {gallery.map((item, index) => (
            <Reveal
              key={item.alt}
              delay={index * 0.07}
              className={
                item.span === "tall"
                  ? "row-span-2 col-span-1 lg:col-span-1"
                  : "col-span-2 lg:col-span-2"
              }
            >
              <button
                type="button"
                onClick={() => setActive(index)}
                aria-label={`Open image: ${item.alt}`}
                className="group relative h-full w-full overflow-hidden rounded-xl"
              >
                <img
                  src={item.src}
                  alt={item.alt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-110"
                />
                <span className="absolute inset-0 bg-espresso/0 transition-colors duration-500 group-hover:bg-espresso/25" />
                <span className="absolute bottom-4 left-4 max-w-[80%] text-left text-[0.68rem] font-medium tracking-[0.18em] text-cream uppercase opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                  View
                </span>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {active !== null && (
          <motion.div
            className="fixed inset-0 z-[90] flex items-center justify-center bg-espresso/92 p-5 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActive(null)}
            role="dialog"
            aria-modal="true"
            aria-label="Image viewer"
          >
            <button
              type="button"
              aria-label="Close image viewer"
              onClick={() => setActive(null)}
              className="absolute right-6 top-6 text-cream/80 transition-colors hover:text-accent"
            >
              <X className="h-7 w-7" />
            </button>
            <motion.img
              key={active}
              src={gallery[active]!.src}
              alt={gallery[active]!.alt}
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="max-h-[86vh] max-w-[92vw] rounded-xl object-contain"
              onClick={(event) => event.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
