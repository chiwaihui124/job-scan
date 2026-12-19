// One job post, whatever board it came from.
export type JobPost = {
  id: string; // stable id: "<source>:<id on that site>"
  source: "yourator" | "cake" | "104" | "linkedin" | "other";
  title: string;
  company: string;
  location: string | null;
  salary: string | null;
  url: string;
  keyword: string | null; // the search word that found it
  firstSeen: string; // ISO date the app first saw it
};
