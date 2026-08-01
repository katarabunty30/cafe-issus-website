import { Clock, Instagram, Mail, MapPin, Phone } from "lucide-react";
import { AnimatedDivider } from "./Chrome";
import { Reveal, RevealText } from "./Reveal";

const hours = [
  { day: "Monday — Wednesday", time: "7:00 — 17:00" },
  { day: "Thursday — Friday", time: "7:00 — 22:30" },
  { day: "Saturday", time: "8:00 — 22:30" },
  { day: "Sunday", time: "8:00 — 16:00" },
];

export function Visit() {
  return (
    <section id="visit" className="section-pad bg-primary text-primary-foreground">
      <div className="mx-auto grid max-w-[1400px] gap-14 px-6 lg:grid-cols-2 lg:gap-20 lg:px-12">
        <div>
          <span className="label-eyebrow text-accent">Visit Us</span>
          <h2 className="mt-7 font-display text-[clamp(2.2rem,4.4vw,3.75rem)] leading-[1.05]">
            <RevealText text="14 Almond Row, Old Quarter" />
          </h2>

          <AnimatedDivider className="mt-10 bg-primary-foreground/15" />

          <div className="mt-10 space-y-7">
            <Reveal>
              <div className="flex gap-4">
                <Clock className="mt-1 h-5 w-5 shrink-0 text-accent" aria-hidden />
                <div className="w-full">
                  <p className="text-xs tracking-[0.24em] text-primary-foreground/60 uppercase">
                    Opening hours
                  </p>
                  <ul className="mt-4 space-y-3">
                    {hours.map((entry) => (
                      <li
                        key={entry.day}
                        className="flex items-baseline justify-between gap-6 border-b border-primary-foreground/10 pb-3 text-sm"
                      >
                        <span className="text-primary-foreground/85">{entry.day}</span>
                        <span className="font-medium text-accent">{entry.time}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="grid gap-6 sm:grid-cols-2">
                <div className="flex gap-4">
                  <MapPin className="mt-1 h-5 w-5 shrink-0 text-accent" aria-hidden />
                  <p className="text-sm leading-relaxed text-primary-foreground/85">
                    14 Almond Row
                    <br />
                    Old Quarter, Austin, TX 78701
                  </p>
                </div>
                <div className="space-y-4">
                  <a
                    href="tel:+61411464014"
                    className="flex items-center gap-4 text-sm text-primary-foreground/85 transition-colors hover:text-accent"
                  >
                    <Phone className="h-5 w-5 shrink-0 text-accent" aria-hidden />
                    +61 411 464 014
                  </a>
                  <a
                    href="mailto:hello@cafeissus.com"
                    className="flex items-center gap-4 text-sm text-primary-foreground/85 transition-colors hover:text-accent"
                  >
                    <Mail className="h-5 w-5 shrink-0 text-accent" aria-hidden />
                    hello@cafeissus.com
                  </a>
                  <a
                    href="https://instagram.com"
                    target="_blank"
                    rel="noreferrer noopener"
                    className="flex items-center gap-4 text-sm text-primary-foreground/85 transition-colors hover:text-accent"
                  >
                    <Instagram className="h-5 w-5 shrink-0 text-accent" aria-hidden />
                    @cafeissus
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </div>

        <Reveal direction="left" className="h-full">
          <div className="h-[420px] overflow-hidden rounded-2xl border border-primary-foreground/10 lg:h-full lg:min-h-[560px]">
            <iframe
              title="Map showing Cafe Issus in Melbourne"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3151.8614780404896!2d144.9630412756949!3d-37.816713471974815!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6ad642b43951eea9%3A0xc45797e38d6777f1!2sCafe%20Issus!5e0!3m2!1sen!2sin!4v1785568675344!5m2!1sen!2sin"
              loading="lazy"
              allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin"
              className="h-full w-full grayscale-[35%]"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}
