# Job scan

A weekly agent that collects job posts, scores each one against my profile with Claude, and sends me a short list.

Build plan: https://claude.ai/artifact/Cves2gJLUmMvdpxDesjFfJ

## Where posts come from

| Source | How | Status |
|---|---|---|
| Yourator | Reads the JSON its own site uses (robots.txt allows it) | Working: `npm run fetch` |
| Cake, 104, LinkedIn | They block bots, so: saved-search alert emails, forwarded to the app | Link reader started in `src/lib/sources/email-alerts.ts`; inbox comes in week 2 |
| Taiwan Gold Card job board | Was removed from the Gold Card site (checked 19 Dec 2026) | Dropped |

## Run it on your Mac

```bash
git clone https://github.com/chiwaihui124/job-scan.git
cd job-scan
npm install
npm run fetch     # reads Yourator, writes data/posts.json
npm run dev       # open http://localhost:3000
```

## Week 1: your part

Already done for you: the Next.js app, the Yourator fetcher, a page that lists posts, and your target profile in `profile/target-profile.md`.

Your tasks, about 6 to 8 hours. Use Claude Code in this folder as your pair; it reads `CLAUDE.md`.

1. **Go live (1 h).** Sign in to vercel.com with GitHub, import this repo, deploy. You get a public address. (The list will show the posts that are committed in `data/posts.json`.)
2. **Get an API key (15 min).** console.anthropic.com, add US$5 to 10 of credit, set a monthly spend limit, create a key, put it in `.env.local` as shown in `.env.example`.
3. **Build the scorer (3 to 4 h).** Fill in `scripts/score-jobs.ts`; the steps are written at the top of the file. Start with 10 posts.
4. **Check it against your gut (1 h).** Before you run it, score 10 posts yourself on paper. Then compare. Write down where you and Claude disagree, and why. That is the most useful lesson of the week, and the start of your evals.
5. **Show scores on the page (1 h).** Read `data/scores.json` in `src/app/page.tsx`, sort by score, show the "why" and "gap" lines, and the English title, place and salary under the original.
6. **Set up alerts (30 min).** Saved searches with email alerts on Cake, 104 and LinkedIn, using the keywords in `src/config/search.ts`. Keep 2 or 3 of the emails for week 2.
7. **Post 1 (1 h).** Why you're building this, what you did this week, one thing that surprised you.

Note: Yourator's list gives title, company, place and salary but not the full description, so scores will be rough this week. That's fine; better input comes in week 2.
