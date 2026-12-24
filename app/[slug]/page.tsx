import Stripe from "stripe";
import { notFound } from "next/navigation";
import { Builder, Catalog, Receipt } from "../shop";
import { brand, email, portal } from "../store";
const contact = email ? (
  <a className="underline" href={"mailto:" + email}>
    {email}
  </a>
) : (
  <>Our support inbox is coming soon.</>
);
const manage = portal ? (
  <a className="underline" href={portal}>
    Manage subscription
  </a>
) : (
  <>Subscription management is currently unavailable.</>
);
const pages: Record<string, [string, React.ReactNode]> = {
  build: ["Build your box", <Builder />],
  flavors: [
    "Flavors",
    <>
      <p>Choose your favorites, then review your box.</p>
      <Catalog />
      <a className="btn" href="/build">
        Build your box
      </a>
    </>,
  ],
  "how-it-works": [
    "How it works",
    <>
      <h3>1. Just fruit</h3>
      <p>
        Freeze-drying takes out only the water. The fruit turns light and
        crunchy, with no added sugar, colors or preservatives.
      </p>
      <h3>2. Mix your box</h3>
      <p>
        Choose 10 or more 1 oz bags. Order once or save 5% with delivery every
        week or every 2 weeks. Shipping is free nationwide.
      </p>
      <h3>3. Snack time</h3>
      <p>Our snack ritual is simple. Eat a portion, drink a glass of water.</p>
      <a className="btn" href="/build">
        Build your box
      </a>
    </>,
  ],
  faq: [
    "FAQ",
    <>
      <details>
        <summary>What’s in each bag?</summary>One ounce of freeze-dried fruit.
        Check each flavor’s ingredients before ordering.
      </details>
      <details>
        <summary>Can I mix flavors?</summary>Yes! Pick any combination of at
        least 10 bags for $4.99 each before subscription savings.
      </details>
      <details>
        <summary>Where do you ship?</summary>Shipping is free throughout the
        United States.
      </details>
      <details>
        <summary>How do I change, skip or cancel?</summary>Sign in with your
        checkout email to update billing or cancel. To skip a delivery or adjust
        quantities, use the browser you ordered from.{" "}
        <a className="underline" href="/manage">
          Delivery settings
        </a>
        . <br />
        {manage}
        <br />
        {contact}
      </details>
      <details>
        <summary>Can I reorder?</summary>After payment, open Build your box on
        the same device and browser and select Reorder my last box.
      </details>
    </>,
  ],
  about: [
    "About us",
    <p>
      At {brand}, we make it easy for families to explore fruit together. From
      familiar bananas to longan and lychee, every bag brings a different crunch
      to the lunchbox. Healthy habits start early. Real fruit, nothing else.
    </p>,
  ],
  contact: [
    "Contact",
    <>
      <p>
        Questions about flavors or an order? Please include your order number
        and leave out payment details.
      </p>
      {contact}
      <p>{manage}</p>
    </>,
  ],
  "privacy-policy": [
    "Privacy policy",
    <p>
      Draft placeholder. We save your box in this browser. Stripe handles
      payment details. Full policy coming before launch.
    </p>,
  ],
  terms: [
    "Terms",
    <p>
      Draft placeholder. Subscriptions renew at your selected interval until
      canceled. Full terms coming before launch.
    </p>,
  ],
};
export default async function Page({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ session_id?: string }>;
}) {
  const { slug } = await params;
  let page = Object.hasOwn(pages, slug) ? pages[slug] : null;
  if (slug === "thanks") {
    const id = (await searchParams).session_id;
    const session =
      process.env.STRIPE_SECRET_KEY &&
      typeof id === "string" &&
      /^cs_\w+$/.test(id)
        ? await new Stripe(process.env.STRIPE_SECRET_KEY).checkout.sessions
            .retrieve(id)
            .catch(() => null)
        : null;
    page =
      session?.payment_status === "paid" && session.metadata?.box
        ? ["Thanks for your order!", <Receipt box={session.metadata.box} />]
        : [
            "Payment not confirmed",
            <p>
              Check your email for a Stripe receipt before ordering again.{" "}
              {contact}
            </p>,
          ];
  }
  if (!page) notFound();
  return (
    <main
      className={
        "wrap section text-center " +
        (["build", "flavors"].includes(slug) ? "" : "copy")
      }
    >
      <h1>{page[0]}</h1>
      {page[1]}
    </main>
  );
}
