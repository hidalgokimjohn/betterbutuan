/**
 * Official demographic and education statistics for Butuan City (HUC, Caraga Region XIII).
 *
 * Primary Sources:
 * - Philippine Statistics Authority (PSA): 2024 Census of Population (POPCEN) &
 *   2020 Census of Population and Housing (CPH) Household Population by Age Group and Sex.
 * - City Government of Butuan / DepEd Schools Division of Butuan City:
 *   Butuan City Ecological Profile & Ecological Statistical Yearbook (SY 2024–2025).
 * - Commission on Higher Education (CHED) Caraga Regional Office:
 *   CHED-Caraga Statistical Bulletins (AY 2023–2024 & AY 2025–2026).
 * - Commission on Elections (COMELEC): May 2025 Project of Precincts (Agusan del Norte / Butuan City).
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
}

export interface StudentLevelStat {
  id: 'preschool' | 'elementary' | 'jhs' | 'shs' | 'college';
  level: string;
  shortLabel: string;
  gradesOrScope: string;
  publicCount: number;
  privateCount: number;
  total: number;
  publicSharePct: number;
  schoolYear: string;
  source: string;
}

export const butuanDemographics = {
  /** Population & Census Overview */
  population2024: 385530,
  population2020Total: 372910,
  population2020Household: 370910,
  growth2020To2024Pct: 3.38,
  medianAge2020: 24,
  registeredVoters2025: 220694,

  /** Male vs. Female — PSA 2020 CPH Household Population (370,910) */
  sexRatioMalesPer100Females: 102.8,
  sexDistribution: [
    { label: 'Male', count: 188004, percent: 50.69 },
    { label: 'Female', count: 182906, percent: 49.31 },
  ] as SexDistributionItem[],

  /** Broad Age Groups — PSA 2020 CPH Household Population (370,910) */
  broadAgeGroups: [
    {
      id: 'children',
      label: 'Children',
      range: '0–14 yrs',
      count: 112702,
      percent: 30.39,
      note: 'Young dependents (early childhood to early teen)',
    },
    {
      id: 'working',
      label: 'Youth & Working-Age',
      range: '15–64 yrs',
      count: 238135,
      percent: 64.2,
      note: 'Youth, students & economically active population',
    },
    {
      id: 'seniors',
      label: 'Older Persons',
      range: '65+ yrs',
      count: 20073,
      percent: 5.41,
      note: 'Senior citizens aged 65 and above (31,917 aged 60+)',
    },
  ] as BroadAgeGroup[],

  /** Key Youth & Senior Aggregates from PSA 2020 CPH 10-Year Brackets */
  under30Count: 215855,
  under30Pct: 58.2,
  age60PlusCount: 31917,
  age60PlusPct: 8.61,

  /** 10-Year Age Brackets by Sex — PSA 2020 CPH Household Population (Exact Sum: 370,910) */
  ageBrackets: [
    { bracket: '0–9', stage: 'Early Childhood', male: 38194, female: 35364, total: 73558, percent: 19.83 },
    { bracket: '10–19', stage: 'Youth & School-Age', male: 39338, female: 37509, total: 76847, percent: 20.72 },
    { bracket: '20–29', stage: 'Young Adults', male: 33194, female: 32256, total: 65450, percent: 17.65 },
    { bracket: '30–39', stage: 'Prime Working', male: 26067, female: 24643, total: 50710, percent: 13.67 },
    { bracket: '40–49', stage: 'Mid-Career Adults', male: 20535, female: 19509, total: 40044, percent: 10.8 },
    { bracket: '50–59', stage: 'Mature Adults', male: 16101, female: 16183, total: 32284, percent: 8.7 },
    { bracket: '60–69', stage: 'Early Seniors', male: 9692, female: 10539, total: 20231, percent: 5.45 },
    { bracket: '70–79', stage: 'Seniors', male: 3740, female: 4953, total: 8693, percent: 2.34 },
    { bracket: '80+', stage: 'Elderly', male: 1143, female: 1950, total: 3093, percent: 0.83 },
  ] as AgeBracket[],

  /** Student Enrollment — Pre-School / Kindergarten to College */
  studentsByLevel: [
    {
      id: 'preschool',
      level: 'Pre-School / Kindergarten',
      shortLabel: 'Pre-School',
      gradesOrScope: 'Kindergarten (DepEd)',
      publicCount: 5296,
      privateCount: 767,
      total: 6063,
      publicSharePct: 87.3,
      schoolYear: 'SY 2024–2025',
      source: 'DepEd SDO Butuan / Butuan City Ecological Profile',
    },
    {
      id: 'elementary',
      level: 'Elementary',
      shortLabel: 'Elementary',
      gradesOrScope: 'Grades 1–6',
      publicCount: 43305,
      privateCount: 3600,
      total: 46905,
      publicSharePct: 92.3,
      schoolYear: 'SY 2024–2025',
      source: 'DepEd SDO Butuan / Butuan City Ecological Profile',
    },
    {
      id: 'jhs',
      level: 'Junior High School',
      shortLabel: 'Junior High',
      gradesOrScope: 'Grades 7–10',
      publicCount: 26731,
      privateCount: 3110,
      total: 29841,
      publicSharePct: 89.6,
      schoolYear: 'SY 2024–2025',
      source: 'DepEd SDO Butuan / Butuan City Ecological Profile',
    },
    {
      id: 'shs',
      level: 'Senior High School',
      shortLabel: 'Senior High',
      gradesOrScope: 'Grades 11–12',
      publicCount: 11644,
      privateCount: 3553,
      total: 15197,
      publicSharePct: 76.6,
      schoolYear: 'SY 2024–2025',
      source: 'DepEd SDO Butuan / Butuan City Ecological Profile',
    },
    {
      id: 'college',
      level: 'College / Baccalaureate',
      shortLabel: 'College',
      gradesOrScope: 'CSU-Main & Private HEIs (FSUU, SJIT, etc.)',
      publicCount: 11656,
      privateCount: 18615,
      total: 30271,
      publicSharePct: 38.5,
      schoolYear: 'AY 2025–2026',
      source: 'CHED Caraga Statistical Bulletin',
    },
  ] as StudentLevelStat[],

  /** Education Totals & Notes */
  basicEducationTotal: 98006,
  basicEducationPublic: 86976,
  basicEducationPrivate: 11030,
  collegeTotal: 30271,
  combinedStudentsTotal: 128277,
  combinedStudentsPublic: 98632,
  combinedStudentsPrivate: 29645,
  tertiaryGenderNote:
    'CHED Caraga AY 2023–2024 recorded 28,353 higher education enrollees in Butuan City (55.1% female / 15,632; 44.9% male / 12,721), growing to 30,271 baccalaureate enrollees in AY 2025–2026.',

  sources: [
    {
      label: 'PSA 2024 POPCEN & 2020 CPH',
      url: 'https://psa.gov.ph',
    },
    {
      label: 'Butuan City Ecological Profile (SY 2024–2025)',
      url: 'https://www.butuan.gov.ph',
    },
    {
      label: 'CHED Caraga Statistical Bulletin (AY 2025–2026)',
      url: 'https://chedcaraga.ph/publications/',
    },
  ],
};
