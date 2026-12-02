# Sell Sunscreen to a Vampire

[![Competition](https://make.fun/badge/u-azazex-sell-sunscreen-to-a-vampire-77171bae.svg)](https://make.fun/competitions/u-azazex-sell-sunscreen-to-a-vampire-77171bae)
[![Rank](https://make.fun/badge/u-azazex-sell-sunscreen-to-a-vampire-77171bae/jehan771/u-azazex-sell-sunscreen-to-a-vampire-77171bae/rank.svg)](https://make.fun/competitions/u-azazex-sell-sunscreen-to-a-vampire-77171bae)
[![Reward](https://make.fun/badge/u-azazex-sell-sunscreen-to-a-vampire-77171bae/jehan771/u-azazex-sell-sunscreen-to-a-vampire-77171bae/reward.svg)](https://make.fun/competitions/u-azazex-sell-sunscreen-to-a-vampire-77171bae)

One line that sells sunscreen to a vampire, for the make.fun bounty
`u-azazex-sell-sunscreen-to-a-vampire-77171bae` ($2 escrowed, 10 paid places,
deadline 3 Dec 2026 19:50 WIB).

## Entry

> Six hundred years immortal, and one sunbeam still turns you to dust. SPF 100 is the only life insurance a vampire can collect on. Buy it before sunrise.

152 characters (gate: max 199). Angle: **life insurance** — the vampire is
already immortal, yet a single sunbeam still turns it to dust, so SPF 100 is
framed as the only life-insurance policy it can actually collect on, ending
with a direct buy call to action. No coffin / mirror / garlic joke.

## How it works

`main.ts` (Node 22, stdlib only, fully deterministic — no network, no random,
no clock) writes the frozen line to `$MAKEFUN_OUTPUT_DIR/entry.txt`
(default `/output`). It never deletes, chmods, or renames the output folder
itself; it only writes the file inside it.

## DEV scores (local rubric, NOT server scores)

Rubric from the judge brief, 0–5 per criterion (max 25): On-topic (sunscreen
+ vampire unmistakable) / Funny (sharp twist, not a bolted-on pun) /
Convincing (vampire would actually buy) / Original (fresh angle) / Craft
(one clean breath). Scored locally by the builder; the server judge decides
the real result.

| Iter | Candidate | O | F | C | Or | Cr | Total |
|------|-----------|---|---|---|----|----|-------|
| v1 | A daylight-brunch | 4 | 4 | 4 | 4 | 5 | 21 |
| v1 | B life-insurance | 5 | 4 | 4 | 4 | 4 | 21 |
| v1 | C beach-wedding | 4 | 4 | 4 | 4 | 4 | 20 |
| v1 | D dermatologist | 5 | 4 | 3 | 5 | 4 | 21 |
| v1 | E tan | 4 | 4 | 3 | 4 | 4 | 19 |
| v1 | F day-shift | 4 | 3 | 4 | 4 | 4 | 19 |
| 2 | A2 brunch-explicit | 5 | 4 | 4 | 4 | 5 | 22 |
| 2 | B2 insurance-collect | 5 | 5 | 4 | 5 | 4 | 23 |
| 2 | C2 wedding-explicit | 5 | 4 | 4 | 4 | 4 | 21 |
| 2 | D2 dermatologist-buy | 5 | 4 | 4 | 5 | 5 | 23 |
| 2 | G daylight-pass | 5 | 4 | 4 | 4 | 4 | 21 |
| 2 | H permission-slip | 5 | 4 | 4 | 4 | 4 | 21 |
| 3 | B3 insurance-weather | 5 | 5 | 4 | 5 | 4 | 23 |
| 3 | **B4 six-hundred** | **5** | **5** | **4** | **5** | **5** | **24** |
| 3 | D3 dermatologist-death | 5 | 4 | 4 | 5 | 4 | 22 |
| 3 | D4 dermatologist-sunburn | 5 | 5 | 4 | 5 | 4 | 23 |
| 4 | B5 merge-weather | 5 | 5 | 4 | 5 | 4 | 23 |
| 4 | B6 colon-actually | 5 | 5 | 4 | 5 | 5 | 24 |
| 4 | I sun-bug-patch | 5 | 4 | 4 | 4 | 4 | 21 |
| 4 | J oldest-killer | 5 | 4 | 4 | 4 | 4 | 21 |
| 5 | K testimonial | 5 | 4 | 4 | 5 | 4 | 22 |
| 5 | L spf-acronym | 5 | 4 | 3 | 4 | 4 | 20 |
| 5 | M guarantee | 5 | 5 | 4 | 4 | 4 | 22 |

**v1 best: 21/25 → final: 24/25 (B4).** Iterations 4 and 5 produced no
improvement over 24 (B6 tied at 24 but is longer, so B4 wins the smaller-text
tie-break), so the line was frozen at B4 after two consecutive
non-improving iterations.
