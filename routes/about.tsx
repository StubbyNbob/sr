import { createFileRoute } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { Layout } from "@/components/site/Layout";
import { PageHero } from "@/components/site/PageHero";
import spices from "@/assets/spices.jpg";
import market from "@/assets/market.jpg";
import stgeorges from "@/assets/stgeorges.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Grenada — The Spice Isle's Story" },
      { name: "description", content: "Grenada's history, culture, and why it's called the Spice Isle." },
      { property: "og:title", content: "About Grenada — The Spice Isle" },
      { property: "og:description", content: "History, culture, and the heart of the Spice Isle." },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <Layout transparentHeader>
      <PageHero
        eyebrow="About"
        title="The Spice Isle"
        subtitle="A small island with a vast, vibrant soul — shaped by spice, sea, and song."
        image={spices}
      />

      <section className="py-24 bg-background">
        <div className="mx-auto max-w-4xl px-6">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <p className="text-xl leading-relaxed text-foreground/90">
              Tucked into the southern Caribbean, Grenada is a tri-island nation
              of <strong>Grenada</strong>, <strong>Carriacou</strong>, and{" "}
              <strong>Petite Martinique</strong>. For over two centuries, this
              volcanic land has perfumed the world with nutmeg, mace, cinnamon,
              and clove — earning its beloved name, <em>The Spice Isle</em>.
            </p>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              First inhabited by the Caribs, later shaped by French and British
              colonization and the resilience of its African ancestors, Grenada's
              story is layered, lyrical, and proudly its own. Today fewer than
              115,000 Grenadians share their island with travelers seeking
              something rarer than luxury: authenticityf.
            </p>
          </motion.div>

          <div className="mt-16 grid sm:grid-cols-2 gap-6">
            {[
              { img: market, title: "Living Markets", desc: "Saturday mornings burst with color at St. George's market square." },
              { img: stgeorges, title: "Pastel Capital", desc: "Hillside St. George's wraps a horseshoe harbour like a watercolor." },
            ].map((c, i) => (
              <motion.div
                key={c.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group overflow-hidden rounded-3xl shadow-tropical"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  <img src={c.img} alt={c.title} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" loading="lazy" />
                </div>
                <div className="bg-card p-6">
                  <h3 className="font-display text-2xl font-bold">{c.title}</h3>
                  <p className="mt-2 text-muted-foreground">{c.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 rounded-3xl bg-secondary p-8">
            {[
              { k: "Capital", v: "St. George's" },
              { k: "Language", v: "English" },
              { k: "Currency", v: "EC Dollar" },
              { k: "Population", v: "~115k" },
            ].map((f) => (
              <div key={f.k}>
                <div className="text-xs uppercase tracking-widest text-muted-foreground">{f.k}</div>
                <div className="mt-1 font-display text-xl font-bold">{f.v}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
