import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowRight, MapPin, Sparkles, Waves, Music2 } from "lucide-react";
import { Layout } from "@/components/site/Layout";
import hero from "@/assets/hero-grenada.jpg";
import spices from "@/assets/spices.jpg";
import waterfall from "@/assets/waterfall.jpg";
import carnival from "@/assets/carnival.jpg";
import stgeorges from "@/assets/stgeorges.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Visit Grenada — Experience the Heart of the Caribbean" },
      { name: "description", content: "Discover Grenada, the Spice Isle. Beaches, waterfalls, Carnival, and warm island life." },
      { property: "og:title", content: "Visit Grenada — The Spice Isle" },
      { property: "og:description", content: "Beaches, waterfalls, spices, and Carnival on the Spice Isle." },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  return (
    <Layout transparentHeader>
      {/* HERO */}
      <section className="relative h-screen w-full overflow-hidden">
        <img src={hero} alt="Aerial view of Grenada beach" className="absolute inset-0 h-full w-full object-cover animate-ken-burns" />
        <div className="absolute inset-0 bg-gradient-hero-overlay" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-transparent to-transparent" />

        <div className="relative z-10 mx-auto flex h-full max-w-7xl flex-col justify-center px-6 text-white">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl"
          >
            <span className="inline-flex items-center gap-2 rounded-full bg-white/15 backdrop-blur-md px-4 py-2 text-sm font-medium border border-white/20">
              <Sparkles className="h-4 w-4 text-sunset" />
              The Spice Isle of the Caribbean
            </span>
            <h1 className="mt-6 font-display text-6xl md:text-8xl font-bold leading-[0.95] drop-shadow-2xl">
              Experience the <span className="text-gradient-sunset">heart</span> of the Caribbean
            </h1>
            <p className="mt-6 max-w-xl text-lg md:text-xl text-white/90 leading-relaxed">
              Lush rainforests, secret waterfalls, golden beaches and the
              warmest welcome on Earth — all on one tiny island called Grenada.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                to="/attractions"
                className="group inline-flex items-center gap-2 rounded-full bg-sunset px-8 py-4 text-base font-semibold text-sunset-foreground shadow-glow transition-all hover:scale-105 hover:shadow-tropical"
              >
                Explore Now
                <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                to="/plan"
                className="inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur-md border border-white/30 px-8 py-4 text-base font-semibold text-white hover:bg-white/20 transition-all"
              >
                Plan Your Visit
              </Link>
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/80 text-xs tracking-widest uppercase"
        >
          <div className="flex flex-col items-center gap-2">
            <span>Scroll</span>
            <span className="h-10 w-px bg-white/50 animate-pulse" />
          </div>
        </motion.div>
      </section>

      {/* QUICK FACTS */}
      <section className="bg-background py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { n: "45+", l: "Pristine Beaches" },
              { n: "15", l: "Waterfalls" },
              { n: "365", l: "Days of Sunshine" },
              { n: "1", l: "Spice Isle" },
            ].map((s, i) => (
              <motion.div
                key={s.l}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center"
              >
                <div className="font-display text-5xl md:text-6xl font-bold text-gradient-sunset">{s.n}</div>
                <div className="mt-2 text-sm uppercase tracking-widest text-muted-foreground">{s.l}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT TEASER */}
      <section className="py-24 bg-secondary">
        <div className="mx-auto max-w-7xl px-6 grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <img src={spices} alt="Grenadian spices" className="rounded-3xl shadow-tropical w-full" loading="lazy" />
            <div className="absolute -bottom-6 -right-6 bg-sunset text-sunset-foreground rounded-2xl px-6 py-4 shadow-tropical">
              <div className="font-display text-3xl font-bold">Nutmeg</div>
              <div className="text-xs uppercase tracking-widest">National Pride</div>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-sm uppercase tracking-widest text-spice font-semibold">About Grenada</span>
            <h2 className="mt-3 font-display text-4xl md:text-5xl font-bold text-foreground">
              Where every breeze carries spice
            </h2>
            <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
              Grenada is one of the world's largest exporters of nutmeg and mace,
              earning the nickname "The Spice Isle." But spice is just the
              beginning — this volcanic island bursts with rainforest, reef,
              rhythm, and a culture forged from African, French, English, and
              Carib roots.
            </p>
            <Link to="/about" className="mt-8 inline-flex items-center gap-2 text-primary font-semibold hover:gap-3 transition-all">
              Discover our story <ArrowRight className="h-4 w-4" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* EXPERIENCES */}
      <section className="py-24 bg-background">
        <div className="mx-auto max-w-7xl px-6">
          <div className="max-w-2xl">
            <span className="text-sm uppercase tracking-widest text-spice font-semibold">Experiences</span>
            <h2 className="mt-3 font-display text-4xl md:text-5xl font-bold">
              Three islands. Endless stories.
            </h2>
          </div>
          <div className="mt-12 grid md:grid-cols-3 gap-6">
            {[
              { img: waterfall, icon: Waves, title: "Nature & Adventure", desc: "Hike to hidden waterfalls and dive vibrant reefs.", link: "/attractions" },
              { img: carnival, icon: Music2, title: "Culture & Carnival", desc: "Move to soca and steelpan at Spicemas.", link: "/culture" },
              { img: stgeorges, icon: MapPin, title: "Towns & Villages", desc: "Wander pastel streets in St. George's harbour.", link: "/gallery" },
            ].map((c, i) => (
              <motion.div
                key={c.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <Link to={c.link} className="group block relative overflow-hidden rounded-3xl aspect-[4/5] shadow-tropical">
                  <img src={c.img} alt={c.title} className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" loading="lazy" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-7 text-white">
                    <c.icon className="h-8 w-8 text-sunset mb-3" />
                    <h3 className="font-display text-2xl font-bold">{c.title}</h3>
                    <p className="mt-2 text-white/85 text-sm">{c.desc}</p>
                    <div className="mt-4 inline-flex items-center gap-2 text-sunset text-sm font-semibold">
                      Explore <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-tropical" />
        <div className="relative mx-auto max-w-4xl px-6 text-center text-primary-foreground">
          <h2 className="font-display text-4xl md:text-6xl font-bold">Ready for island time?</h2>
          <p className="mt-6 text-lg text-primary-foreground/85">Plan your unforgettable Grenada escape today.</p>
          <Link to="/plan" className="mt-10 inline-flex items-center gap-2 rounded-full bg-sunset px-8 py-4 font-semibold text-sunset-foreground shadow-glow hover:scale-105 transition-transform">
            Plan Your Visit <ArrowRight className="h-5 w-5" />
          </Link>
        </div>
      </section>
    </Layout>
  );
}
