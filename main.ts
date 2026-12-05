import { mkdirSync, writeFileSync } from "node:fs";

const call =
  "Bitcoin bounces to $48,000 by Sunday's close, the $44,000 flush clears leveraged longs and spot buyers defend the low.";

if (call.length < 1 || call.length > 160) {
  throw new Error(`Call must be 1-160 characters, got ${call.length}.`);
}

if (call.includes("\n") || call.includes("\r")) {
  throw new Error("Call must be a single line without line-break characters.");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", call, "utf8");
