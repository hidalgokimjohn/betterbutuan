/**
 * Verified public record data for Butuan City (Caraga Region XIII, Philippines).
 * Sources: City Government of Butuan (butuan.gov.ph), Sangguniang Panlungsod
 * (sp.butuan.gov.ph), Philippine Statistics Authority (PSA 2024 Census),
 * DPWH Region XIII / Butuan City DEO, DBM, and COA.
 */

export const cityProfile = {
  name: 'Butuan City',
  officialName: 'City of Butuan',
  portalName: 'BetterButuan',
  domain: 'betterbutuan.org',
  classification: 'Highly Urbanized City (HUC)',
  province: 'Agusan del Norte (Geographically)',
  region: 'Caraga (Region XIII)',
  regionalRole: 'Regional Center of Caraga',
  zipCode: '8600',
  areaCode: '085',
  cityHallAddress:
    'Butuan City Hall Complex, J.P. Rosales Avenue, Barangay Doongan, Butuan City 8600, Agusan del Norte',
  officialWebsite: 'https://www.butuan.gov.ph',
  spWebsite: 'https://sp.butuan.gov.ph',
  population2024: '385,530',
  population2020: '372,910',
  barangayCount: 86,
  poblacionCount: 27,
  nonPoblacionCount: 59,
  landAreaSqKm: '816.62 km²',
  fy2026Budget: '₱10.27 Billion',
  term: '2025–2028',
  spNumber: '17th Sangguniang Panlungsod',
  birRdo: 'BIR Revenue District Office No. 103 (Butuan City)',
};

export interface Official {
  name: string;
  title: string;
  branch: 'Executive' | 'Legislative' | 'Congressional' | 'Ex-Officio';
  roleDetail: string;
  term: string;
  office: string;
}

export const cityOfficials: Official[] = [
  {
    name: 'Hon. Lawrence Lemuel H. "Law" Fortun',
    title: 'City Mayor',
    branch: 'Executive',
    roleDetail: 'Chief Executive of the City Government of Butuan',
    term: '2025–2028',
    office: 'Office of the City Mayor, Butuan City Hall Complex, Doongan',
  },
  {
    name: 'Hon. Reynante B. "Reyn" Desiata',
    title: 'City Vice Mayor',
    branch: 'Executive',
    roleDetail: 'Presiding Officer, 17th Sangguniang Panlungsod',
    term: '2025–2028',
    office: 'Office of the City Vice Mayor, Sangguniang Panlungsod Building',
  },
  {
    name: 'Hon. Jose "Joboy" S. Aquino II',
    title: 'Representative',
    branch: 'Congressional',
    roleDetail: '1st District of Agusan del Norte / Lone District of Butuan City',
    term: '2025–2028',
    office: 'House of Representatives / Butuan District Office',
  },
  {
    name: 'Hon. Glenn C. Carampatana',
    title: 'City Councilor',
    branch: 'Legislative',
    roleDetail: 'Member, 17th Sangguniang Panlungsod',
    term: '2025–2028',
    office: 'Sangguniang Panlungsod, Butuan City Hall Complex',
  },
  {
    name: 'Hon. Ferdinand E. Nalcot',
    title: 'City Councilor',
    branch: 'Legislative',
    roleDetail: 'Member, 17th Sangguniang Panlungsod',
    term: '2025–2028',
    office: 'Sangguniang Panlungsod, Butuan City Hall Complex',
  },
  {
    name: 'Hon. Rema D. Erigbuagas-Burdeos',
    title: 'City Councilor',
    branch: 'Legislative',
    roleDetail: 'Member, 17th Sangguniang Panlungsod',
    term: '2025–2028',
    office: 'Sangguniang Panlungsod, Butuan City Hall Complex',
  },
  {
    name: 'Hon. Gian Carlo M. Sanchez',
    title: 'City Councilor',
    branch: 'Legislative',
    roleDetail: 'Member, 17th Sangguniang Panlungsod',
    term: '2025–2028',
    office: 'Sangguniang Panlungsod, Butuan City Hall Complex',
  },
  {
    name: 'Hon. Victor Vicente G. Plaza',
    title: 'City Councilor',
    branch: 'Legislative',
    roleDetail: 'Member, 17th Sangguniang Panlungsod',
    term: '2025–2028',
    office: 'Sangguniang Panlungsod, Butuan City Hall Complex',
  },
  {
    name: 'Hon. Dennis M. Bacala',
    title: 'City Councilor',
    branch: 'Legislative',
    roleDetail: 'Member, 17th Sangguniang Panlungsod',
    term: '2025–2028',
    office: 'Sangguniang Panlungsod, Butuan City Hall Complex',
  },
  {
    name: 'Hon. Arturo P. Gado',
    title: 'City Councilor',
    branch: 'Legislative',
    roleDetail: 'Member, 17th Sangguniang Panlungsod',
    term: '2025–2028',
    office: 'Sangguniang Panlungsod, Butuan City Hall Complex',
  },
  {
    name: 'Hon. Clint T. Dabalos',
    title: 'City Councilor',
    branch: 'Legislative',
    roleDetail: 'Member, 17th Sangguniang Panlungsod',
    term: '2025–2028',
    office: 'Sangguniang Panlungsod, Butuan City Hall Complex',
  },
  {
    name: 'Hon. Dendo G. Udarbe',
    title: 'City Councilor',
    branch: 'Legislative',
    roleDetail: 'Member, 17th Sangguniang Panlungsod',
    term: '2025–2028',
    office: 'Sangguniang Panlungsod, Butuan City Hall Complex',
  },
  {
    name: 'Hon. Ronaldo C. Montero',
    title: 'City Councilor',
    branch: 'Legislative',
    roleDetail: 'Member, 17th Sangguniang Panlungsod',
    term: '2025–2028',
    office: 'Sangguniang Panlungsod, Butuan City Hall Complex',
  },
  {
    name: 'Hon. Gemma P. Tabada',
    title: 'Ex-Officio SP Member',
    branch: 'Ex-Officio',
    roleDetail: 'President, Liga ng mga Barangay (Barangay Affairs Chairperson)',
    term: '2025–2028',
    office: 'Liga ng mga Barangay Office, Butuan City',
  },
  {
    name: 'Hon. Joseph Manuel L. Morcilla',
    title: 'Ex-Officio SP Member',
    branch: 'Ex-Officio',
    roleDetail: 'President, Sangguniang Kabataan (SK) Federation (Youth & Sports)',
    term: '2025–2028',
    office: 'SK Federation Office, Butuan City',
  },
];

export interface CityDepartment {
  name: string;
  acronym: string;
  mandate: string;
  location: string;
  contact?: string;
  url?: string;
}

export const cityDepartments: CityDepartment[] = [
  {
    name: 'Office of the City Mayor',
    acronym: 'CMO',
    mandate: 'Executive leadership, city-wide policy implementation, and inter-agency coordination.',
    location: 'Butuan City Hall Complex, J.P. Rosales Ave., Brgy. Doongan',
    contact: '(085) 342-3074 | Fax: (085) 225-5737',
    url: 'https://www.butuan.gov.ph',
  },
  {
    name: 'Business Permits and Licensing Department',
    acronym: 'BPLD',
    mandate: 'Business permit registration, annual renewal (BOSS), licensing compliance, and regulatory clearances.',
    location: 'Butuan City Hall Complex, Brgy. Doongan',
    url: 'https://www.butuan.gov.ph',
  },
  {
    name: 'City Treasurer’s Office',
    acronym: 'CTO',
    mandate: 'Collection of real property taxes, local business taxes, community tax certificates (cedula), and city revenues.',
    location: 'Ground Floor, Butuan City Hall Complex, Brgy. Doongan',
  },
  {
    name: 'City Budget Office',
    acronym: 'CBO',
    mandate: 'Annual budget preparation, allotment releases, and publication of Status of Appropriation, Allotments, and Obligations (SAAO).',
    location: 'Butuan City Hall Complex, Brgy. Doongan',
  },
  {
    name: 'City Civil Registrar’s Office',
    acronym: 'CCRO',
    mandate: 'Registration and issuance of birth, marriage, and death certificates, plus civil registry corrections.',
    location: 'Butuan City Hall Complex, Brgy. Doongan',
  },
  {
    name: 'City Health Office',
    acronym: 'CHO',
    mandate: 'Primary health care, barangay health stations, immunization, maternal care, dengue control, TB-DOTS, and sanitary permits.',
    location: 'Butuan City Health Complex / Brgy. Doongan',
  },
  {
    name: 'Butuan Medical Center',
    acronym: 'BMC',
    mandate: 'City-owned, PhilHealth-accredited public general hospital serving Butuan City and neighboring Caraga communities.',
    location: 'Km. 5, Baan Highway, Butuan City',
    url: 'https://www.butuan.gov.ph',
  },
  {
    name: 'City Social Welfare and Development Office',
    acronym: 'CSWDO',
    mandate: 'Assistance to Individuals in Crisis Situations (AICS), Senior Citizen, PWD, Solo Parent IDs, daycare, and relief operations.',
    location: 'Butuan City Hall Complex, Brgy. Doongan',
  },
  {
    name: 'City Disaster Risk Reduction and Management Department',
    acronym: 'CDRRMD',
    mandate: '24/7 emergency response, Agusan River flood monitoring, rescue operations, and disaster preparedness.',
    location: 'CDRRMD Operations Center, Butuan City',
    contact: '0921-768-7287 (Medical) | 0963-816-7159 / 0951-387-7123 (Disaster)',
  },
  {
    name: 'City Environment and Natural Resources Department',
    acronym: 'CENRD',
    mandate: 'Solid waste management, garbage collection schedules, watershed protection, and environmental clearances.',
    location: 'Butuan City Hall Complex, Brgy. Doongan',
  },
  {
    name: 'City Engineering Department',
    acronym: 'CED',
    mandate: 'Local roads, drainage systems, public buildings, barangay infrastructure maintenance, and building permits.',
    location: 'Butuan City Hall Complex, Brgy. Doongan',
  },
  {
    name: 'City Planning and Development Department',
    acronym: 'CPDD',
    mandate: 'Comprehensive Land Use Plan (CLUP), zoning clearances, Annual Investment Program (AIP), and city statistics.',
    location: 'Butuan City Hall Complex, Brgy. Doongan',
  },
];

export interface BudgetHighlight {
  label: string;
  value: string;
  detail: string;
  source: string;
}

export const budgetHighlights: BudgetHighlight[] = [
  {
    label: 'FY 2026 Approved Annual Budget',
    value: '₱10.27 Billion',
    detail: 'Enacted by the 17th Sangguniang Panlungsod to fund general services, social services, economic enterprises, and capital outlays.',
    source: 'City Government of Butuan (butuan.gov.ph)',
  },
  {
    label: '20% Development Fund (Statutory)',
    value: 'Min. 20% of NTA',
    detail: 'Mandated under Sec. 287 of the Local Government Code (RA 7160) exclusively for local infrastructure, environmental, and economic development projects.',
    source: 'DBM / DILG Joint Memorandum Circular',
  },
  {
    label: 'Local DRRM Fund (Calamity Fund)',
    value: 'Min. 5% of Est. Revenue',
    detail: 'Statutory allocation under RA 10121 supporting flood response along the Lower Agusan River Basin, disaster preparedness (70%), and Quick Response Fund (30%).',
    source: 'RA 10121 / City Budget Office',
  },
  {
    label: 'Procurement & Audit Oversight',
    value: 'RA 9184 & COA',
    detail: 'All public biddings are posted on PhilGEPS and audited annually by the Commission on Audit (COA) with public Annual Audit Reports.',
    source: 'COA / PhilGEPS',
  },
];

export interface TransparencyPortalLink {
  title: string;
  agency: string;
  description: string;
  url: string;
  category: 'Local' | 'National' | 'Community';
}

export const budgetPortals: TransparencyPortalLink[] = [
  {
    title: 'Butuan City Transparency & Financial Reports',
    agency: 'City Government of Butuan',
    description: 'Status of Appropriation, Allotments, and Obligations (SAAO), Statement of Receipts and Expenditures, and annual budget notices.',
    url: 'https://www.butuan.gov.ph',
    category: 'Local',
  },
  {
    title: 'COA Annual Audit Reports — Butuan City',
    agency: 'Commission on Audit (COA)',
    description: 'Independent post-audit reports, financial statements, and audit observations for Butuan City (Region XIII — Caraga).',
    url: 'https://www.coa.gov.ph/reports/annual-audit-reports/',
    category: 'National',
  },
  {
    title: 'DBM Open Data & Local Budget Releases',
    agency: 'Department of Budget and Management',
    description: 'National Tax Allotment (NTA) shares, Special Shares, and Local Government Support Fund releases.',
    url: 'https://www.dbm.gov.ph',
    category: 'National',
  },
  {
    title: 'DILG Full Disclosure Policy Portal',
    agency: 'Department of the Interior and Local Government',
    description: 'Quarterly local fiscal documents mandated under the DILG Full Disclosure Policy (FDP).',
    url: 'https://fdpp.dilg.gov.ph',
    category: 'National',
  },
  {
    title: 'BetterGov.ph National & Local Budget Explorer',
    agency: 'BetterGov.ph Civic Network',
    description: 'Open civic budget explorer covering national expenditure allocations and DPWH district infrastructure projects.',
    url: 'https://lgu.bettergov.ph/budget',
    category: 'Community',
  },
  {
    title: 'PhilGEPS Open Procurement Opportunities',
    agency: 'Philippine Government Electronic Procurement System',
    description: 'Public bid notices, awards, and contracts procured by the City Government of Butuan.',
    url: 'https://notices.philgeps.gov.ph',
    category: 'National',
  },
];

export interface PublicProject {
  id: string;
  title: string;
  sector: 'Flood Control & Drainage' | 'Roads & Mobility' | 'Health' | 'Education' | 'Public Facilities';
  implementingAgency: string;
  location: string;
  status: 'Ongoing' | 'Multi-Phase' | 'Completed / Operational';
  fiscalCycle: string;
  summary: string;
  source: string;
}

export const publicProjects: PublicProject[] = [
  {
    id: 'bmc-phase-4',
    title: 'Butuan Medical Center (BMC) Phase 4 Expansion & Upgrades',
    sector: 'Health',
    implementingAgency: 'City Government of Butuan',
    location: 'Km. 5, Baan Highway, Butuan City',
    status: 'Multi-Phase',
    fiscalCycle: 'FY 2025–2026',
    summary: 'Continued expansion of bed capacity, clinical wards, and diagnostic infrastructure at the city-owned public hospital serving Butuan and neighboring Caraga municipalities.',
    source: 'City Government of Butuan (butuan.gov.ph)',
  },
  {
    id: 'lower-agusan-flood',
    title: 'Lower Agusan Flood Control Structures Maintenance & Rehabilitation',
    sector: 'Flood Control & Drainage',
    implementingAgency: 'DPWH Region XIII / Butuan City DEO',
    location: 'Agusan River Corridor & Low-lying Barangays',
    status: 'Multi-Phase',
    fiscalCycle: 'FY 2025–2026',
    summary: 'Rehabilitation, bank protection, and maintenance of Lower Agusan flood control dikes and levees mitigating seasonal flooding across urban and riverside barangays.',
    source: 'DPWH Region XIII / BetterGov Infrastructure Data',
  },
  {
    id: 'urban-drainage-ongyiu',
    title: 'Butuan City Urban Drainage Expansion (Incl. Brgy. Ong Yiu Outfalls)',
    sector: 'Flood Control & Drainage',
    implementingAgency: 'DPWH Butuan City DEO & City Engineering Department',
    location: 'Poblacion & Barangay Ong Yiu',
    status: 'Ongoing',
    fiscalCycle: 'FY 2025–2026',
    summary: 'Phased urban storm drainage improvements designed to relieve street flooding in commercial districts and dense poblacion neighborhoods.',
    source: 'DPWH / City Government of Butuan',
  },
  {
    id: 'villa-kananga-azucena-roads',
    title: 'Local Road Concreting & Gap Closure (Brgy. Villa Kananga & Azucena St.)',
    sector: 'Roads & Mobility',
    implementingAgency: 'DPWH Butuan City DEO / LGU 20% Development Fund',
    location: 'Barangay Villa Kananga & Urban Road Network',
    status: 'Ongoing',
    fiscalCycle: 'FY 2025–2026',
    summary: 'Concreting of road gaps and upgrading of local access roads to improve commuter safety, market access, and barangay connectivity.',
    source: 'DPWH Butuan City DEO / City Budget Office',
  },
  {
    id: 'regional-lateral-roads',
    title: 'Regional Lateral & Inter-Provincial Connecting Road Networks',
    sector: 'Roads & Mobility',
    implementingAgency: 'DPWH Region XIII',
    location: 'Butuan–Agusan–Bukidnon Corridor',
    status: 'Multi-Phase',
    fiscalCycle: 'FY 2025–2026',
    summary: 'Strategic highway and lateral road construction strengthening logistics between Butuan City, upland barangays, and neighboring provinces.',
    source: 'DPWH Region XIII',
  },
  {
    id: 'gabaldon-schools',
    title: 'Restoration of Heritage Gabaldon School Buildings with Solar PV & Water Systems',
    sector: 'Education',
    implementingAgency: 'DPWH Butuan City DEO & DepEd Butuan City Division',
    location: 'Bading ES, Obrero ES, Libertad Central ES & Public Schools',
    status: 'Ongoing',
    fiscalCycle: 'FY 2025–2026',
    summary: 'Conservation and modernization of historic school buildings paired with solar photovoltaic panels, rainwater/water systems, and classroom repairs.',
    source: 'DPWH Butuan City DEO',
  },
  {
    id: 'barangay-multipurpose',
    title: 'Multi-Purpose Buildings & Community Covered Courts Across Barangays',
    sector: 'Public Facilities',
    implementingAgency: 'DPWH Butuan City DEO & City Engineering Department',
    location: 'Various Urban & Rural Barangays',
    status: 'Ongoing',
    fiscalCycle: 'FY 2025–2026',
    summary: 'Construction and completion of multi-purpose community halls and covered courts serving as civic venues and emergency evacuation centers.',
    source: 'DPWH Butuan City DEO',
  },
];

export interface OrdinanceRecord {
  number: string;
  title: string;
  term: string;
  year: string;
  category: 'Appropriations' | 'Social Protection' | 'Codified Local Law' | 'Governance';
  summary: string;
  url: string;
}

export const ordinancesList: OrdinanceRecord[] = [
  {
    number: '17th SP Appropriations Ordinance (FY 2026)',
    title: 'Annual Appropriations Ordinance of the City Government of Butuan for FY 2026 (~₱10.27 Billion)',
    term: '17th Sangguniang Panlungsod',
    year: '2025–2026',
    category: 'Appropriations',
    summary: 'Authorizes the FY 2026 annual operating and capital budget of Butuan City covering general public services, health, education, social welfare, disaster risk reduction, and the 20% Development Fund.',
    url: 'https://sp.butuan.gov.ph',
  },
  {
    number: 'SP Ordinance No. 17-055-2025',
    title: 'Immediate Assistance to Sexual and Gender-Based Violence (SGBV) Victim-Survivors Ordinance',
    term: '17th Sangguniang Panlungsod',
    year: '2025',
    category: 'Social Protection',
    summary: 'Institutionalizes rapid medical, psychosocial, legal, and protective assistance mechanisms for victim-survivors of sexual and gender-based violence in Butuan City.',
    url: 'https://sp.butuan.gov.ph',
  },
  {
    number: 'Codified Ordinance',
    title: 'Butuan City Traffic and Transportation Management Code',
    term: 'Sangguniang Panlungsod ng Butuan',
    year: 'Codified',
    category: 'Codified Local Law',
    summary: 'Governs traffic rules, public utility vehicle routes, parking zones, road safety enforcement, and administrative penalties across Butuan City.',
    url: 'https://sp.butuan.gov.ph',
  },
  {
    number: 'Codified Ordinance',
    title: 'Butuan City Local Revenue and Tax Code',
    term: 'Sangguniang Panlungsod ng Butuan',
    year: 'Codified',
    category: 'Codified Local Law',
    summary: 'Establishes schedules for local business taxes, real property taxes, regulatory permit fees, and payment deadlines collected by the City Treasurer’s Office.',
    url: 'https://sp.butuan.gov.ph',
  },
  {
    number: 'Codified Ordinance',
    title: 'Butuan City Environment and Solid Waste Management Code',
    term: 'Sangguniang Panlungsod ng Butuan',
    year: 'Codified',
    category: 'Codified Local Law',
    summary: 'Sets rules on waste segregation at source, collection schedules, anti-littering, Agusan River basin protection, and environmental clearances.',
    url: 'https://sp.butuan.gov.ph',
  },
  {
    number: 'Codified Ordinance',
    title: 'Butuan City Public Market Code',
    term: 'Sangguniang Panlungsod ng Butuan',
    year: 'Codified',
    category: 'Codified Local Law',
    summary: 'Regulates stall leasing, sanitation, fair weights and measures, and market operations at Langihan Public Market and other city-run markets.',
    url: 'https://sp.butuan.gov.ph',
  },
  {
    number: 'Codified Ordinance',
    title: 'Butuan City Children’s Welfare Code',
    term: 'Sangguniang Panlungsod ng Butuan',
    year: 'Codified',
    category: 'Social Protection',
    summary: 'Protects children’s rights to health, early childhood care, education, and community safety through city and barangay child protection councils.',
    url: 'https://sp.butuan.gov.ph',
  },
];

export interface Barangay {
  name: string;
  classification: 'Poblacion (Urban)' | 'Non-Poblacion';
  poblacionNo?: number;
}

export const butuanBarangays: Barangay[] = [
  // 27 Poblacion Barangays (Barangays 1 to 27)
  { name: 'Maon', classification: 'Poblacion (Urban)', poblacionNo: 1 },
  { name: 'Golden Ribbon', classification: 'Poblacion (Urban)', poblacionNo: 2 },
  { name: 'Agao', classification: 'Poblacion (Urban)', poblacionNo: 3 },
  { name: 'Rajah Soliman', classification: 'Poblacion (Urban)', poblacionNo: 4 },
  { name: 'Silongan (Datu Silongan)', classification: 'Poblacion (Urban)', poblacionNo: 5 },
  { name: 'Diego Silang', classification: 'Poblacion (Urban)', poblacionNo: 6 },
  { name: 'Dagohoy', classification: 'Poblacion (Urban)', poblacionNo: 7 },
  { name: 'Lapu-Lapu', classification: 'Poblacion (Urban)', poblacionNo: 8 },
  { name: 'Urduja', classification: 'Poblacion (Urban)', poblacionNo: 9 },
  { name: 'Sikatuna', classification: 'Poblacion (Urban)', poblacionNo: 10 },
  { name: 'Humabon', classification: 'Poblacion (Urban)', poblacionNo: 11 },
  { name: 'Tandang Sora', classification: 'Poblacion (Urban)', poblacionNo: 12 },
  { name: 'Leon Kilat', classification: 'Poblacion (Urban)', poblacionNo: 13 },
  { name: 'Limaha', classification: 'Poblacion (Urban)', poblacionNo: 14 },
  { name: 'San Ignacio', classification: 'Poblacion (Urban)', poblacionNo: 15 },
  { name: 'Ong Yiu', classification: 'Poblacion (Urban)', poblacionNo: 16 },
  { name: 'Port Poyohon', classification: 'Poblacion (Urban)', poblacionNo: 17 },
  { name: 'Obrero', classification: 'Poblacion (Urban)', poblacionNo: 18 },
  { name: 'Buhangin', classification: 'Poblacion (Urban)', poblacionNo: 19 },
  { name: 'Baan Riverside', classification: 'Poblacion (Urban)', poblacionNo: 20 },
  { name: 'Mahogany', classification: 'Poblacion (Urban)', poblacionNo: 21 },
  { name: 'Bading', classification: 'Poblacion (Urban)', poblacionNo: 22 },
  { name: 'Holy Redeemer', classification: 'Poblacion (Urban)', poblacionNo: 23 },
  { name: 'Imadejas', classification: 'Poblacion (Urban)', poblacionNo: 24 },
  { name: 'Jose Rizal', classification: 'Poblacion (Urban)', poblacionNo: 25 },
  { name: 'New Society Village', classification: 'Poblacion (Urban)', poblacionNo: 26 },
  { name: 'Bayanihan', classification: 'Poblacion (Urban)', poblacionNo: 27 },

  // 59 Non-Poblacion Barangays (Alphabetical)
  { name: 'Agusan Pequeño', classification: 'Non-Poblacion' },
  { name: 'Ambago', classification: 'Non-Poblacion' },
  { name: 'Amparo', classification: 'Non-Poblacion' },
  { name: 'Ampayon', classification: 'Non-Poblacion' },
  { name: 'Anticala', classification: 'Non-Poblacion' },
  { name: 'Antongalon', classification: 'Non-Poblacion' },
  { name: 'Aupagan', classification: 'Non-Poblacion' },
  { name: 'Baan KM 3', classification: 'Non-Poblacion' },
  { name: 'Babag', classification: 'Non-Poblacion' },
  { name: 'Bancasi', classification: 'Non-Poblacion' },
  { name: 'Banza', classification: 'Non-Poblacion' },
  { name: 'Baobaoan', classification: 'Non-Poblacion' },
  { name: 'Basag', classification: 'Non-Poblacion' },
  { name: 'Bilay', classification: 'Non-Poblacion' },
  { name: 'Bit-os', classification: 'Non-Poblacion' },
  { name: 'Bitan-agan', classification: 'Non-Poblacion' },
  { name: 'Bobon', classification: 'Non-Poblacion' },
  { name: 'Bonbon', classification: 'Non-Poblacion' },
  { name: 'Bugabus', classification: 'Non-Poblacion' },
  { name: 'Bugsukan', classification: 'Non-Poblacion' },
  { name: 'Cabcabon', classification: 'Non-Poblacion' },
  { name: 'Camayahan', classification: 'Non-Poblacion' },
  { name: 'Dankias', classification: 'Non-Poblacion' },
  { name: 'De Oro', classification: 'Non-Poblacion' },
  { name: 'Don Francisco', classification: 'Non-Poblacion' },
  { name: 'Doongan', classification: 'Non-Poblacion' },
  { name: 'Dulag', classification: 'Non-Poblacion' },
  { name: 'Dumalagan', classification: 'Non-Poblacion' },
  { name: 'Florida', classification: 'Non-Poblacion' },
  { name: 'Kinamlutan', classification: 'Non-Poblacion' },
  { name: 'Lemon', classification: 'Non-Poblacion' },
  { name: 'Libertad', classification: 'Non-Poblacion' },
  { name: 'Los Angeles', classification: 'Non-Poblacion' },
  { name: 'Lumbocan', classification: 'Non-Poblacion' },
  { name: 'Maguinda', classification: 'Non-Poblacion' },
  { name: 'Mahay', classification: 'Non-Poblacion' },
  { name: 'Maibu', classification: 'Non-Poblacion' },
  { name: 'Mandamo', classification: 'Non-Poblacion' },
  { name: 'Manila de Bugabus', classification: 'Non-Poblacion' },
  { name: 'Masao', classification: 'Non-Poblacion' },
  { name: 'Maug', classification: 'Non-Poblacion' },
  { name: 'Nong-nong', classification: 'Non-Poblacion' },
  { name: 'Pagatpatan', classification: 'Non-Poblacion' },
  { name: 'Pangabugan', classification: 'Non-Poblacion' },
  { name: 'Pianing', classification: 'Non-Poblacion' },
  { name: 'Pigdaulan', classification: 'Non-Poblacion' },
  { name: 'Pinamanculan', classification: 'Non-Poblacion' },
  { name: 'Salvacion', classification: 'Non-Poblacion' },
  { name: 'San Mateo', classification: 'Non-Poblacion' },
  { name: 'San Vicente', classification: 'Non-Poblacion' },
  { name: 'Santo Niño', classification: 'Non-Poblacion' },
  { name: 'Sumile', classification: 'Non-Poblacion' },
  { name: 'Sumilihon', classification: 'Non-Poblacion' },
  { name: 'Tagabaca', classification: 'Non-Poblacion' },
  { name: 'Taguibo', classification: 'Non-Poblacion' },
  { name: 'Taligaman', classification: 'Non-Poblacion' },
  { name: 'Tiniwisan', classification: 'Non-Poblacion' },
  { name: 'Tungao', classification: 'Non-Poblacion' },
  { name: 'Villa Kananga', classification: 'Non-Poblacion' },
];

export interface HotlineGroup {
  agency: string;
  category: 'Disaster & Medical' | 'Fire' | 'Police' | 'City Hall';
  description: string;
  numbers: { label: string; number: string }[];
  email?: string;
}

export const emergencyHotlines: HotlineGroup[] = [
  {
    agency: 'CDRRMD (Disaster & Medical Emergency)',
    category: 'Disaster & Medical',
    description: '24/7 flood monitoring, rescue dispatch, and emergency medical response in Butuan City.',
    numbers: [
      { label: 'Emergency & Medical Calls', number: '0921-768-7287' },
      { label: 'Disaster Response 1', number: '0963-816-7159' },
      { label: 'Disaster Response 2', number: '0951-387-7123' },
    ],
    email: 'cdrrmobutuan2016@gmail.com',
  },
  {
    agency: 'Bureau of Fire Protection (BFP Butuan)',
    category: 'Fire',
    description: 'Fire emergencies, fire suppression, and technical rescue across Butuan City.',
    numbers: [
      { label: 'Central Station Short Code', number: '160' },
      { label: 'Landline 1', number: '(085) 342-8217' },
      { label: 'Landline 2', number: '(085) 815-0160' },
      { label: 'Mobile Hotline', number: '0910-667-0623' },
    ],
  },
  {
    agency: 'Butuan City Police Office (PNP – BCPO)',
    category: 'Police',
    description: '24/7 police assistance across Butuan City Police Stations 1–5 and Mobile Force Company.',
    numbers: [
      { label: 'Police Station 1', number: '0998-598-7293 / (085) 342-2160' },
      { label: 'Police Station 2', number: '0998-598-7296 / (085) 345-5245' },
      { label: 'Police Station 3', number: '0998-598-7297 / (085) 342-2825' },
      { label: 'Police Station 4', number: '0998-598-7300 / (085) 342-5321' },
      { label: 'Police Station 5', number: '0998-598-7302 / 0921-347-3998' },
      { label: 'Butuan City Mobile Force Company', number: '0930-297-0041' },
    ],
  },
  {
    agency: 'Butuan City Hall — Office of the City Mayor',
    category: 'City Hall',
    description: 'General City Hall inquiries, executive office assistance, and referrals.',
    numbers: [
      { label: 'Mayor’s Office Landline', number: '(085) 342-3074' },
      { label: 'Mayor’s Office Fax', number: '(085) 225-5737' },
    ],
  },
];
