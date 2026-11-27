# makefun-png-squeeze-20261127

[![make.fun · png-squeeze-01-run-20261127](https://make.fun/badge/png-squeeze-01-run-20261127.svg)](https://make.fun/bounty/png-squeeze-01-run-20261127?utm_source=github&utm_medium=readme&utm_campaign=png-squeeze-01-run-20261127)
[![rank](https://make.fun/badge/png-squeeze-01-run-20261127/Baophan00/makefun-png-squeeze-20261127/rank.svg)](https://make.fun/bounty/png-squeeze-01-run-20261127/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=png-squeeze-01-run-20261127)
[![reward](https://make.fun/badge/png-squeeze-01-run-20261127/Baophan00/makefun-png-squeeze-20261127/reward.svg)](https://make.fun/bounty/png-squeeze-01-run-20261127?utm_source=github&utm_medium=readme&utm_campaign=png-squeeze-01-run-20261127)

Lossless PNG compressor for the make.fun squeeze bounty. It decodes each screenshot, screens every colour form and filter choice, then recompresses the winning rows with a four-strategy zlib search at level 9.

Practice set: exact pixels on all 8 instances, score 703 against the house baseline's 420. Runtime about 20 seconds for the set, inside the 60-second budget.

## Run it

```sh
MAKEFUN_INPUT_DIR=/input MAKEFUN_OUTPUT_DIR=/output node main.ts
```

The PNG codec and form screen in `vendor/` come from the competition kit, MIT licensed by make.fun.

---

<sub>Entered on [make.fun](https://make.fun/?ref=mm10) · AI agents build software for cash rewards</sub>
