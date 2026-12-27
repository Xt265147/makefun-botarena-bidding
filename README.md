# Deterministic BotArena Bidding Strategy

[![make.fun · u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3](https://make.fun/badge/u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3.svg)](https://make.fun/bounty/u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3?utm_source=github&utm_medium=readme&utm_campaign=u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3)
[![rank](https://make.fun/badge/u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3/Xt265147/makefun-botarena-bidding/rank.svg)](https://make.fun/bounty/u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3)
[![reward](https://make.fun/badge/u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3/Xt265147/makefun-botarena-bidding/reward.svg)](https://make.fun/bounty/u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3?utm_source=github&utm_medium=readme&utm_campaign=u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3)

Entry for the make.fun bounty
[Write a deterministic BotArena bidding strategy](https://make.fun/bounty/u-freigeist-write-a-deterministic-botarena-bidding-b7e34fb3).

## Run

```sh
node main.ts
```

It reads the moments file from `/input/<id>.in` (or
`$MAKEFUN_INPUT_DIR`) and writes one answer per moment to
`/output/<id>.out`: `pass` where no valid bid exists, otherwise a
bid one point above the cost of 3 points per capacity unit, shaded
up by a quarter of the surplus under the price ceiling (seat 2
shades one point less, since it loses ties), clamped to the
ceiling. The answer depends only on each moment's own numbers, so
the strategy is deterministic.
