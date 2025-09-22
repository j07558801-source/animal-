
export interface AnimalData {
  commonName: string;
  scientificName: string;
  habitat: string;
  diet: string;
  lifespan: string;
  conservationStatus: string;
  funFacts: string[];
}

export interface IdentificationResult {
  animalName: string;
  confidence: number;
  details: AnimalData | null;
}

export type Page = 'home' | 'about';
