import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import Stripe from "stripe";
import { portal, money } from "../store";

async function subscription() {
  const jar = await cookies();
  if (!process.env.STRIPE_SECRET_KEY) return;
  const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
  for (const key of ["subscription"]) {
    const id = jar.get(key)?.value;
    if (!id || !/^cs_\w+$/.test(id)) continue;
    const session = await stripe.checkout.sessions
      .retrieve(id)
      .catch(() => null);
    if (
      session?.payment_status !== "paid" ||
      typeof session.subscription !== "string" ||
      !session.metadata?.box
    )
      continue;
    const sub = await stripe.subscriptions.retrieve(session.subscription, {
      expand: ["items.data.price.product"],
    });
    if (sub.status === "active" && !sub.cancel_at_period_end)
      return { stripe, sub, id };
  }
}
async function update(data: FormData) {
  "use server";
  const current = await subscription();
  if (!current || current.sub.id !== data.get("id")) redirect("/manage");
  const { sub, stripe } = current;
  const rows = sub.items.data;
  const end = rows[0].current_period_end;
  if (end <= Date.now() / 1000 + 60) redirect("/manage?notice=late");
  if (data.get("action") === "skip") {
    // Void the next invoice, resuming before the following weekly or biweekly renewal.
    if (!sub.pause_collection)
      await stripe.subscriptions.update(sub.id, {
        pause_collection: { behavior: "void", resumes_at: end + 86400 },
      });
  } else {
    const items = rows.map((item) => ({
      id: item.id,
      quantity: Number(data.get(item.id)),
    }));
    if (
      items.some(
        (i) =>
          !Number.isInteger(i.quantity) || i.quantity < 1 || i.quantity > 999,
      ) ||
      items.reduce((n, i) => n + i.quantity, 0) < 10
    )
      redirect("/manage?notice=minimum");
    await stripe.subscriptions.update(sub.id, {
      items,
      proration_behavior: "none",
    });
  }
  redirect("/manage?notice=saved");
}
export default async function Manage({
  searchParams,
}: {
  searchParams: Promise<{ notice?: string }>;
}) {
  const current = await subscription();
  const notice = (await searchParams).notice;
  return (
    <main className="wrap section copy text-center">
      <h1>Manage subscription</h1>
      {notice && (
        <p role="status">
          {notice === "saved"
            ? "Changes saved."
            : notice === "late"
              ? "Renewal in progress. Try again later."
              : "Keep at least 10 bags."}
        </p>
      )}
      {current ? (
        <form action={update}>
          <input type="hidden" name="id" value={current.sub.id} />
          <h3>
            Every{" "}
            {current.sub.items.data[0].price.recurring?.interval_count === 1
              ? "week"
              : "2 weeks"}
          </h3>
          {current.sub.items.data.map((item) => {
            const product = item.price.product;
            return (
              <label className="block my-4" key={item.id}>
                {typeof product === "string" || product.deleted
                  ? "Fruit"
                  : product.name}{" "}
                · {money(item.price.unit_amount!)} each{" "}
                <input
                  className="border rounded p-1"
                  name={item.id}
                  type="number"
                  required
                  min={1}
                  max={999}
                  defaultValue={item.quantity}
                />
              </label>
            );
          })}
          <button className="pill" name="action" value="change">
            Update future quantities
          </button>
          <p>
            {current.sub.pause_collection ? (
              "Delivery paused"
            ) : (
              <button
                className="underline"
                name="action"
                value="skip"
                formNoValidate
              >
                Skip next delivery
              </button>
            )}
          </p>
        </form>
      ) : (
        <p>
          Use the browser you checked out with to change quantities or skip a
          delivery.
        </p>
      )}
      {portal ? (
        <a className="btn" href={portal}>
          Billing and cancellation
        </a>
      ) : (
        <a href="/contact">Contact us</a>
      )}
    </main>
  );
}
