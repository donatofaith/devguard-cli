#!/usr/bin/env node
import { readFile, lstat } from "node:fs/promises";
import { scanText } from "./scanner.ts";
const args = process.argv.slice(2);
if (args.length !== 1 || args[0] === "--help") {
  console.log("Usage: devguard <file>");
  process.exitCode = args[0] === "--help" ? 0 : 2;
} else {
  try {
    const path = args[0];
    const info = await lstat(path);
    if (!info.isFile() || info.size > 1024 * 1024) throw new Error("Unsupported file");
    const findings = scanText(await readFile(path, "utf8"));
    for (const finding of findings) console.log(JSON.stringify({ line: finding.line, rule: finding.rule }));
    console.log(`${findings.length} potential secret(s)`);
    process.exitCode = findings.length ? 1 : 0;
  } catch {
    console.error("Unable to scan file (regular files up to 1 MiB only).");
    process.exitCode = 2;
  }
}
