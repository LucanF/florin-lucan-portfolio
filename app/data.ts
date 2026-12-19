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
  group: Group;
};

export const groups = ["Barbers", "Auto", "Food", "Pets", "Other"] as const;
export type Group = (typeof groups)[number];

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
  {
    slug: "gmail-guardian",
    name: "Gmail Guardian",
    url: "https://gmail-guardian-one.vercel.app/?demo",
    kind: "Web tool",
    summary: "A web app that cleans up a Gmail inbox.",
    detail:
      "Sign in with Google, then unsubscribe from newsletters, empty the spam folder and clear old promotions in a few clicks. The live link opens a demo with a sample mailbox, and the code is open on GitHub (LucanF/gmail-guardian).",
    stack: ["React", "Vite", "Firebase", "Gmail API"],
  },
  {
    slug: "qa-practice",
    name: "QA Practice",
    url: "https://qa-practice.vercel.app",
    kind: "Open-source learning tool",
    summary: "Free practice for software testers: quizzes, interview prep and an API testing lab.",
    detail:
      "174 original questions across 17 topics aligned with the ISTQB syllabi, timed exams, interview flashcards, and a sandbox REST API with a happy path and negative test suite. Works without an account, with optional Google sign-in to sync progress. MIT licensed, and questions are JSON files anyone can add to by pull request.",
    stack: ["React", "Vite", "Vercel Functions", "Firebase", "Playwright", "Vitest"],
  },
];

export const sites: Site[] = [
  { slug: "vulcanizare-targoviste", name: "Vulcanizare Non-Stop", url: "https://vulcanizare-targoviste.ro", city: "Târgoviște", kind: "Mobile tyre service", group: "Auto" },
  { slug: "sweetevy", name: "SweetEvy", url: "https://sweetevy-seven.vercel.app", city: "Bucharest", kind: "Cake shop", group: "Food" },
  { slug: "gradina-lui-amza", name: "Grădina lui Amza", url: "https://gradina-lui-amza.vercel.app", city: "Găești", kind: "Handmade paper flowers", group: "Other" },
  { slug: "heruvim", name: "Heruvim Barber Shop", url: "https://heruvim-barbershop-mvp.vercel.app", city: "Bucharest", kind: "Barber shop", group: "Barbers" },
  { slug: "zoomax-sector3", name: "ZooMax", url: "https://zoomax-sector3.vercel.app", city: "Bucharest", kind: "Veterinary pharmacy", group: "Pets" },
  { slug: "zuzavet-site", name: "ZuzaVet", url: "https://zuzavet-site.vercel.app", city: "Bucharest", kind: "Vet pharmacy and pet shop", group: "Pets" },
  { slug: "casa-animalelor-petshop", name: "Casa Animalelor", url: "https://casa-animalelor-petshop.vercel.app", city: "Bucharest", kind: "Pet shop", group: "Pets" },
  { slug: "casa-berarilor-buzau", name: "Casa Berarilor", url: "https://casa-berarilor-buzau.vercel.app", city: "Buzău", kind: "Restaurant and brewpub", group: "Food" },
  { slug: "moft-gaesti", name: "Moft", url: "https://moft-gaesti.vercel.app", city: "Găești", kind: "Pizzeria and daily menu", group: "Food" },
  { slug: "pizza-la-colt", name: "Pizzeria La Colț", url: "https://pizza-la-colt.vercel.app", city: "Găești", kind: "Takeaway pizza", group: "Food" },
  { slug: "alpia-tuning", name: "Alpia Tuning", url: "https://alpia-tuning.vercel.app", city: "Târgoviște", kind: "BMW specialist garage", group: "Auto" },
  { slug: "alex500-targoviste", name: "ALEX500", url: "https://alex500-targoviste.vercel.app", city: "Târgoviște", kind: "Heavy-duty car service", group: "Auto" },
  { slug: "matega-service-auto", name: "Matega", url: "https://matega-service-auto.vercel.app", city: "Târgoviște", kind: "Car service and LPG fitting", group: "Auto" },
  { slug: "tractari-slobozia", name: "Tractări Slobozia", url: "https://tractari-slobozia.vercel.app", city: "Slobozia", kind: "Towing, 24/7", group: "Auto" },
  { slug: "thecartier", name: "The Cartier", url: "https://thecartier.vercel.app", city: "Târgoviște", kind: "Barber shop", group: "Barbers" },
  { slug: "ugly-barber", name: "Ugly Barber", url: "https://ugly-barber.vercel.app", city: "Târgoviște", kind: "Barber shop", group: "Barbers" },
  { slug: "francos-barber", name: "Franco's Barber", url: "https://francos-barber.vercel.app", city: "Târgoviște", kind: "Barber shop", group: "Barbers" },
  { slug: "new-york-style-buzau", name: "New York Style", url: "https://new-york-style-buzau.vercel.app", city: "Buzău", kind: "Men's barber", group: "Barbers" },
  { slug: "wall-street-buzau", name: "Wall Street Hair Station", url: "https://wall-street-buzau.vercel.app", city: "Buzău", kind: "Barber shop", group: "Barbers" },
  { slug: "vasfrateloalex", name: "Frizeria lui Vasile", url: "https://vasfrateloalex.vercel.app", city: "Buzău", kind: "Barber shop", group: "Barbers" },
  { slug: "frizeria-copiilor", name: "Frizeria Copiilor", url: "https://frizeria-copiilor.vercel.app", city: "Buzău", kind: "Kids' hairdresser", group: "Barbers" },
  { slug: "wedding", name: "Wedding invitation", url: "https://weeding-vert-ten.vercel.app", city: "Romania", kind: "Invitation and RSVP site", group: "Other" },
];
