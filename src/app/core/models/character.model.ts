export interface PowerStats {
  intelligence: number;
  strength: number;
  speed: number;
}

export interface CharacterLinks {
  wiki?: string;
}

export interface Character {
  id: string;
  name: string;
  aliases: string[];
  universe: 'DC' | 'Marvel' | 'Original' | string;
  affiliation: 'Hero' | 'Villain' | 'Neutral' | string;
  powerStats: PowerStats;
  powers: string[];
  weaknesses: string[];
  firstAppearance: number;
  rating: number;
  image: string;
  links?: CharacterLinks;
}
