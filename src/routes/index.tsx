import { createFileRoute } from "@tanstack/react-router";
import { Toaster } from "@/components/ui/sonner";
import { BackToTop, LoadingScreen, ScrollProgress } from "@/components/site/Chrome";
import { Collection } from "@/components/site/Collection";
import { Experience } from "@/components/site/Experience";
import { Footer } from "@/components/site/Footer";
import { Gallery } from "@/components/site/Gallery";
import { Hero } from "@/components/site/Hero";
import { Navbar } from "@/components/site/Navbar";
import { Reservation } from "@/components/site/Reservation";
import { SmoothScroll } from "@/components/site/SmoothScroll";
import { Story } from "@/components/site/Story";
import { Testimonials } from "@/components/site/Testimonials";
import { Visit } from "@/components/site/Visit";

const title = "Cafe Issus — Hand-Roasted Coffee & Seasonal Pastry, Austin";
const description =
  "Cafe Issus roasts in small batches on Almond Row: single-origin espresso, slow cold brew, morning pastry boards and evening service by the arched window.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "CafeOrCoffeeShop",
          name: "Cafe Issus",
          description,
          servesCuisine: ["Coffee", "Pastry", "Breakfast"],
          priceRange: "$$",
          telephone: "+1-512-550-7788",
          email: "hello@cafeissus.com",
          address: {
            "@type": "PostalAddress",
            streetAddress: "14 Almond Row",
            addressLocality: "Austin",
            addressRegion: "TX",
            postalCode: "78701",
            addressCountry: "US",
          },
          openingHours: [
            "Mo-We 07:00-17:00",
            "Th-Fr 07:00-22:30",
            "Sa 08:00-22:30",
            "Su 08:00-16:00",
          ],
        }),
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <SmoothScroll />
      <LoadingScreen />
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />
        <Story />
        <Collection />
        <Experience />
        <Gallery />
        <Reservation />
        <Testimonials />
        <Visit />
      </main>
      <Footer />
      <BackToTop />
      <Toaster />
    </>
  );
}
