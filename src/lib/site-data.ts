import menu1 from "@/assets/menu-1.jpg";
import menu2 from "@/assets/menu-2.jpg";
import menu3 from "@/assets/menu-3.jpg";
import menu4 from "@/assets/menu-4.jpg";
import expCoffee from "@/assets/exp-coffee.jpg";
import expFood from "@/assets/exp-food.jpg";
import expAtmosphere from "@/assets/exp-atmosphere.jpg";
import expCommunity from "@/assets/exp-community.jpg";
import gal1 from "@/assets/gal-1.jpg";
import gal2 from "@/assets/gal-2.jpg";
import gal3 from "@/assets/gal-3.jpg";
import gal4 from "@/assets/gal-4.jpg";
import gal5 from "@/assets/gal-5.jpg";
import gal6 from "@/assets/gal-6.jpg";

export type MenuItem = {
  name: string;
  note: string;
  description: string;
  price: string;
  image: string;
};

export const signature: MenuItem[] = [
  {
    name: "Issus Espresso",
    note: "Single origin",
    description:
      "Our house roast from the Yirgacheffe highlands — dense crema, dried apricot, cocoa nib and a long caramel finish.",
    price: "$4.50",
    image: menu1,
  },
  {
    name: "Cold Vanilla Layer",
    note: "Slow steeped",
    description:
      "Eighteen-hour cold brew poured over Madagascan vanilla cream and lightly salted milk. Served in chilled glass.",
    price: "$6.20",
    image: menu2,
  },
  {
    name: "Morning Pastry Board",
    note: "Baked at 5am",
    description:
      "Laminated butter croissant, pistachio cream tart and cultured brioche, finished with orange blossom honey.",
    price: "$9.00",
    image: menu3,
  },
  {
    name: "Ceremonial Matcha",
    note: "Uji, first harvest",
    description:
      "Stone-milled ceremonial matcha whisked to a fine foam, poured over oat milk with a whisper of cane sugar.",
    price: "$5.80",
    image: menu4,
  },
];

export type Experience = {
  label: string;
  title: string;
  body: string;
  image: string;
  meta: string;
};

export const experiences: Experience[] = [
  {
    label: "01 — Coffee",
    title: "Roasted in small batches, poured with intent",
    body: "We roast twice a week in the room behind the bar, never more than twelve kilos at a time. Every extraction is weighed, timed and tasted before it reaches your table, because a cup should taste the same on a Tuesday morning as it does on a Sunday afternoon.",
    meta: "Origins from Ethiopia, Colombia and Sumatra",
    image: expCoffee,
  },
  {
    label: "02 — Food",
    title: "A kitchen that follows the market, not the calendar",
    body: "Our pastry team begins before sunrise with cultured butter and stone-ground flour. Plates change as the season turns — figs and honey in autumn, citrus and olive oil in winter — always simple, always generous.",
    meta: "Baked fresh daily, never held overnight",
    image: expFood,
  },
  {
    label: "03 — Atmosphere",
    title: "Travertine, linen and long afternoon light",
    body: "The room was designed around a single arched window. Warm stone, oak and unbleached linen soften every sound, so conversation stays low and the light does the rest of the work from morning until dusk.",
    meta: "Seats forty-two, including the courtyard",
    image: expAtmosphere,
  },
  {
    label: "04 — Community",
    title: "A table that stays open a little longer",
    body: "Thursday cuppings, monthly reading nights and a communal oak table that belongs to whoever needs it. Cafe Issus was built for the people who return — and for the ones they bring with them.",
    meta: "Cuppings every Thursday, 6pm",
    image: expCommunity,
  },
];

export const gallery = [
  { src: gal1, alt: "Latte art poured into a stoneware cup", span: "tall" },
  { src: gal2, alt: "Arched cafe window with linen curtain in afternoon light", span: "wide" },
  { src: gal3, alt: "Barista distributing freshly ground coffee", span: "tall" },
  { src: gal4, alt: "Stacked handmade ceramic cups on a stone shelf", span: "wide" },
  { src: gal5, alt: "Cortado and newspaper on a marble cafe table", span: "tall" },
  { src: gal6, alt: "Cafe terrace with cane chairs at golden hour", span: "wide" },
] as const;

export const testimonials = [
  {
    quote:
      "The only room in the city where I can hear myself think. The espresso is faultless and the staff remember how I take it.",
    name: "Amara Lindqvist",
    role: "Architect",
  },
  {
    quote:
      "I came for the pastry board and stayed three hours. It feels less like a cafe and more like someone's very beautiful home.",
    name: "Julien Moreau",
    role: "Photographer",
  },
  {
    quote:
      "We hosted our studio launch in the courtyard. Every detail — the light, the glassware, the timing — was handled quietly and perfectly.",
    name: "Noor Haddad",
    role: "Founder, Atelier Nine",
  },
];

export const navLinks = [
  { label: "Story", href: "#story" },
  { label: "Collection", href: "#collection" },
  { label: "Experience", href: "#experience" },
  { label: "Gallery", href: "#gallery" },
  { label: "Visit", href: "#visit" },
];
