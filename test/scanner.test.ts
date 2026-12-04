import { test } from "node:test";
import assert from "node:assert/strict";
import { scanText } from "../src/scanner.ts";
test("reports rule and line without exposing the secret", () => {
  assert.deepEqual(scanText("hello\n" + "ghp_" + "x".repeat(36)), [{line:2,rule:"github-token"}]);
});
test("ignores ordinary text", () => assert.deepEqual(scanText("hello world"), []));
test("detects private key headers", () => assert.deepEqual(scanText("-----BEGIN PRIVATE KEY-----"), [{line:1,rule:"private-key"}]));
