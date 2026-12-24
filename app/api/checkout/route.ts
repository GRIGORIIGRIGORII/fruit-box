import { cookies } from "next/headers";
import Stripe from "stripe";
import { products, amount, valid, brand } from "../../store";
export async function POST(request: Request) {
  const { q, plan } = (await request.json().catch(() => null)) || {};
  if (!valid(q, plan))
    return Response.json(
      { error: "Choose at least 10 bags and a delivery option." },
      { status: 400 },
    );
  if (!process.env.STRIPE_SECRET_KEY)
    return Response.json(
      { error: "Checkout is temporarily unavailable. Your box is saved." },
      { status: 503 },
    );
  const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
  const origin =
    process.env.SITE_URL ||
    (process.env.VERCEL_URL
      ? "https://" + process.env.VERCEL_URL
      : "http://localhost:3000");
  try {
    const session = await stripe.checkout.sessions.create({
      mode: plan ? "subscription" : "payment",
      shipping_address_collection: { allowed_countries: ["US"] },
      line_items: products.flatMap((p, i) =>
        q[i]
          ? [
              {
                quantity: q[i],
                price_data: {
                  currency: "usd",
                  unit_amount: amount(p.price, plan),
                  product_data: { name: brand + " · " + p.name + " (1 oz)" },
                  ...(plan
                    ? {
                        recurring: {
                          interval: "week" as const,
                          interval_count: plan,
                        },
                      }
                    : {}),
                },
              },
            ]
          : [],
      ),
      metadata: {
        box: JSON.stringify(
          Object.fromEntries(products.map((p, i) => [p.name, q[i]])),
        ),
      },
      success_url: origin + "/api/complete?session_id={CHECKOUT_SESSION_ID}",
      cancel_url: origin + "/build#box",
    });
    if (plan)
      (await cookies()).set("pending", session.id, {
        httpOnly: true,
        sameSite: "lax",
        secure: origin.startsWith("https"),
        maxAge: 86400,
      });
    return Response.json({ url: session.url });
  } catch {
    return Response.json(
      { error: "Unable to start checkout. Please try again later." },
      { status: 502 },
    );
  }
}
