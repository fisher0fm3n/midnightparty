// The event itself: what the pages say about it.
// KingsPass holds it as event 1984 ("Dec 6th Midnight Party Celebration", organiser New Media
// Ministries), with one free ticket (2624, "Dec 6th Midnight Party").

export const event = {
  name: "The New Jerusalem",
  title: "Dec 6th Midnight Party Celebration",
  organiser: "New Media Ministries",
  dateLabel: "Sunday, 6 December 2026",
  shortDate: "6 Dec 2026",
  // KingsPass's event start, used for the countdown.
  startsAt: "2026-12-06T00:00:00+01:00",
  passName: "Dec 6th Midnight Party",
};

export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/+$/, "");

/** Scripture shown beside each part of the venue, as the branding deck pairs them. */
export type Scripture = { text: string; strong?: string; ref: string };

export type Zone = {
  id: string;
  name: string;
  blurb: string;
  image: string;
  scripture?: Scripture;
};

export const pearlGate: Zone = {
  id: "pearl-gate",
  name: "The Pearl Gate",
  blurb: "Your evening begins at a gate of gold, lit from within and crowned with a single pearl.",
  image: "/images/pearl-gate.jpg",
  scripture: { text: "And the twelve gates were twelve pearls: every several gate was of one pearl…", strong: "gate was of one pearl", ref: "Revelation 21:21 (KJV)" },
};

export const zones: Zone[] = [
  {
    id: "street-of-gold",
    name: "The Street of Gold",
    blurb: "A procession down the main road under arches of flowers and chandeliers, with bleachers on either side.",
    image: "/images/street-of-gold.jpg",
    scripture: { text: "…and the street of the city was pure gold, as it were transparent glass.", strong: "street of the city was pure gold", ref: "Revelation 21:21 (KJV)" },
  },
  {
    id: "stage",
    name: "The Stage",
    blurb: "Light, music and celebration on a stage framed in gold, beside the water.",
    image: "/images/stage.jpg",
  },
  {
    id: "lakeside",
    name: "Lakeside Lawn",
    blurb: "Tables set in gold and white along the water, with fountains lit in purple and gold.",
    image: "/images/lakeside.jpg",
    scripture: { text: "…I will give unto him that is athirst of the fountain of the water of life freely.", strong: "fountain of the water", ref: "Revelation 21:6" },
  },
  {
    id: "garden-of-lights",
    name: "Garden of Lights",
    blurb: "A path of light and flowers to the fountain, under hanging chandeliers.",
    image: "/images/garden-of-lights.jpg",
    scripture: { text: "And he shewed me a pure river of water of life, clear as crystal, proceeding out of the throne of God and of the Lamb.", strong: "pure river of water of life", ref: "Revelation 22:1" },
  },
  {
    id: "love-wall",
    name: "The LoveWorld Wall",
    blurb: "Your photo moment: the LOVE wall in bloom, under strings of golden light.",
    image: "/images/love-wall.jpg",
    scripture: { text: "In the midst of the street of it, and on either side of the river, was there the tree of life… and the leaves of the tree were for the healing of the nations.", strong: "tree of life", ref: "Revelation 22:2" },
  },
  {
    id: "banquet",
    name: "The Banquet",
    blurb: "A banquet on a purple lawn, under festoons of light.",
    image: "/images/banquet.jpg",
  },
];

/** Quiet corners of the garden. */
export const nooks: Zone[] = [
  { id: "bench", name: "The Box Bench", blurb: "Gold cushions under a canopy of wisteria.", image: "/images/bench.jpg" },
  { id: "canopy", name: "The Canopy", blurb: "A gazebo hung with a crystal chandelier.", image: "/images/canopy.jpg" },
  { id: "swing", name: "The Swing", blurb: "Two swings in a frame of light and flowers.", image: "/images/swing.jpg" },
];

/** The twelve foundations of the wall, each garnished with its stone (Revelation 21:14, 19–20). */
export const foundations = [
  { n: 1, apostle: "Peter", stone: "Jasper", color: "#1f8a5b" },
  { n: 2, apostle: "Andrew", stone: "Sapphire", color: "#2340b8" },
  { n: 3, apostle: "James", note: "son of Zebedee", stone: "Chalcedony", color: "#c9d4e6" },
  { n: 4, apostle: "John", stone: "Emerald", color: "#1aa34a" },
  { n: 5, apostle: "Philip", stone: "Sardonyx", color: "#a8452e" },
  { n: 6, apostle: "Thomas", stone: "Sardius", color: "#c1121f" },
  { n: 7, apostle: "Matthew", stone: "Chrysolite", color: "#b5c11a" },
  { n: 8, apostle: "James", note: "son of Alphaeus", stone: "Beryl", color: "#7fd1d8" },
  { n: 9, apostle: "Jude", stone: "Topaz", color: "#e0a526" },
  { n: 10, apostle: "Simon", stone: "Chrysoprasus", color: "#3fbf8f" },
  { n: 11, apostle: "Bartholomew", stone: "Jacinth", color: "#e0662a" },
  { n: 12, apostle: "Matthias", stone: "Amethyst", color: "#7b3fc4" },
];
