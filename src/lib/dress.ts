// What to wear, from the "Outfits and Costumes" decks: one for GEC and LEC, one for staff members.
// The pictures are cropped from the decks' slides (public/images/dress).

export type Look = { id: string; name?: string; blurb: string; image: string };
export type Piece = { id: string; name: string; image: string };

const img = (id: string) => `/images/dress/${id}.jpg`;

/**
 * The what-to-wear pages, one per group. They aren't linked from the site: each link is sent to its
 * group directly. Regional and Zonal Pastors wear the staff costume.
 */
export const dressPages = [
  { href: "/what-to-wear/gec-lec", who: "GEC & LEC" },
  { href: "/what-to-wear/regional-zonal-pastors", who: "Regional & Zonal Pastors" },
] as const;

export const gecLec = {
  women: [
    { id: "queenly-gown", name: "The Queenly Gown", blurb: "A floor-length white, champagne or gold gown with structured shoulders, cape sleeves, a draped train or crystal embellishment." },
    { id: "crystal-royalty", name: "The Crystal Royalty", blurb: "A regal, crystal-embellished gown with royal detailing, an ornate cape and a crown, reflecting the splendour of the City." },
    { id: "light-bearer", name: "The Light Bearer", blurb: "A white or silver outfit with subtle LED trim or fibre-optic detail, a glow cape and illuminated accessories." },
    { id: "royal-priesthood", name: "The Royal Priesthood", blurb: "A majestic white and gold ensemble with regal embroidery, a structured design and a flowing cape." },
  ].map((l): Look => ({ ...l, image: img(l.id) })),
  men: [
    { id: "royal-coat", name: "The Royal Coat", blurb: "A regal long coat with rich gold embroidery, symbolising authority and Kingdom honour." },
    { id: "kingdom-robe", name: "The Kingdom Robe", blurb: "A graceful robe with gold detailing, expressing righteousness, purity and priesthood." },
    { id: "noble-tunic", name: "The Noble Tunic", blurb: "A refined tunic with elegant gold accents, reflecting excellence, order and Kingdom identity." },
  ].map((l): Look => ({ ...l, image: img(l.id) })),
  accessories: [
    ["radiant-halo-crown", "Radiant halo crown"],
    ["crystal-floral-crown", "Crystal floral crown"],
    ["royal-leaf-crown", "Royal leaf crown"],
    ["earrings", "Earrings"],
    ["necklace", "Necklace"],
    ["brooch", "Brooch"],
    ["shoulder-chain", "Shoulder chain"],
    ["royal-belt", "Royal belt"],
    ["hand-fan", "Hand fan"],
    ["scepter", "Scepter"],
    ["cape", "Cape or drape"],
    ["gloves", "Gloves"],
  ].map(([id, name]): Piece => ({ id, name, image: img(id) })),
};

export const staff = {
  tagline: "Elegant, dignified and easy to assemble.",
  checks: ["Modest and elegant", "Easy to source", "Reflects the New Jerusalem", "Comfortable for the full event"],
  women: [
    { id: "staff-w1", blurb: "White gown with gold embroidery, a gold belt and a long cape" },
    { id: "staff-w2", blurb: "Metallic gold gown with full sleeves and a gold belt" },
    { id: "staff-w3", blurb: "Iridescent silver gown with a high collar" },
  ].map((l): Look => ({ ...l, image: img(l.id) })),
  men: [
    { id: "staff-m1", blurb: "White suit with gold embroidery on the jacket" },
    { id: "staff-m2", blurb: "Gold suit" },
    { id: "staff-m3", blurb: "White suit with a gold sash" },
  ].map((l): Look => ({ ...l, image: img(l.id) })),
  headpieces: [
    ["head-halo", "Radiant halo crown"],
    ["head-floral", "Crystal floral crown"],
    ["head-leaf", "Royal leaf crown"],
    ["head-feather", "Feather crown"],
    ["head-tiara", "Crystal tiara"],
    ["head-pearl", "Pearl crown"],
  ].map(([id, name]): Piece => ({ id, name, image: img(id) })),
};
