import { test } from "node:test";
import assert from "node:assert/strict";
import { scanText } from "../src/scanner.ts";
test("reports rule and line without exposing the secret", () => {
  assert.deepEqual(scanText("hello\n" + "ghp_" + "x".repeat(36)), [{line:2,rule:"github-token"}]);
});
test("ignores ordinary text", () => assert.deepEqual(scanText("hello world"), []));
test("detects private key headers", () => assert.deepEqual(scanText("-----BEGIN PRIVATE KEY-----"), [{line:1,rule:"private-key"}]));

test("detects additional provider token formats", () => {
  for (const [prefix, suffix, rule] of [["github_pat_", "A".repeat(70), "github-fine-grained-token"], ["sk_test_", "A".repeat(24), "stripe-secret-key"], ["xoxb-", "1".repeat(20), "slack-token"], ["AIza", "A".repeat(35), "google-api-key"]]) {
    assert.deepEqual(scanText(prefix + suffix), [{line:1,rule}]);
  }
});
