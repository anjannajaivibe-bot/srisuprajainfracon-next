import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// Assemble a single, seekable MP4 before Next.js collects public assets.
const video = Buffer.concat(Array.from({ length: 6 }, (_, i) =>
  readFileSync(new URL(`../media/iris/walkthrough.part0${i}`, import.meta.url))
));
const expected = "91ccf94cca17ea3a8009d64b518a37ca8476aab6655886d90948736e26e0ed10";
if (createHash("sha256").update(video).digest("hex") !== expected) {
  throw new Error("IRIS walkthrough is incomplete or damaged.");
}
const directory = new URL("../public/videos/", import.meta.url);
mkdirSync(directory, { recursive: true });
writeFileSync(new URL("iris-walkthrough-720p.mp4", directory), video);
