import type { NextConfig } from "next";

const isStatic = process.env.STATIC_EXPORT === "1";

// Build static pentru GitHub Pages / previzualizare (npm run build:static).
const staticConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath: process.env.BASE_PATH || "",
  images: { unoptimized: true },
};

const nextConfig: NextConfig = isStatic ? staticConfig : {
  // Adresa workers.dev e doar pentru teste: Google trebuie să indexeze numai rozadance.ro.
  async headers() {
    return [{
      source: "/:path*",
      has: [{ type: "host", value: ".*\\.workers\\.dev" }],
      headers: [{ key: "X-Robots-Tag", value: "noindex" }],
    }];
  },
  // Păstrează linkurile vechi de pe rozadance.ro (contează pentru Google).
  async redirects() {
    const old: [string, string][] = [
      ["/dansuri/dansuri-de-societate-4", "/cursuri/dansuri-de-societate"],
      ["/dansuri/grupe-de-latino-3", "/cursuri/latino"],
      ["/dansuri/grupe-de-dansuri-populare-2", "/cursuri/dansuri-populare"],
      ["/dansuri/grupe-pentru-copii-5", "/cursuri/copii"],
      ["/dansuri/dansul-mirilor-6", "/cursuri/dansul-mirilor"],
      ["/dansuri/evenimente-7", "/cursuri/evenimente"],
      ["/dansuri/pilates-mat-circuit-training-8", "/cursuri/pilates"],
      ["/dansuri/zumba-13", "/cursuri/zumba"],
      ["/dansuri/gimnastica-pentru-copii-si-adulti-14", "/cursuri/gimnastica"],
      ["/dansuri/shuffle-dance-12", "/cursuri/shuffle"],
      ["/dansuri/commercial-dance-9", "/cursuri/commercial-dance"],
      ["/blog/ce-dans-pot-avea-functie-de-rochia-aleasa-1", "/blog/ce-dans-pot-avea-in-functie-de-rochie"],
    ];
    return old.map(([source, destination]) => ({ source, destination, permanent: true }));
  },
};

export default nextConfig;
