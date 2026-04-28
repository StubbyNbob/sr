import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Calendar, DollarSign, Plane, Sun, Map as MapIcon } from "lucide-react";
import { Layout } from "@/components/site/Layout";
import { PageHero } from "@/components/site/PageHero";
import stgeorges from "@/assets/stgeorges.jpg";

export const Route = createFileRoute("/plan")({
  head: () => ({
    meta: [
      { title: "Plan Your Visit to Grenada — Travel Tips & Itinerary" },
      { name: "description", content: "Best time to visit, currency, transport and a 5-day itinerary for Grenada." },
      { property: "og:title", content: "Plan Your Visit to Grenada" },
      { property: "og:description", content: "Tips, currency, transport and an itinerary." },
    ],
  }),
  component: PlanPage,
});

const tips = [
  { icon: Calendar, title: "Best time", body: "December–April for sunshine; August for Spicemas Carnival." },
  { icon: DollarSign, title: "Currency", body: "Eastern Caribbean Dollar (XCD). USD widely accepted." },
  { icon: Plane, title: "Getting here", body: "Maurice Bishop International (GND), 10 min from Grand Anse." },
  { icon: Sun, title: "Climate", body: "Tropical, 24–30°C year round. Pack light & breathable." },
];

const itinerary = [
  { day: "Day 1", title: "Arrive & unwind on Grand Anse", body: "Check in, sunset swim, fresh seafood at the beach." },
  { day: "Day 2", title: "St. George's & Fort George", body: "Walk the harbour, climb to fort views, market shopping." },
  { day: "Day 3", title: "Waterfalls & spice estates", body: "Concord Falls hike, Gouyave nutmeg processing tour." },
  { day: "Day 4", title: "Underwater sculpture park", body: "Snorkel Molinere, lunch in a fishing village." },
  { day: "Day 5", title: "Carriacou day trip", body: "Ferry to the sister island for white-sand serenity." },
];

function PlanPage() {
  return (
    <Layout transparentHeader>
      <PageHero
        eyebrow="Plan"
        title="Plan your visit"
        subtitle="Everything you need to make Grenada your next great adventure."
        image={stgeorges}
      />

      <section className="py-20 bg-background">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {tips.map((t, i) => (
              <motion.div
                key={t.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="bg-card rounded-2xl p-6 shadow-md border border-border hover:shadow-tropical hover:-translate-y-1 transition-all"
              >
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-tropical text-primary-foreground">
                  <t.icon className="h-6 w-6" />
                </span>
                <h3 className="mt-4 font-display text-xl font-bold">{t.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{t.body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-secondary">
        <div className="mx-auto max-w-4xl px-6">
          <span className="text-sm uppercase tracking-widest text-spice font-semibold">5-day itinerary</span>
          <h2 className="mt-3 font-display text-4xl md:text-5xl font-bold">A perfect first week</h2>

          <div className="mt-12 relative">
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-border md:-translate-x-1/2" />
            {itinerary.map((d, i) => (
              <motion.div
                key={d.day}
                initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className={`relative pl-12 md:pl-0 md:grid md:grid-cols-2 md:gap-12 mb-10 ${i % 2 === 0 ? "" : "md:[&>div:first-child]:col-start-2"}`}
              >
                <div className="absolute left-2 md:left-1/2 top-2 h-4 w-4 rounded-full bg-sunset md:-translate-x-1/2 ring-4 ring-background" />
                <div className={`bg-card rounded-2xl p-6 shadow-md ${i % 2 === 0 ? "md:text-right" : ""}`}>
                  <div className="text-xs uppercase tracking-widest text-spice font-semibold">{d.day}</div>
                  <h3 className="mt-2 font-display text-2xl font-bold">{d.title}</h3>
                  <p className="mt-2 text-muted-foreground">{d.body}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-background">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex items-center gap-3 mb-6">
            <MapIcon className="h-6 w-6 text-primary" />
            <h2 className="font-display text-3xl font-bold">Find Grenada</h2>
          </div>
          <div className="aspect-[16/9] rounded-3xl overflow-hidden shadow-tropical border border-border">
            <iframe
              title="Grenada map"
              src="https://www.openstreetmap.org/export/embed.html?bbox=-61.85,11.95,-61.55,12.30&layer=mapnik&marker=12.1165,-61.6790"
              className="h-full w-full"
              loading="lazy"
            />
          </div>
        </div>
      </section>
    </Layout>
  );
}
