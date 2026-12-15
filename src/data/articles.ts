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
    publishedAt: "DEC 14, 2026 • 21:30 EST",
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
      "Uzbekistan is tracking $9 billion in fulfilled bilateral U.S. industrial, aviation, and tungsten-processing contracts under its three-year commercial program.",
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
    ],
  },
  {
    id: "uzbekistan-middle-powers-nakhchivan-rail-2026",
    slug: "uzbekistan-proposes-g20-middle-powers-platform-nakhchivan-rail-deal",
    headline:
      "Mirziyoyev Proposes G20 Middle-Powers Platform as Tashkent Eyes Nakhchivan Rail Link",
    subheadline:
      "Uzbekistan pitches joint development-bank financing at the Miami G20 after signing a railway modernization memorandum with Azerbaijan.",
    dateline: "MIAMI / TASHKENT / BAKU",
    regionSlug: "uzbekistan",
    regionLabel: "Uzbekistan",
    topicSlug: "middle-corridor",
    topicLabel: "Middle Corridor & Geopolitics",
    publishedAt: "DEC 14, 2026 • 20:10 EST",
    readTime: "3 MIN READ",
    imageUrl:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3c/Shavkat_Mirziyoyev_%282023-10-13%29.jpg/1200px-Shavkat_Mirziyoyev_%282023-10-13%29.jpg",
    imageCaption:
      "Uzbek President Shavkat Mirziyoyev called for structured G20 co-financing across Central Asia and the South Caucasus.",
    imageCredit: "Kremlin.ru (CC BY 4.0) / Wikimedia Commons",
    isBreaking: false,
    isLeadHero: false,
    keyFacts: [
      "Addressing the opening G20 plenary in Miami on Dec. 14, President Shavkat Mirziyoyev proposed a formal G20 partnership with emerging middle powers starting in Central Asia and the South Caucasus.",
      "Between 2021 and 2025, the Middle Corridor's share of Uzbekistan's freight traffic with the European Union more than doubled from 12% to 28%.",
      "On Dec. 13, Uzbekistan and Azerbaijan signed a memorandum in Miami to explore Uzbek investment in constructing and modernizing railway infrastructure in Nakhchivan.",
    ],
    globalSignal:
      "Middle-power states across Eurasia are demanding institutional co-investment mechanisms from G20 development banks rather than relying solely on bilateral sovereign loans.",
    regionalImpact:
      "Tashkent's direct interest in Nakhchivan rail upgrades confirms that Uzbekistan views the TRIPP–Nakhchivan corridor not as a diplomatic abstraction, but as an export artery for Uzbek industrial and mineral cargo heading to Europe.",
    body: [
      "Uzbek President Shavkat Mirziyoyev used Uzbekistan's first-ever G20 Leaders' Summit appearance in Miami on Monday to propose a standing G20 partnership with emerging middle powers, anchored initially by joint infrastructure and industrial projects across Central Asia and the South Caucasus.",
      "Speaking during the opening plenary session, Mirziyoyev urged G20 governments, private corporations, and multilateral development banks to pool capital behind cross-border connectivity, endorsing the American G20 presidency's focus on deregulation and physical trade infrastructure.",
      "The proposal follows concrete rail diplomacy on the summit sidelines. On December 13, Uzbekistan and Azerbaijan signed a bilateral memorandum exploring the participation of Uzbek companies and investors in building and modernizing railway lines in Azerbaijan's Nakhchivan exclave—the western anchor of the proposed TRIPP transit route through southern Armenia.",
      "The Bottom Line for Eurasia: With the Middle Corridor already carrying 28% of Uzbekistan's freight trade with the European Union—up from 12% in 2021—Tashkent is moving upstream to co-finance chokepoints outside its own borders. Securing development-bank backing for Nakhchivan rail and Caspian ferry expansion will determine whether that share can scale past 40% before 2030.",
    ],
    sources: [
      {
        outlet: "The Times of Central Asia",
        title: "Mirziyoyev Proposes G20 Partnership With Emerging Middle Powers",
        url: "https://timesca.com/mirziyoyev-proposes-g20-partnership-with-emerging-middle-powers/",
        regionBias: "Regional",
      },
      {
        outlet: "The Times of Central Asia",
        title: "Mirziyoyev Pursues Closer U.S. Ties Ahead of Uzbekistan's G20 Debut",
        url: "https://timesca.com/mirziyoyev-pursues-closer-u-s-ties-ahead-of-uzbekistans-g20-debut/",
        regionBias: "Regional",
      },
    ],
  },
  {
    id: "kazakhstan-tokayev-us-manufacturing-ai-2026",
    slug: "tokayev-pitches-us-manufacturing-ai-data-centers-kazakhstan-g20",
    headline:
      "Tokayev Pitches U.S. Manufacturing Hubs and Sovereign AI Data Centers in Miami",
    subheadline:
      "Kazakhstan's president courts American industrial capital and OpenAI infrastructure partnerships on the sidelines of the G20 Leaders' Summit.",
    dateline: "MIAMI / ASTANA",
    regionSlug: "kazakhstan",
    regionLabel: "Kazakhstan",
    topicSlug: "global-signal",
    topicLabel: "Global Signal",
    publishedAt: "DEC 14, 2026 • 18:20 EST",
    readTime: "3 MIN READ",
    imageUrl:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/6/66/Astana%2C_capital_of_Kazakhstan_01.jpg/1200px-Astana%2C_capital_of_Kazakhstan_01.jpg",
    imageCaption:
      "Astana is positioning domestic power capacity and tax incentives to attract U.S. data center and manufacturing operators.",
    imageCredit: "Ken and Nyetta (CC BY 2.0) / Wikimedia Commons",
    isBreaking: false,
    isLeadHero: false,
    keyFacts: [
      "President Kassym-Jomart Tokayev urged U.S. industrial firms at the Miami G20 to localize manufacturing in Kazakhstan to serve wider Eurasian markets.",
      "In bilateral talks with OpenAI CEO Sam Altman, Tokayev invited the company to become a strategic technology partner in developing sovereign data centers in Kazakhstan.",
      "Kazakhstan also backed a $50 million Silicon Valley venture fund aimed at scaling regional Central Asian technology startups.",
    ],
    globalSignal:
      "Hyperscale AI compute and localized mid-stream mineral processing are emerging as the primary commercial pillars of U.S. economic statecraft in Central Asia.",
    regionalImpact:
      "If Astana converts its OpenAI discussions and U.S. manufacturing pitches into binding power-purchase and industrial agreements, Kazakhstan will widen its lead as Central Asia's primary destination for Western tech and industrial capital.",
    body: [
      "Kazakh President Kassym-Jomart Tokayev used Monday's G20 plenary and bilateral business sessions in Miami to pitch Kazakhstan as an industrial manufacturing and artificial intelligence compute hub for American corporations expanding across Eurasia.",
      "Addressing G20 leaders, Tokayev argued that localization of U.S. manufacturing inside Kazakhstan offers American exporters tariff-advantaged access to Central Asian and broader Eurasian supply chains while supporting Astana's push to move beyond raw commodity extraction.",
      "On the technology front, Tokayev met with OpenAI co-founder and CEO Sam Altman to propose a strategic partnership for building large-scale data centers in Kazakhstan, pairing domestic energy generation with sovereign digital infrastructure initiatives led by Deputy Prime Minister Zhaslan Madiyev.",
      "The Bottom Line for Eurasia: Astana's pitch rests on abundant baseload power and regulatory speed, but executing hyperscale AI data centers and advanced manufacturing will test Kazakhstan's grid modernization timeline and ability to navigate U.S. export-control compliance on high-end semiconductors.",
    ],
    sources: [
      {
        outlet: "The Times of Central Asia",
        title: "At the G20, Tokayev Makes the Case for More American Manufacturing in Kazakhstan",
        url: "https://timesca.com/at-the-g20-tokayev-makes-the-case-for-more-american-manufacturing-in-kazakhstan/",
        regionBias: "Regional",
      },
      {
        outlet: "The Times of Central Asia",
        title: "Tokayev Meets Rubio and OpenAI's Sam Altman Ahead of Miami G20",
        url: "https://timesca.com/tokayev-meets-rubio-and-openais-sam-altman-ahead-of-miami-g20/",
        regionBias: "Regional",
      },
    ],
  },
  {
    id: "turkmenistan-agricultural-water-scarcity-2026",
    slug: "turkmenistan-expands-agricultural-research-amid-amudarya-water-scarcity",
    headline:
      "Turkmenistan Expands Drought-Resilient Crop Research as Water Scarcity Pressures Yields",
    subheadline:
      "Ashgabat accelerates agronomic R&D and irrigation efficiency programs to offset shrinking Amu Darya inflows and soil salinity.",
    dateline: "ASHGABAT",
    regionSlug: "turkmenistan",
    regionLabel: "Turkmenistan",
    topicSlug: "energy-minerals",
    topicLabel: "Energy, Water & Resources",
    publishedAt: "DEC 14, 2026 • 14:05 EST",
    readTime: "3 MIN READ",
    imageUrl:
      "https://upload.wikimedia.org/wikipedia/commons/thumb/3/34/Ashgabat_skyline.jpg/1200px-Ashgabat_skyline.jpg",
    imageCaption:
      "Ashgabat is prioritizing water-saving agronomy as Amu Darya river variability strains Central Asian irrigation basins.",
    imageCredit: "Wikimedia Commons (CC BY-SA 4.0)",
    isBreaking: false,
    isLeadHero: false,
    keyFacts: [
      "Turkmen authorities expanded state agricultural research mandates on Dec. 14 targeting salt-tolerant wheat and cotton varieties to curb crop losses.",
      "Upstream canal diversions and prolonged dry spells along the Amu Darya basin have tightened irrigation margins across Turkmenistan's agricultural provinces.",
      "Ashgabat is pairing domestic seed research with drip-irrigation pilots to reduce reliance on unlined Soviet-era distribution canals.",
    ],
    globalSignal:
      "Transboundary water stress across the Amu Darya basin is shifting from a seasonal environmental concern into a core macroeconomic and food-security risk across southern Central Asia.",
    regionalImpact:
      "As upstream water withdrawals grow—including Afghanistan's Qosh Tepa canal—Turkmenistan's ability to modernize irrigation efficiency will directly affect domestic food import bills and regional water-sharing negotiations with Uzbekistan.",
    body: [
      "Turkmenistan is expanding state-backed agricultural research programs to develop drought- and salinity-resistant crop varieties as persistent water scarcity and aging irrigation networks weigh on domestic farm output.",
      "According to regional reporting on Monday, state agronomic institutes in Ashgabat have been tasked with accelerating seed breeding for low-water wheat and cotton strains alongside soil-reclamation trials across irrigated provinces fed by the Karakum Canal.",
      "The push comes as lower river flows along the Amu Darya—compounded by evaporation losses in unlined canals and rising upstream demand—have squeezed water allocations for downstream agriculture.",
      "The Bottom Line for Eurasia: Seed genetics alone cannot offset structural water losses without capital-intensive canal lining and metering. How Ashgabat and Tashkent coordinate Amu Darya allocation rules over the next two planting cycles will be a decisive test of regional resource diplomacy.",
    ],
    sources: [
      {
        outlet: "The Times of Central Asia",
        title: "Turkmenistan Expands Agricultural Research Amid Water Scarcity and Crop Losses",
        url: "https://timesca.com/turkmenistan-expands-agricultural-research-amid-water-scarcity-and-crop-losses/",
        regionBias: "Regional",
      },
    ],
  },
];
