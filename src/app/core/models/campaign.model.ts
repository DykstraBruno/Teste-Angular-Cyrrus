export interface Campaign {
  id: string;
  title: string;
  description: string;
  targetAudience: string; // texto livre descritivo, ex: "Crianças de 6 meses a 5 anos"
  minAgeMonths: number;
  maxAgeMonths: number;
  startDate: string; // ISO date
  endDate: string; // ISO date
  vaccineIds: string[];
  locations: string[]; // postos/locais de aplicação
}
