

export interface Country{
  capital: string;
  cca2: string;
  flag: string;
  flagSvg: string;
  name: string;
  population: number;
  region: string;
  subRegion: string;
}

export type Region =
  | 'Africa'
  | 'Americas'
  | 'Asia'
  | 'Europe'
  | 'Oceania'
  | 'Antarctic';
