// Add portraits (768×1152, vertical) to /public/portraits/<slug>.jpg — they appear automatically.
// To add a person: push a new object to PEOPLE. `site` must match a site id (see sites.ts).

export type Person = {
  slug: string;
  name: string;
  role: string;
  site: string;
  flower?: string; // flower id (see flowers.ts)
  gen?: 1 | 2 | 3 | 4;
  born?: string;
  bio: string;
  quote?: string;
};

export const PEOPLE: Person[] = [
  { slug: "valerian-moss", name: "Valerian Moss", role: "Biochemist · Lead formulator", site: "asklepios", bio: "Developer of the first voluntary blocker. His formulation dampens limbic hyper-reactivity and is produced by the Asklepios Institute. He insists, in every interview, that nobody is required to take it.", quote: "Calm is not the absence of a person. It is room for one." },
  { slug: "elodie-lavigne", name: "Elodie Lavigne", role: "Researcher · Co-founder", site: "openroot", bio: "Formerly of SACRAMENT, Maine. Co-founded Open Root as the non-pharmaceutical alternative. Author of the Flower Compatibility Theory — dismissed by strict neurobiologists as 'petal astrology', adopted by everyone else. Studies resonance cautiously.", quote: "Control is a skill. Skills can be taught." },
  { slug: "roman-thorne", name: "Roman Thorne", role: "Co-founder · Crisis lead", site: "openroot", bio: "Runs the shelter side of Open Root: rooms for gifted teens whose families turned them out, and the kettle that is never cold." },
  { slug: "alexander-kogan", name: "Alexander Kogan", role: "Senior mediator & legal advisor", site: "bnbc", bio: "Mediates incidents involving suspected mental influence and advises lawmakers on occupational limits in courts, police and government. Believes in pencil, not ink.", quote: "A rule that cannot be erased will be broken the first time it is wrong." },
  { slug: "adam-thompson", name: "Adam Thompson", role: "Founder & benefactor", site: "sacrament", bio: "Reclusive billionaire. Founded SACRAMENT in 1985 after his daughter's first bloom, enrolled the first class in 1987, and in 1995 funded the restoration of the Dorofeev Institute in Moscow." },
  { slug: "lily-thompson", name: "Lily Thompson", role: "First named carrier", site: "sacrament", flower: "lily", gen: 2, bio: "Seventeen when she bloomed white lilies in 1985 — the event behind the whole university. Second generation: a flower, and the subtle edge of a body that listens a little better than most." },
  { slug: "damien-sinclair", name: "Damien Sinclair", role: "Former student · Resonance case (2005)", site: "sacrament", gen: 3, bio: "One half of the 2005 gift collision at SACRAMENT, and one of two who triggered the counter-resonance a year later. Cited, with care, in regulatory debates." },
  { slug: "rose-bly", name: "Rose Bly", role: "'The girl in red' · Resonance case (2005)", site: "sacrament", gen: 3, bio: "Vanished from perception and memory in 2005, seen only in glimpses and Polaroids, until a counter-resonance restored her a year later." },
  { slug: "nico-ferrari", name: "Nico Ferrari", role: "Former student · Counter-resonance (2006)", site: "sacrament", gen: 3, bio: "With Damien Sinclair, triggered the counter-resonance that brought Rose Bly back. The reason SACRAMENT teaches resonance as a safety subject." },
  { slug: "pyotr-dorofeev", name: "Pyotr A. Dorofeev", role: "Psychiatrist · Moscow, 1890s", site: "sacrament", bio: "Noticed faint luminescence around certain patients during episodes — flowers made of light — and opened a private clinic to study and shelter them rather than diagnose them as hysterics. Arrested in the 1930s. What happened next, nobody knows for sure." },
];

export const personById = (slug: string) => PEOPLE.find((p) => p.slug === slug);
export const peopleOf = (site: string) => PEOPLE.filter((p) => p.site === site);
