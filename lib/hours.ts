// Opening hours of each studio, as on its Google Maps listing. Pages, footer and structured data all read this.
// The contact page wording is edited in the CMS ("Opening hours").
const ALL = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

export const STUDIO_HOURS = {
  dubai: {
    days: ALL,
    opens: "09:00",
    closes: "19:00",
    text: "Every day, 9:00 AM to 7:00 PM.",
    short: { en: "Dubai: Daily, 9:00 AM - 7:00 PM", ar: "دبي: يومياً، 9:00 صباحاً - 7:00 مساءً" },
  },
  "abu-dhabi": {
    days: ALL.slice(0, 6),
    opens: "10:00",
    closes: "19:00",
    text: "Monday to Saturday, 10:00 AM to 7:00 PM. The studio is closed on Sunday.",
    short: { en: "Abu Dhabi: Mon - Sat, 10:00 AM - 7:00 PM", ar: "أبوظبي: الإثنين - السبت، 10:00 صباحاً - 7:00 مساءً" },
  },
} as const;

export const hoursOf = (slug: string) => STUDIO_HOURS[slug as keyof typeof STUDIO_HOURS];
