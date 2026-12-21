// Everything the page lists. The first project is lit. One without an `href` isn't out
// yet: it shows greyed, with its `status`, and no link.

export interface Project {
  /** Lower case, as the page shows it. */
  name: string;
  /** One short line, shown under the name. */
  what: string;
  href?: string;
  /** For one that isn't out yet: "not released", "in the works". */
  status?: string;
}

export const projects: Project[] = [
  { name: "raptr", what: "host game servers on your own computer", href: "https://raptr.dev" },
  {
    name: "unnamed client",
    what: "a minecraft launcher and client",
    status: "not released",
  },
  { name: "effectdupe", what: "a minecraft server", status: "in the works" },
];

export const elsewhere = [
  { name: "github", what: "GitHub", href: "https://github.com/xena-studios" },
  { name: "email", what: "contact@xenastudios.co", href: "mailto:contact@xenastudios.co" },
];
