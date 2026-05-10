export interface SectionMetric {
  text: string;
}

export interface SectionData {
  id: string;
  title: string;
  subtitle?: string;
  iconType: string; // Mapping string to Lucide icon
  interest: string;
  hook: string;
  improvement: string;
  score: number;
}
