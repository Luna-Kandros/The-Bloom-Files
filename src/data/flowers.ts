export type Flower = {
  id: string;
  name: string;
  color: string;
  meaning: string[];
  street: string; // how pop media misreads it
  note: string; // archive remark
};

export const FLOWERS: Flower[] = [
  { id: "daisy", name: "Daisy", color: "#f2ecff", meaning: ["innocence", "new beginnings"], street: "Filed under 'harmless' by every office quiz.", note: "Does not mean naïve. Means the first thing in the room that still believes in tomorrow." },
  { id: "rose", name: "Rose", color: "#ff5c8a", meaning: ["passion", "love", "secrecy"], street: "'Never date one,' says every glossy column — right before listing their top ten dates.", note: "The thorns are an answer, not a question." },
  { id: "fmn", name: "Forget-me-not", color: "#6fb8ff", meaning: ["true love", "remembrance"], street: "Tumblr aesthetic of the year.", note: "A flower that is mostly about who is not in the room." },
  { id: "marigold", name: "Marigold", color: "#ffa63a", meaning: ["grief", "protective rage"], street: "Misread as 'sunny'. It is the colour of a hallway at a funeral.", note: "Blooms hardest when someone else is in danger." },
  { id: "laurel", name: "Laurel", color: "#8be28b", meaning: ["victory", "ambition"], street: "'Is your boss a Laurel?' — five signs, no evidence.", note: "Ambition is not a crime. In 2012 it is a tag." },
  { id: "poppy", name: "Poppy", color: "#ff5a4d", meaning: ["sleep", "peace", "death"], street: "Printed on pharma-adjacent wellness mugs. Nobody reads the second meaning.", note: "Peace and its cost, in one head." },
  { id: "sunflower", name: "Sunflower", color: "#ffd23f", meaning: ["loyalty", "seeking light"], street: "Hired for charm in hospitality, quietly.", note: "Turns toward people. This is not always comfortable for the people." },
  { id: "iris", name: "Iris", color: "#8f7bff", meaning: ["wisdom", "revelation"], street: "Premium-restaurant 'mood-enhancing' kitchen staff, off the books.", note: "Messenger flower. Delivers whether or not you asked." },
  { id: "lily", name: "Lily", color: "#fff1c9", meaning: ["purity", "rebirth", "stillness"], street: "'Elegant, calm, unbothered.' Not always.", note: "The first flower on file: Lily Thompson, 1985." },
  { id: "hyacinth", name: "Hyacinth", color: "#a06bf7", meaning: ["sorrow", "forgiveness", "play"], street: "Now mostly a logo.", note: "Emblem of the League. Purple hyacinth: please forgive me — said by the people with the lawyers." },
  { id: "thistle", name: "Thistle", color: "#d46bff", meaning: ["defiance", "retaliation", "endurance"], street: "'Why you shouldn't date a Thistle.' Eleven pages.", note: "Armoured, not hostile. Learn the difference." },
  { id: "windflower", name: "Windflower", color: "#7fe5ff", meaning: ["anticipation", "fragility"], street: "Barely appears in the media. Barely appears at all.", note: "Weather-flower. Reacts to rooms, not words." },
  { id: "orchid", name: "Orchid", color: "#ff7de0", meaning: ["refinement", "rare beauty"], street: "Luxury-spa favourite.", note: "Needs care. Gives devotion in return." },
  { id: "periwinkle", name: "Periwinkle", color: "#8a97ff", meaning: ["tender memory", "steadfast"], street: "Overlooked, and that is how it likes it.", note: "Remembers what you said in March." },
  { id: "cactus", name: "Cactus", color: "#6ee7b0", meaning: ["endurance", "warmth that lasts"], street: "'Prickly.' Wrong word.", note: "Blooms rarely; every bloom is a decision." },
];

export const flowerById = (id?: string) => FLOWERS.find((f) => f.id === id);
