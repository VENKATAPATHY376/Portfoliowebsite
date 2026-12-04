export type ProjectFact = { label: string; value: string };

export type Project = {
  number: string;
  name: string;
  category: string;
  summary: string;
  contributions: string[];
  facts: ProjectFact[];
  stack: string[];
  href?: string;
  status: "content-needed" | "published";
};
