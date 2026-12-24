"use client";
import { useState, useEffect, createContext, useContext } from "react";
import Link from "next/link";
import { ShoppingBag, Menu as Bars, X } from "lucide-react";
import { products, plans, amount, money, valid } from "./store";
const empty = products.map(() => 0);
const Cart = createContext({
  q: empty,
  set: (_q: number[]) => {},
  last: empty,
  photos: [] as boolean[],
});
export function CartProvider({
  children,
  photos,
}: {
  children: React.ReactNode;
  photos: boolean[];
}) {
  const [q, update] = useState(empty),
    [last, remember] = useState(empty);
  useEffect(() => {
    try {
      for (const [key, save] of [
        ["cart", update],
        ["last", remember],
      ] as const) {
        const data = JSON.parse(localStorage.getItem(key) || "null");
        if (data)
          save(
            products.map((p) =>
              Number.isInteger(data[p.name]) &&
              data[p.name] >= 0 &&
              data[p.name] <= 999
                ? data[p.name]
                : 0,
            ),
          );
      }
    } catch {}
  }, []);
  function set(next: number[]) {
    update(next);
    try {
      localStorage.setItem(
        "cart",
        JSON.stringify(
          Object.fromEntries(products.map((p, i) => [p.name, next[i]])),
        ),
      );
    } catch {}
  }
  return (
    <Cart.Provider value={{ q, set, last, photos }}>{children}</Cart.Provider>
  );
}
export function Bag() {
  const { q } = useContext(Cart);
  const count = q.reduce((a, b) => a + b);
  return (
    <Link
      href="/build#box"
      aria-label={"Your box, " + count + " bags"}
      className="relative"
    >
      <ShoppingBag />
      {count > 0 && (
        <b className="absolute -right-2 -top-2 bg-red-600 text-white rounded-full px-1 text-xs">
          {count}
        </b>
      )}
    </Link>
  );
}
export function Menu() {
  const [open, toggle] = useState(false);
  return (
    <div className="md:hidden">
      <button
        className="flex"
        aria-expanded={open}
        aria-label="Navigation"
        onClick={() => toggle(!open)}
      >
        {open ? <X /> : <Bars />}
      </button>
      {open && (
        <nav
          className="absolute bg-white inset-x-0 z-10 p-6 mt-4 grid gap-4 text-center"
          onClick={() => toggle(false)}
        >
          {["Flavors", "How it works", "FAQ", "About", "Contact"].map((s) => (
            <Link key={s} href={"/" + s.toLowerCase().replaceAll(" ", "-")}>
              {s}
            </Link>
          ))}
        </nav>
      )}
    </div>
  );
}
export function Catalog({ featured = false, build = false }) {
  const { q, set, photos } = useContext(Cart);
  return (
    <div
      className={
        "grid gap-3 md:gap-5 my-8 grid-cols-2 " +
        (build ? "lg:grid-cols-3" : "md:grid-cols-4")
      }
    >
      {products.slice(0, featured ? 4 : undefined).map((p, i) => (
        <article key={p.name} style={{ background: p.color }}>
          <div className="relative text-6xl my-5" aria-hidden>
            {photos[i] ? (
              <img
                alt=""
                className="mx-auto w-24 h-20 object-contain"
                src={p.photo}
              />
            ) : (
              p.icon
            )}
          </div>
          <h3>{p.name}</h3>
          <p>{p.description}</p>
          <details className="text-sm my-2">
            <summary>Ingredients</summary>
            {p.ingredients}
          </details>
          <b className="mt-auto">{money(p.price)} · 1 oz</b>
          <div className="step">
            <button
              disabled={!q[i]}
              aria-label={"Remove " + p.name}
              onClick={() => set(q.map((n, j) => (j === i ? n - 1 : n)))}
            >
              −
            </button>
            {q[i]}
            <button
              disabled={q[i] >= 999}
              aria-label={"Add " + p.name}
              onClick={() => set(q.map((n, j) => (j === i ? n + 1 : n)))}
            >
              +
            </button>
          </div>
        </article>
      ))}
    </div>
  );
}
export function Builder() {
  const { q, set, last } = useContext(Cart);
  const [plan, choose] = useState(0),
    [goal, target] = useState(10),
    [error, report] = useState(""),
    [busy, wait] = useState(false);
  const count = q.reduce((a, b) => a + b);
  async function checkout() {
    wait(true);
    report("");
    try {
      const r = await fetch("/api/checkout", {
        method: "POST",
        body: JSON.stringify({ q, plan }),
      });
      const data = await r.json();
      if (!r.ok) throw Error(data.error);
      location.assign(data.url);
    } catch (e) {
      report(e instanceof Error ? e.message : "Please try again.");
      wait(false);
    }
  }
  return (
    <div className="lg:grid grid-cols-[1fr_330px] gap-7">
      <div>
        <p>
          Pick at least 10 bags or start with a variety box and adjust the
          flavors.
        </p>
        <div className="flex flex-wrap justify-center gap-2 mt-5">
          {[10, 20, 30].map((n) => (
            <button
              key={n}
              className="pill"
              onClick={() => {
                target(n);
                set(
                  products.map(
                    (_, i) =>
                      Math.floor(n / products.length) +
                      Number(i < n % products.length),
                  ),
                );
              }}
            >
              {n} bags
            </button>
          ))}
          {valid(last, 0) && (
            <button className="pill" onClick={() => set(last)}>
              Reorder my last box
            </button>
          )}
        </div>
        <Catalog build />
      </div>
      <a
        className="lg:hidden fixed bottom-3 z-10 left-4 right-4 bg-[#17523d] text-white p-4 rounded-full font-bold"
        href="#box"
      >
        Your box · {count} bags ↓
      </a>
      <aside
        id="box"
        className="bg-white rounded-3xl p-6 sticky top-4 self-start text-left mb-20"
      >
        <h3>Your box</h3>
        <div aria-live="polite">
          {count} of {goal} bags {count >= 10 ? "· Ready!" : ""}
        </div>
        <progress
          className="w-full accent-green-700"
          value={count}
          max={goal}
        />
        <div className="max-h-32 overflow-auto text-sm">
          {q.map(
            (n, i) =>
              n > 0 && (
                <div key={i}>
                  {n} × {products[i].name}
                </div>
              ),
          )}
        </div>
        <button
          className="underline text-sm my-3"
          onClick={() => {
            set(empty);
            target(10);
          }}
        >
          Clear box
        </button>
        <h3>Delivery</h3>
        {plans.map((name, i) => (
          <label key={name} className="block my-3 cursor-pointer">
            <input
              type="radio"
              name="plan"
              checked={plan === i}
              onChange={() => choose(i)}
            />{" "}
            {name}
            {i > 0 ? " (5% off)" : ""}
          </label>
        ))}
        <p>Free shipping nationwide</p>
        <h3 className="my-4">
          {money(
            q.reduce(
              (sum, n, i) => sum + n * amount(products[i].price, plan),
              0,
            ),
          )}
          {plan ? " per box" : " total"}
        </h3>
        <button
          disabled={busy || count < 10}
          className="btn w-full"
          onClick={checkout}
        >
          {busy
            ? "Connecting…"
            : count < 10
              ? "Add " + (10 - count) + " more"
              : "Checkout"}
        </button>
        {error && <p role="alert">{error}</p>}
      </aside>
    </div>
  );
}
export function Receipt({ box }: { box: string }) {
  useEffect(() => {
    try {
      localStorage.setItem("last", box);
      localStorage.removeItem("cart");
    } catch {}
  }, [box]);
  return (
    <a className="btn" href="/build">
      Build another box
    </a>
  );
}
