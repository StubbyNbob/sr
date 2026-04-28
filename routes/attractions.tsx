import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowRight, MapPin } from "lucide-react";
import { Layout } from "@/components/site/Layout";
import { PageHero } from "@/components/site/PageHero";
import hero from "@/assets/hero-grenada.jpg";
import waterfall from "@/assets/waterfall.jpg";
import underwater from "@/assets/underwater.jpg";
import stgeorges from "@/assets/stgeorges.jpg";
import market from "@/assets/market.jpg";

export const Route = createFileRoute("/attractions")({
  head: () => ({
    meta: [
      { title: "Top Attractions in Grenada — Beaches, Falls & More" },
      { name: "description", content: "Grand Anse Beach, Concord Falls, Molinere underwater park and more." },
      { property: "og:title", content: "Top Attractions in Grenada" },
      { property: "og:description", content: "Must-see spots on the Spice Isle." },
    ],
  }),
  component: AttractionsPage,
});

const attractions = [
  { img: hero, name: "Grand Anse Beach", area: "South Coast", desc: "Two miles of soft white sand and turquoise water, often ranked among the world's best beaches." },
  { img: waterfall, name: "Concord & Annandale Falls", area: "Central Grenada", desc: "Cascade hikes through nutmeg groves to swimmable jungle pools." },
  { img: underwater, name: "Molinere Underwater Sculpture Park", area: "West Coast", desc: "The world's first underwater sculpture park — snorkel above ghostly reef art." },
  { img: stgeorges, name: "St. George's & Fort George", area: "Capital", desc: "Pastel hillsides, a horseshoe harbour and panoramic views from a 1705 fortress." },
  { img: market, name: "Market Square", area: "St. George's", desc: "Spices, fruits, crafts and conversation in the island's most colorful gathering place." },
];

function AttractionsPage() {
  return (
    <Layout transparentHeader>
      <PageHero
        eyebrow="Attractions"
        title="Where to wander"
        subtitle="From rainforest pools to underwater galleries — Grenada's must-see places."
        image={underwater}
      />

      <section className="py-24 bg-background">
        <div className="mx-auto max-w-7xl px-6 grid md:grid-cols-2 gap-8">
          {attractions.map((a, i) => (
            <motion.article
              key={a.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: (i % 2) * 0.1 }}
              className="group bg-card rounded-3xl overflow-hidden shadow-md hover:shadow-tropical transition-all"
            >
              <div className="aspect-[16/10] overflow-hidden">
                <img src={a.img} alt={a.name} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" loading="lazy" />
              </div>
              <div className="p-7">
                <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-spice font-semibold">
                  <MapPin className="h-3.5 w-3.5" /> {a.area}
                </div>
                <h3 className="mt-3 font-display text-3xl font-bold">{a.name}</h3>
                <p className="mt-3 text-muted-foreground leading-relaxed">{a.desc}</p>
                <button className="mt-5 inline-flex items-center gap-2 text-primary font-semibold hover:gap-3 transition-all">
                  Learn more <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </section>
    </Layout>
  );
}
