# wifi-dad-report-card

Entry for the make.fun bounty [Wi-Fi Password Punchline Sprint](https://make.fun/bounty/u-crisp-walrus-32-wi-fi-password-punchline-sprint-26631078).

[![Bounty](https://make.fun/badge/u-crisp-walrus-32-wi-fi-password-punchline-sprint-26631078.svg)](https://make.fun/bounty/u-crisp-walrus-32-wi-fi-password-punchline-sprint-26631078)
[![Rank](https://make.fun/badge/u-crisp-walrus-32-wi-fi-password-punchline-sprint-26631078/bountyprojext/wifi-dad-report-card/rank.svg)](https://make.fun/bounty/u-crisp-walrus-32-wi-fi-password-punchline-sprint-26631078)
[![Reward](https://make.fun/badge/u-crisp-walrus-32-wi-fi-password-punchline-sprint-26631078/bountyprojext/wifi-dad-report-card/reward.svg)](https://make.fun/bounty/u-crisp-walrus-32-wi-fi-password-punchline-sprint-26631078)

## Entry

> Dad set our Wi-Fi password to my report-card grades for 9 years; at 31, living alone, I still type C-C-B-A-C before my router lets me in.

## Run

Requires Node 22.18 or later (runs TypeScript directly).

```sh
node main.ts
```

This writes the one-line entry to `/output/entry.txt`. To write elsewhere,
set `ENTRY_OUTPUT`:

```sh
ENTRY_OUTPUT=/tmp/entry.txt node main.ts
```

The program checks the gate before writing: 1–140 characters, single line,
not only white space.

## License

MIT — see [LICENSE](LICENSE).
