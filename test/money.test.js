import test from "node:test";
import assert from "node:assert/strict";
import { displayPrices } from "../src/money.js";
const rates = { INR: 100, USD: 2, EUR: 1, GBP: 0.8, JPY: 150 };
test("converts euro ranges, continental prices and US dollars with cross rates", () => {
  assert.equal(
    displayPrices("€20–30, 25 euros, €1.200,50, $10", "INR", rates),
    "₹2,000–₹3,000, ₹2,500, ₹1,20,050, ₹500",
  );
  assert.equal(
    displayPrices("INR 2,00,000 | ₹2L | 50–60 €", "USD", rates),
    "$4,000 | $4,000 | $100–$120",
  );
});
test("keeps URLs, dates and unavailable quotes intact", () => {
  const original = "https://test.example/€15 12/03/2026 €100";
  assert.equal(displayPrices(original, "INR", null), original);
  assert.equal(displayPrices("₹1,000 to ₹2,000", "EUR", rates), "€10 to €20");
  assert.equal(displayPrices("£8", "INR", rates), "₹1,000");
});

test("does not consume a day number before a price", () => {
  assert.equal(displayPrices("Day 2 €100", "INR", rates), "Day 2 ₹10,000");
  assert.equal(displayPrices("Day 3\nEUR 75", "INR", rates), "Day 3\n₹7,500");
});
