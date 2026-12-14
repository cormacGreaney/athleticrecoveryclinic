export const corporate = {
  path: "/corporate",
  navLabel: "Corporate Bookings",
  title: "Corporate Wellness",
  programme: "ARC Corporate Wellness 2026/2027",
  description:
    "Employee wellness, delivered on site. Expert hands-on care brought to your workplace, so your team can feel better, move better and work better — without leaving the building.",
  area: "Nenagh and the surrounding area",
} as const;

export const corporateNav = [
  { href: "#services", label: "What we deliver" },
  { href: "#how-it-works", label: "How it works" },
  { href: "#pricing", label: "Wellness" },
  { href: "#ergonomics", label: "Ergonomics" },
  { href: "#enquire", label: "Enquire" },
] as const;

export const corporateStats = [
  {
    value: "2.02 million",
    label: "workdays lost to work-related injury and illness in Ireland (2023)",
  },
  {
    value: "1 in 5",
    label: "of reported workplace injuries are back injuries (2020–2024)",
  },
  {
    value: "62%",
    label: "of reported injuries led to 4–13 days of lost work (2024)",
  },
] as const;

export const corporateStatsSource =
  "Source: Health and Safety Authority (HSA), Annual Review of Workplace Injuries, Illnesses and Fatalities 2023–2024. Days lost: Central Statistics Office (CSO), 2023 (688,000 days for injury plus 1.33 million days for illness). Injury data: 10,441 non-fatal injuries were reported to the HSA in 2024. Back injuries accounted for 21% of reports between 2020 and 2024.";

export const corporateServices = [
  {
    id: "sports-massage",
    title: "Hands-on Treatment",
    copy: "Expert musculoskeletal treatment, delivered on-site",
  },
  {
    id: "tens-ems",
    title: "Mobility and Movement",
    copy: "Simple routines to keep your team moving well",
  },
  {
    id: "nutrition",
    title: "Nutrition and Recovery",
    copy: "Practical advice to help people feel and recover better",
  },
] as const;

export const corporateSteps = [
  {
    step: "01",
    title: "You provide space",
    copy: "A quiet room or area on-site",
  },
  {
    step: "02",
    title: "Employees book a slot",
    copy: "20 minutes",
  },
  {
    step: "03",
    title: "We run the day",
    copy: "Minimal disruption to work",
  },
] as const;

export const corporatePlans = [
  {
    id: "day",
    name: "Corporate Wellness Day",
    price: "€550",
    unit: "/ day",
    subtitle: "Single day rate",
    badge: null,
    features: [
      "Up to 18 × 20-minute appointments",
      "Hands-on musculoskeletal clinic, mobility and posture",
      "Health, nutrition and recovery advice",
    ],
  },
  {
    id: "partnership",
    name: "Corporate Wellness Partnership",
    price: "€495",
    unit: "/ month",
    subtitle: "Subscription · billed monthly · fully managed",
    badge: "Best value · Monthly",
    features: [
      "One wellness day every month",
      "Priority booking every month",
      "Save €55 every month vs the single day rate",
    ],
  },
] as const;

export const corporateReasons = [
  "Helps reduce absenteeism",
  "Supports staff wellbeing initiatives",
  "Minimal disruption to the working day",
  "Minimal admin for HR",
] as const;

export const corporateSpeaker = {
  title: "Optional Guest Speaker Add-On Available",
  copy: "Mental health and wellbeing talks for your team",
} as const;

export const enquiryInterests = [
  "Corporate Wellness Day (€550 / day)",
  "Corporate Wellness Partnership (€495 / month)",
  "Guest speaker add-on",
  "Ergonomic assessments — half day (€350)",
  "Ergonomic assessments — full day (€550)",
  "Not sure yet",
] as const;

export const ergonomics = {
  intro:
    "A standalone service for desk-based staff, carried out by a NISO-trained assessor and booked separately from our wellness days.",
  deliver: [
    {
      title: "Desk checks and posture",
      copy: "A check of each employee's desk set-up and posture",
    },
    {
      title: "Workstation set-up advice",
      copy: "Practical advice on getting each workstation set up properly",
    },
    {
      title: "NISO-trained assessor",
      copy: "Assessments carried out by a NISO-trained assessor",
    },
  ],
  options: [
    {
      id: "half",
      label: "Half day",
      price: "€350",
      unit: "/ half day",
      capacity: "Up to 8 employees",
      copy: "Ergonomic workstation assessments for up to 8 employees in a half day.",
    },
    {
      id: "full",
      label: "Full day",
      price: "€550",
      unit: "/ full day",
      capacity: "Up to 16 employees",
      copy: "Ergonomic workstation assessments for up to 16 employees in a full day.",
    },
  ],
  legalTitle: "Supports your legal requirements for desk-based staff in Ireland",
  legalCopy:
    "Irish employers must assess the workstations of employees who regularly use display screen equipment, under the Safety, Health and Welfare at Work (General Application) Regulations 2007 (S.I. No. 299 of 2007). Our ergonomic workstation assessments help you meet that requirement.",
  reasons: [
    "Supports workstation assessments",
    "Minimal disruption to the working day",
    "Minimal admin for HR",
  ],
} as const;
