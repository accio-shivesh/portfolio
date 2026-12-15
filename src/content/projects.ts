// Things built outside the day job. Shown on Home under "Side work" once at least one entry
// has draft: false. Every field must come from Shivesh; nothing here is inferred.
export interface Project {
  name: string;
  what: string; // one or two sentences: the problem and what it does
  stack: string[];
  repo?: string; // public URL, if any
  demo?: string;
  note?: string; // a number or result, only if Shivesh gives one
  draft?: boolean;
}

export const projects: Project[] = [
  {
    name: 'Text-to-SQL',
    what: '[TODO: what it does, who it is for, and how it works, in Shivesh’s words]',
    stack: [], // [TODO: languages, model, database]
    repo: undefined, // [TODO: public repo URL, if any]
    draft: true,
  },
];
