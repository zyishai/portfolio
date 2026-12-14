---
order: 2
title: "Sea Trader: a trading game inspired by Taipan!"
summary: A trading game for the terminal, set in 19th century East Asia.
description: Play Sea Trader free in your browser or terminal. An open-source trading game inspired by the classic Taipan!, set in 19th century East Asia.
category: GameApplication
version: "3.2.1"
updated: December 2026
repository: https://github.com/zyishai/sea-trader
image: ../../assets/sea-trader.png
imageAlt: "The Sea Trader market screen: a price list for five goods in five ports"
imageFit: cover
playable: true
---

Sea Trader is a free, open-source trading game inspired by the classic Taipan!. You can play it on this page or in your terminal.

You start in Hong Kong with a small junk and $1,500. Over 200 days, buy goods where they're cheap, sell them where they're dear, and retire with the highest score you can.

To play it in your own terminal, with Node.js 18 or newer:

```sh
npx ctrader
```

## What's in the game

- Five ports and five goods, with prices that move with the seasons
- Merchants who tip you off about a bargain
- Storms, pirates, and the odd uncharted island
- A ship to repair, upgrade and protect with hired guards

## How it's built

The rules of the game run without any screen. The terminal version is a thin layer on top, built with [Ink](https://github.com/vadimdemedes/ink), which is also what lets the same game run on this page.
