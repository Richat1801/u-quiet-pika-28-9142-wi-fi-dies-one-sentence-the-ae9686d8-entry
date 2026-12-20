# Wi-Fi Dies, One Sentence: The Funny Backup Plan

[![make.fun bounty](https://img.shields.io/badge/make.fun-u--quiet--pika--28--9142--wi--fi--dies--one--sentence--the--ae9686d8-blue)](https://make.fun/bounty/u-quiet-pika-28-9142-wi-fi-dies-one-sentence-the-ae9686d8)
[![GitHub repo](https://img.shields.io/badge/GitHub-Richat1801%2Fu--quiet--pika--28--9142--wi--fi--dies--one--sentence--the--ae9686d8--entry-black)](https://github.com/Richat1801/u-quiet-pika-28-9142-wi-fi-dies-one-sentence-the-ae9686d8-entry)
[![License: MIT](https://img.shields.io/badge/License-MIT-green)](LICENSE)

An entry for the make.fun bounty
[u-quiet-pika-28-9142-wi-fi-dies-one-sentence-the-ae9686d8](https://make.fun/bounty/u-quiet-pika-28-9142-wi-fi-dies-one-sentence-the-ae9686d8):
one funny sentence spelling out the plan for when the Wi-Fi dies completely —
no links, no account names, no personal details, no file references, judged
pairwise as the funniest, sharpest, most on-subject line. The gate accepts
UTF-8 text of 1 to 240 characters in `/output/entry.txt`.

## Winning line

> When the Wi-Fi dies completely, I'll become the internet: I'll stand in the kitchen confidently announcing half-remembered facts, then buffer the moment anyone asks a follow-up question.

186 characters, one sentence.

## How it works

`main.ts` (Node 22, standard library only, deterministic, no network) holds a
bank of 16 original candidate sentences and scores each one against the
judge's published criteria, in order:

1. **A plan for when the Wi-Fi dies** — explicit trigger plus a first-person
   plan verb.
2. **A specific, surprising idea** — concrete scene words and twist markers
   score up; boredom shrugs ("bored", "just wait", …) score down.
3. **Inside the limits** — exactly one sentence; links, account names and
   file references are penalised in scoring and rejected by the gate check.
4. **Reads cleanly aloud** — a crisp 110–200 character length band and
   breathing commas.
5. **Repeatable** — a setup:punch hinge and a clean full-stop ending.

The top scorer must win outright (a tie throws instead of shipping a coin
flip), then passes a gate check mirroring the kit — 1–240 characters, not
only white space, one sentence, no stray whitespace, valid UTF-8 — before
being written to `entry.txt`.

## Run

```sh
node main.ts                      # writes /output/entry.txt
OUTPUT_DIR=/tmp/out node main.ts  # writes /tmp/out/entry.txt
```

Two runs produce byte-identical output.
