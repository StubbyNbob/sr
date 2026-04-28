import type { ReactNode } from "react";
import { Header } from "./Header";
import { Footer } from "./Footer";

export function Layout({ children, transparentHeader = false }: { children: ReactNode; transparentHeader?: boolean }) {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className={transparentHeader ? "" : "pt-24"}>{children}</main>
      <Footer />
    </div>
  );
}