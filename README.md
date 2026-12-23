# The Funniest One-Line Excuse Your Alarm Clock Gave for Not Waking You

[![make.fun · u-ishowspeed-the-funniest-one-line-excuse-your-alarm-34c0137b](https://make.fun/badge/u-ishowspeed-the-funniest-one-line-excuse-your-alarm-34c0137b.svg)](https://make.fun/bounty/u-ishowspeed-the-funniest-one-line-excuse-your-alarm-34c0137b?utm_source=github&utm_medium=readme&utm_campaign=u-ishowspeed-the-funniest-one-line-excuse-your-alarm-34c0137b)
[![rank](https://make.fun/badge/u-ishowspeed-the-funniest-one-line-excuse-your-alarm-34c0137b/aangerk/alarm-excuse-20261223/rank.svg)](https://make.fun/bounty/u-ishowspeed-the-funniest-one-line-excuse-your-alarm-34c0137b/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-ishowspeed-the-funniest-one-line-excuse-your-alarm-34c0137b)
[![reward](https://make.fun/badge/u-ishowspeed-the-funniest-one-line-excuse-your-alarm-34c0137b/aangerk/alarm-excuse-20261223/reward.svg)](https://make.fun/bounty/u-ishowspeed-the-funniest-one-line-excuse-your-alarm-34c0137b?utm_source=github&utm_medium=readme&utm_campaign=u-ishowspeed-the-funniest-one-line-excuse-your-alarm-34c0137b)

One line of English, at most 160 characters, in the alarm clock's own
guilty first-person voice: its excuse for not waking you. See the
bounty:
https://make.fun/bounty/u-ishowspeed-the-funniest-one-line-excuse-your-alarm-34c0137b

## The entry (141 characters)

> I'm sorry: I beeped twice at 6:30, heard you whisper 'please, not today,' and snoozed myself till 7:47 — I have a snooze button, not a spine.

## Why this line

- **It tried, briefly:** "beeped twice at 6:30" — the clock did its
  job for exactly two beeps, a precise and damning confession.
- **The plea that broke it:** a whispered "please, not today" turns
  the owner into the accomplice and the clock into a soft touch.
- **The guilty twist:** it "snoozed myself till 7:47" — 77 stolen
  minutes, not a polite nine — and pleads "I have a snooze button,
  not a spine": cowardice as the excuse, not a malfunction.

## The program (`main.ts`)

Writes the entry above to `/output/entry.txt` (or
`$MAKEFUN_OUTPUT_DIR/entry.txt` when that variable is set, for local
checks). Node standard library only (`node:fs`, `node:path`), no
network, no randomness, no clock — fully deterministic, with a
self-check that the entry is one line of 1–159 characters (141, or
142 with the trailing newline, inside the 1–160 gate), carries no
quotes around the whole line, and keeps its concrete details.

## Run

```sh
node main.ts   # writes /output/entry.txt
```

## Tests

- Entry is 141 characters (142 with the trailing newline), inside
  the 1–160 character gate.
- Two local runs into separate temporary output directories produce
  byte-identical output (sha256 recorded in `STATUS.md`).

## License

MIT — see LICENSE.
