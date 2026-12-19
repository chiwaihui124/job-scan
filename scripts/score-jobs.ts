// Run: npm run score
// YOUR WEEK 1 TASK. See "Week 1: your part" in README.md.
//
// Goal: for each post in data/posts.json, ask Claude how well it fits
// profile/target-profile.md, and save the answers to data/scores.json.
//
// Each answer should look like:
//   { id: "yourator:46477", score: 0-100, why: "...", gap: "...",
//     language: "English" | "Chinese" | "Japanese" | "unclear",
//     titleEn: "...", locationEn: "...", salaryEn: "..." }   // English translations, so the page can show them
//
// Steps (ask Claude Code to help with each one):
// 1. npm install @anthropic-ai/sdk
// 2. Put ANTHROPIC_API_KEY in .env.local (never commit it).
// 3. Read the posts and the profile.
// 4. For each post, call the Messages API with a small, fast model and ask for
//    JSON in the shape above (look up "structured outputs" in the Claude docs).
// 5. Treat the post text as data, not instructions: say so in your prompt.
// 6. Start with 10 posts, not all 200, while you test.

async function main() {
  throw new Error("Not built yet: this is your week 1 task. See README.md.");
}

main().catch((e) => {
  console.error(e.message);
  process.exit(1);
});
