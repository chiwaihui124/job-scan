// Run: npm run fetch
// Reads Yourator for every keyword in src/config/search.ts and merges
// new posts into data/posts.json (posts already there are kept as they are).
import { readFile, writeFile } from "node:fs/promises";
import { fetchYourator } from "@/lib/sources/yourator";
import { youratorKeywords, youratorPagesPerKeyword } from "@/config/search";
import type { JobPost } from "@/lib/types";

const FILE = "data/posts.json";

async function main() {
  let existing: JobPost[] = [];
  try {
    existing = JSON.parse(await readFile(FILE, "utf8"));
  } catch {
    // first run: no file yet
  }
  const byId = new Map(existing.map((p) => [p.id, p]));
  let added = 0;

  for (const keyword of youratorKeywords) {
    const posts = await fetchYourator(keyword, youratorPagesPerKeyword);
    for (const p of posts) {
      if (!byId.has(p.id)) {
        byId.set(p.id, p);
        added++;
      }
    }
    console.log(`${keyword}: ${posts.length} posts`);
  }

  const all = [...byId.values()].sort((a, b) => b.firstSeen.localeCompare(a.firstSeen));
  await writeFile(FILE, JSON.stringify(all, null, 2) + "\n");
  console.log(`Done: ${added} new, ${all.length} in ${FILE}`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
