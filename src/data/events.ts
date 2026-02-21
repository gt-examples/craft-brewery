export interface BreweryEvent {
  name: string;
  type: "trivia" | "music" | "release" | "tour";
  date: string; // ISO date
  time: string;
  description: string;
}

export const events: BreweryEvent[] = [
  {
    name: "Hop Trivia Night",
    type: "trivia",
    date: "2026-03-05",
    time: "19:00",
    description: "Test your knowledge of beer history, brewing science, and pop culture. Prizes include gift cards and limited-edition glassware.",
  },
  {
    name: "Acoustic Sessions: River Folk",
    type: "music",
    date: "2026-03-08",
    time: "20:00",
    description: "Live acoustic folk music from local favorites River Folk. Relax with a pint and enjoy the warm sounds of guitar and fiddle.",
  },
  {
    name: "Spring Bock Release",
    type: "release",
    date: "2026-03-14",
    time: "16:00",
    description: "Be the first to taste our seasonal Spring Bock, a rich and malty German-style lager brewed for the changing season.",
  },
  {
    name: "Behind the Tanks Tour",
    type: "tour",
    date: "2026-03-15",
    time: "14:00",
    description: "A guided walk through our brewhouse, fermentation hall, and barrel room. Learn about our process and sample straight from the tank.",
  },
  {
    name: "Jazz and Stouts Evening",
    type: "music",
    date: "2026-03-21",
    time: "19:30",
    description: "A curated pairing of dark stouts and smooth jazz. Featuring the Marcus Cole Quartet performing classic and original compositions.",
  },
  {
    name: "Brewer's Trivia: Style Edition",
    type: "trivia",
    date: "2026-03-26",
    time: "19:00",
    description: "This month's trivia focuses on beer styles from around the world. Can you tell a Saison from a Witbier? Prove it.",
  },
  {
    name: "Haze Chaser NEIPA Release",
    type: "release",
    date: "2026-04-02",
    time: "16:00",
    description: "Our most anticipated release of the spring. Juicy, hazy, and bursting with tropical fruit. Limited cans available for takeaway.",
  },
  {
    name: "Saturday Brewery Tour",
    type: "tour",
    date: "2026-04-05",
    time: "13:00",
    description: "Our regular Saturday tour covering the full brewing process from grain to glass. Includes three tasting samples.",
  },
  {
    name: "Bluegrass on the Patio",
    type: "music",
    date: "2026-04-11",
    time: "18:00",
    description: "Kick off patio season with live bluegrass music, food trucks, and our full tap lineup under the string lights.",
  },
  {
    name: "Sour Fest Preview",
    type: "release",
    date: "2026-04-18",
    time: "15:00",
    description: "A sneak peek at our summer sour lineup. Three new sours on draft, plus a special barrel-aged wild ale straight from the foeder.",
  },
];

export const eventTypes = ["trivia", "music", "release", "tour"] as const;
