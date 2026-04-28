import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { Layout } from "@/components/site/Layout";
import { PageHero } from "@/components/site/PageHero";
import hero from "@/assets/hero-grenada.jpg";
import waterfall from "@/assets/waterfall.jpg";
import carnival from "@/assets/carnival.jpg";
import oildown from "@/assets/oildown.jpg";
import stgeorges from "@/assets/stgeorges.jpg";
import underwater from "@/assets/underwater.jpg";
import steelpan from "@/assets/steelpan.jpg";
import market from "@/assets/market.jpg";
import spices from "@/assets/spices.jpg";

const items = [
  { src: hero, caption: "Grand Anse Bay from above", span: "md:col-span-2 md:row-span-2" },
  { src: waterfall, caption: "Concord Falls" },
  { src: carnival, caption: "Spicemas Carnival" },
  { src: oildown, caption: "Oil Down — the national dish" },
  { src: stgeorges, caption: "St. George's Harbour", span: "md:col-span-2" },
  { src: underwater, caption: "Molinere Sculpture Park" },
  { src: steelpan, caption: "Steelpan in the streets" },
  { src: market, caption: "Saturday market" },
  { src: spices, caption: "Nutmeg & mace" },
];

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Grenada Gallery — Photos of the Spice Isle" },
      { name: "description", content: "A visual tour of Grenada's beaches, food, festivals and waterfalls." },
      { property: "og:title", content: "Grenada Gallery" },
      { property: "og:description", content: "Photos and videos of the Spice Isle." },
    ],
  }),
  component: GalleryPage,
});

function GalleryPage() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <Layout transparentHeader>
      <PageHero
        eyebrow="Gallery"
        title="Grenada in pictures"
        subtitle="Beaches, festivals, food, nature — a window into island life."
        image={waterfall}
      />

      <section className="py-20 bg-background">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 auto-rows-[200px] gap-4">
            {items.map((it, i) => (
              <motion.button
                key={i}
                onClick={() => setOpen(i)}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: (i % 6) * 0.05 }}
                className={`group relative overflow-hidden rounded-2xl shadow-md hover:shadow-tropical transition-shadow ${it.span ?? ""}`}
              >
                <img src={it.src} alt={it.caption} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" loading="lazy" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="absolute inset-x-0 bottom-0 p-4 text-white text-left text-sm font-medium translate-y-2 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all">
                  {it.caption}
                </div>
              </motion.button>
            ))}
          </div>

          {/* Video feature */}
          <div className="mt-16">
            <h2 className="font-display text-3xl md:text-4xl font-bold">Watch the island move</h2>
            <p className="mt-2 text-muted-foreground">Carnival, music, and daily life.</p>
            <div className="mt-6 aspect-video rounded-3xl overflow-hidden shadow-tropical">
              <iframe
                className="h-full w-full"
                src="https://www.youtube.com/embed/videoseries?list=PLrAXtmRdnEQy6nuLMHjMZOz59Oq8B9zb6"
                title="Grenada videos"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      </section>

      <AnimatePresence>
        {open !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(null)}
            className="fixed inset-0 z-[60] bg-black/90 backdrop-blur-sm flex items-center justify-center p-4 cursor-zoom-out"
          >
            <button onClick={() => setOpen(null)} className="absolute top-6 right-6 text-white/80 hover:text-white">
              <X className="h-8 w-8" />
            </button>
            <motion.img
              key={open}
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              src={items[open].src}
              alt={items[open].caption}
              className="max-h-[85vh] max-w-[92vw] rounded-2xl shadow-2xl"
            />
            <div className="absolute bottom-8 left-0 right-0 text-center text-white font-display text-xl">
              {items[open].caption}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </Layout>
  );
}
