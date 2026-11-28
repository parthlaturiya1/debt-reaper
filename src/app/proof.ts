// Proof facts on the tour end card. They come from src/app/proof.generated.json, written by scripts/gen-proof.mjs from the latest docs/verification reports (runs before every build).
import generated from './proof.generated.json';

export const PROOF: readonly string[] = generated.facts;
