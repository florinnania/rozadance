import type { Content } from "./content";

// Salvările din /admin sunt commituri în repo; commitul pornește republicarea (.github/workflows/cloudflare.yml).

const FILE = "content/data.json";
const WORKFLOW = "cloudflare.yml";
const branch = () => process.env.GITHUB_BRANCH ?? "main";

export class ConflictError extends Error {}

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
export async function saveContent(content: Content, sha: string): Promise<{ sha: string; commit: string }> {
  const res = await github(`/contents/${FILE}`, {
    method: "PUT",
    body: JSON.stringify({
      message: "Actualizare conținut din admin",
      content: Buffer.from(JSON.stringify(content, null, 2) + "\n", "utf8").toString("base64"),
      sha,
      branch: branch(),
    }),
  });
  const data = (await res.json()) as { content: { sha: string }; commit: { sha: string } };
  return { sha: data.content.sha, commit: data.commit.sha };
}

export type PublishState = "none" | "pending" | "ok" | "failed";

/** Starea republicării pentru un commit sau, fără commit, pentru ultima republicare. */
export async function publishState(commit?: string): Promise<PublishState> {
  const query = new URLSearchParams({ branch: branch(), per_page: "1", ...(commit ? { head_sha: commit } : {}) });
  const res = await github(`/actions/workflows/${WORKFLOW}/runs?${query}`);
  const run = ((await res.json()) as { workflow_runs: { status: string; conclusion: string | null }[] })
    .workflow_runs[0];
  if (!run) return commit ? "pending" : "none";
  if (run.status !== "completed") return "pending";
  return run.conclusion === "success" ? "ok" : "failed";
}
