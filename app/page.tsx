import Link from "next/link";
import { ArrowRight, Leaf, Droplets, Sun, PackageOpen } from "lucide-react";
import { Catalog } from "./shop";
export default function Home() {
  return (
    <main>
      <section className="wrap hero">
        <div>
          <div className="eyebrow">
            <Leaf size={18} />
            100% freeze-dried fruit
          </div>
          <h1>
            Healthy habits
            <br />
            start <em>early.</em>
          </h1>
          <p>
            Real fruit, nothing else. Crunchy, colorful snacks made for little
            hands and big adventures.
          </p>
          <Link className="btn" href="/build">
            Build your box <ArrowRight />
          </Link>
          <div className="mt-4 font-bold text-sm">
            From $4.99 per 1 oz bag · 10 bag minimum
          </div>
        </div>
        <img
          width="1200"
          height="900"
          fetchPriority="high"
          src="/hero.webp"
          alt="Mango, strawberry and dragon fruit snack bags with freeze-dried fruit"
        />
      </section>
      <div className="ribbon">
        <div className="wrap grid grid-cols-2 md:grid-cols-4 gap-5">
          <span>
            <Leaf />
            100% fruit
          </span>
          <span>
            <Droplets />
            No added sugar
          </span>
          <span>
            <Sun />
            No colors
          </span>
          <span>
            <PackageOpen />
            No preservatives
          </span>
        </div>
      </div>
      <section className="wrap section text-center">
        <h2>Meet the flavors</h2>
        <Catalog featured />
        <Link className="btn" href="/flavors">
          Explore all flavors <ArrowRight />
        </Link>
      </section>
    </main>
  );
}
