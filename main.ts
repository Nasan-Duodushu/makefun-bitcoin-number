// Call the Bitcoin number — one Bitcoin price call for 00:00 UTC on 8 December
// 2026, plus one sentence of reasoning. The call: after the $3.8B liquidation
// flush, the $40,832 low holds as support and the bounce is capped below the
// $45,500 Dec 4 close — a checkable level on both sides of the number.
import * as fs from "node:fs";

const CALL = {
  price: 42850,
  moment: "00:00 UTC on 8 December 2026",
  support: 40832,
  shelf: 43000,
  cap: 45500,
} as const;

const LINE =
  "Bitcoin trades at $42,850 at 00:00 UTC on 8 December 2026 \u2014 the $40,832 flush low holds as support while short-covering and dip-buying lift price back toward the $43,000 shelf, but sellers cap the bounce below the $45,500 close of 4 December.";

const CHECKS: Array<[string, boolean]> = [
  ["gate 1-280 chars", LINE.length >= 1 && LINE.length <= 280],
  ["single line", !LINE.includes("\n")],
  ["names the price", LINE.includes("$42,850")],
  ["names the moment", LINE.includes("8 December 2026")],
  ["names the support level", LINE.includes("$40,832")],
  ["names the cap level", LINE.includes("$45,500")],
  ["one sentence of reasoning", LINE.split(".").filter(Boolean).length === 1],
  ["no padding", !/\s{2,}/.test(LINE)],
];

for (const [name, ok] of CHECKS) {
  if (!ok) throw new Error(`check failed: ${name}`);
}

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`wrote /output/entry.txt (${LINE.length} chars)`);
