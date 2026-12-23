// Build static (GitHub Pages / previzualizare): fără rute API, plățile și formularul rulează în mod demo.
import { renameSync, existsSync } from "node:fs";
import { execSync } from "node:child_process";

const api = "app/api", parked = "_api_parked";
if (existsSync(api)) renameSync(api, parked);
try {
  execSync("next build", {
    stdio: "inherit",
    env: { ...process.env, STATIC_EXPORT: "1", NEXT_PUBLIC_STATIC_DEMO: "1" },
  });
} finally {
  if (existsSync(parked)) renameSync(parked, api);
}
