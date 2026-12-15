// src/data/articles.ts
export interface SourceCitation {
  outlet: string;
  title: string;
  url: string;
  regionBias: string;
}

export interface NewsArticle {
  id: string;
  slug: string;
  headline: string;
  subheadline?: string;
  dateline: string;
  regionSlug:
    | "kazakhstan"
    | "uzbekistan"
    | "kyrgyzstan"
    | "tajikistan"
    | "turkmenistan"
    | "eurasia-wide";
  regionLabel: string;
  topicSlug: "middle-corridor" | "global-signal" | "energy-minerals" | "diplomacy-security";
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
  sources: SourceCitation[];
}

export const REGIONAL_DESKS = [
  {
    slug: "kazakhstan",
    name: "Kazakhstan",
    capital: "ASTANA",
    focus: "Trans-Caspian corridor capacity, uranium & critical minerals, sovereign wealth allocations.",
  },
  {
    slug: "uzbekistan",
    name: "Uzbekistan",
    capital: "TASHKENT",
    focus: "Sovereign AI compute clusters, utility-scale solar, WTO accession & banking privatization.",
  },
  {
    slug: "kyrgyzstan",
    name: "Kyrgyzstan",
    capital: "BISHKEK",
    focus: "China–Kyrgyzstan–Uzbekistan railway construction, hydropower exports, cross-border transit.",
  },
  {
    slug: "tajikistan",
    name: "Tajikistan",
    capital: "DUSHANBE",
    focus: "Rogun hydropower grid synchronization, CASA-1000 power flows, Pamir border security.",
  },
  {
    slug: "turkmenistan",
    name: "Turkmenistan",
    capital: "ASHGABAT",
    focus: "Caspian gas swaps, Lapis Lazuli transit corridor, Turkmenbashi port throughput.",
  },
];

export const ARTICLES: NewsArticle[] = [
  {
    id: "g20-miami-central-asia-caucasus-2026",
    slug: "miami-g20-summit-central-asia-south-caucasus-tripp-middle-corridor",
    headline:
      "Washington Elevates Central Asia and South Caucasus at Miami G20 Ahead of Landmark Corridor Signing",
    subheadline:
      "Leaders of Kazakhstan, Uzbekistan, Azerbaijan, and Armenia join Trump in Miami to advance the TRIPP transit route and bilateral critical-mineral deals.",
    dateline: "MIAMI / ASTANA / TASHKENT",
    regionSlug: "eurasia-wide",
    regionLabel: "Eurasia & Middle Corridor",
    topicSlug: "middle-corridor",
    topicLabel: "Middle Corridor & Geopolitics",
    publishedAt: "DEC 14, 2026 • 15:45 EST",
    readTime: "4 MIN READ",
    imageUrl: "/g20.jpg",
    imageCaption:
      "Leaders convene during the 2026 G20 Summit in Miami as Washington elevates Eurasian transit and critical-mineral diplomacy.",
    imageCredit: "Official Summit Pool",
    isBreaking: true,
    isLeadHero: true,
    keyFacts: [
      "President Donald Trump invited Kazakhstan, Uzbekistan, Azerbaijan, and Armenia as special guests to the Dec. 14–15 G20 Leaders' Summit at Trump National Doral in Miami.",
      "A four-nation signing ceremony is scheduled for Tuesday, Dec. 15 at 9:00 a.m. ET to advance the Trump Route for International Peace and Prosperity (TRIPP) alongside the Middle Corridor.",
      "Kazakhstan became the 79th signatory to the U.S.-led Artemis Accords on Dec. 13 while President Kassym-Jomart Tokayev met Secretary of State Marco Rubio and OpenAI CEO Sam Altman.",
      "Uzbekistan is tracking $9 billion in bilateral U.S. industrial, aviation, and tungsten-processing contracts under its three-year commercial program.",
    ],
    globalSignal:
      "Washington is bypassing legacy multilateral orthodoxy to lock in bilateral critical-mineral supply chains, AI compute partnerships, and non-Russian East–West transit corridors directly with Eurasian capitals.",
    regionalImpact:
      "Linking the trans-Caspian Middle Corridor with the U.S.-backed TRIPP transit link through Armenia gives Kazakh and Uzbek exporters a second westward route to Türkiye and Europe alongside Georgia—reducing Moscow and Beijing's transit leverage while elevating Astana and Tashkent into tier-one diplomatic partners.",
    body: [
      "The United States has placed Central Asia and the South Caucasus at the center of its 2026 G20 presidency in Miami, extending rare summit invitations to Kazakh President Kassym-Jomart Tokayev, Uzbek President Shavkat Mirziyoyev, Azerbaijani President Ilham Aliyev, and Armenian Prime Minister Nikol Pashinyan.",
      "On Tuesday morning, December 15, President Donald Trump is scheduled to host the four leaders for a multilateral signing ceremony advancing a declaration on regional peace and prosperity tied to the Trump Route for International Peace and Prosperity (TRIPP)—a U.S.-backed transit venture through southern Armenia designed to integrate directly with the trans-Caspian Middle Corridor.",
      "For Kazakh and Uzbek exporters moving cargo across the Caspian Sea to Baku, connecting TRIPP to the Middle Corridor creates a second westward rail-and-road artery to Türkiye and European markets alongside existing transit through Georgia.",
      "Ahead of the main plenary sessions at Trump National Doral, delegations converted diplomatic access into commercial and technological agreements. Kazakhstan formally joined the Artemis Accords as its 79th signatory on Sunday, while Tokayev held bilateral meetings with Secretary of State Marco Rubio and OpenAI CEO Sam Altman to discuss data center partnerships. Uzbekistan highlighted $9 billion in bilateral commercial projects under its three-year program, including Boeing aircraft orders, U.S.-backed tungsten processing pilots, and joint critical-mineral exploration with Traxys and Glencore.",
      "The Bottom Line for Eurasia: Neither Astana nor Tashkent is trading Beijing or Moscow for Washington—days before joining the U.S. Artemis Accords in Miami, Kazakhstan ratified its permanent good-neighborliness treaty with China, contracted China Great Wall Industry Corporation to build and launch its KazSat-3R satellite, and signed a deep-space research memorandum with Roscosmos. Instead, Central Asian capitals are using Washington's renewed appetite for critical minerals, AI compute, and non-Russian transit to price their geopolitical neutrality higher. Turning Tuesday's TRIPP declaration into bankable freight volume will still hinge on solving Caspian port bottlenecks and rail-gauge interoperability, but for the first time since independence, Central Asia and the South Caucasus are negotiating East–West trade architecture at the G20 table rather than watching from the margins.",
    ],
    sources: [
      {
        outlet: "RFE/RL",
        title: "G20 Summit In Miami Offers Spotlight For South Caucasus, Central Asia",
        url: "https://www.rferl.org/a/us-g20-central-asia-south-caucasus-summit/33918618.html",
        regionBias: "International",
      },
      {
        outlet: "The Times of Central Asia",
        title: "Kazakhstan and Uzbekistan Pursue U.S. Deals at the Miami G20",
        url: "https://timesca.com/kazakhstan-and-uzbekistan-pursue-u-s-deals-at-the-miami-g20/",
        regionBias: "Regional",
      },
      {
        outlet: "The Times of Central Asia",
        title: "Kazakhstan Ratifies China-Central Asia Friendship Treaty as Miami G20 Begins",
        url: "https://timesca.com/kazakhstan-ratifies-china-central-asia-friendship-treaty-as-miami-g20-begins/",
        regionBias: "Regional",
      },
      {
        outlet: "NASA",
        title: "Kazakhstan Joins Artemis Accords as NASA Reaches Record Signing Year",
        url: "https://www.nasa.gov/news-release/kazakhstan-joins-artemis-accords-as-nasa-reaches-record-signing-year/",
        regionBias: "Official U.S.",
      },
      {
        outlet: "Azernews",
        title: "Baku turns G20 spotlight into $10bn-plus strategic business opportunities",
        url: "https://www.azernews.az/analysis/269120.html",
        regionBias: "South Caucasus",
      },
    ],
  },
];