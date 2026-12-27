import { execFileSync } from "node:child_process";
import { test } from "node:test";

// The JavaScript test engine has no Python context. Launch the same polyglot runtime as the server.
test("HTTP routes against the earthquake catalog", () => {
  execFileSync("elide", ["--interop", "run", "scripts/app.interop.ts"], { timeout: 30000 });
});
