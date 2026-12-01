// Pitch the 1 kg High-Protein Pizza.
// Writes one short pitch (587 characters) to /output/entry.txt.
//
// The pitch makes the protein math concrete and believable for a whole
// kilo of pizza: a strong-flour + Greek yoghurt base, 250 g low-fat
// mozzarella, 200 g grilled chicken breast and lean turkey pepperoni
// over garlicky tomato sauce — roughly 150 g of protein in total —
// baked 12 minutes in an ordinary hot home oven.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const PITCH =
  "One kilo of pizza, 150 grams of protein — and it still tastes like pizza night. " +
  "Start with a thin, chewy base of strong flour and Greek yoghurt, spread with garlicky tomato sauce, " +
  "then load it up: 250 g of low-fat mozzarella, 200 g of sliced grilled chicken breast, " +
  "and a scatter of lean turkey pepperoni. " +
  "Twelve minutes in a hot home oven and it comes out blistered at the edges, the cheese bubbling golden. " +
  "No protein powder, no sad diet crust — just shop-bought ingredients in honest amounts, " +
  "adding up to a whole kilo you can actually finish. Bake it tonight and eat the whole thing.";

function outputDir(): string {
  // The grader sandbox provides /output. An OUTPUT_DIR override lets the
  // same program be verified locally without touching the shared /output.
  if (process.env.OUTPUT_DIR) {
    mkdirSync(process.env.OUTPUT_DIR, { recursive: true });
    return process.env.OUTPUT_DIR;
  }
  try {
    mkdirSync("/output", { recursive: true });
    return "/output";
  } catch {
    const local = join(process.cwd(), "output");
    mkdirSync(local, { recursive: true });
    return local;
  }
}

const dir = outputDir();
writeFileSync(join(dir, "entry.txt"), PITCH, "utf8");
