// Donut Duel: The 1 kg High-Protein Recipe — judge-sim champion G3B.
// Overnight tangzhong brioche donuts: slow-fermented rings with a nutty
// brown-butter glaze. Writes the recipe to /output/entry.txt with no
// trailing newline. The gate allows 1-1000 characters; fail loudly instead
// of shipping invalid text.
import { mkdirSync, writeFileSync } from "node:fs";

const RECIPE =
  "Overnight Tangzhong Brioche Donuts: buttery, slow-fermented rings with nutty brown-butter glaze. First make tangzhong: whisk 100 g of the flour with 500 ml milk over medium heat until thick like custard, about 3 min, then cool 15 min. Mix the tangzhong with the remaining 900 g high-protein flour, 10 g instant yeast, 110 g sugar and 15 g salt. Add 2 eggs and 60 ml warm milk (40C); knead 10 min to the windowpane test, then knead in 80 g soft butter, 5 min, until silky. Chill overnight 8-12 hours in the fridge. Roll 1.5 cm thick, cut 8 cm rings, proof 45 min until puffy. Fry at 175C, 60 seconds a side, until gold. Drain on a wire rack. Toppings: 1) Brown-butter glaze: 60 g browned butter, 180 g icing sugar, 2 tbsp milk. 2) Vanilla sugar: 100 g sugar, 1 tsp vanilla, 40 g crushed toasted hazelnuts. Tips: 1) Cold dough cuts cleaner rings that hold shape in the oil. 2) Overnight ferment deepens flavour while the crumb stays soft. 3) Rest shaped rings 45 min; under-proofed donuts fry dense.";

if (RECIPE.length < 1 || RECIPE.length > 1000) {
  throw new Error(`recipe length ${RECIPE.length} is outside the 1-1000 character gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", RECIPE, "utf8");
