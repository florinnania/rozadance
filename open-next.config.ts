import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import staticAssetsIncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache";

// Paginile sunt pregenerate la build și nu se revalidează, deci le servim din fișierele statice
// (fără KV/R2) și sărim peste serverul Next.js când pagina e în cache.
export default defineCloudflareConfig({
  incrementalCache: staticAssetsIncrementalCache,
  enableCacheInterception: true,
});
