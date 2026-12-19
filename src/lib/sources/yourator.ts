import type { JobPost } from "@/lib/types";

// Yourator's own site loads its job lists from this JSON address.
// Its robots.txt only blocks /r/*, so reading this politely is fine:
// a clear user agent, one request at a time, a pause between requests.
const BASE = "https://www.yourator.co";
const USER_AGENT = "job-scan/0.1 (personal weekly job search)";
const PAUSE_MS = 1500;

type YouratorJob = {
  id: number;
  name: string;
  path: string;
  salary: string | null;
  location: string | null;
  company: { brand: string } | null;
};

type YouratorPage = {
  payload: { hasMore: boolean; jobs: YouratorJob[] };
};

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

export async function fetchYourator(
  keyword: string,
  pages = 1,
): Promise<JobPost[]> {
  const posts: JobPost[] = [];
  const today = new Date().toISOString().slice(0, 10);

  for (let page = 1; page <= pages; page++) {
    const url = `${BASE}/api/v4/jobs?term%5B%5D=${encodeURIComponent(keyword)}&page=${page}`;
    const res = await fetch(url, { headers: { "User-Agent": USER_AGENT } });
    if (!res.ok) {
      console.warn(`Yourator ${keyword} page ${page}: HTTP ${res.status}`);
      break;
    }
    const data = (await res.json()) as YouratorPage;

    for (const job of data.payload.jobs) {
      posts.push({
        id: `yourator:${job.id}`,
        source: "yourator",
        title: job.name,
        company: job.company?.brand ?? "",
        location: job.location,
        salary: job.salary,
        url: `${BASE}${job.path}`,
        keyword,
        firstSeen: today,
      });
    }

    if (!data.payload.hasMore) break;
    await sleep(PAUSE_MS);
  }
  return posts;
}
