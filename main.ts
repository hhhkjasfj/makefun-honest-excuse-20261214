// The Honest Excuse
// make.fun bounty: u-jackxyz72-the-honest-excuse-edcdb268
//
// One line: the excuse you give your boss for missing a deadline, honest
// enough that it might actually work. The structure is a rule of three —
// meetings about the work, recovering from the meetings, then the work
// itself at 2 a.m. — because that is the real calendar of most late
// deliverables. No traffic, no sick goldfish: the honesty is the joke
// and the alibi at once. It ends by owning the lateness instead of
// hiding it: the timestamp proves the effort, the typos prove the hour.

import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "Sorry it's late. Tuesday was meetings about the deadline, " +
  "Wednesday was recovering from them, Thursday was the actual " +
  "work at 2 a.m. It's done — check the timestamp before you " +
  "check the typos.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
