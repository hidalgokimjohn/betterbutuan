/**
 * Butuan City PUJ (Multicab) Route Network — City Ordinance No. 7194-2024
 * Local Public Transport Route Plan (LPTRP), October 2026 update.
 * Schematic reference: The River – Agusan Press (the-river-news.live / @theriveragusan).
 */

export type LandmarkCategory =
  | 'government'
  | 'mall'
  | 'terminal'
  | 'hospital'
  | 'school'
  | 'airport'
  | 'park'
  | 'community';

export interface RouteStop {
  id: string;
  name: string;
  shortName: string;
  category: LandmarkCategory;
  /** Schematic map coordinate on 1000x820 canvas */
  x: number;
  y: number;
  /** 3D extrusion height for landmark buildings */
  height: number;
  description: string;
  popular?: boolean;
}

export interface PujRoute {
  id: string;
  code: string;
  name: string;
  color: string;
  lightColor: string;
  corridorSummary: string;
  isLoop?: boolean;
  /** Ordered sequence of stop IDs along the corridor */
  stops: string[];
  /** Polyline schematic path coordinates [x, y] for smooth 3D tracks */
  path: Array<[number, number]>;
}

export const routeStops: RouteStop[] = [
  // West Corridor (J.C. Aquino Ave / National Highway)
  {
    id: 'dumalagan',
    name: 'Dumalagan Crossing',
    shortName: 'Dumalagan',
    category: 'community',
    x: 42,
    y: 410,
    height: 14,
    description: 'Western highway junction toward Nasipit / Buenavista.',
  },
  {
    id: 'bancasi-airport',
    name: 'Bancasi Airport',
    shortName: 'Bancasi Airport',
    category: 'airport',
    x: 92,
    y: 392,
    height: 28,
    description: 'Butuan Airport (BXU) — main commercial air gateway of Caraga.',
    popular: true,
  },
  {
    id: 'libertad',
    name: 'Libertad',
    shortName: 'Libertad',
    category: 'community',
    x: 138,
    y: 410,
    height: 18,
    description: 'Libertad junction (access to Ambago, Sports Complex & Libertad Main Health Center).',
    popular: true,
  },
  {
    id: 'robinsons',
    name: 'Robinsons Place & Transport Terminal',
    shortName: 'Robinsons',
    category: 'terminal',
    x: 190,
    y: 418,
    height: 36,
    description: 'Robinsons Place Butuan and major Westbound Bus / Van / PUJ Transport Terminal.',
    popular: true,
  },
  {
    id: 'butuan-doctors',
    name: 'Butuan Doctors’ Hospital',
    shortName: 'Butuan Doctors’',
    category: 'hospital',
    x: 222,
    y: 392,
    height: 30,
    description: 'Tertiary private hospital along J.C. Aquino Avenue.',
    popular: true,
  },
  {
    id: 'hotel-oazis',
    name: 'Hotel Oazis',
    shortName: 'Hotel Oazis',
    category: 'community',
    x: 248,
    y: 418,
    height: 22,
    description: 'Commercial & hotel landmark along J.C. Aquino Avenue.',
  },

  // Central Hub (J.C. Aquino Ave & J.P. Rosales Ave)
  {
    id: 'gaisano',
    name: 'Gaisano Mall (J.C. Aquino / Rosales)',
    shortName: 'Gaisano',
    category: 'mall',
    x: 312,
    y: 410,
    height: 36,
    description: 'Major central transfer hub where R1, R2, R3, R4, R5 & R14 intersect.',
    popular: true,
  },
  {
    id: 'sm-butuan',
    name: 'SM City Butuan',
    shortName: 'SM Butuan',
    category: 'mall',
    x: 372,
    y: 418,
    height: 40,
    description: 'SM City Butuan shopping complex along J.C. Aquino Avenue.',
    popular: true,
  },
  {
    id: 'zamora-cemetery',
    name: 'Zamora Cemetery',
    shortName: 'Zamora',
    category: 'community',
    x: 468,
    y: 418,
    height: 14,
    description: 'Mid-corridor landmark along J.C. Aquino Avenue.',
  },

  // North / J.P. Rosales Ave & Langihan Loop
  {
    id: 'bcsat-bir',
    name: 'BCSAT / Water District / BIR',
    shortName: 'BCSAT / BIR',
    category: 'government',
    x: 312,
    y: 336,
    height: 26,
    description: 'BIR RDO No. 103, Butuan City Water District, and BCSAT along J.P. Rosales Ave.',
    popular: true,
  },
  {
    id: 'city-hall',
    name: 'Butuan City Hall',
    shortName: 'City Hall',
    category: 'government',
    x: 312,
    y: 264,
    height: 42,
    description: 'Butuan City Hall Complex, SP Building & City Library (Barangay Doongan).',
    popular: true,
  },
  {
    id: 'holy-redeemer',
    name: 'Holy Redeemer Church',
    shortName: 'Holy Redeemer',
    category: 'community',
    x: 344,
    y: 138,
    height: 28,
    description: 'Holy Redeemer Parish along Salvador Calo St.',
  },
  {
    id: 'langihan-market',
    name: 'Langihan Public Market',
    shortName: 'Langihan Market',
    category: 'mall',
    x: 404,
    y: 205,
    height: 30,
    description: 'Major city public market and fresh-produce trading center.',
    popular: true,
  },
  {
    id: 'langihan-terminal',
    name: 'Langihan Bus–Jeep Terminal',
    shortName: 'Langihan Terminal',
    category: 'terminal',
    x: 468,
    y: 184,
    height: 34,
    description: 'Integrated North/East Bus and PUJ Jeepney Terminal (hub for R2, R4, R5).',
    popular: true,
  },
  {
    id: 'happy-enterprise',
    name: 'Happy Enterprise',
    shortName: 'Happy Enterprise',
    category: 'community',
    x: 446,
    y: 138,
    height: 18,
    description: 'Commercial junction along Salvador Calo St near Langihan.',
  },
  {
    id: 'obrero-es',
    name: 'Obrero Elementary School',
    shortName: 'Obrero ES',
    category: 'school',
    x: 522,
    y: 138,
    height: 24,
    description: 'Public school junction at Salvador Calo St & North Montilla Blvd.',
  },

  // Poblacion / City Proper Loop
  {
    id: 'sjit-montilla',
    name: 'SJIT (North Montilla Blvd)',
    shortName: 'SJIT Montilla',
    category: 'school',
    x: 522,
    y: 266,
    height: 30,
    description: 'Saint Joseph Institute of Technology — Montilla Blvd campus.',
    popular: true,
  },
  {
    id: 'post-office',
    name: 'Butuan Post Office',
    shortName: 'Post Office',
    category: 'government',
    x: 590,
    y: 266,
    height: 24,
    description: 'Philippine Postal Corporation / G. Flores Ave corner.',
  },
  {
    id: 'sjit-tcalo',
    name: 'SJIT (T. Calo St)',
    shortName: 'SJIT T. Calo',
    category: 'school',
    x: 562,
    y: 312,
    height: 26,
    description: 'SJIT T. Calo Street campus.',
  },
  {
    id: 'fsuu',
    name: 'FSUU (Father Saturnino Urios University)',
    shortName: 'FSUU (Urios)',
    category: 'school',
    x: 576,
    y: 396,
    height: 36,
    description: 'FSUU Main Campus & Guingona Park / City Plaza.',
    popular: true,
  },
  {
    id: 'river-park',
    name: 'Butuan River Park',
    shortName: 'River Park',
    category: 'park',
    x: 642,
    y: 344,
    height: 20,
    description: 'Agusan Riverfront promenade along G. Flores Ave.',
  },
  {
    id: 'mj-santos',
    name: 'M.J. Santos Hospital',
    shortName: 'MJ Santos Hosp.',
    category: 'hospital',
    x: 522,
    y: 452,
    height: 28,
    description: 'Manuel J. Santos Hospital along Montilla Blvd.',
    popular: true,
  },
  {
    id: 'timber-city',
    name: 'Timber City Academy',
    shortName: 'Timber City',
    category: 'school',
    x: 562,
    y: 472,
    height: 24,
    description: 'Private school near T. Sanchez St.',
  },
  {
    id: 'bces',
    name: 'Butuan Central Elementary School',
    shortName: 'Butuan Central ES',
    category: 'school',
    x: 626,
    y: 468,
    height: 28,
    description: 'Butuan Central ES main gate along A.D. Curato / M. Calo St.',
    popular: true,
  },
  {
    id: 'anhs',
    name: 'Agusan National High School (ANHS)',
    shortName: 'Agusan Nat’l HS',
    category: 'school',
    x: 598,
    y: 516,
    height: 30,
    description: 'Premier public high school in Butuan City.',
    popular: true,
  },

  // South-West (Provincial Capitol & South Montilla Blvd)
  {
    id: 'provincial-capitol',
    name: 'Provincial Capitol & Capitol Terminal',
    shortName: 'Capitol Terminal',
    category: 'government',
    x: 312,
    y: 540,
    height: 38,
    description: 'Agusan del Norte Provincial Capitol & Southbound Terminal (R6 & R7 hub).',
    popular: true,
  },
  {
    id: 'timberlanes',
    name: 'Timberlanes',
    shortName: 'Timberlanes',
    category: 'community',
    x: 444,
    y: 524,
    height: 18,
    description: 'Z. Pizarro St landmark on R6 corridor.',
  },
  {
    id: 'golden-ribbon',
    name: 'Golden Ribbon Cemetery',
    shortName: 'Golden Ribbon',
    category: 'community',
    x: 522,
    y: 534,
    height: 16,
    description: 'South Montilla Blvd junction.',
  },
  {
    id: 'bridgetown',
    name: 'Bridgetown / Rosewood / Windfields',
    shortName: 'Bridgetown',
    category: 'community',
    x: 522,
    y: 620,
    height: 22,
    description: 'South Montilla Blvd & Mayor Democrito D. Plaza II Ave junction (R6, R7, R14).',
  },
  {
    id: 'san-vicente',
    name: 'San Vicente',
    shortName: 'San Vicente',
    category: 'community',
    x: 522,
    y: 676,
    height: 18,
    description: 'Southern residential hub along R7.',
  },
  {
    id: 'amparo',
    name: 'Amparo / Bit-os / Bitan-agan',
    shortName: 'Amparo',
    category: 'community',
    x: 598,
    y: 710,
    height: 16,
    description: 'Southern barangays along the Tungao highway.',
  },
  {
    id: 'tungao',
    name: 'Tungao',
    shortName: 'Tungao',
    category: 'community',
    x: 634,
    y: 774,
    height: 20,
    description: 'Southern terminus of R7 (serves Dulag, Bugabus & San Mateo).',
  },

  // Macapagal Bridge & South-East (R6 & R14)
  {
    id: 'macapagal-bridge',
    name: 'Macapagal Bridge – Pangabugan',
    shortName: 'Macapagal Bridge',
    category: 'community',
    x: 668,
    y: 632,
    height: 24,
    description: 'Diosdado Macapagal Bridge crossing the Agusan River (R6 & R14).',
  },
  {
    id: 'mahay',
    name: 'Mahay',
    shortName: 'Mahay',
    category: 'community',
    x: 752,
    y: 632,
    height: 18,
    description: 'Eastern bridgehead junction (R6 to Maguinda, R14 north to Tiniwisan/Ampayon).',
  },
  {
    id: 'lemon',
    name: 'Lemon',
    shortName: 'Lemon',
    category: 'community',
    x: 822,
    y: 662,
    height: 16,
    description: 'Barangay Lemon junction along R6.',
  },
  {
    id: 'pigdaulan-salvacion',
    name: 'Pigdaulan & Salvacion',
    shortName: 'Pigdaulan / Salvacion',
    category: 'community',
    x: 822,
    y: 716,
    height: 16,
    description: 'Southeastern barangays served by R6.',
  },
  {
    id: 'maguinda',
    name: 'Maguinda',
    shortName: 'Maguinda',
    category: 'community',
    x: 822,
    y: 774,
    height: 20,
    description: 'Southeastern terminus of R6 (also serves Don Francisco, Bilay & Maibu).',
  },

  // East Corridor across Magsaysay Bridge (Baan – Tiniwisan – Ampayon – CSU)
  {
    id: 'baan-viaduct',
    name: 'Baan Viaduct',
    shortName: 'Baan Viaduct',
    category: 'community',
    x: 748,
    y: 410,
    height: 22,
    description: 'Eastern gateway across Magsaysay Bridge (access to Banza & Baan KM 3).',
  },
  {
    id: 'nissan-tiniwisan',
    name: 'Tiniwisan Crossing / Nissan',
    shortName: 'Tiniwisan Crossing',
    category: 'community',
    x: 822,
    y: 410,
    height: 22,
    description: 'Junction of National Highway & Mayor Democrito Plaza II Ave (R3, R4, R5, R14).',
    popular: true,
  },
  {
    id: 'bmc',
    name: 'Butuan Medical Center (BMC)',
    shortName: 'Butuan Med. Ctr.',
    category: 'hospital',
    x: 856,
    y: 376,
    height: 36,
    description: 'City-owned public general hospital & City Health Department compound (Km. 5, Tiniwisan/Baan).',
    popular: true,
  },
  {
    id: 'csu',
    name: 'Caraga State University (CSU)',
    shortName: 'CSU Ampayon',
    category: 'school',
    x: 896,
    y: 418,
    height: 38,
    description: 'Caraga State University Main Campus in Ampayon.',
    popular: true,
  },
  {
    id: 'ampayon',
    name: 'Ampayon (Public Market & Triangle)',
    shortName: 'Ampayon',
    category: 'terminal',
    x: 944,
    y: 410,
    height: 34,
    description: 'Major eastern hub where R3, R4, R5 & R14 connect toward Surigao & Agusan del Sur.',
    popular: true,
  },

  // North-East Spur (R5 to Santo Niño)
  {
    id: 'taguibo-lumina',
    name: 'Lumina – Taguibo & Holy Shepherd’s Park',
    shortName: 'Taguibo',
    category: 'community',
    x: 944,
    y: 332,
    height: 18,
    description: 'Northern Pan-Philippine Highway residential & memorial park stretch (R5).',
  },
  {
    id: 'sumilihon-los-angeles',
    name: 'Sumilihon & Los Angeles',
    shortName: 'Sumilihon / Los Angeles',
    category: 'community',
    x: 944,
    y: 262,
    height: 18,
    description: 'Northeastern highway barangays served by R5.',
  },
  {
    id: 'santo-nino',
    name: 'Santo Niño',
    shortName: 'Santo Niño',
    category: 'community',
    x: 944,
    y: 204,
    height: 22,
    description: 'Northeastern terminus of R5 along the Pan-Philippine Highway.',
  },

  // South-East Spur (R4 & R14 to Taligaman / De Oro)
  {
    id: 'ltfrb-solar',
    name: 'LTFRB & Solar Gas Station',
    shortName: 'LTFRB',
    category: 'government',
    x: 944,
    y: 478,
    height: 24,
    description: 'LTFRB Caraga regional office along the Pan-Philippine Highway (R4 & R14).',
  },
  {
    id: 'antongalon',
    name: 'Antongalon',
    shortName: 'Antongalon',
    category: 'community',
    x: 944,
    y: 526,
    height: 16,
    description: 'Highway barangay south of Ampayon (R4 & R14).',
  },
  {
    id: 'taligaman',
    name: 'Taligaman',
    shortName: 'Taligaman',
    category: 'community',
    x: 944,
    y: 568,
    height: 20,
    description: 'Southeastern terminus of R14 and highway stop for R4.',
  },
  {
    id: 'de-oro',
    name: 'De Oro',
    shortName: 'De Oro',
    category: 'community',
    x: 944,
    y: 604,
    height: 20,
    description: 'Southern terminus of R4 along the Pan-Philippine Highway.',
  },
];

export const stopById = new Map(routeStops.map(s => [s.id, s]));

export const pujRoutes: PujRoute[] = [
  {
    id: 'r1',
    code: 'R1',
    name: 'R1 · City Proper – Bancasi – Dumalagan',
    color: '#1D4E89',
    lightColor: '#DBEAFE',
    corridorSummary:
      'North Montilla Blvd – City Proper Loop – BCES/ANHS – South Montilla Blvd – J.C. Aquino Ave – Libertad – Bancasi – Crossing Dumalagan vice versa',
    stops: [
      'dumalagan',
      'bancasi-airport',
      'libertad',
      'robinsons',
      'butuan-doctors',
      'hotel-oazis',
      'gaisano',
      'sm-butuan',
      'zamora-cemetery',
      'mj-santos',
      'timber-city',
      'anhs',
      'bces',
      'fsuu',
      'sjit-tcalo',
      'sjit-montilla',
    ],
    path: [
      [42, 404],
      [92, 404],
      [138, 404],
      [190, 404],
      [248, 404],
      [312, 404],
      [372, 404],
      [468, 404],
      [522, 404],
      [522, 516],
      [598, 516],
      [626, 516],
      [626, 360],
      [584, 360],
      [584, 312],
      [530, 312],
      [530, 404],
    ],
  },
  {
    id: 'r2',
    code: 'R2',
    name: 'R2 · Langihan – City Hall – River Park – Dumalagan',
    color: '#E53935',
    lightColor: '#FEE2E2',
    corridorSummary:
      'JAQNO – BCES/ANHS – A.D. Curato St – G. Flores Ave – North Montilla Blvd – Jeepney Terminal – Langihan – Rosales Ave – Libertad – Bancasi – Crossing Dumalagan vice versa',
    stops: [
      'dumalagan',
      'bancasi-airport',
      'libertad',
      'robinsons',
      'butuan-doctors',
      'hotel-oazis',
      'gaisano',
      'bcsat-bir',
      'city-hall',
      'holy-redeemer',
      'langihan-market',
      'langihan-terminal',
      'happy-enterprise',
      'obrero-es',
      'sjit-montilla',
      'post-office',
      'river-park',
      'bces',
      'anhs',
      'sm-butuan',
      'zamora-cemetery',
    ],
    path: [
      [42, 416],
      [138, 416],
      [190, 416],
      [304, 416],
      [304, 264],
      [304, 144],
      [386, 144],
      [386, 205],
      [424, 205],
      [424, 144],
      [526, 144],
      [526, 266],
      [590, 266],
      [648, 344],
      [648, 476],
      [602, 476],
      [590, 416],
      [312, 416],
    ],
  },
  {
    id: 'r3',
    code: 'R3',
    name: 'R3 · Ampayon – Libertad',
    color: '#2E9E3F',
    lightColor: '#DCFCE7',
    corridorSummary:
      'Libertad – JAQNO – FSUU/Plaza – Ampayon Public Market – Ampayon Triangle vice versa',
    stops: [
      'libertad',
      'robinsons',
      'butuan-doctors',
      'hotel-oazis',
      'gaisano',
      'sm-butuan',
      'zamora-cemetery',
      'fsuu',
      'baan-viaduct',
      'nissan-tiniwisan',
      'bmc',
      'csu',
      'ampayon',
    ],
    path: [
      [138, 409],
      [190, 409],
      [312, 409],
      [372, 409],
      [576, 409],
      [748, 409],
      [822, 409],
      [896, 409],
      [944, 409],
    ],
  },
  {
    id: 'r4',
    code: 'R4',
    name: 'R4 · De Oro – Ampayon – City Hall – Langihan',
    color: '#EC407A',
    lightColor: '#FCE7F3',
    corridorSummary:
      'Jeepney Terminal – Rosales Ave – JAQNO – R. Calo St – T. Sanchez St – M. Calo St – Ampayon – De Oro – JAQNO – R. Calo St – R. Rosales St – North Montilla Blvd – Jeepney Terminal',
    isLoop: true,
    stops: [
      'langihan-terminal',
      'langihan-market',
      'holy-redeemer',
      'city-hall',
      'bcsat-bir',
      'gaisano',
      'sm-butuan',
      'zamora-cemetery',
      'mj-santos',
      'timber-city',
      'anhs',
      'bces',
      'sjit-tcalo',
      'sjit-montilla',
      'obrero-es',
      'baan-viaduct',
      'nissan-tiniwisan',
      'bmc',
      'csu',
      'ampayon',
      'ltfrb-solar',
      'antongalon',
      'taligaman',
      'de-oro',
    ],
    path: [
      [468, 194],
      [404, 194],
      [318, 194],
      [318, 264],
      [318, 421],
      [554, 421],
      [554, 488],
      [640, 488],
      [640, 421],
      [748, 421],
      [822, 421],
      [938, 421],
      [938, 604],
    ],
  },
  {
    id: 'r5',
    code: 'R5',
    name: 'R5 · Santo Niño – Ampayon – Langihan – City Hall',
    color: '#F58220',
    lightColor: '#FFEDD5',
    corridorSummary:
      'Jeepney Terminal – North Montilla Blvd – JAQNO – R. Calo St – T. Sanchez St – M. Calo St – Ampayon – Santo Niño – JAQNO – Rosales Ave – Langihan – Jeepney Terminal',
    isLoop: true,
    stops: [
      'langihan-terminal',
      'happy-enterprise',
      'obrero-es',
      'sjit-montilla',
      'fsuu',
      'mj-santos',
      'timber-city',
      'gaisano',
      'bcsat-bir',
      'city-hall',
      'langihan-market',
      'baan-viaduct',
      'nissan-tiniwisan',
      'bmc',
      'csu',
      'ampayon',
      'taguibo-lumina',
      'sumilihon-los-angeles',
      'santo-nino',
    ],
    path: [
      [468, 184],
      [518, 184],
      [518, 396],
      [324, 396],
      [324, 264],
      [324, 206],
      [404, 206],
      [468, 184],
      [518, 184],
      [518, 398],
      [748, 398],
      [938, 398],
      [938, 204],
    ],
  },
  {
    id: 'r6',
    code: 'R6',
    name: 'R6 · Maguinda – Macapagal Bridge – Capitol',
    color: '#D4A500',
    lightColor: '#FEF9C3',
    corridorSummary:
      'Capitol Terminal – Capitol Drive – Guingona Ave – Z. Pizarro St – S. Montilla Blvd – Mayor Democrito D. Plaza II Ave – Mahay – Lemon – Maguinda vice versa',
    stops: [
      'provincial-capitol',
      'timberlanes',
      'golden-ribbon',
      'bridgetown',
      'macapagal-bridge',
      'mahay',
      'lemon',
      'pigdaulan-salvacion',
      'maguinda',
    ],
    path: [
      [312, 544],
      [412, 544],
      [412, 524],
      [518, 524],
      [518, 634],
      [668, 634],
      [752, 634],
      [822, 634],
      [822, 774],
    ],
  },
  {
    id: 'r7',
    code: 'R7',
    name: 'R7 · Tungao – San Vicente – City Hall – Capitol',
    color: '#00B83C',
    lightColor: '#DCFCE7',
    corridorSummary:
      'Capitol Terminal – Rosales Ave – S. Calo St – South Montilla Blvd – San Vicente – Tungao vice versa',
    stops: [
      'provincial-capitol',
      'gaisano',
      'bcsat-bir',
      'city-hall',
      'holy-redeemer',
      'happy-enterprise',
      'obrero-es',
      'sjit-montilla',
      'mj-santos',
      'golden-ribbon',
      'bridgetown',
      'san-vicente',
      'amparo',
      'tungao',
    ],
    path: [
      [312, 536],
      [312, 410],
      [312, 264],
      [312, 136],
      [522, 136],
      [522, 452],
      [522, 676],
      [554, 710],
      [634, 710],
      [634, 774],
    ],
  },
  {
    id: 'r14',
    code: 'R14',
    name: 'R14 · Robinsons – Macapagal Bridge – Ampayon – Taligaman',
    color: '#0288D1',
    lightColor: '#E0F2FE',
    corridorSummary:
      'Robinsons – JAQNO – South Montilla Blvd – Mayor Democrito D. Plaza II Ave – Mahay – Crossing Lemon – Tiniwisan Crossing – Ampayon – Taligaman vice versa',
    stops: [
      'robinsons',
      'butuan-doctors',
      'hotel-oazis',
      'gaisano',
      'sm-butuan',
      'zamora-cemetery',
      'bridgetown',
      'macapagal-bridge',
      'mahay',
      'nissan-tiniwisan',
      'bmc',
      'csu',
      'ampayon',
      'ltfrb-solar',
      'antongalon',
      'taligaman',
    ],
    path: [
      [190, 426],
      [312, 426],
      [528, 426],
      [528, 626],
      [668, 626],
      [822, 626],
      [822, 416],
      [946, 416],
      [946, 568],
    ],
  },
];

export interface DirectTripOption {
  type: 'direct';
  route: PujRoute;
  stopSegment: RouteStop[];
}

export interface TransferTripOption {
  type: 'transfer';
  firstRoute: PujRoute;
  secondRoute: PujRoute;
  transferStop: RouteStop;
}

export type TripPlanResult = {
  from: RouteStop;
  to: RouteStop;
  direct: DirectTripOption[];
  transfers: TransferTripOption[];
};

/**
 * Finds all direct 1-ride PUJ routes and best 1-transfer commutes between any two Butuan stops.
 */
export function planCommute(fromId: string, toId: string): TripPlanResult | null {
  const from = stopById.get(fromId);
  const to = stopById.get(toId);
  if (!from || !to || fromId === toId) return null;

  const direct: DirectTripOption[] = [];
  for (const route of pujRoutes) {
    const i1 = route.stops.indexOf(fromId);
    const i2 = route.stops.indexOf(toId);
    if (i1 !== -1 && i2 !== -1) {
      const sliceIds =
        i1 < i2
          ? route.stops.slice(i1, i2 + 1)
          : route.stops.slice(i2, i1 + 1).reverse();
      const stopSegment = sliceIds
        .map(id => stopById.get(id))
        .filter((s): s is RouteStop => Boolean(s));
      direct.push({ type: 'direct', route, stopSegment });
    }
  }

  // If no direct routes, compute clean 1-transfer options prioritizing major hubs
  const transfers: TransferTripOption[] = [];
  if (direct.length === 0) {
    const fromRoutes = pujRoutes.filter(r => r.stops.includes(fromId));
    const toRoutes = pujRoutes.filter(r => r.stops.includes(toId));
    const hubPriority = [
      'gaisano',
      'city-hall',
      'ampayon',
      'robinsons',
      'langihan-terminal',
      'provincial-capitol',
      'bridgetown',
      'mahay',
      'nissan-tiniwisan',
      'sjit-montilla',
    ];

    const seenPairs = new Set<string>();
    for (const r1 of fromRoutes) {
      for (const r2 of toRoutes) {
        if (r1.id === r2.id) continue;
        const shared = r1.stops.filter(s => r2.stops.includes(s));
        if (shared.length === 0) continue;
        // Pick the best transfer hub
        shared.sort((a, b) => {
          const pa = hubPriority.indexOf(a);
          const pb = hubPriority.indexOf(b);
          return (pa === -1 ? 99 : pa) - (pb === -1 ? 99 : pb);
        });
        const bestTransfer = stopById.get(shared[0]);
        const key = `${r1.id}->${r2.id}`;
        if (bestTransfer && !seenPairs.has(key)) {
          seenPairs.add(key);
          transfers.push({
            type: 'transfer',
            firstRoute: r1,
            secondRoute: r2,
            transferStop: bestTransfer,
          });
        }
      }
    }
  }

  return { from, to, direct, transfers: transfers.slice(0, 4) };
}

export const popularCommuterTrips = [
  { label: 'Airport → City Hall', from: 'bancasi-airport', to: 'city-hall' },
  { label: 'Robinsons → CSU Ampayon', from: 'robinsons', to: 'csu' },
  { label: 'SM Butuan → Butuan Medical Ctr.', from: 'sm-butuan', to: 'bmc' },
  { label: 'City Hall → Langihan Terminal', from: 'city-hall', to: 'langihan-terminal' },
  { label: 'Capitol → Tungao', from: 'provincial-capitol', to: 'tungao' },
  { label: 'Capitol → Maguinda', from: 'provincial-capitol', to: 'maguinda' },
  { label: 'Airport → CSU Ampayon', from: 'bancasi-airport', to: 'csu' },
  { label: 'Gaisano → Santo Niño', from: 'gaisano', to: 'santo-nino' },
];
