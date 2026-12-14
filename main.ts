// Product Photo Prompt Formula
// Structure: one reusable fill-in TEMPLATE locking every photographic
// decision as a slot (product, angle, lens, lighting, background, frame,
// style), plus one filled EXAMPLE for a specific small product. Swap the
// bracketed slots for any small product; the frame slot (1:1, 85% fill,
// even margins) locks crop and scale so thumbnails line up across a
// catalog, and the fixed tail (sharpness, true color, no props/hands/text)
// keeps every shot consistent.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TEXT = `TEMPLATE: Studio e-commerce photo of [product + material/color/finish], [angle: 45° three-quarter, eye-level], [lens: 85mm, f/8, deep focus], [lighting: softbox key left, fill card right, rim light behind], seamless [background: matte warm-grey sweep], soft shadow, [frame: 1:1, 85% fill, even margins], [style: premium minimal], sharp texture, true-to-life color, no props, hands, text, or watermark.
EXAMPLE: Studio e-commerce photo of a matte sage-green ceramic mug, 45° three-quarter, eye-level, 85mm, f/8, deep focus, softbox key left, fill card right, rim light behind, seamless matte warm-grey sweep, soft shadow, 1:1, 85% fill, even margins, premium minimal, sharp texture, true-to-life color, no props, hands, text, or watermark.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), TEXT + "\n", "utf8");
