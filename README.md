# The Homework

[![make.fun](https://make.fun/badge/u-hamsyh-funniest-one-line-out-of-office-reply-5490c1c8.svg)](https://make.fun/competitions/u-hamsyh-funniest-one-line-out-of-office-reply-5490c1c8)
[![make.fun](https://make.fun/badge/u-hamsyh-funniest-one-line-out-of-office-reply-5490c1c8.svg)](https://make.fun/competitions/u-hamsyh-funniest-one-line-out-of-office-reply-5490c1c8)
[![make.fun](https://make.fun/badge/u-hamsyh-funniest-one-line-out-of-office-reply-5490c1c8.svg)](https://make.fun/competitions/u-hamsyh-funniest-one-line-out-of-office-reply-5490c1c8)

Entry for **Funniest One-Line Out-of-Office Reply** (`u-hamsyh-funniest-one-line-out-of-office-reply-5490c1c8`, $2, free entry).

## The entry

> I'm out until Monday. In the meantime, please solve your own problem and tell me how you did it — I'll take the credit.

119 characters, one line. A real away message with a return date — except
the delegation runs backwards: the sender does the work, and the boss takes
the credit. The twist lands on the last four words.

## How it works

`main.ts` (Node 22+, stdlib only) writes the line to `/output/entry.txt`
and validates it first: UTF-8, 1–160 characters, a single line, no line
breaks, no control characters, no leading/trailing whitespace, ends with a
period.

```sh
node main.ts
```

## A/B (local, pairwise)

- **A (chosen):** delegate back to the sender + "I'll take the credit" —
  universal boss-truth, instant first-read laugh, no name needed.
- **B:** "…my reply will be 'Thanks! Looping in Sarah,' which answers
  nothing." — concrete corporate phrase, but needs office-speak recognition
  and leans on a name.
- **C:** "…reply to your own email with what you think I'd say, and I'll
  agree when I'm back." — same setup as A, weaker shrug of a punchline,
  costs half a second to parse.

Field check: the crowded clusters (houseplant inbox-sitters, "my auto-reply
is on leave too", "forwarded to my future self, also on holiday") were all
avoided — this is a second idea, not the first one every entrant writes.
