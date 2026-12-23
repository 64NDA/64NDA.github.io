## The problem

Most game predictors work from team-level form and miss what matters most on the night: who is actually playing. A team without its star is a different team, and the official injury report says so before tip-off.

## How it works

- Player impact: a ridge regression (RAPM) over about 423k ten-man stints rebuilt from play-by-play substitutions. Low-minute players are shrunk toward a box-score prior, and ratings are refit weekly using only earlier games.
- Availability: a LightGBM model turns the official injury report, as it stood an hour before tip-off, into each player's chance of playing.
- Team strength: ratings are weighted by expected minutes, with absent players' minutes redistributed. Rosters are time-correct, rebuilt from the NBA's dated trades, signings and waivers.
- A ridge combiner blends the player projection with Elo, home court, rest and travel to predict margin and total, so the predicted score always agrees with the pick.

## Results

- 67.1% accuracy and 0.606 log-loss across 2021-22 to 2024-25, against 64.8% for Elo alone.
- 69.0% on the held-out 2025-26 season.
- The log-loss gain over the previous version is 8 standard errors on the walk-forward. A change was kept only if it beat 2 SE.
- 34 automated tests, including look-ahead checks that rebuild every feature from truncated data, and train/serve parity.
- Ideas that didn't help (style matchups, recent form, neural-net second opinions) are reported, not hidden.
