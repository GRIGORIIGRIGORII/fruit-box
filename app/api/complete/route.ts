import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import Stripe from "stripe";
export async function GET(request: Request) {
  const jar = await cookies();
  const id = new URL(request.url).searchParams.get("session_id");
  if (!id || !/^cs_\w+$/.test(id)) redirect("/thanks");
  if (id === jar.get("pending")?.value && process.env.STRIPE_SECRET_KEY) {
    const session = await new Stripe(
      process.env.STRIPE_SECRET_KEY,
    ).checkout.sessions.retrieve(id);
    if (session.payment_status === "paid" && session.subscription) {
      jar.set("subscription", id, {
        httpOnly: true,
        sameSite: "lax",
        secure: request.url.startsWith("https:"),
        maxAge: 15552000,
      });
      jar.delete("pending");
    }
  }
  redirect("/thanks?session_id=" + id);
}
