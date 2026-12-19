---
title: Before you forecast, build a baseline that is hard to beat
date: 2026-11-28
summary: A seasonal naive forecast takes three lines of code. If your model cannot beat it clearly, the model is not ready.
draft: true
---

It is tempting to start a forecasting project by reaching for the most capable model available. I now start somewhere much more boring: a baseline that takes minutes to build and gives every later model something honest to beat.

[Add a sentence on the kind of forecasting you have worked on, e.g. demand, revenue, capacity.]

## The baselines worth building

**Naive:** tomorrow equals today. Surprisingly strong for slow-moving series.

**Seasonal naive:** next Monday equals last Monday. For anything with a weekly or yearly rhythm, this is the one to beat.

**Moving average:** the mean of the last *n* periods. Smooths noise, lags behind trends.

```python
import pandas as pd

def seasonal_naive(y: pd.Series, season: int = 7, horizon: int = 14) -> pd.Series:
    """Repeat the last full season forward."""
    last_season = y.iloc[-season:].to_numpy()
    reps = -(-horizon // season)  # ceiling division
    values = list(last_season) * reps
    idx = pd.date_range(y.index[-1], periods=horizon + 1, freq=y.index.freq)[1:]
    return pd.Series(values[:horizon], index=idx)
```

## Compare on the same footing

A baseline is only useful if the comparison is fair:

- **Backtest over several cut-off dates**, not one. A single split can flatter any model.
- **Use the same horizon** you will forecast in production.
- **Pick an error metric people understand.** MAE in units ("we are off by about 40 orders a day") lands better with stakeholders than an abstract score.

## What the baseline tells you

If a sophisticated model beats seasonal naive by a wide margin, great: you have evidence, not a hunch. If it only beats it by a little, ask whether the extra complexity, training time and maintenance are worth it. Sometimes the honest answer is to ship the simple forecast and spend the time on better input data.

[Add your own rule of thumb for when a model has earned its complexity.]
