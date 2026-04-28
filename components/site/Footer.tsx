import { Link } from "@tanstack/react-router";
import { Facebook, Instagram, Twitter, Youtube, Palmtree } from "lucide-react";

export function Footer() {
  return (
    <footer className="relative mt-20 bg-foreground text-background">
      <div className="absolute inset-x-0 top-0 h-1 bg-gradient-sunset" />
      <div className="mx-auto max-w-7xl px-6 py-16 grid gap-12 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="flex items-center gap-2">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-tropical">
              <Palmtree className="h-5 w-5 text-primary-foreground" />
            </span>
            <span className="font-display text-2xl font-bold">Grenada</span>
          </div>
          <p className="mt-4 max-w-md text-background/70 leading-relaxed">
            The Spice Isle — where rainforest waterfalls meet turquoise seas,
            and every breeze carries the scent of nutmeg.
          </p>
          <div className="mt-6 flex gap-3">
            {[Instagram, Facebook, Twitter, Youtube].map((Icon, i) => (
              <a
                key={i}
                href="#"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-background/10 hover:bg-sunset hover:text-sunset-foreground transition-all hover:scale-110"
                aria-label="Social"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="font-display text-lg mb-4">Explore</h4>
          <ul className="space-y-2 text-background/70">
            <li><Link to="/about" className="hover:text-sunset transition-colors">About Grenada</Link></li>
            <li><Link to="/gallery" className="hover:text-sunset transition-colors">Gallery</Link></li>
            <li><Link to="/attractions" className="hover:text-sunset transition-colors">Attractions</Link></li>
            <li><Link to="/culture" className="hover:text-sunset transition-colors">Culture</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-display text-lg mb-4">Visit</h4>
          <ul className="space-y-2 text-background/70">
            <li><Link to="/plan" className="hover:text-sunset transition-colors">Plan Your Visit</Link></li>
            <li><Link to="/contact" className="hover:text-sunset transition-colors">Contact</Link></li>
            <li><a href="#" className="hover:text-sunset transition-colors">Travel Advisory</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-background/10 py-6 text-center text-sm text-background/50">
        © {new Date().getFullYear()} Visit Grenada — The Spice Isle.
      </div>
    </footer>
  );
}