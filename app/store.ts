export const brand = "FruitBox";
export const portal = process.env.NEXT_PUBLIC_STRIPE_PORTAL_URL;
export const email = process.env.NEXT_PUBLIC_CONTACT_EMAIL;
export const products = [
  ["Mango", "Sweet, sunny cubes", "🥭", "#ffe493"],
  ["Strawberry", "Tangy berry slices", "🍓", "#ffbaba"],
  ["Banana", "Mellow golden coins", "🍌", "#fff1a6"],
  ["Pineapple", "Bright tropical bites", "🍍", "#c7e7be"],
  ["Red Dragon Fruit", "Vivid pink crunch", "🐉", "#ffc2dc"],
  ["White Dragon Fruit", "Mild with speckled seeds", "🐲", "#e4cdfd"],
  ["Jackfruit", "Sweet tropical strips", "🌴", "#ffe493"],
  ["Papaya", "Soft sweetness with a snap", "🧡", "#ffc596"],
  ["Coconut", "Light, nutty flakes", "🥥", "#bcdfef"],
  ["Guava", "Fragrant pink bites", "🌺", "#ffbaba"],
  ["Passion Fruit", "A tart little pop", "💜", "#e4cdfd"],
  ["Mangosteen", "Sweet and tangy", "🟣", "#dacaff"],
  ["Longan", "Delicate honey notes", "🌿", "#c7e7be"],
  ["Lychee", "Floral and crisp", "🌸", "#ffc2dc"],
  [
    "Fruit Mix",
    "A trio of classics",
    "🍓🍌",
    "pink",
    "Strawberry, banana, mango",
  ],
  [
    "Exotic Mix",
    "A tropical adventure",
    "🥭🍍",
    "#ffe493",
    "Mango, pineapple, papaya",
  ],
  [
    "School Mix",
    "Lunchbox favorites",
    "🍌🍍",
    "#c7e7be",
    "Banana, pineapple, strawberry",
  ],
].map(([name, description, icon, color, ingredients = name]) => ({
  name,
  description,
  icon,
  color,
  ingredients,
  price: 499,
  photo: "/photos/" + name.toLowerCase().replaceAll(" ", "-") + ".webp",
}));
export const plans = ["One-time order", "Every week", "Every 2 weeks"];
export const amount = (price: number, plan: number) =>
  plan ? Math.round(price * 0.95) : price;
export const money = (n: number) => "$" + (n / 100).toFixed(2);
export function valid(q: number[], plan: number) {
  return (
    Array.isArray(q) &&
    q.length === products.length &&
    q.every((n) => Number.isSafeInteger(n) && n >= 0 && n <= 999) &&
    q.reduce((a, b) => a + b, 0) >= 10 &&
    [0, 1, 2].includes(plan)
  );
}
