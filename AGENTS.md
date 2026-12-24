# FruitBox — instructions for Codex

Build and maintain an online store website for a kids' snack brand selling 100% freeze-dried fruit.

- Working brand name: "FruitBox" (keep it in one config file so it is easy to change).
- Slogan: "Healthy habits start early. Real fruit, nothing else."
- Customers: parents in the United States. Site language: English.

## Tech

- Next.js (App Router) + TypeScript + Tailwind CSS.
- Mobile-first: most visitors come from Instagram and TikTok on phones.
- Fast, simple, bright, friendly design with fruit colors.
- Deploy target: Vercel.

## Products

- 1 oz portions, $4.99 each.
- Flavors: Mango, Banana, Pineapple, Strawberry, White Dragon Fruit, Red Dragon Fruit, Jackfruit, Papaya, Coconut, Guava, Passion Fruit, Mangosteen, Longan, Lychee.
- Mixes: "Fruit Mix", "Exotic Mix", "School Mix".
- Keep all products in one data file (name, price, photo path, short description, ingredients) so flavors are easy to add or remove.
- Use placeholder images until real photos are added to `/public/photos`.

## Main feature: "Build your box"

- Parent picks any flavors with + / − buttons.
- Minimum order is 10 portions. Show a progress bar ("7 of 10") and block checkout below 10.
- Quick box sizes: 10, 20, 30.
- Free shipping nationwide, shown clearly.
- Options: one-time order, or subscription "every week" / "every 2 weeks" with a small discount.
- "Reorder my last box" button for returning customers.

## Pages

Home, Build your box, Flavors, How it works (freeze-dried = only water removed; "eat a portion, drink a glass of water"), FAQ, About us, Contact, Privacy policy and Terms (placeholders).

## Payments

- Stripe only: Stripe Checkout for one-time orders, Stripe subscriptions for recurring boxes, Stripe Customer Portal so parents can change, skip or cancel.
- Never store card numbers on our server; Stripe saves the card.
- Read Stripe keys from environment variables only. Never hard-code keys. Keep a `.env.example` file.

## Wording rules

- No medical or health claims. Do not say the product treats, prevents, boosts immunity or is good for teeth.
- Allowed: "100% fruit", "no added sugar", "no colors, no preservatives".

## How to work

- Small, focused pull requests with a clear description.
- Keep README.md up to date: how to run locally and how to deploy to Vercel.
