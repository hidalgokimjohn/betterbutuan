/**
 * Official demographic, education, economic, poverty, and civic statistics for
 * Butuan City (Highly Urbanized City, Caraga Region XIII).
 *
 * All figures are sourced exclusively from official Philippine government agencies:
 * - Philippine Statistics Authority (PSA):
 *   • 2024 Census of Population (POPCEN, July 1, 2024)
 *   • 2020 Census of Population and Housing (CPH, May 1, 2020; Household n = 370,910; Institutional = 2,000; Total = 372,910)
 *   • 2024 Provincial Product Accounts (PPA — Constant 2018 Prices)
 *   • 2021 & 2023 Official City/Municipal Poverty Statistics
 * - City Government of Butuan / DepEd Schools Division of Butuan City:
 *   • Butuan City Ecological Profile & Ecological Statistical Yearbook (SY 2024–2025)
 * - Commission on Higher Education (CHED) Caraga Regional Office:
 *   • CHED-Caraga Statistical Bulletins (AY 2023–2024 & AY 2025–2026)
 * - Department of Trade and Industry (DTI):
 *   • Cities and Municipalities Competitiveness Index (CMCI, 2022–2024, HUC Category)
 * - Commission on Elections (COMELEC):
 *   • May 12, 2025 NLE Project of Precincts & 273/273 Precinct Election Returns
 */

export interface SexDistributionItem {
  label: 'Male' | 'Female';
  count: number;
  percent: number;
}

export interface BroadAgeGroup {
  id: 'children' | 'working' | 'seniors';
  label: string;
  range: string;
  count: number;
  percent: number;
  note: string;
}

export interface AgeBracket {
  bracket: string;
  stage: string;
  male: number;
  female: number;
  total: number;
  percent: number;
  /** Males per 100 females in this cohort */
  sexRatio: number;
}

export interface StudentLevelStat {
  id: 'preschool' | 'elementary' | 'jhs' | 'shs' | 'college';
  level: string;
  shortLabel: string;
  gradesOrScope: string;
  /** Number of grade/year levels covered by this tier (for per-grade normalization) */
  gradeSpanYears: number;
  publicCount: number;
  privateCount: number;
  total: number;
  /** Average enrollees per grade/year level = Math.round(total / gradeSpanYears) */
  avgPerGrade: number;
  publicSharePct: number;
  privateSharePct: number;
  schoolYear: string;
  source: string;
}

export interface EconomicSectorShare {
  id: 'services' | 'industry' | 'aff';
  name: string;
  sharePct: number;
  color: string;
  drivers: string;
}

export interface PovertyComparisonItem {
  id: string;
  label: string;
  unit: 'families' | 'residents';
  pct2021: number;
  pct2023: number;
  changePts: number;
  count2021: number;
  count2023: number;
  liftedCount: number;
}

export interface CivicScorecardItem {
  id: string;
  indicator: string;
  value: string;
  trend: string;
  meaning: string;
  source: string;
  linkTo?: string;
}

export interface DataStoryItem {
  id: string;
  kicker: string;
  headline: string;
  body: string;
  stat: string;
  statLabel: string;
}

export const butuanDemographics = {
  /** Population & Intercensal Growth (PSA) */
  population2015: 337063,
  population2020Total: 372910,
  population2020Household: 370910,
  population2020Institutional: 2000,
  population2024: 385530,
  growth2020To2024CumulativePct: 3.38,
  /** Annual Population Growth Rate (CAGR, May 2020 -> July 2024) */
  apgr2020To2024Pct: 0.8,
  /** Annual Population Growth Rate (Aug 2015 -> May 2020) */
  apgr2015To2020Pct: 2.15,
  medianAge2020: 24,

  /** Households & Literacy (PSA 2020 CPH / Butuan EP) */
  households2020: 89408,
  avgHouseholdSize2020: 4.15,
  avgHouseholdSize2015: 4.4,
  avgHouseholdSize2010: 4.7,
  literacyRatePct: 99.4,
  literacyFemalePct: 99.45,
  literacyMalePct: 99.28,

  /** Elections & Civic Participation (COMELEC May 12, 2025 NLE) */
  registeredVoters2025: 220694,
  actualVoters2025: 180745,
  voterTurnout2025Pct: 81.9,
  clusteredPrecincts2025: 273,

  /** Age Dependency Ratios (per 100 working-age residents 15–64, PSA 2020 CPH) */
  dependencyRatioTotal: 55.8,
  dependencyRatioYoung: 47.3,
  dependencyRatioOld: 8.4,

  /** Male vs. Female — PSA 2020 CPH Household Population (n = 370,910) */
  sexRatioMalesPer100Females: 102.8,
  sexDistribution: [
    { label: 'Male', count: 188004, percent: 50.69 },
    { label: 'Female', count: 182906, percent: 49.31 },
  ] as SexDistributionItem[],

  /** Broad Age Groups — PSA 2020 CPH Household Population (Exact Sum: 370,910) */
  broadAgeGroups: [
    {
      id: 'children',
      label: 'Children',
      range: '0–14 yrs',
      count: 112702,
      percent: 30.39,
      note: '47.3 young dependents per 100 working-age residents',
    },
    {
      id: 'working',
      label: 'Youth & Working-Age',
      range: '15–64 yrs',
      count: 238135,
      percent: 64.2,
      note: 'Nearly 2 in 3 residents — strong demographic dividend',
    },
    {
      id: 'seniors',
      label: 'Older Persons',
      range: '65+ yrs',
      count: 20073,
      percent: 5.41,
      note: '8.4 older dependents per 100 working-age residents',
    },
  ] as BroadAgeGroup[],

  /** Verified Youth & Senior Aggregates from PSA 2020 CPH 10-Year Brackets */
  under30Count: 215855,
  under30Pct: 58.2,
  /** Exact sum: 20,231 (60–69) + 8,693 (70–79) + 3,093 (80+) = 32,017 */
  age60PlusCount: 32017,
  age60PlusPct: 8.63,

  /** 10-Year Age Brackets by Sex — PSA 2020 CPH Household Population (Exact Sum: 370,910) */
  ageBrackets: [
    { bracket: '0–9', stage: 'Early Childhood', male: 38194, female: 35364, total: 73558, percent: 19.83, sexRatio: 108.0 },
    { bracket: '10–19', stage: 'Youth & School-Age', male: 39338, female: 37509, total: 76847, percent: 20.72, sexRatio: 104.9 },
    { bracket: '20–29', stage: 'Young Adults', male: 33194, female: 32256, total: 65450, percent: 17.65, sexRatio: 102.9 },
    { bracket: '30–39', stage: 'Prime Working', male: 26067, female: 24643, total: 50710, percent: 13.67, sexRatio: 105.8 },
    { bracket: '40–49', stage: 'Mid-Career Adults', male: 20535, female: 19509, total: 40044, percent: 10.8, sexRatio: 105.3 },
    { bracket: '50–59', stage: 'Mature Adults', male: 16101, female: 16183, total: 32284, percent: 8.7, sexRatio: 99.5 },
    { bracket: '60–69', stage: 'Early Seniors', male: 9692, female: 10539, total: 20231, percent: 5.45, sexRatio: 92.0 },
    { bracket: '70–79', stage: 'Seniors', male: 3740, female: 4953, total: 8693, percent: 2.34, sexRatio: 75.5 },
    { bracket: '80+', stage: 'Elderly', male: 1143, female: 1950, total: 3093, percent: 0.83, sexRatio: 58.6 },
  ] as AgeBracket[],

  /** Student Enrollment — Pre-School / Kindergarten to College */
  studentsByLevel: [
    {
      id: 'preschool',
      level: 'Pre-School / Kindergarten',
      shortLabel: 'Pre-School',
      gradesOrScope: '1 grade level (Kindergarten)',
      gradeSpanYears: 1,
      publicCount: 5296,
      privateCount: 767,
      total: 6063,
      avgPerGrade: 6063,
      publicSharePct: 87.3,
      privateSharePct: 12.7,
      schoolYear: 'SY 2024–2025',
      source: 'DepEd SDO Butuan / Butuan City Ecological Profile',
    },
    {
      id: 'elementary',
      level: 'Elementary',
      shortLabel: 'Elementary',
      gradesOrScope: '6 grade levels (Grades 1–6)',
      gradeSpanYears: 6,
      publicCount: 43305,
      privateCount: 3600,
      total: 46905,
      avgPerGrade: 7818,
      publicSharePct: 92.3,
      privateSharePct: 7.7,
      schoolYear: 'SY 2024–2025',
      source: 'DepEd SDO Butuan / Butuan City Ecological Profile',
    },
    {
      id: 'jhs',
      level: 'Junior High School',
      shortLabel: 'Junior High',
      gradesOrScope: '4 grade levels (Grades 7–10)',
      gradeSpanYears: 4,
      publicCount: 26731,
      privateCount: 3110,
      total: 29841,
      avgPerGrade: 7460,
      publicSharePct: 89.6,
      privateSharePct: 10.4,
      schoolYear: 'SY 2024–2025',
      source: 'DepEd SDO Butuan / Butuan City Ecological Profile',
    },
    {
      id: 'shs',
      level: 'Senior High School',
      shortLabel: 'Senior High',
      gradesOrScope: '2 grade levels (Grades 11–12)',
      gradeSpanYears: 2,
      publicCount: 11644,
      privateCount: 3553,
      total: 15197,
      avgPerGrade: 7599,
      publicSharePct: 76.6,
      privateSharePct: 23.4,
      schoolYear: 'SY 2024–2025',
      source: 'DepEd SDO Butuan / Butuan City Ecological Profile',
    },
    {
      id: 'college',
      level: 'College / Baccalaureate',
      shortLabel: 'College',
      gradesOrScope: '~4 year levels (CSU-Main & Private HEIs)',
      gradeSpanYears: 4,
      publicCount: 11656,
      privateCount: 18615,
      total: 30271,
      avgPerGrade: 7568,
      publicSharePct: 38.5,
      privateSharePct: 61.5,
      schoolYear: 'AY 2025–2026',
      source: 'CHED Caraga Statistical Bulletin',
    },
  ] as StudentLevelStat[],

  /** Education Totals & Statistical Context */
  basicEducationTotal: 98006,
  basicEducationPublic: 86976,
  basicEducationPrivate: 11030,
  collegeTotal: 30271,
  combinedStudentsTotal: 128277,
  combinedStudentsPublic: 98632,
  combinedStudentsPrivate: 29645,
  educationMethodologyNote:
    'Basic education figures (SY 2024–2025) and baccalaureate college figures (AY 2025–2026) come from adjacent academic years. Because each tier spans a different number of grades (1 to 6 years), per-grade averages give an apples-to-apples view. Senior High and College totals also include regional students commuting or relocating into Butuan from neighboring Caraga towns.',
  tertiaryGenderNote:
    'In CHED Caraga AY 2023–2024, women made up 55.1% (15,632) and men 44.9% (12,721) of Butuan’s 28,353 tertiary enrollees, before baccalaureate enrollment rose to 30,271 in AY 2025–2026.',

  /** Economy — PSA 2024 Provincial Product Accounts (Constant 2018 Prices) */
  economy: {
    gdp2024Billions: 66.46,
    gdpGrowth2024Pct: 8.7,
    gdpGrowth2023Pct: 6.6,
    caragaGrdp2024Billions: 362.77,
    caragaGrowth2024Pct: 6.9,
    shareOfCaragaPct: 18.3,
    impliedPerCapita2024Php: 172386,
    sectors: [
      {
        id: 'services',
        name: 'Services',
        sharePct: 74.0,
        color: '#0a44bd',
        drivers: 'Wholesale/retail trade, financial & insurance, transport, education & regional public offices',
      },
      {
        id: 'industry',
        name: 'Industry',
        sharePct: 23.7,
        color: '#0284c7',
        drivers: 'Construction, utilities, water/power infrastructure & local manufacturing',
      },
      {
        id: 'aff',
        name: 'Agriculture, Forestry & Fishing',
        sharePct: 2.4,
        color: '#15803d',
        drivers: 'Rice, coconut, banana, aquaculture & upland farming across rural barangays',
      },
    ] as EconomicSectorShare[],
    roundingNote:
      'PSA 2024 PPA sector shares sum to 100.1% due to standard 1-decimal rounding. GDP is reported at constant 2018 prices.',
  },

  /** Poverty & Living Standards — PSA Official Poverty Statistics (2021 vs. 2023) */
  poverty: {
    perCapitaThreshold2023Php: 29503,
    perCapitaThreshold2021Php: 28455,
    perCapitaFoodThreshold2023Php: 20463,
    perCapitaFoodThreshold2021Php: 19870,
    familyOf5MonthlyPoverty2023Php: 12293,
    familyOf5MonthlyFood2023Php: 8526,
    comparisons: [
      {
        id: 'families-poor',
        label: 'Poverty Incidence (Families)',
        unit: 'families',
        pct2021: 22.6,
        pct2023: 12.2,
        changePts: -10.4,
        count2021: 20180,
        count2023: 11420,
        liftedCount: 8760,
      },
      {
        id: 'population-poor',
        label: 'Poverty Incidence (Population)',
        unit: 'residents',
        pct2021: 29.1,
        pct2023: 16.5,
        changePts: -12.6,
        count2021: 106450,
        count2023: 61640,
        liftedCount: 44810,
      },
      {
        id: 'families-subsistence',
        label: 'Food / Subsistence Poverty (Families)',
        unit: 'families',
        pct2021: 8.2,
        pct2023: 3.3,
        changePts: -4.9,
        count2021: 7360,
        count2023: 3050,
        liftedCount: 4310,
      },
      {
        id: 'population-subsistence',
        label: 'Food / Subsistence Poverty (Population)',
        unit: 'residents',
        pct2021: 11.7,
        pct2023: 4.7,
        changePts: -7.0,
        count2021: 42810,
        count2023: 17630,
        liftedCount: 25180,
      },
    ] as PovertyComparisonItem[],
  },

  /** National Competitiveness, Fiscal & Civic Scorecard */
  civicScorecard: [
    {
      id: 'cmci',
      indicator: 'National HUC Competitiveness Rank',
      value: '#17 of 33 HUCs (2024)',
      trend: '↑ 12 spots since 2022 (#29 → #20 → #17)',
      meaning: '5th Most Improved Highly Urbanized City nationwide in 2024 (2nd in 2023)',
      source: 'DTI CMCI (2022–2024)',
    },
    {
      id: 'revenue',
      indicator: 'City Total Revenue Collection',
      value: '₱4.01 Billion',
      trend: 'Up from ₱3.33B (+20.4%)',
      meaning: 'Anchored by local business & property taxes, economic enterprises (BMC/markets) & NTA',
      source: 'Butuan City Ecological Profile / BLGF',
      linkTo: '/budget',
    },
    {
      id: 'budget',
      indicator: 'FY 2026 Approved City Budget',
      value: '₱10.27 Billion',
      trend: '≈ ₱26,639 per resident (2024 pop.)',
      meaning: 'Enacted by the 17th Sangguniang Panlungsod for social services, health & infrastructure',
      source: 'City Government of Butuan / 17th SP',
      linkTo: '/budget',
    },
    {
      id: 'turnout',
      indicator: 'May 2025 Voter Turnout',
      value: '81.9% (180,745 voters)',
      trend: 'Out of 220,694 registered · 273 precincts',
      meaning: 'High civic participation across all 86 barangays in the May 12, 2025 elections',
      source: 'COMELEC NLE 2025',
      linkTo: '/barangays',
    },
    {
      id: 'households',
      indicator: 'Households & Average Family Size',
      value: '89,408 HH · 4.15 persons/HH',
      trend: '4.70 (2010) → 4.40 (2015) → 4.15 (2020)',
      meaning: 'Smaller nuclear households align with the narrowing 0–9 age base & slower growth',
      source: 'PSA 2020 CPH',
    },
    {
      id: 'literacy',
      indicator: 'Simple Literacy Rate (Ages 10+)',
      value: '99.4%',
      trend: 'Female 99.45% · Male 99.28%',
      meaning: 'Near-universal basic literacy supporting Butuan’s 74%-services urban economy',
      source: 'PSA / Butuan City Ecological Profile',
    },
  ] as CivicScorecardItem[],

  /** Plain-Language Data Story Insights for the Landing Page */
  dataStories: [
    {
      id: 'dividend',
      kicker: 'Demographic Dividend',
      headline: 'A young workforce entering its prime — as family size shrinks',
      body: 'Half of Butuan is 24 or younger and 64.2% are working-age (55.8 dependents per 100 workers). Average household size fell from 4.70 (2010) to 4.15 (2020), and ages 0–9 (73.6k) are now smaller than 10–19 (76.8k) — matching the growth slowdown from 2.15%/yr to 0.80%/yr.',
      stat: '55.8',
      statLabel: 'Dependents / 100 workers',
    },
    {
      id: 'economy-poverty',
      kicker: 'Economy & Poverty Drop',
      headline: '8.7% GDP surge alongside family poverty cut nearly in half',
      body: 'Butuan’s ₱66.46B economy (74% Services) grew 8.7% in 2024 — 18.3% of Caraga’s entire output. Between 2021 and 2023, PSA recorded family poverty falling from 22.6% to 12.2%, lifting roughly 8,760 families (44,810 people) above the poverty line.',
      stat: '-10.4 pts',
      statLabel: 'Family poverty drop (2021–23)',
    },
    {
      id: 'longevity',
      kicker: 'Sex & Longevity',
      headline: 'More boys at birth, clear female majority in senior years',
      body: 'Men outnumber women under age 50 (108.0 M / 100 F in ages 0–9), then the ratio flips from age 50 onward. Among residents 80+, women outnumber men nearly 1.7 to 1 (58.6 males per 100 females).',
      stat: '58.6',
      statLabel: 'Males / 100 females (80+)',
    },
    {
      id: 'education-hub',
      kicker: 'Caraga’s Learning Hub',
      headline: 'Steady ~7,600 learners per grade — and a sharp public-to-private flip',
      body: 'Normalized per grade, enrollment stays steady (~7,460–7,818/grade) from Elementary through College as Caraga youth stream into Butuan — shifting from 88.7% public in Basic Ed to 61.5% private in College.',
      stat: '61.5%',
      statLabel: 'College students in private HEIs',
    },
  ] as DataStoryItem[],

  sources: [
    {
      label: 'PSA (2024 POPCEN, 2020 CPH, 2024 PPA, 2023 Poverty)',
      url: 'https://psa.gov.ph',
    },
    {
      label: 'Butuan City Ecological Profile (SY 2024–2025)',
      url: 'https://www.butuan.gov.ph',
    },
    {
      label: 'CHED Caraga (AY 2025–2026)',
      url: 'https://chedcaraga.ph/publications/',
    },
    {
      label: 'DTI CMCI (2024)',
      url: 'https://cmci.dti.gov.ph',
    },
    {
      label: 'COMELEC (May 2025)',
      url: 'https://comelec.gov.ph',
    },
  ],
};
