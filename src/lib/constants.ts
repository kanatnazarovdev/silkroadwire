export interface NewsSource {
  outlet: string;
  title: string;
  url: string;
  regionBias: string;
}

export interface NewsArticle {
  id: string;
  slug: string;
  headline: string;
  subheadline: string;
  dateline: string;
  regionSlug: string;
  regionLabel: string;
  topicSlug: string;
  topicLabel: string;
  publishedAt: string;
  readTime: string;
  imageUrl?: string;
  imageCaption?: string;
  imageCredit?: string;
  isBreaking?: boolean;
  isLeadHero?: boolean;
  keyFacts: string[];
  globalSignal: string;
  regionalImpact: string;
  body: string[];
  sources: NewsSource[];
}

export const REGIONAL_DESKS = [
  { slug: "kazakhstan", name: "Kazakhstan", capital: "Astana", focus: "Middle Corridor rail, uranium, oil & gas, sovereign wealth" },
  { slug: "uzbekistan", name: "Uzbekistan", capital: "Tashkent", focus: "Industrial privatization, copper/gold, regional diplomacy" },
  { slug: "kyrgyzstan", name: "Kyrgyzstan", capital: "Bishkek", focus: "China-Kyrgyzstan-Uzbekistan railway, hydropower, cross-border trade" },
  { slug: "tajikistan", name: "Tajikistan", capital: "Dushanbe", focus: "Rogun hydro grid, Afghan border security, remittance flows" },
  { slug: "turkmenistan", name: "Turkmenistan", capital: "Ashgabat", focus: "Caspian gas swaps, TAPI pipeline, neutrality diplomacy" },
];
