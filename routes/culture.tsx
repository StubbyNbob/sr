import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { UtensilsCrossed, Music2, Heart } from "lucide-react";
import { Layout } from "@/components/site/Layout";
import { PageHero } from "@/components/site/PageHero";
import oildown from "@/assets/oildown.jpg";
import steelpan from "@/assets/steelpan.jpg";
import carnival from "@/assets/carnival.jpg";
import market from "@/assets/market.jpg";

export const Route = createFileRoute("/culture")({
  head: () => ({
    meta: [
      { title: "Grenada Culture — Cuisine, Music & Festivals" },
      { name: "description", content: "Oil down, soca, steelpan, and the spirit of the Spice Isle." },
      { property: "og:title", content: "Culture & Experiences in Grenada" },
      { property: "og:description", content: "Cuisine, music, festivals and traditions." },
    ],
  }),
  component: CulturePage,
});

const sections = [
  {
    icon: UtensilsCrossed,
    eyebrow: "Cuisine",
    title: "Taste the Spice Isle",
    body: "Slow-simmered oil down — the national dish — combines breadfruit, salted meat, dumplings and callaloo in coconut milk turmeric broth. Roadside cooks grill jerk chicken, and every meal is finished with a sprinkle of fresh nutmeg.",
    img: oildown,
  },
  {
    icon: Music2,
    eyebrow: "Music",
    title: "Soca, steelpan & jab jab",
    body: "From shimmering steelpan orchestras to thundering soca and the painted, oiled jab jab tradition, Grenada moves to its own irresistible rhythm — most powerfully during Spicemas, the August Carnival.",
    img: steelpan,
  },
  {
    icon: Heart,
    eyebrow: "Traditions",
    title: "A culture of warmth",
    body: "Family, faith, and 'liming' (the art of doing nothing well, together) shape daily life. Saturday markets, cricket on the beach, and a wave from every passing driver are the rhythms that make Grenada feel like home.",
    img: market,
  },
];

function CulturePage() {
  return (
    <Layout transparentHeader>
      <PageHero
        eyebrow="Culture"
        title="Spice, soca & soul"
        subtitle="The flavors, sounds and traditions that make Grenada unforgettable."
        image={carnival}
      />

      <section className="py-24 bg-background">
        <div className="mx-auto max-w-7xl px-6 space-y-24">
          {sections.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              className={`grid lg:grid-cols-2 gap-12 items-center ${i % 2 === 1 ? "lg:[&>div:first-child]:order-2" : ""}`}
            >
              <div>
                <div className="inline-flex items-center gap-3 text-spice">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-sunset/20">
                    <s.icon className="h-6 w-6 text-spice" />
                  </span>
                  <span className="text-sm uppercase tracking-widest font-semibold">{s.eyebrow}</span>
                </div>
                <h2 className="mt-6 font-display text-4xl md:text-5xl font-bold">{s.title}</h2>
                <p className="mt-6 text-lg text-muted-foreground leading-relaxed">{s.body}</p>
              </div>
              <div className="relative">
                <img src={s.img} alt={s.title} className="rounded-3xl shadow-tropical w-full aspect-[4/3] object-cover" loading="lazy" />
                <div className="absolute inset-0 rounded-3xl ring-1 ring-foreground/5" />
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </Layout>
  );
}
