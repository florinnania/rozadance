import { createHash } from "node:crypto";
import type { Content } from "./content";

// Salvările din /admin sunt commituri în repo; commitul pornește republicarea în Cloudflare.

const FILE = "content/data.json";
const branch = () => process.env.GITHUB_BRANCH ?? "main";

export class ConflictError extends Error {}

/** Amprenta conținutului, independentă de formatarea fișierului. */
export const contentVersion = (content: Content) =>
  createHash("sha256").update(JSON.stringify(content)).digest("hex");

async function github(path: string, init?: RequestInit): Promise<Response> {
  const base = process.env.GITHUB_API_URL ?? "https://api.github.com";
  const res = await fetch(`${base}/repos/${process.env.GITHUB_REPO}${path}`, {
    ...init,
    cache: "no-store",
    headers: {
      Accept: "application/vnd.github+json",
      Authorization: `Bearer ${process.env.GITHUB_TOKEN}`,
      "Content-Type": "application/json",
      "User-Agent": "site-admin",
      "X-GitHub-Api-Version": "2022-11-28",
    },
  });
  if (res.status === 409) throw new ConflictError();
  if (!res.ok) throw new Error(`GitHub ${res.status} la ${path.split("?")[0]}`);
  return res;
}

export async function readContent(): Promise<{ content: Content; sha: string }> {
  const res = await github(`/contents/${FILE}?ref=${encodeURIComponent(branch())}`);
  const file = (await res.json()) as { content: string; sha: string };
  return { content: JSON.parse(Buffer.from(file.content, "base64").toString("utf8")), sha: file.sha };
}

/** `sha` e versiunea pe care a pornit editarea: dacă fișierul s-a schimbat între timp, GitHub răspunde 409. */
export async function saveContent(content: Content, sha: string): Promise<{ sha: string }> {
  const res = await github(`/contents/${FILE}`, {
    method: "PUT",
    body: JSON.stringify({
      message: "Actualizare conținut din admin",
      content: Buffer.from(JSON.stringify(content, null, 2) + "\n", "utf8").toString("base64"),
      sha,
      branch: branch(),
    }),
  });
  const data = (await res.json()) as { content: { sha: string } };
  return { sha: data.content.sha };
}
