[![make.fun · u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731](https://make.fun/badge/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731.svg)](https://make.fun/bounty/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731?ref=41fw6r6c)
[![rank](https://make.fun/badge/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731/hajilok/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731/rank.svg)](https://make.fun/bounty/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731/leaderboard?ref=41fw6r6c)
[![reward](https://make.fun/badge/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731/hajilok/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731/reward.svg)](https://make.fun/bounty/u-gentle-marten-81-donut-duel-the-1-kg-high-protein-b7874731?ref=41fw6r6c)

# Donut Duel — The 1 kg High-Protein Recipe That Smells Like a Bakery at 7 am

A complete donut recipe for 1 kg of high-protein flour, written as a small
deterministic TypeScript program. `main.ts` writes the recipe (966 characters)
to `/output/entry.txt`: exact amounts of flour, yeast, sugar, eggs, milk,
butter and salt; kneading, proofing and frying steps with times and
temperatures; two topping variations; and three fail-proof tips for donuts
that are not greasy, rise fully and stay soft.

## Recipe at a glance

- **Dough (makes 24):** 1 kg high-protein flour, 12 g instant yeast, 100 g
  sugar, 12 g salt, 2 eggs, 450 ml warm milk, 80 g soft butter, 2 tsp vanilla
- **Method:** rest 20 min, knead 10 + 5 min (windowpane test), rise 60 min,
  roll 1.5 cm, cut 8 cm rings, proof 30 min, fry at 175C for 60-90 sec a side
- **Toppings:** vanilla glaze, or cinnamon sugar tossed on warm
- **Tips:** oil at 175C on a thermometer; fry 3-4 at a time; trust the poke test

## Run

```sh
node main.ts   # writes /output/entry.txt
```

Deterministic: two runs produce byte-identical output (SHA-256 `985220cd…`).
