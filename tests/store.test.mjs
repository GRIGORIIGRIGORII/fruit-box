import test from "node:test";
import assert from "node:assert/strict";
import { products, valid, amount } from "../app/store.ts";

test("catalog keeps bag prices and photo paths consistent", () => {
  assert.equal(products.length, 17);
  assert.equal(new Set(products.map((p) => p.photo)).size, 17);
  assert.ok(
    products.every((p) => p.price === 499 && p.ingredients && p.description),
  );
});
test("minimum applies across flavors for every delivery option", () => {
  const box = products.map(() => 0);
  box[0] = 8;
  for (const plan of [0, 1, 2]) {
    box[1] = 1;
    assert.equal(valid(box, plan), false);
    box[1] = 2;
    assert.ok(valid(box, plan));
  }
  assert.equal(valid(box, 3), false);
  assert.equal(valid([...box, 1], 1), false);
  box[0] = 12;
  for (const invalid of [-1, 0.5, 1000, null, "1"]) {
    box[1] = invalid;
    assert.equal(valid(box, 0), false);
  }
});
test("recurring prices round once per bag in cents", () => {
  assert.equal(amount(499, 0), 499);
  for (const plan of [1, 2]) assert.equal(amount(499, plan) * 10, 4740);
});
