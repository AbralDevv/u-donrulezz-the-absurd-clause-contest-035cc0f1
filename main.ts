import { mkdirSync, writeFileSync } from "node:fs";

const CLAUSE: string =
  "To opt out of auto-renewal, you must mail notarized Form 44-B 30 days in advance and explain in person to Linda, our founder's mother in Boca Raton, why you no longer believe in his dream.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", CLAUSE, "utf8");
