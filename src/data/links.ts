// Everything the page lists. A project goes here once it's public; the first is the one
// we're most proud of right now, and the page lights it up.

export interface Item {
  /** Lower case, as the page shows it. */
  name: string;
  /** One short line, shown beside the name. */
  what: string;
  href: string;
}

export const projects: Item[] = [
  { name: "raptr", what: "host game servers on your own computer", href: "https://raptr.dev" },
  { name: "raptr cloud", what: "your servers from anywhere", href: "https://cloud.raptr.dev" },
  { name: "raptr docs", what: "how it all works", href: "https://raptr.dev/docs" },
  {
    name: "brand",
    what: "logos, colours and graphics",
    href: "https://github.com/xena-studios/brand",
  },
];

export const elsewhere: Item[] = [
  { name: "github", what: "GitHub", href: "https://github.com/xena-studios" },
  { name: "email", what: "contact@xenastudios.co", href: "mailto:contact@xenastudios.co" },
];
