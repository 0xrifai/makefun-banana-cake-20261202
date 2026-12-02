import { mkdirSync, writeFileSync } from "node:fs";

// Pound-for-Pound Banana Cake — one complete classic banana cake recipe.
// 1 lb (454 g) each of flour, butter, sugar, eggs and very ripe bananas,
// with mixing and baking steps, two variations and three fail-proof tips.
const ENTRY = `Pound-for-Pound Banana Cake

1 lb (454 g) each: flour, butter, sugar, eggs (8-9), very ripe bananas (4, skins nearly black).

Heat oven 175°C/350°F. Butter and line a 23 cm round tin. Cream butter and sugar 4 min until pale. Beat in eggs one by one, then mashed bananas and 1 tsp vanilla. Fold in flour, 1 tsp baking powder, pinch of salt, until no streaks remain. Bake 55-65 min until deep golden; a skewer comes out clean, the top springs back.

Variations: (1) Walnut-chocolate: fold in 100 g toasted walnuts + 100 g dark chocolate. (2) Brown-butter caramel: brown the butter first, drizzle warm salted caramel on top.

Tips: (1) Bananas must be black-spotted and soft — under-ripe fruit bakes bland and dry. (2) Stop mixing at the first streak-free spoonful — overmixing turns the crumb tough. (3) Cool 10 min in the tin, then on a rack — slicing warm steams the crumb soggy.

Golden crumb, caramelised-banana aroma.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");

// Gate: 1-1000 chars of UTF-8 text. This entry is 920 chars.
console.log(`wrote /output/entry.txt (${ENTRY.length} chars)`);
