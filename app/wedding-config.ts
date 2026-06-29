export const weddingConfig = {
  bride: "Roshin Mariam Roy",
  groom: "Robin Geevarghese",
  shortNames: "Roshin & Robin",
  date: "27 July 2026",
  dateTimeISO: "2026-07-27T11:00:00+05:30",
  time: "11:00 AM",
  venue: "St. George Horeb Jacobite Syrian Orthodox Church",
  locality: "Chennithala",
  mapUrl: "https://share.google/7Lni1Res4NwWSfIWE",
  mapEmbedUrl:
    "https://www.google.com/maps?q=St.%20George%20Horeb%20Jacobite%20Syrian%20Orthodox%20Church%2C%20Chennithala&output=embed",
  bibleVerse: {
    text: "Therefore what God has joined together, let no one separate.",
    reference: "Mark 10:9",
  },
  invitation:
    "With hearts full of gratitude and joy, together with our families, we invite you to witness the beginning of our forever. Your prayers, presence, and blessings would make our celebration complete as we are united in the holy sacrament of marriage.",
  blessing:
    "May the Lord make our love steadfast, our home peaceful, and our life together a reflection of His grace.",
  story: [
    {
      year: "The beginning",
      title: "Two lives, one beautiful plan",
      text: "In God’s gentle timing, two paths crossed—and an ordinary hello became the beginning of something sacred.",
    },
    {
      year: "The promise",
      title: "A yes for all our tomorrows",
      text: "Through laughter, prayer, and countless little moments, we found in each other a home worth choosing forever.",
    },
    {
      year: "27 · 07 · 2026",
      title: "Our forever begins",
      text: "Surrounded by the people we love, we will receive the blessing of marriage and step into our new life together.",
    },
  ],
  gallery: [
    { src: "/images/couple-wings.jpg", alt: "Roshin and Robin beneath angel wings" },
    { src: "/images/couple-steps.jpg", alt: "Roshin and Robin sitting together" },
    { src: "/images/couple-walk.jpg", alt: "Roshin and Robin walking together" },
    { src: "/images/couple-tower.jpg", alt: "Roshin and Robin beside Burj Khalifa" },
  ],
  heroImage: "/images/couple-wings.jpg",
  audio: "/audio/thousand-years.mp3",
} as const;

export type WeddingConfig = typeof weddingConfig;
