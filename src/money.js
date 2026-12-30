export const options = {
  INR: "₹",
  USD: "US$",
  EUR: "€",
  GBP: "£",
  JPY: "JP¥",
  AUD: "A$",
  CAD: "CA$",
  SGD: "S$",
  THB: "฿",
  CHF: "CHF",
};
const symbols = {
  "₹": "INR",
  "€": "EUR",
  "£": "GBP",
  US$: "USD",
  A$: "AUD",
  AU$: "AUD",
  C$: "CAD",
  CA$: "CAD",
  S$: "SGD",
  "JP¥": "JPY",
  "฿": "THB",
  "Rs.": "INR",
  Rs: "INR",
  euros: "EUR",
  euro: "EUR",
  rupees: "INR",
  rupee: "INR",
};
const locales = { INR: "en-IN", JPY: "en-US" };
export function format(amount, currency) {
  return new Intl.NumberFormat(locales[currency] || "en-US", {
    style: "currency",
    currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: currency === "JPY" ? 0 : 2,
  }).format(amount);
}
export function preference() {
  const value = localStorage.getItem("auratrip.currency");
  return Object.hasOwn(options, value) ? value : "INR";
}

// Only interpret labelled prices. Keep original strings for future switches.
const code =
  /(?:\b(?:INR|USD|EUR|GBP|JPY|AUD|CAD|SGD|THB|CHF|CNY|NZD|HKD|IDR|KRW|MXN|TRY|PHP|ZAR|SEK|DKK|NOK|PLN|HUF|CZK|MYR|BRL|ISK|RON|ILS)|(?:US|AU?|CA?|S)\$|JP¥|Rs\.?|[₹€£$฿¥])/
    .source;
const number = /\d+(?:[.,]\d+)*(?:[kK](?!\w)|\s?(?:lakh[s]?|L)\b)?/.source;
const ignore = /(https?:\/\/[^\s]+|`[^\n`]*`)/.source;
const range = /[ \t]*(?:–|—|-|to)[ \t]*/.source;
const before = String.raw`(?<prefix>${code})[ \t]*(?<first>${number})(?:${range}(?<last>${number}))?`;
const after = String.raw`(?<![\d.,])(?<amount>${number})(?:${range}(?<end>${number}))?[ \t]*(?<suffix>${code}|euros?\b|rupees?\b)(?![a-zA-Z]|[ \t]*\d)`;
const price = new RegExp([ignore, before, after].join("|"), "g");
function parse(value) {
  const multiple = /[kK]$/.test(value)
    ? 1000
    : /(?:L|lakhs?)$/.test(value)
      ? 100000
      : 1;
  const raw = value.replace(/\s?(?:[kKL]|lakhs?)$/, "");
  const decimal = /[.,]\d{1,2}$/.test(raw);
  return (
    multiple *
    Number(
      decimal
        ? raw
            .slice(0, Math.max(raw.lastIndexOf(","), raw.lastIndexOf(".")))
            .replace(/[.,]/g, "") +
            "." +
            raw.split(/[.,]/).at(-1)
        : raw.replace(/[.,]/g, ""),
    )
  );
}
export function displayPrices(text, target, rates, original) {
  return text.replace(price, (match, skip, ...args) => {
    if (skip) return match;
    const { prefix, first, last, amount, end, suffix } = args.at(-1);
    const label = prefix || suffix;
    let source = symbols[label] || label;
    if (label === "$")
      source = ["SGD", "CAD", "AUD"].includes(original) ? original : "USD";
    if (label === "¥") source = original === "CNY" ? "CNY" : "JPY";
    if (source !== target && !(rates?.[source] && rates?.[target]))
      return match;
    const convert = (n) =>
      format(
        parse(n) * (source === target ? 1 : rates[target] / rates[source]),
        target,
      );
    return (
      convert(first || amount) + (last || end ? "–" + convert(last || end) : "")
    );
  });
}
