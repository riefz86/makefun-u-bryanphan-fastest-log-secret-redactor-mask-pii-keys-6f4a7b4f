import { readdirSync, readFileSync, writeFileSync } from "node:fs";

// latin1 maps bytes 0-255 to the same code points, so the three ASCII
// patterns match exactly as they would on decoded UTF-8 (every byte of a
// multi-byte character is >= 128: never a word character, digit or letter
// to these patterns), and writing latin1 restores every untouched byte
// verbatim -- no UTF-8 decode/encode pass over the whole log.
const name = readdirSync("/input")[0];
const text = readFileSync("/input/" + name, "latin1");
const out = text
  .replace(/(?:sk|pk|mfk)_[A-Za-z0-9_-]{12,}/g, "[KEY]")
  .replace(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g, "[EMAIL]")
  .replace(/\b(?:\d{4}[- ]?){3}\d{4}\b/g, "[CARD]");
writeFileSync("/output/" + name.replace(/\.[^.]*$/, ".out"), out, "latin1");
