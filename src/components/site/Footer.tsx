import { ArrowRight } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { navLinks } from "@/lib/site-data";
import { Reveal } from "./Reveal";

export function Footer() {
  const [email, setEmail] = useState("");

  return (
    <footer className="bg-espresso text-cream">
      <div className="mx-auto max-w-[1400px] px-6 py-20 lg:px-12 lg:py-24">
        <Reveal>
          <p className="font-display text-[clamp(3.5rem,13vw,10rem)] leading-[0.85] tracking-[0.04em] uppercase">
            Cafe Issus
          </p>
        </Reveal>

        <div className="mt-16 grid gap-12 border-t border-cream/10 pt-14 lg:grid-cols-[1fr_1fr_1.2fr] lg:gap-16">
          <div>
            <p className="text-xs tracking-[0.26em] text-cream/50 uppercase">Navigate</p>
            <ul className="mt-6 space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="nav-underline text-sm text-cream/85 transition-colors hover:text-accent"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs tracking-[0.26em] text-cream/50 uppercase">Instagram</p>
            <p className="mt-6 max-w-xs text-sm leading-relaxed text-cream/70">
              New origins, seasonal plates and the odd empty room at closing time.
            </p>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer noopener"
              className="nav-underline mt-5 inline-block text-sm text-accent"
            >
              @cafeissus
            </a>
          </div>

          <div>
            <p className="text-xs tracking-[0.26em] text-cream/50 uppercase">Newsletter</p>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-cream/70">
              One letter a month: what we are roasting, what is on the pastry board, and when the
              courtyard opens.
            </p>
            <form
              className="mt-6 flex items-center gap-3 border-b border-cream/25 pb-3"
              onSubmit={(event) => {
                event.preventDefault();
                if (!email.includes("@")) {
                  toast.error("Please enter a valid email address.");
                  return;
                }
                toast.success("Thank you — your first letter arrives next month.");
                setEmail("");
              }}
            >
              <label htmlFor="newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="newsletter-email"
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="you@email.com"
                className="w-full bg-transparent text-sm text-cream placeholder:text-cream/40 focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Subscribe to the newsletter"
                className="text-accent transition-transform duration-300 hover:translate-x-1"
              >
                <ArrowRight className="h-5 w-5" />
              </button>
            </form>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-cream/10 pt-8 text-xs tracking-[0.14em] text-cream/45 uppercase sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Cafe Issus. All rights reserved.</p>
          <p>14 Almond Row, Old Quarter — Austin, Texas</p>
        </div>
      </div>
    </footer>
  );
}
