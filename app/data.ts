export type Feature = {
  slug: string;
  name: string;
  url: string;
  kind: string;
  summary: string;
  detail: string;
  stack: string[];
};

export type Site = {
  slug: string;
  name: string;
  url: string;
  city: string;
  kind: string;
};

export const features: Feature[] = [
  {
    slug: "appointhub",
    name: "AppointHub",
    url: "https://workspace-beta-liard.vercel.app",
    kind: "SaaS product",
    summary: "Booking and scheduling for service businesses.",
    detail:
      "Owners set their services and hours, clients book a slot, and both get email confirmations and reminders. Bookings sync with Google Calendar. Eight niche presets, from barbers to car service.",
    stack: ["Next.js", "TypeScript", "Google Calendar API", "Transactional email"],
  },
  {
    slug: "666society",
    name: "Triple Six Society",
    url: "https://666society.vercel.app",
    kind: "E-commerce",
    summary: "A shop for motorcycle racing apparel, with its own admin.",
    detail:
      "Catalogue, product pages and cart on the front, and a custom admin panel behind it. The admin side was the most complex part of the build.",
    stack: ["React", "Custom admin panel", "E-commerce"],
  },
  {
    slug: "concept-sju-targoviste",
    name: "Hospital page redesign",
    url: "https://concept-sju-targoviste.vercel.app",
    kind: "Accessibility concept",
    summary: "An unofficial WCAG 2.1 AA redesign of a county hospital page.",
    detail:
      "The departments, contacts and doctor search of one hospital location, rebuilt so they work with a keyboard and a screen reader and read clearly on a phone. A concept, not commissioned by the hospital.",
    stack: ["Next.js", "WCAG 2.1 AA", "Semantic HTML"],
  },
  {
    slug: "micro-football",
    name: "Micro-Football Global Hub",
    url: "https://micro-football.vercel.app",
    kind: "Sports platform",
    summary: "A network site for micro-football: teams, players, matches and standings.",
    detail:
      "Federations, teams and players in one place, with a live match centre, standings and news, and sign-in for members.",
    stack: ["Next.js", "TypeScript", "Auth"],
  },
];

export const sites: Site[] = [
  { slug: "vulcanizare-targoviste", name: "Vulcanizare Non-Stop", url: "https://vulcanizare-targoviste.ro", city: "Târgoviște", kind: "Mobile tyre service" },
  { slug: "sweetevy", name: "SweetEvy", url: "https://sweetevy-seven.vercel.app", city: "Bucharest", kind: "Cake shop" },
  { slug: "gradina-lui-amza", name: "Grădina lui Amza", url: "https://gradina-lui-amza.vercel.app", city: "Găești", kind: "Handmade paper flowers" },
  { slug: "heruvim", name: "Heruvim Barber Shop", url: "https://heruvim-barbershop-mvp.vercel.app", city: "Bucharest", kind: "Barber shop" },
  { slug: "zoomax-sector3", name: "ZooMax", url: "https://zoomax-sector3.vercel.app", city: "Bucharest", kind: "Veterinary pharmacy" },
  { slug: "zuzavet-site", name: "ZuzaVet", url: "https://zuzavet-site.vercel.app", city: "Bucharest", kind: "Vet pharmacy and pet shop" },
  { slug: "casa-animalelor-petshop", name: "Casa Animalelor", url: "https://casa-animalelor-petshop.vercel.app", city: "Bucharest", kind: "Pet shop" },
  { slug: "casa-berarilor-buzau", name: "Casa Berarilor", url: "https://casa-berarilor-buzau.vercel.app", city: "Buzău", kind: "Restaurant and brewpub" },
  { slug: "moft-gaesti", name: "Moft", url: "https://moft-gaesti.vercel.app", city: "Găești", kind: "Pizzeria and daily menu" },
  { slug: "pizza-la-colt", name: "Pizzeria La Colț", url: "https://pizza-la-colt.vercel.app", city: "Găești", kind: "Takeaway pizza" },
  { slug: "alpia-tuning", name: "Alpia Tuning", url: "https://alpia-tuning.vercel.app", city: "Târgoviște", kind: "BMW specialist garage" },
  { slug: "alex500-targoviste", name: "ALEX500", url: "https://alex500-targoviste.vercel.app", city: "Târgoviște", kind: "Heavy-duty car service" },
  { slug: "matega-service-auto", name: "Matega", url: "https://matega-service-auto.vercel.app", city: "Târgoviște", kind: "Car service and LPG fitting" },
  { slug: "tractari-slobozia", name: "Tractări Slobozia", url: "https://tractari-slobozia.vercel.app", city: "Slobozia", kind: "Towing, 24/7" },
  { slug: "thecartier", name: "The Cartier", url: "https://thecartier.vercel.app", city: "Târgoviște", kind: "Barber shop" },
  { slug: "ugly-barber", name: "Ugly Barber", url: "https://ugly-barber.vercel.app", city: "Târgoviște", kind: "Barber shop" },
  { slug: "francos-barber", name: "Franco's Barber", url: "https://francos-barber.vercel.app", city: "Târgoviște", kind: "Barber shop" },
  { slug: "new-york-style-buzau", name: "New York Style", url: "https://new-york-style-buzau.vercel.app", city: "Buzău", kind: "Men's barber" },
  { slug: "wall-street-buzau", name: "Wall Street Hair Station", url: "https://wall-street-buzau.vercel.app", city: "Buzău", kind: "Barber shop" },
  { slug: "vasfrateloalex", name: "Frizeria lui Vasile", url: "https://vasfrateloalex.vercel.app", city: "Buzău", kind: "Barber shop" },
  { slug: "frizeria-copiilor", name: "Frizeria Copiilor", url: "https://frizeria-copiilor.vercel.app", city: "Buzău", kind: "Kids' hairdresser" },
  { slug: "wedding", name: "Wedding invitation", url: "https://weeding-vert-ten.vercel.app", city: "Romania", kind: "Invitation and RSVP site" },
];

export const themes = [
  { id: "midnight", label: "Midnight", mode: 0, colors: ["#0d1829", "#1c3352", "#5fb8a3"] },
  { id: "petrol", label: "Petrol", mode: 1, colors: ["#0b1c1d", "#15393a", "#e0a458"] },
  { id: "smoke", label: "Smoke", mode: 2, colors: ["#131517", "#323940", "#c9d6e3"] },
  { id: "deepsea", label: "Deep sea", mode: 3, colors: ["#071a2e", "#0f3a5c", "#ff8a6b"] },
] as const;

export type ThemeId = (typeof themes)[number]["id"];
