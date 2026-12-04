import { lstat, readdir, readFile } from "node:fs/promises";
import { join, relative, basename } from "node:path";
import { scanText, type Finding } from "./scanner.ts";
const ignored = new Set([".git", "node_modules", "dist", "build", ".next", "coverage"]);
export async function scanPath(root: string) {
  const findings: (Finding & { file: string })[] = [];
  let skipped = 0;
  async function visit(path: string): Promise<void> {
    const stat = await lstat(path);
    if (stat.isSymbolicLink()) { skipped++; return; }
    if (stat.isDirectory()) {
      for (const name of (await readdir(path)).sort()) {
        if (!ignored.has(name)) await visit(join(path, name));
      }
    } else if (stat.isFile() && stat.size <= 1024 * 1024) {
      const data = await readFile(path);
      if (data.includes(0)) { skipped++; return; }
      for (const finding of scanText(data.toString("utf8"))) findings.push({file: relative(root, path) || basename(path), ...finding});
    } else { skipped++; }
  }
  await visit(root);
  return { findings, skipped };
}
