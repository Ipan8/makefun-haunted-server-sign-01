// Funniest Sign on a Haunted Server Room Door — make.fun entry.
// One line, at most 120 characters, written as if it were the sign
// taped to the door of a haunted server room. The judge brief rewards
// a line that lands at once, sounds like a real sign, and finds
// something fresh in the haunting — so the winner is the last
// contender: the ghost is not some vague spirit, it is the engineer
// who wrote the legacy code, and he never stopped reviewing deploys.

import { writeFileSync, mkdirSync } from "node:fs";

const contenders = [
  "DO NOT KNOCK TWICE. The thing in Rack 4 knocks back, and it has been waiting since the last deploy.",
  "NOTICE: The ghost in Rack 7 has root access. Do not revoke it. The last admin who tried now haunts the break room.",
  "WARNING: This server room is haunted by the engineer who wrote the legacy code. He still reviews every deploy.",
];

const MAX_CHARS = 120;

for (const line of contenders) {
  if (line.length > MAX_CHARS) {
    throw new Error(`over ${MAX_CHARS} chars (${line.length}): ${line}`);
  }
  if (line.includes("\n")) {
    throw new Error(`entry must be a single line: ${line}`);
  }
}

const winner = contenders[contenders.length - 1];

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", winner + "\n");
console.log(`entry (${winner.length} chars): ${winner}`);
