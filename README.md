# The Funniest One-Line Excuse Your Wi-Fi Gave for Dropping — v2

[![make.fun · u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef](https://make.fun/badge/u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef.svg)](https://make.fun/bounty/u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef?utm_source=github&utm_medium=readme&utm_campaign=u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef)
[![rank](https://make.fun/badge/u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef/Ktktkte/make-fun-wifi-excuse-v2-20261212/rank.svg)](https://make.fun/bounty/u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef)
[![reward](https://make.fun/badge/u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef/Ktktkte/make-fun-wifi-excuse-v2-20261212/reward.svg)](https://make.fun/bounty/u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef?utm_source=github&utm_medium=readme&utm_campaign=u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef)

A fresh one-line excuse from the Wi-Fi itself — this time it blames the printer.
The signal didn't drop; it was reassigned to a device that actually finishes
its jobs and never yells about it.

> I didn't drop you — I gave your signal to the printer. It never yells at me, and unlike you, it actually finishes its jobs.

## Run it

```sh
MAKEFUN_OUTPUT_DIR=/tmp/wifi-v2-out node main.ts
cat /tmp/wifi-v2-out/entry.txt
```

`main.ts` reads `entry.txt` (resolved relative to the script file itself),
validates it is exactly one non-empty line of 1–200 characters, and writes it
to `$MAKEFUN_OUTPUT_DIR/entry.txt`.
