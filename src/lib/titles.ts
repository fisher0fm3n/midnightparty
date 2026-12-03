// The titles a guest can give for their pass: the LoveWorld Expo's (its src/data/titles.js), in
// that order. Only a title on this list will do.
export const TITLES = ["Pastor", "Rev.", "Evangelist", "Deacon", "Deaconess", "Bro.", "Sis.", "Dr.", "Prof.", "Minister", "Mr.", "Miss", "Mrs."] as const;

export const isTitle = (v: unknown): v is (typeof TITLES)[number] => typeof v === "string" && (TITLES as readonly string[]).includes(v);
