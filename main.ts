import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { dirname } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";
const EXPECTED_SHA256 =
  "781eff79873e21d906cbf227196612e0860d6a19c1ffe2bed119bf6686cc800a";
const MIN_LENGTH = 1;
const MAX_LENGTH = 200;

function buildLine(): string {
  return "I don't actually understand it — I just know what usually comes next.";
}

function checkLength(line: string): void {
  if (line.length < MIN_LENGTH || line.length > MAX_LENGTH) {
    throw new Error(
      `entry length ${line.length} is outside the ${MIN_LENGTH}-${MAX_LENGTH} gate`,
    );
  }
}

function resolveOutputPath(): string {
  return OUTPUT_PATH;
}

function writeEntry(path: string, line: string): void {
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, line, "utf8");
}

function verifyEntry(path: string, line: string): void {
  const written = readFileSync(path, "utf8");
  if (written !== line) {
    throw new Error("written output differs from the entry line");
  }
  const hash = createHash("sha256").update(written, "utf8").digest("hex");
  if (hash !== EXPECTED_SHA256) {
    throw new Error(`output sha256 mismatch: ${hash}`);
  }
}

function main(): void {
  const line = buildLine();
  checkLength(line);
  const path = resolveOutputPath();
  writeEntry(path, line);
  verifyEntry(path, line);
}

main();
