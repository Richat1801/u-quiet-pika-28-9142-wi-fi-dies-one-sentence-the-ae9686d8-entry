// Wi-Fi Dies, One Sentence: The Funny Backup Plan
// One funny sentence stating the plan for when the Wi-Fi dies completely.
// Gate: /output/entry.txt is UTF-8 text of 1 to 240 characters, not only
// white space. Judge: funniest, sharpest, most on-subject single sentence;
// specific surprising idea over a shrug about being bored; one sentence,
// no links, no account names, no personal details, no file references;
// reads cleanly aloud; repeatable to a friend.
// Node 22 stdlib only, deterministic, no network.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// ---------------------------------------------------------------------------
// Candidate bank: original one-sentence backup plans, written for this entry.
// Each states a plan triggered by the Wi-Fi dying completely.
// ---------------------------------------------------------------------------
const CANDIDATES: string[] = [
  "When the Wi-Fi dies completely, I'll become the internet: I'll stand in the kitchen confidently announcing half-remembered facts, then buffer the moment anyone asks a follow-up question.",
  "When the Wi-Fi dies completely, I'll gather my family around the router with popcorn and commentate on its blinking light like a championship final until it returns out of embarrassment.",
  "When the Wi-Fi dies completely, I'll dust off a board game and read the rules aloud for an hour, by which time the router will have apologized and come back just to stop me.",
  "When the Wi-Fi dies completely, I'll finally introduce myself to the people who live in my house and ask which one of them has been eating all my snacks.",
  "When the Wi-Fi dies completely, I'll walk outside, look up at the sky, and wait patiently for it to finish loading.",
  "When the Wi-Fi dies completely, I'll open a book, read the same paragraph six times, and check the router between sentences in case it gets jealous.",
  "When the Wi-Fi dies completely, I'll hold a small funeral for the router, say a few kind words, and then unplug it and plug it back in like a resurrection.",
  "When the Wi-Fi dies completely, I'll go to a cafe, order one coffee, and guard a table with a power outlet like it is beachfront property.",
  "When the Wi-Fi dies completely, I'll talk to my houseplants, who have been waiting years for someone to finally ask how their day was.",
  "When the Wi-Fi dies completely, I'll clean the house so aggressively that I find three chargers, two remotes, and a version of myself from 2019.",
  "When the Wi-Fi dies completely, I'll stare at the router and whisper encouragement to it, the way you talk to a car that has to make it one more hill.",
  "When the Wi-Fi dies completely, I'll teach my family to act out my favorite shows from memory, badly, with the dog cast as everyone who dies first.",
  "When the Wi-Fi dies completely, I'll put my phone in a drawer, make tea, and enjoy being unreachable like a mysterious figure from an old novel.",
  "When the Wi-Fi dies completely, I'll count the ceiling cracks, name them after constellations, and charge my family admission to the planetarium.",
  "When the Wi-Fi dies completely, I'll write my search questions on sticky notes and slap them on the fridge, where answers have always mysteriously appeared.",
  "When the Wi-Fi dies completely, I'll refresh the router like a slot machine, pulling its plug until it pays out in signal bars.",
];

// ---------------------------------------------------------------------------
// Deterministic scoring against the judge's published criteria, in order:
//  1. a funny single sentence that states a plan for when the Wi-Fi dies
//  2. a specific, surprising idea instead of a shrug about being bored
//  3. inside the limits: one sentence, no links / account names / personal
//     details / file references
//  4. reads cleanly aloud, crisp wording, no filler
//  5. repeatable to a friend
// ---------------------------------------------------------------------------

// Concrete scene words: a plan you can picture beats an abstract shrug.
const CONCRETE = [
  "kitchen", "popcorn", "router", "board game", "snacks", "sky", "book",
  "funeral", "cafe", "coffee", "houseplants", "chargers", "remotes", "car",
  "dog", "drawer", "tea", "ceiling", "constellations", "family", "table",
  "paragraph", "rules", "hill", "novel", "planetarium", "facts", "fridge",
  "sticky notes", "plug",
];

// Twist markers: the turn where the sentence stops being predictable.
const TWISTS = [
  "become the internet", "buffer", "embarrassment", "apologized",
  "introduce myself", "finish loading", "jealous", "resurrection",
  "beachfront property", "waiting years", "version of myself",
  "one more hill", "dies first", "mysterious figure", "admission",
  "half-remembered", "follow-up question", "mysteriously appeared",
  "slot machine", "pays out", "signal bars",
];

// Generic filler / boredom shrugs the brief explicitly ranks down.
const SHRUGS = ["bored", "nothing to do", "just wait", "sit around", "sleep", "whatever"];

function countHits(text: string, phrases: string[]): number {
  const lower = text.toLowerCase();
  return phrases.filter((p) => lower.includes(p)).length;
}

function sentenceCount(text: string): number {
  // Terminal punctuation; abbreviations are avoided in the bank by design.
  return (text.match(/[.!?]+(?=\s|$)/g) ?? []).length;
}

interface Scored {
  text: string;
  score: number;
  reasons: string[];
}

function scoreCandidate(text: string): Scored {
  const reasons: string[] = [];
  let score = 0;
  const lower = text.toLowerCase();

  // 1. States a plan for when the Wi-Fi dies.
  if (lower.startsWith("when the wi-fi dies completely")) {
    score += 30;
    reasons.push("explicit Wi-Fi-dies plan trigger +30");
  }
  if (/\bi'll\b|\bi will\b/.test(lower)) {
    score += 10;
    reasons.push("first-person plan verb +10");
  }

  // 2. Specific, surprising idea.
  const concrete = countHits(text, CONCRETE);
  score += concrete * 4;
  reasons.push(`concrete scene words x${concrete} +${concrete * 4}`);
  const twists = countHits(text, TWISTS);
  score += twists * 7;
  reasons.push(`surprise twists x${twists} +${twists * 7}`);
  const shrugs = countHits(text, SHRUGS);
  score -= shrugs * 15;
  if (shrugs > 0) reasons.push(`boredom shrug x${shrugs} -${shrugs * 15}`);

  // 3. Inside the limits.
  if (sentenceCount(text) === 1) {
    score += 15;
    reasons.push("exactly one sentence +15");
  } else {
    score -= 40;
    reasons.push("not one sentence -40");
  }
  if (/https?:|www\.|@|\.txt|\.md|\/output/.test(lower)) {
    score -= 60;
    reasons.push("link/account/file reference -60");
  }

  // 4. Reads cleanly aloud: a mid-length sentence with breathing commas.
  const len = text.length;
  if (len >= 110 && len <= 200) {
    score += 12;
    reasons.push(`crisp length ${len} +12`);
  } else if (len > 200 && len <= 240) {
    score += 4;
    reasons.push(`long but legal ${len} +4`);
  } else {
    score -= 6;
    reasons.push(`thin length ${len} -6`);
  }
  const commas = (text.match(/,/g) ?? []).length;
  if (commas >= 2 && commas <= 4) {
    score += 5;
    reasons.push(`read-aloud commas x${commas} +5`);
  }

  // 5. Repeatable: a setup:punch hinge (colon) is easy to retell, and the
  // sentence should end on the punch, not on a trailing qualifier.
  if (text.includes(": ")) {
    score += 4;
    reasons.push("setup:punch hinge +4");
  }
  if (/[a-z]\.$/.test(text)) {
    score += 3;
    reasons.push("clean full-stop ending +3");
  }

  return { text, score, reasons };
}

// ---------------------------------------------------------------------------
// Gate validation, mirroring the kit: 1..240 chars, not only white space,
// plus this entry's own stricter one-sentence / no-reference checks.
// ---------------------------------------------------------------------------
function gateCheck(text: string): void {
  if (text.length < 1 || text.length > 240) {
    throw new Error(`gate: length ${text.length} outside 1..240`);
  }
  if (text.trim().length === 0) throw new Error("gate: only white space");
  if (text !== text.trim() || /[\r\n]/.test(text) || / {2,}/.test(text)) {
    throw new Error("gate: stray whitespace or newline inside the sentence");
  }
  if (sentenceCount(text) !== 1) throw new Error("gate: not one sentence");
  if (/https?:|www\.|@/.test(text)) throw new Error("gate: link or account name");
  if (/\.(txt|md|ts|py|json)\b|\/output\b/.test(text)) {
    throw new Error("gate: file reference");
  }
  if (Buffer.from(text, "utf8").toString("utf8") !== text) {
    throw new Error("gate: not valid UTF-8 round-trip");
  }
}

function main(): void {
  const scored = CANDIDATES.map(scoreCandidate).sort(
    (a, b) => b.score - a.score || a.text.length - b.text.length,
  );
  for (const s of scored) {
    console.log(`${s.score}\t${s.text.length} chars\t${s.text}`);
  }
  const winner = scored[0];
  // The winner must be unique: a tie would make the pick arbitrary, so fail
  // loudly instead of shipping a coin flip (ties break by shorter text only
  // for ordering the printed table).
  if (scored.length > 1 && scored[1].score === winner.score) {
    throw new Error(`scoring tie at ${winner.score}: sharpen the bank or weights`);
  }
  gateCheck(winner.text);
  console.log(`\nWinner (${winner.score}): ${winner.reasons.join("; ")}`);

  const outDir = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), winner.text + "\n", "utf8");
  console.log(`Wrote ${join(outDir, "entry.txt")} (${winner.text.length} chars + newline)`);
}

main();
