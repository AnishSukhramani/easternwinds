// Builds a static preview into ./out (e.g. for sharing a design preview without a server).
// The API route is set aside during the build and the waitlist runs in demo mode.
import { execSync } from "node:child_process";
import { existsSync, renameSync } from "node:fs";

const api = "src/app/api";
const stash = ".api-stash";

if (existsSync(stash)) {
  console.error(`Found leftover ${stash}/ from an interrupted build. Move it back to ${api}/ first.`);
  process.exit(1);
}

renameSync(api, stash);
try {
  execSync("npx next build", {
    stdio: "inherit",
    env: { ...process.env, STATIC_EXPORT: "1", NEXT_PUBLIC_DEMO_MODE: "1" },
  });
} finally {
  renameSync(stash, api);
}
console.log("\nStatic preview written to ./out");
