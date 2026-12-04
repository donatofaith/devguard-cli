import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtemp, mkdir, writeFile, rm, symlink } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { scanPath } from "../src/walk.ts";
test("scans nested files but ignores dependencies and symlinks", async () => {
  const root = await mkdtemp(join(tmpdir(), "devguard-"));
  try {
    const sample = "AKIA" + "X".repeat(16);
    await mkdir(join(root,"src")); await mkdir(join(root,"node_modules"));
    await writeFile(join(root,"src","sample.txt"), sample);
    await writeFile(join(root,"node_modules","ignored.txt"), sample);
    await symlink(join(root,"src","sample.txt"),join(root,"link"));
    const result = await scanPath(root);
    assert.deepEqual(result.findings,[{file:join("src","sample.txt"),line:1,rule:"aws-access-key"}]);
    assert.equal(result.skipped,1);
  } finally { await rm(root,{recursive:true,force:true}); }
});
