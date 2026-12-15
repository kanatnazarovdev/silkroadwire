// src/data/dispatches.ts
export interface SourceCitation {
  outlet: string;
  title: string;
  url: string;
  regionBias: string;
}

export interface WireDispatch {
  id: string;
  slug: string;
  headline: string;
  dateline: string;
  regionSlug: "kazakhstan" | "uzbekistan" | "kyrgyzstan" | "tajikistan" | "turkmenistan" | "eurasia-wide";
  regionLabel: string;
  topicSlug: "middle-corridor" | "global-signal" | "energy-minerals" | "diplomacy-security";
  topicLabel: string;
  sourceCount: number;
  publishedAt: string;
  readTime: string;
  imageUrl?: string;
  imageCaption?: string;
  isBreaking?: boolean;
  isLeadHero?: boolean;
  keyFacts: string[];
  globalSignal: string;
  soWhat: string;
  body: string[];
  sources: SourceCitation[];
}

export const CORRIDOR_METRICS = [
  { label: "TITR CONTAINER VOLUME (YOY)", value: "+38.4%", trend: "UP" },
  { label: "AKTAU–BAKU DWELL TIME", value: "17.5 HRS", trend: "DOWN" },
  { label: "KAZATOMPROM U3O8 SPOT", value: "$84.50/LB", trend: "UP" },
  { label: "TASHKENT SOVEREIGN SOLAR", value: "3.8 GW", trend: "UP" },
  { label: "CKU RAIL TUNNELING", value: "64% DONE", trend: "UP" },
];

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

export const DISPATCHES: WireDispatch[] = [
  {
    id: "1",
    slug: "trans-caspian-corridor-cargo-volumes-surge-2026",
    headline:
      "Trans-Caspian Middle Corridor Cargo Volumes Surge 38% as European Shippers Bypass Northern Routes",
    dateline: "ASTANA / BRUSSELS",
    regionSlug: "kazakhstan",
    regionLabel: "Kazakhstan",
    topicSlug: "middle-corridor",
    topicLabel: "Middle Corridor & Trade",
    sourceCount: 4,
    publishedAt: "DEC 14, 2026 • 08:30 EST",
    readTime: "4 MIN READ",
    imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQNQvSvU2af6rFRtJ47HR_fBDc6lMyLP0bQtTPcVZ5Tjw&s=10",
    imageCaption: "Container freight staging along the Caspian littoral corridor. (Photo: Wire Archive)",
    isBreaking: true,
    isLeadHero: true,
    keyFacts: [
      "Container transit across the Aktau–Baku–Poti rail-sea corridor rose 38% year-over-year in Q4 2026.",
      "Unified digital customs manifests cut port-to-rail dwell times between Kazakhstan and Azerbaijan to under 18 hours.",
      "European logistics operators and development lenders committed $1.4B in new Caspian feeder vessels and terminal cranes.",
    ],
    globalSignal:
      "European industrial supply chains are permanently pricing geopolitical risk into northern Eurasian rail corridors, locking in multi-year freight capacity across the Caspian littoral.",
    soWhat:
      "Central Asia is shifting from a landlocked buffer zone into a primary East–West transit artery. Sustained European capital inflows into Caspian port bottlenecks reduce Moscow's transit leverage while creating immediate infrastructure and logistics demand across Kazakhstan and Uzbekistan.",
    body: [
      "Freight volumes along the Trans-Caspian International Transport Route (TITR)—widely tracked as the Middle Corridor—recorded a 38% year-over-year expansion in the fourth quarter of 2026, driven by containerized electronics, automotive components, and critical mineral shipments moving between western China and European Union ports.",
      "Operational data released by state rail authorities in Astana and Baku indicates that unified digital customs manifests introduced earlier this year reduced average port-to-rail transfer delays at Aktau and Kuryk from four days to under 18 hours.",
      "European development lenders and private freight forwarders have committed $1.4 billion toward feeder vessels, terminal cranes, and gauge-interchange yards to eliminate remaining Caspian sea-crossing bottlenecks ahead of peak 2027 shipping schedules.",
    ],
    sources: [
      { outlet: "Kazinform", title: "TITR Q4 Container Throughput Report", url: "https://www.inform.kz", regionBias: "State Wire" },
      { outlet: "Reuters", title: "European Freight Operators Expand Caspian Rail Allocations", url: "https://www.reuters.com", regionBias: "International" },
      { outlet: "Trend News Agency", title: "Baku–Aktau Digital Customs Integration Metrics", url: "https://en.trend.az", regionBias: "Regional" },
    ],
  },
  {
    id: "2",
    slug: "uzbekistan-sovereign-ai-data-center-tashkent",
    headline:
      "Uzbekistan Breaks Ground on 120MW Sovereign AI Compute Cluster Backed by Gulf Energy Capital",
    dateline: "TASHKENT / ABU DHABI",
    regionSlug: "uzbekistan",
    regionLabel: "Uzbekistan",
    topicSlug: "global-signal",
    topicLabel: "Global Signal",
    sourceCount: 3,
    publishedAt: "DEC 14, 2026 • 07:15 EST",
    readTime: "3 MIN READ",
    imageUrl: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1000&q=80",
    imageCaption: "High-density server infrastructure designed for regional solar-backed compute.",
    keyFacts: [
      "Joint venture pairs Uzbek utility-scale solar generation with hyperscale GPU infrastructure outside Tashkent.",
      "Phase one delivers 45MW of dedicated regional cloud and AI inference capacity by Q3 2027.",
    ],
    globalSignal:
      "Hyperscale compute expansion is migrating toward jurisdictions with abundant land, solar baseload power agreements, and bilateral sovereign backing.",
    soWhat:
      "Gulf sovereign funds are monetizing cheap Central Asian solar generation to power regional AI compute, positioning Tashkent as the primary digital infrastructure hub between the Middle East and Eurasia.",
    body: [
      "Construction began this week on a 120-megawatt sovereign AI and cloud data center campus outside Tashkent, backed by a co-investment consortium pairing Uzbekistan's Ministry of Digital Technologies with Emirati renewable energy and infrastructure funds.",
      "The facility is engineered to draw directly from adjacent utility-scale solar arrays built over the past 24 months, insulated from urban grid peaks via dedicated battery storage banks.",
    ],
    sources: [
      { outlet: "Gazeta.uz", title: "Tashkent Sovereign Compute Campus Groundbreaking", url: "https://www.gazeta.uz", regionBias: "Independent Domestic" },
      { outlet: "Bloomberg", title: "Gulf Sovereign Funds Target Central Asian Power-to-Compute Projects", url: "https://www.bloomberg.com", regionBias: "Financial" },
    ],
  },
  {
    id: "3",
    slug: "kyrgyzstan-china-uzbekistan-railway-tunnel-milestone",
    headline:
      "China–Kyrgyzstan–Uzbekistan Railway Clears Key Fergana Mountain Tunneling Phase Ahead of Schedule",
    dateline: "BISHKEK / KASHGAR",
    regionSlug: "kyrgyzstan",
    regionLabel: "Kyrgyzstan",
    topicSlug: "middle-corridor",
    topicLabel: "Middle Corridor & Trade",
    sourceCount: 5,
    publishedAt: "DEC 14, 2026 • 06:00 EST",
    readTime: "3 MIN READ",
    imageUrl: "https://images.unsplash.com/photo-1474487548417-781cb71495f3?auto=format&fit=crop&w=1000&q=80",
    imageCaption: "Heavy freight rail alignment across high-altitude mountain corridors.",
    keyFacts: [
      "Trilateral engineering consortium completed primary geological boring along the Torugart–Jalal-Abad alignment.",
      "New rail link trims overland freight transit between western China and the Fergana Valley by seven days.",
    ],
    globalSignal:
      "Southern Eurasian rail redundancy reduces over-reliance on northern Kazakh border crossings at Dostyk and Khorgos.",
    soWhat:
      "Once operational, the CKU railway permanently alters southern Central Asian trade geography, turning Kyrgyzstan from a transit dead-end into a critical overland freight chokepoint.",
    body: [
      "Trilateral engineering teams overseeing the China–Kyrgyzstan–Uzbekistan (CKU) railway confirmed the completion of primary tunnel boring across the Fergana Range corridor, keeping track-laying schedules on target.",
      "Upon commissioning, the line will connect Kashgar directly to Andijan via southern Kyrgyzstan, shaving up to 900 kilometers and seven transit days off existing routes.",
    ],
    sources: [
      { outlet: "24.kg", title: "CKU Railway Mountain Tunneling Progress Update", url: "https://24.kg", regionBias: "Domestic" },
      { outlet: "Xinhua", title: "Trilateral Rail Consortium Confirms Tunnel Breakthrough", url: "https://english.news.cn", regionBias: "State Wire" },
    ],
  },
  {
    id: "4",
    slug: "tajikistan-rogun-hydropower-regional-grid-export",
    headline:
      "Dushanbe Finalizes Winter Electricity Export Protocol with Tashkent and Almaty Under CASA-1000 Framework",
    dateline: "DUSHANBE / TASHKENT",
    regionSlug: "tajikistan",
    regionLabel: "Tajikistan",
    topicSlug: "energy-minerals",
    topicLabel: "Energy & Critical Minerals",
    sourceCount: 3,
    publishedAt: "DEC 13, 2026 • 18:40 EST",
    readTime: "3 MIN READ",
    keyFacts: [
      "Cross-border high-voltage synchronization stabilizes winter grid deficits across southern Uzbekistan.",
      "Water-for-energy swap agreements reduce seasonal agricultural irrigation friction in the Syr Darya basin.",
    ],
    globalSignal:
      "Upstream hydropower balancing is becoming essential to stabilize downstream solar-heavy grids across Central Asia.",
    soWhat:
      "Regional water and power interdependence is forcing pragmatic bilateral grid integration across Central Asia after decades of post-Soviet fragmentation.",
    body: [
      "Energy ministries in Tajikistan, Uzbekistan, and Kazakhstan signed a seasonal grid-balancing and power-swap protocol designed to offset peak winter heating demand while preserving spring reservoir levels for downstream agriculture.",
    ],
    sources: [
      { outlet: "Asia-Plus", title: "Dushanbe Signs Trilateral Winter Grid Synchronization Deal", url: "https://asiaplustj.info", regionBias: "Independent Domestic" },
      { outlet: "Eurasianet", title: "Central Asia's Quiet Power Grid Reintegration", url: "https://eurasianet.org", regionBias: "Regional Analysis" },
    ],
  },
  {
    id: "5",
    slug: "turkmenistan-caspian-gas-swap-azerbaijan-turkey",
    headline:
      "Ashgabat and Baku Expand Caspian Gas Swap Volumes Toward Turkish and Southeastern European Grids",
    dateline: "ASHGABAT / BAKU",
    regionSlug: "turkmenistan",
    regionLabel: "Turkmenistan",
    topicSlug: "energy-minerals",
    topicLabel: "Energy & Critical Minerals",
    sourceCount: 3,
    publishedAt: "DEC 13, 2026 • 14:10 EST",
    readTime: "4 MIN READ",
    keyFacts: [
      "Trilateral swap mechanism routes up to 3.5 bcm annually without requiring immediate deep-water pipeline construction.",
      "Turkmenbashi port upgrades expand petrochemical and polymer container handling across the Caspian.",
    ],
    globalSignal:
      "Southeastern European gas buyers continue diversifying non-Russian supply molecules through Southern Gas Corridor interconnects.",
    soWhat:
      "Incremental swap agreements give Turkmenistan commercial westward export optionality while bypassing long-stalled Trans-Caspian pipeline financing hurdles.",
    body: [
      "Energy officials in Ashgabat and Baku finalized an expanded natural gas swap quota allowing Turkmen gas molecules to offset regional consumption while freeing equivalent Azerbaijani volumes for westbound transit through TANAP.",
    ],
    sources: [
      { outlet: "Trend News Agency", title: "Caspian Gas Swap Quota Expansion Signed", url: "https://en.trend.az", regionBias: "Regional" },
      { outlet: "S&P Global", title: "Southern Gas Corridor Throughput Reaches Record Winter Utilization", url: "https://www.spglobal.com", regionBias: "Commodities" },
    ],
  },
  {
    id: "6",
    slug: "kazakhstan-rare-earth-processing-joint-venture-eu",
    headline:
      "Astana Signs Rare Earth Separation & Gallium Refining Pact with European Industrial Consortium",
    dateline: "UST-KAMENOGORSK / BERLIN",
    regionSlug: "kazakhstan",
    regionLabel: "Kazakhstan",
    topicSlug: "energy-minerals",
    topicLabel: "Energy & Critical Minerals",
    sourceCount: 4,
    publishedAt: "DEC 13, 2026 • 11:05 EST",
    readTime: "4 MIN READ",
    keyFacts: [
      "Facility in eastern Kazakhstan will process battery-grade lithium, beryllium, and gallium feedstocks.",
      "Offtake agreements guarantee 10-year supply commitments to European semiconductor and EV manufacturers.",
    ],
    globalSignal:
      "Western industrial policy is actively funding midstream mineral processing outside East Asia to de-risk semiconductor and defense supply chains.",
    soWhat:
      "Kazakhstan is moving up the critical minerals value chain from raw ore extraction to domestic midstream refining, capturing higher export margins and Western diplomatic backing.",
    body: [
      "Kazakh industrial holding companies and a consortium of German and French materials manufacturers formalized a joint venture in Ust-Kamenogorsk to refine high-purity rare earth elements and gallium byproducts from existing metallurgical operations.",
    ],
    sources: [
      { outlet: "Vlast.kz", title: "Ust-Kamenogorsk Rare Earth Facility Joint Venture Details", url: "https://vlast.kz", regionBias: "Independent Domestic" },
      { outlet: "Financial Times", title: "EU Critical Raw Materials Push Targets Kazakh Processing Capacity", url: "https://www.ft.com", regionBias: "International" },
    ],
  },
  {
    id: "7",
    slug: "central-asia-gulf-visa-free-aviation-corridor",
    headline:
      "Direct Air Frequencies Between Central Asian Capitals and Gulf Hubs Jump 45% Ahead of 2027 Schedule",
    dateline: "ALMATY / DOHA",
    regionSlug: "eurasia-wide",
    regionLabel: "Eurasia & Middle Corridor",
    topicSlug: "diplomacy-security",
    topicLabel: "Diplomacy & Connectivity",
    sourceCount: 3,
    publishedAt: "DEC 12, 2026 • 16:20 EST",
    readTime: "3 MIN READ",
    keyFacts: [
      "New widebody frequencies link Almaty, Tashkent, and Bishkek directly with Doha, Riyadh, and Abu Dhabi.",
      "Bilateral visa-waiver regimes now cover business and transit travelers across all five Central Asian states and GCC members.",
    ],
    globalSignal:
      "Gulf aviation hubs are replacing Moscow and Istanbul as primary long-haul transit gateways connecting Central Asia to global capital markets.",
    soWhat:
      "Seamless air connectivity and visa-free mobility are accelerating Gulf sovereign deal-making, logistics partnerships, and capital flows across Central Asia.",
    body: [
      "Civil aviation authorities across Kazakhstan, Uzbekistan, and Kyrgyzstan approved expanded winter and spring flight slots for Gulf carriers alongside new frequencies from Air Astana and Uzbekistan Airways.",
    ],
    sources: [
      { outlet: "Kursiv Media", title: "Central Asia–GCC Aviation Capacity Expansion Report", url: "https://kz.kursiv.media", regionBias: "Business" },
      { outlet: "Arabian Business", title: "GCC Carriers Expand Central Asian Route Networks", url: "https://www.arabianbusiness.com", regionBias: "Regional" },
    ],
  },
];