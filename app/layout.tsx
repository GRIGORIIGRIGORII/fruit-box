import { existsSync } from "node:fs";
import { products } from "./store";
import "@fontsource-variable/fredoka/index.css";
import "@fontsource-variable/nunito/index.css";
import "./style.css";
import { brand } from "./store";
import { Truck } from "lucide-react";
import Link from "next/link";
import { CartProvider, Bag, Menu } from "./shop";
export const metadata = {
  title: brand + " | Freeze-dried fruit snacks",
  description:
    "Build your own box of 100% freeze-dried fruit. Free shipping nationwide.",
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <CartProvider
          photos={products.map((p) => existsSync("public" + p.photo))}
        >
          <div className="bg-[#17523d] text-white flex items-center justify-center gap-2 text-sm py-2 font-bold">
            <Truck size={19} /> Free shipping nationwide on every box!
          </div>
          <header className="wrap flex items-center justify-between">
            <Link className="logo" href="/">
              {brand}
              <i>.</i>
            </Link>
            <nav className="hidden md:flex gap-8">
              <Link href="/flavors">Flavors</Link>
              <Link href="/how-it-works">How it works</Link>
              <Link href="/about">About us</Link>
              <Link href="/faq">FAQ</Link>
            </nav>
            <div className="flex items-center gap-4">
              <Link className="btn small" href="/build">
                Build your box
              </Link>
              <Bag />
              <Menu />
            </div>
          </header>
          {children}
          <footer>
            <div className="wrap flex flex-wrap gap-6 justify-center">
              <Link href="/">{brand}</Link>
              {[
                "build",
                "flavors",
                "how-it-works",
                "faq",
                "about",
                "contact",
                "privacy-policy",
                "terms",
              ].map((s) => (
                <Link key={s} href={"/" + s}>
                  {s === "build"
                    ? "Build your box"
                    : s === "faq"
                      ? "FAQ"
                      : s === "about"
                        ? "About us"
                        : s.replaceAll("-", " ")}
                </Link>
              ))}
              <a href="/manage">Manage subscription</a>
            </div>
          </footer>
        </CartProvider>
      </body>
    </html>
  );
}
