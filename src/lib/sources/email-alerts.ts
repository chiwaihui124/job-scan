import type { JobPost } from "@/lib/types";

// Job boards that block bots still email you saved-search alerts.
// This pulls job links out of one alert email's HTML.
// Week 2: the app gets its own inbox address, you forward alerts to it,
// and each incoming email goes through this function.

const PATTERNS: { source: JobPost["source"]; re: RegExp }[] = [
  { source: "cake", re: /https:\/\/www\.cake\.me\/companies\/[^/"'?#\s]+\/jobs\/[^"'?#\s]+/g },
  { source: "104", re: /https:\/\/www\.104\.com\.tw\/job\/[a-z0-9]+/g },
  { source: "linkedin", re: /https:\/\/www\.linkedin\.com\/(?:comm\/)?jobs\/view\/\d+/g },
];

export function extractJobLinks(emailHtml: string): Pick<JobPost, "id" | "source" | "url">[] {
  const seen = new Set<string>();
  const out: Pick<JobPost, "id" | "source" | "url">[] = [];
  for (const { source, re } of PATTERNS) {
    for (const match of emailHtml.matchAll(re)) {
      const url = match[0].replace("/comm/jobs/", "/jobs/");
      if (seen.has(url)) continue;
      seen.add(url);
      out.push({ id: `${source}:${url.split("/").pop()}`, source, url });
    }
  }
  return out;
}

// TODO (week 2, with real alert emails): also read the title and company
// next to each link. Save 2-3 real alerts into data/sample-alerts/ first
// and build against those.
