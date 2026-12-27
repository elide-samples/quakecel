import { execFileSync } from "node:child_process";
import { test } from "node:test";

// The JavaScript test engine has no Python context. Launch the same polyglot runtime as the server.
test("Python summary over TypeScript records", () => {
  execFileSync("elide", ["--interop", "run", "scripts/stats.interop.ts"], { timeout: 30000 });
});
