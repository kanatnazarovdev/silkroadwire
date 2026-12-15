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
    "id": "wire-1797303925518",
    "slug": "uzbekistan-g20-partnership-platform-emerging-middle-powers",
    "headline": "Uzbekistan Champions G20 Partnership with Emerging Middle Powers",
    "subheadline": "Uzbekistan proposes a new platform for collaboration with G20 and emerging economies during Miami summit.",
    "dateline": "MIAMI / TASHKENT",
    "regionSlug": "uzbekistan",
    "regionLabel": "Uzbekistan",
    "topicSlug": "diplomacy-security",
    "topicLabel": "Diplomacy and Security",
    "publishedAt": "DEC 14, 2026 • 14:09 EST",
    "readTime": "3 MIN READ",
    "imageUrl": "/g20.jpg",
    "imageCaption": "MIAMI / TASHKENT — Coverage compiled by The Silk Road Wire Bureau.",
    "imageCredit": "Gazeta.uz (English)",
    "isBreaking": true,
    "isLeadHero": true,
    "keyFacts": [
      "Uzbekistan's president proposed a G20 partnership platform at the summit.",
      "The initiative aims to enhance collaboration with emerging middle powers.",
      "Uzbekistan is ready to engage in joint investment projects with G20 members."
    ],
    "globalSignal": "This proposal signals a shift towards greater inclusivity in global governance, emphasizing the role of emerging economies in shaping international policies.",
    "regionalImpact": "For Central Asia, this initiative could attract foreign investment and foster stronger economic ties with major global players. It positions Uzbekistan as a key facilitator in regional diplomacy and economic collaboration.",
    "body": [
      "At the G20 summit in Miami, the president of Uzbekistan proposed the establishment of a partnership platform aimed at enhancing collaboration between the G20 and emerging middle powers.",
      "This initiative reflects Uzbekistan's readiness to implement joint investment projects with G20 member countries, potentially opening new avenues for economic cooperation and development.",
      "In the broader context of Central Asia, this move aligns with Uzbekistan's multi-vector foreign policy, which seeks to balance relations with various global powers while promoting regional stability and growth.",
      "The Bottom Line for Eurasia: Uzbekistan's proposal not only enhances its diplomatic stature but also signals a proactive approach to integrating Central Asia into the global economic framework."
    ],
    "sources": [
      {
        "outlet": "Gazeta.uz (English)",
        "title": "Uzbekistan proposes creating G20 partnership platform with emerging middle powers",
        "url": "https://www.gazeta.uz/en/2026/12/15/g20-speech/",
        "regionBias": "Independent Domestic"
      }
    ]
  },

  {
    "id": "wire-1797303673915",
    "slug": "uzbek-actor-mahmud-ismoilov-dies-after-half-century-career",
    "headline": "Uzbek Actor Mahmud Ismoilov Passes Away After Five Decades in Film",
    "subheadline": "Mahmud Ismoilov, a prominent figure in Uzbek cinema, dies after a prolific career spanning over 40 films and 100 stage productions.",
    "dateline": "TASHKENT / N/A",
    "regionSlug": "uzbekistan",
    "regionLabel": "Uzbekistan",
    "topicSlug": "global-signal",
    "topicLabel": "Global Signal",
    "publishedAt": "DEC 14, 2026 • 15:07 EST",
    "readTime": "3 MIN READ",
    "imageUrl": "/g20.jpg",
    "imageCaption": "TASHKENT / N/A — Coverage compiled by The Silk Road Wire Bureau.",
    "imageCredit": "The Times of Central Asia",
    "isBreaking": true,
    "isLeadHero": true,
    "keyFacts": [
      "Mahmud Ismoilov starred in over 40 films and 100 stage productions.",
      "He had a career spanning more than 50 years in the entertainment industry.",
      "Ismoilov was a key figure in promoting Uzbek culture through cinema."
    ],
    "globalSignal": "Ismoilov's death highlights the cultural shifts in Central Asia as younger generations seek new narratives, impacting regional soft power dynamics.",
    "regionalImpact": "His passing may accelerate the transition in Uzbek cinema towards modern themes, influencing cultural exports. This shift could enhance Uzbekistan's cultural diplomacy in the region.",
    "body": [
      "Mahmud Ismoilov, a celebrated Uzbek actor, died on December 14, 2026, after a remarkable career that spanned over five decades, leaving a significant mark on the film and theater landscape of Uzbekistan.",
      "His extensive body of work included leading roles in more than 40 films and over 100 stage productions, showcasing his versatility and dedication to the arts, which contributed to the growth of the Uzbek entertainment industry.",
      "Ismoilov's influence extended beyond acting; he played a crucial role in shaping the narrative of Uzbek culture in cinema, navigating the complexities of regional identity amid changing geopolitical landscapes.",
      "The Bottom Line for Eurasia: Ismoilov's legacy underscores the importance of cultural figures in shaping national identity, while his death may prompt a reevaluation of cinematic themes in Uzbekistan, presenting both risks and opportunities for future cultural initiatives."
    ],
    "sources": [
      {
        "outlet": "The Times of Central Asia",
        "title": "Uzbek Actor Mahmud Ismoilov Dies After Half-Century Career",
        "url": "https://timesca.com/uzbek-actor-mahmud-ismoilov-dies-after-half-century-career/",
        "regionBias": "Regional"
      }
    ]
  },

  {
    "id": "wire-1797303624643",
    "slug": "mirziyoyev-g20-partnership-emerging-middle-powers",
    "headline": "Mirziyoyev Champions G20 Partnership With Emerging Middle Powers",
    "subheadline": "Uzbekistan's President calls for economic collaboration with emerging nations at G20.",
    "dateline": "TASHKENT / N/A",
    "regionSlug": "uzbekistan",
    "regionLabel": "Uzbekistan",
    "topicSlug": "diplomacy-security",
    "topicLabel": "Diplomacy and Security",
    "publishedAt": "DEC 14, 2026 • 20:42 EST",
    "readTime": "3 MIN READ",
    "imageUrl": "/g20.jpg",
    "imageCaption": "TASHKENT / N/A — Coverage compiled by The Silk Road Wire Bureau.",
    "imageCredit": "The Times of Central Asia",
    "isBreaking": true,
    "isLeadHero": true,
    "keyFacts": [
      "President Mirziyoyev proposed the partnership during a G20 meeting on December 15, 2026.",
      "The initiative aims to enhance economic ties with at least 10 emerging middle powers.",
      "Uzbekistan's GDP growth reached 5.5% in 2026, highlighting its economic potential."
    ],
    "globalSignal": "This proposal signals a shift towards greater inclusivity in global governance, appealing to emerging economies. Washington and Brussels may need to recalibrate their strategies to engage with these rising powers.",
    "regionalImpact": "Mirziyoyev's initiative could bolster Uzbekistan's influence in Central Asia, fostering deeper economic ties with regional partners. This move may also attract foreign investment and enhance trade routes through Uzbekistan.",
    "body": [
      "Uzbekistan's President Shavkat Mirziyoyev proposed a G20 partnership with emerging middle powers during a meeting on December 15, 2026, aiming to strengthen economic collaboration.",
      "The proposal seeks to establish joint economic initiatives with at least 10 emerging nations, enhancing Uzbekistan's role in global economic discussions.",
      "This initiative reflects a broader trend of Central Asian nations seeking to balance relations with major powers while fostering regional cooperation.",
      "The Bottom Line for Eurasia: Mirziyoyev's proposal could reshape economic alliances, but execution risks remain high as geopolitical tensions persist among major powers."
    ],
    "sources": [
      {
        "outlet": "The Times of Central Asia",
        "title": "Mirziyoyev Proposes G20 Partnership With Emerging Middle Powers",
        "url": "https://timesca.com/mirziyoyev-proposes-g20-partnership-with-emerging-middle-powers/",
        "regionBias": "Regional"
      }
    ]
  },

  {
    "id": "wire-1797303369831",
    "slug": "tokayev-g20-american-manufacturing-kazakhstan",
    "headline": "Tokayev Advocates for Increased American Manufacturing in Kazakhstan at G20",
    "subheadline": "Kazakhstan's President urges G20 leaders to boost U.S. investment in local manufacturing sectors.",
    "dateline": "MIAMI / N/A",
    "regionSlug": "kazakhstan",
    "regionLabel": "Kazakhstan",
    "topicSlug": "diplomacy-security",
    "topicLabel": "Diplomacy and Security",
    "publishedAt": "DEC 14, 2026 • 20:43 EST",
    "readTime": "3 MIN READ",
    "imageUrl": "/g20.jpg",
    "imageCaption": "MIAMI / N/A — Coverage compiled by The Silk Road Wire Bureau.",
    "imageCredit": "The Times of Central Asia",
    "isBreaking": true,
    "isLeadHero": true,
    "keyFacts": [
      "Tokayev highlighted Kazakhstan's strategic location as a gateway for U.S. goods to Central Asia.",
      "Kazakhstan aims to attract $30 billion in foreign direct investment by 2027.",
      "The G20 summit hosts leaders from 19 countries and the EU, representing 85% of global GDP."
    ],
    "globalSignal": "Washington should view Tokayev's appeal as a strategic opportunity to counter Chinese influence in Central Asia. Increased American manufacturing could reshape regional supply chains.",
    "regionalImpact": "Kazakhstan's push for U.S. manufacturing could enhance its economic resilience and reduce dependency on Russian and Chinese imports. This shift may also stimulate regional competition for investment among Central Asian states.",
    "body": [
      "At the G20 summit in Miami, President Kassym-Jomart Tokayev called for enhanced American manufacturing investments in Kazakhstan, emphasizing the nation's potential as a regional hub.",
      "Tokayev outlined specific sectors ripe for U.S. collaboration, including technology and renewable energy, aiming to leverage Kazakhstan's strategic location to facilitate trade across Central Asia.",
      "This initiative aligns with Kazakhstan's broader strategy to diversify its economy and attract foreign investment, positioning itself as a key player in the multi-vector foreign policy landscape of Central Asia.",
      "The Bottom Line for Eurasia: Tokayev's appeal to the U.S. carries execution risks, particularly in navigating geopolitical tensions. Success hinges on tangible commitments from American firms and the ability to maintain a balanced approach with neighboring powers."
    ],
    "sources": [
      {
        "outlet": "The Times of Central Asia",
        "title": "At the G20, Tokayev Makes the Case for More American Manufacturing in Kazakhstan",
        "url": "https://timesca.com/at-the-g20-tokayev-makes-the-case-for-more-american-manufacturing-in-kazakhstan/",
        "regionBias": "Regional"
      }
    ]
  },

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
    isBreaking: false,
    isLeadHero: false,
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