// Everything the page lists. The first project is lit. One with a `status` isn't out yet:
// it still links to its site, and shows the status beside its name.

export interface Project {
  /** Lower case, as the page shows it. */
  name: string;
  /** One short line, shown under the name. */
  what: string;
  /** Its website. */
  href: string;
  /** For one that isn't out yet, such as "not released". */
  status?: string;
  /** Its other sites, in a row under it. */
  more?: { name: string; href: string }[];
}

export const projects: Project[] = [
  {
    name: "raptr",
    what: "host game servers on your own computer",
    href: "https://raptr.dev",
    more: [
      { name: "docs", href: "https://raptr.dev/docs/" },
      { name: "cloud", href: "https://cloud.raptr.dev" },
      { name: "github", href: "https://github.com/xena-studios/raptr" },
    ],
  },
  {
    name: "swoop",
    what: "a minecraft launcher and client",
    href: "https://swoopclient.com",
    status: "not released",
    more: [
      { name: "docs", href: "https://swoopclient.com/docs/" },
      { name: "github", href: "https://github.com/xena-studios/swoop" },
    ],
  },
  {
    name: "infusionmc",
    what: "a minecraft survival server",
    href: "https://infusionmc.net",
    status: "in the works",
  },
];

export const elsewhere = [
  { name: "github", what: "GitHub", href: "https://github.com/xena-studios" },
  { name: "email", what: "contact@xenastudios.co", href: "mailto:contact@xenastudios.co" },
];
