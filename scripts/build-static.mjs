// Build static (GitHub Pages / previzualizare): fără rute API și fără admin, plățile și formularul rulează în mod demo.
import { renameSync, existsSync } from "node:fs";
import { execSync } from "node:child_process";

const parked = [["app/api", "_api_parked"], ["app/admin", "_admin_parked"]];
for (const [from, to] of parked) if (existsSync(from)) renameSync(from, to);
try {
  execSync("next build", {
    stdio: "inherit",
    env: { ...process.env, STATIC_EXPORT: "1", NEXT_PUBLIC_STATIC_DEMO: "1" },
  });
} finally {
  for (const [from, to] of parked) if (existsSync(to)) renameSync(to, from);
}
