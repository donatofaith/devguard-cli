import { test } from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdtempSync, writeFileSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
test("CLI reports findings without revealing credential values", () => {
  const root = mkdtempSync(join(tmpdir(),"devguard-cli-"));
  try {
    const file = join(root,"sample.txt");
    const fake = "ghp_" + "x".repeat(36);
    writeFileSync(file,fake);
    const result = spawnSync(process.execPath,["src/cli.ts",file],{encoding:"utf8"});
    assert.equal(result.status,1);
    assert.ok(result.stdout.includes("github-token"));
    assert.ok(!result.stdout.includes(fake));
    writeFileSync(file,"ordinary text");
    assert.equal(spawnSync(process.execPath,["src/cli.ts",file]).status,0);
    assert.equal(spawnSync(process.execPath,["src/cli.ts",join(root,"missing")]).status,2);
  } finally { rmSync(root,{recursive:true,force:true}); }
});
