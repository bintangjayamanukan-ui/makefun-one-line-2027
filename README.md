# One Line, 2027

![make.fun entry](https://img.shields.io/badge/make.fun-entry-blue)

A make.fun entry: a program that writes one sharp, bold sentence predicting
something about Bitcoin, gold, or AI in 2027 — a call with a spine, not a
forecast memo.

## Entry

> In 2027, gold hits $5,000 an ounce while Bitcoin holders explain, for the third year running, why this is still early.

## How it works

`main.ts` writes the single-sentence prediction to `/output/entry.txt`
(UTF-8, 1–200 characters, exactly one line) after validating its length in
code points, checking for control characters, and verifying the written file
round-trips exactly.

Run it with Node 22+:

```sh
node main.ts
```
