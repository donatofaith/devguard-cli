#!/usr/bin/env node
import { scanPath } from "./walk.ts";
const args = process.argv.slice(2);
if (args.length !== 1 || args[0] === "--help") {
  console.log("Usage: devguard <file-or-directory>");
  process.exitCode = args[0] === "--help" ? 0 : 2;
} else {
  try {
    const { findings, skipped } = await scanPath(args[0]);
    for (const finding of findings) console.log(JSON.stringify(finding));
    console.log(JSON.stringify({ potentialSecrets: findings.length, skipped }));
    process.exitCode = findings.length ? 1 : 0;
  } catch {
    console.error("Scan incomplete: unable to read target.");
    process.exitCode = 2;
  }
}
