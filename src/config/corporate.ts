export const corporate = {
  path: "/corporate",
  navLabel: "For Businesses",
  title: "Corporate bookings",
  description:
    "On-site sports massage, recovery treatments, and nutrition for workplaces, clubs, and events around Nenagh. Enquire with Daniel Nolan at Athletic Recovery Clinic.",
  area: "Nenagh and the surrounding area",
} as const;

export const corporateNav = [
  { href: "#services", label: "Services" },
  { href: "#how-it-works", label: "How it works" },
  { href: "#enquire", label: "Enquire" },
] as const;

export const corporateServices = [
  {
    id: "sports-massage",
    title: "On-site sports massage",
    copy: "A proper treatment at your workplace, club, or event. People take a slot and get back to the day.",
  },
  {
    id: "cupping",
    title: "Cupping therapy",
    copy: "For deeper tightness from desk work, shifts, or training, alongside massage or on its own.",
  },
  {
    id: "compression",
    title: "Compression boots",
    copy: "For heavy, tired legs. Suited to a clinic block or an event where there’s room to set them up.",
  },
  {
    id: "tens-ems",
    title: "TENS & EMS",
    copy: "Pain relief and muscle activation, easy to run as part of a team recovery day.",
  },
  {
    id: "nutrition",
    title: "Team nutrition",
    copy: "A workshop for the group, or one-to-one plans for people who want help with food, energy, and recovery.",
  },
] as const;

export const corporateAudiences = [
  {
    title: "Workplaces",
    copy: "Offices, shops, sites, and teams who spend the day at a desk, on their feet, or on the tools.",
  },
  {
    title: "Clubs and squads",
    copy: "Match-week recovery, pre-season, and a session the whole group can use.",
  },
  {
    title: "Events",
    copy: "A recovery setup for a company day, a tournament, or a busy weekend.",
  },
  {
    title: "Regular visits",
    copy: "A standing slot — weekly, monthly, or around a busy season — so it isn’t a one-off.",
  },
] as const;

export const corporateSteps = [
  {
    step: "01",
    title: "Tell me about the team",
    copy: "Who you are, how many people, where you are, and what you’d like covered.",
  },
  {
    step: "02",
    title: "I plan the visit",
    copy: "Treatments, session length, and how many people I can see in the time you have.",
  },
  {
    step: "03",
    title: "I come to you",
    copy: "Or you book a block at the clinic in Nenagh, if that’s the better setup.",
  },
  {
    step: "04",
    title: "Book the next one",
    copy: "A single day, or a regular arrangement if you want it to keep going.",
  },
] as const;

export const enquiryInterests = [
  "On-site sports massage day",
  "Regular workplace or club visits",
  "Team nutrition",
  "Recovery for an event",
  "A mix — not sure yet",
] as const;
