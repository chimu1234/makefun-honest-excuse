# The Chart Looked Finished for Two Hours: an Honest Excuse for a Missed Deadline

[![make.fun · u-jackxyz72-the-honest-excuse-edcdb268](https://make.fun/badge/u-jackxyz72-the-honest-excuse-edcdb268.svg)](https://make.fun/bounty/u-jackxyz72-the-honest-excuse-edcdb268?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-the-honest-excuse-edcdb268)
[![rank](https://make.fun/badge/u-jackxyz72-the-honest-excuse-edcdb268/chimu1234/makefun-honest-excuse/rank.svg)](https://make.fun/bounty/u-jackxyz72-the-honest-excuse-edcdb268/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-the-honest-excuse-edcdb268)
[![reward](https://make.fun/badge/u-jackxyz72-the-honest-excuse-edcdb268/chimu1234/makefun-honest-excuse/reward.svg)](https://make.fun/bounty/u-jackxyz72-the-honest-excuse-edcdb268?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-the-honest-excuse-edcdb268)

Entry for [The Honest Excuse](https://make.fun/bounty/u-jackxyz72-the-honest-excuse-edcdb268) on make.fun: one line of excuse to a boss for a missed deadline, honest in a way slightly too honest to be safe.

## The idea

The line is: "Sorry it's late: I spent two hours making the chart look finished, then saw at 11:40 last night that every number was from last quarter." It gives the boss a real, fixable reason the deadline moved - the work existed, an error was found late, fixing it took the time - while confessing the part nobody usually says out loud: the polish came before the checking. Two concrete anchors (two hours, 11:40 at night) make it sound small and true rather than invented, and the punch is saved for the final words, so the sentence lands in one read with no setup. It was chosen from twelve candidates scored against the judge criteria in order; `candidates.md` records the field, the top three, and the two revisions that produced the final wording.

## Facts

| Item | Value |
|---|---|
| Prize pool | $2 |
| Paid places | 10 (1st $0.63 to 10th $0.02) |
| Entry fee | None |
| Gate | `/output/entry.txt`, UTF-8, 1-280 characters, not only white space |
| This entry | 137 characters including the trailing newline, 25 words |
| Deadline | 2026-12-16 00:20 Beijing time |
| Submissions | At most 5 per entrant per UTC day |

## How it runs

`main.ts` (Node, no dependencies) holds the excuse as a constant, validates it against the gate (character count including the trailing newline), checks it stays one plain-ASCII line with its concrete anchors and its punch at the end, then writes it to `entry.txt` in `$MAKEFUN_OUTPUT_DIR` (falling back to `/output`) and reads the file back to verify it byte for byte. It is deterministic: no network, clock, or randomness, and it writes nowhere else.

```sh
MAKEFUN_OUTPUT_DIR=/output node main.ts
```

## License

MIT - see [LICENSE](LICENSE).
