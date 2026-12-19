import type { JobPost } from "@/lib/types";
// Week 1: posts come from data/posts.json (made by `npm run fetch`) and are
// built into the page. Week 2: this reads from the Supabase database instead.
import postsData from "../../data/posts.json";

const posts = postsData as JobPost[];

export default function Home() {

  return (
    <main className="mx-auto max-w-3xl px-6 py-12 font-sans">
      <h1 className="text-3xl font-semibold">Job scan</h1>
      <p className="mt-2 text-zinc-600">
        {posts.length} posts collected. Scores arrive once you build the scoring step.
      </p>

      <ul className="mt-8 divide-y divide-zinc-200">
        {posts.map((p) => (
          <li key={p.id} className="py-4">
            <a href={p.url} target="_blank" rel="noreferrer" className="font-medium text-blue-700 hover:underline">
              {p.title}
            </a>
            <div className="text-sm text-zinc-600">
              {p.company}
              {p.location ? ` · ${p.location}` : ""}
              {p.salary ? ` · ${p.salary}` : ""}
            </div>
            <div className="text-xs text-zinc-400">
              {p.source} · found with “{p.keyword}” · {p.firstSeen}
            </div>
          </li>
        ))}
      </ul>
    </main>
  );
}
