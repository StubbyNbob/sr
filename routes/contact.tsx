import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, MapPin, Phone, Send } from "lucide-react";
import { Layout } from "@/components/site/Layout";
import { PageHero } from "@/components/site/PageHero";
import { toast, Toaster } from "sonner";
import hero from "@/assets/hero-grenada.jpg";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Visit Grenada" },
      { name: "description", content: "Get in touch with the Grenada tourism team." },
      { property: "og:title", content: "Contact — Visit Grenada" },
      { property: "og:description", content: "Reach the Grenada tourism team." },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  const [sending, setSending] = useState(false);

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSending(true);
    setTimeout(() => {
      setSending(false);
      toast.success("Message sent! We'll be in touch soon. 🌴");
      (e.target as HTMLFormElement).reset();
    }, 800);
  };

  return (
    <Layout transparentHeader>
      <Toaster position="top-center" richColors />
      <PageHero
        eyebrow="Contact"
        title="Say hello"
        subtitle="Questions, ideas, or ready to book? We're here for you."
        image={hero}
      />

      <section className="py-20 bg-background">
        <div className="mx-auto max-w-6xl px-6 grid lg:grid-cols-5 gap-10">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-2 space-y-6"
          >
            {[
              { icon: MapPin, title: "Visit", body: "Burns Point, St. George's, Grenada W.I." },
              { icon: Mail, title: "Email", body: "hello@visitgrenada.com" },
              { icon: Phone, title: "Call", body: "+1 (473) 440-2279" },
            ].map((c) => (
              <div key={c.title} className="flex gap-4">
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-tropical text-primary-foreground">
                  <c.icon className="h-5 w-5" />
                </span>
                <div>
                  <div className="font-display text-lg font-bold">{c.title}</div>
                  <div className="text-muted-foreground">{c.body}</div>
                </div>
              </div>
            ))}
          </motion.div>

          <motion.form
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            onSubmit={onSubmit}
            className="lg:col-span-3 bg-card rounded-3xl p-8 shadow-tropical border border-border space-y-5"
          >
            <div className="grid sm:grid-cols-2 gap-5">
              <Field label="Name" name="name" required />
              <Field label="Email" name="email" type="email" required />
            </div>
            <Field label="Subject" name="subject" />
            <div>
              <label className="text-sm font-medium text-foreground/80">Message</label>
              <textarea
                name="message"
                required
                rows={5}
                className="mt-2 w-full rounded-xl border border-input bg-background px-4 py-3 outline-none focus:ring-2 focus:ring-ring transition"
              />
            </div>
            <button
              disabled={sending}
              className="inline-flex items-center gap-2 rounded-full bg-gradient-sunset px-7 py-3 font-semibold text-sunset-foreground shadow-glow hover:scale-105 transition-transform disabled:opacity-60"
            >
              {sending ? "Sending..." : "Send message"} <Send className="h-4 w-4" />
            </button>
          </motion.form>
        </div>
      </section>
    </Layout>
  );
}

function Field({ label, ...props }: { label: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div>
      <label className="text-sm font-medium text-foreground/80">{label}</label>
      <input
        {...props}
        className="mt-2 w-full rounded-xl border border-input bg-background px-4 py-3 outline-none focus:ring-2 focus:ring-ring transition"
      />
    </div>
  );
}
