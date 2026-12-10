/**
 * Official Directory of Offices, Satellite Offices, Main Health Centers,
 * Feedback & Complaints Mechanism, and Mandate/Vision/Mission from the
 * City Government of Butuan Citizen's Charter 2026 (1st Edition),
 * Pages 3 & 1537–1542.
 */

export interface SatelliteOffice {
  name: string;
  address: string;
  contact?: string;
  email?: string;
}

export interface CharterOfficeContact {
  slug: string;
  name: string;
  acronym: string;
  topic: string;
  address: string;
  email?: string;
  phone?: string;
  satellites?: SatelliteOffice[];
}

export const charterVisionMission = {
  edition: "City Government of Butuan Citizen's Charter 2026 (1st Edition)",
  thrust: 'ButuanON, A City Ascending',
  vision:
    "A Great Hub City of Opportunities for all that spurs and supports Caraga's sustainable growth and development.",
  mission:
    'We want BUTUAN to be a VIBRANT, COMPETITIVE, LIVABLE, and SUSTAINABLE SMART ECO CITY.',
  sectoralGoals: [
    'Secured, empowered and culture-oriented citizenry',
    'Ascending, competitive and inclusive economy',
    'Climate-adaptive, innovative and safe infrastructure',
    'Green, smart and resilient environment',
    'Transparent, efficient and effective governance',
  ],
};

export const feedbackMechanism = {
  howToSendFeedback:
    'Client Satisfaction Feedback Forms are readily available at every office receiving area and the Public Help Desk at the City Hall lobby, with designated drop boxes on site.',
  processingSla:
    'Feedback requiring action is routed to the Head of Office, City Administrator, or Office of the City Mayor. The concerned department must submit a reply within three (3) days upon receipt of the transmittal.',
  howToFileComplaint:
    'Fill out a Client Satisfaction Feedback Form at any receiving desk, submit a complaint letter addressed to the City Mayor, email the concerned office, or message the official Facebook Page of the concerned office.',
  nationalHotlines: [
    {
      agency: 'Anti-Red Tape Authority (ARTA)',
      contact: 'complaints@arta.gov.ph · (02) 8478-5093',
      detail: 'Report Citizen’s Charter violations, delays, or red tape.',
    },
    {
      agency: 'Presidential Complaint Center (PCC)',
      contact: '8888 (24/7 Citizens’ Complaint Hotline)',
      detail: 'National citizen grievance and public service hotline.',
    },
    {
      agency: 'CSC Contact Center ng Bayan (CCB)',
      contact: '0908-881-6565 (SMS)',
      detail: 'Civil Service Commission feedback & public service assistance.',
    },
  ],
};

export const CHARTER_TOPICS = [
  {
    id: 'Business & Permits',
    label: 'Business & Permits',
    summary: 'Business permits, renewals, market stalls, tourism & procurement',
  },
  {
    id: 'Civil Registry & IDs',
    label: 'Civil Registry & IDs',
    summary: 'Birth, marriage, death certificates, annotations & RA 9048',
  },
  {
    id: 'Health & Hospital',
    label: 'Health & Hospital',
    summary: 'Health centers, sanitary permits, vaccines & Butuan Medical Center',
  },
  {
    id: 'Social Welfare & Seniors',
    label: 'Social Welfare & Seniors',
    summary: 'OSCA Senior ID, PWD ID, Solo Parent, PhilHealth & financial aid',
  },
  {
    id: 'Property, Building & Housing',
    label: 'Property, Building & Housing',
    summary: 'Building & electrical permits, tax declarations, zoning & housing',
  },
  {
    id: 'Taxes & Finance',
    label: 'Taxes & Finance',
    summary: 'Real property tax, cedula, transfer tax, BIR 2307 & clearances',
  },
  {
    id: 'Jobs, Education & Youth',
    label: 'Jobs, Education & Youth',
    summary: 'Scholarships, City Library, SPES, job fairs, skills & city jobs',
  },
  {
    id: 'Environment & Agriculture',
    label: 'Environment & Agriculture',
    summary: 'Anti-rabies, pet spay/neuter, quarry permits, seedlings & farm aid',
  },
  {
    id: 'Infrastructure & Transport',
    label: 'Infrastructure & Transport',
    summary: 'Motorela/tricycle MTOP, pedicab permits, traffic & engineering',
  },
  {
    id: 'Safety, Legal & Public Info',
    label: 'Safety, Legal & Public Info',
    summary: 'CDRRMD rescue, CCTV review, free legal advice & public complaints',
  },
  {
    id: 'Barangay & Governance',
    label: 'Barangay & Governance',
    summary: 'Barangay/SK budget review, CSO accreditation, ordinances & logistics',
  },
] as const;

export const charterOffices: Record<string, CharterOfficeContact> = {
  ocm: {
    slug: 'ocm',
    name: 'Office of the City Mayor',
    acronym: 'OCM',
    topic: 'Barangay & Governance',
    address: '3rd Floor, City Hall Bldg., J.P. Rosales Avenue, Doongan, Butuan City',
    email: 'ocm@butuan.gov.ph',
    phone: '0999-889-4085 | (085) 342-3074',
  },
  cbpld: {
    slug: 'cbpld',
    name: 'City Business Permits and Licensing Department',
    acronym: 'CBPLD',
    topic: 'Business & Permits',
    address: '1st Floor, City Hall Bldg., J.P. Rosales Avenue, Doongan, Butuan City',
    email: 'cbpld@butuan.gov.ph',
  },
  cbd: {
    slug: 'cbd',
    name: 'City Budget Department',
    acronym: 'CBD',
    topic: 'Barangay & Governance',
    address: '2nd Floor, City Hall Bldg., J.P. Rosales Avenue, Doongan, Butuan City',
    email: 'cbd@butuan.gov.ph',
  },
  ced: {
    slug: 'ced',
    name: 'City Engineering Department',
    acronym: 'CED',
    topic: 'Infrastructure & Transport',
    address: '1st Floor, City Hall Bldg., J.P. Rosales Avenue, Doongan, Butuan City',
    email: 'ced@butuan.gov.ph',
    phone: '(085) 225-0272',
  },
  ciasd: {
    slug: 'ciasd',
    name: 'City Internal Audit Services Department',
    acronym: 'CIASD',
    topic: 'Barangay & Governance',
    address: '3rd Floor, City Hall Bldg., J.P. Rosales Avenue, Doongan, Butuan City',
    email: 'ciasd@butuan.gov.ph',
  },
  cgsd: {
    slug: 'cgsd',
    name: 'City General Services Department',
    acronym: 'CGSD',
    topic: 'Barangay & Governance',
    address: 'City Hall Bldg. & Warehouse Management Facility, Motorpool Compound, Doongan, Butuan City',
    phone: '(085) 817-5259',
  },
  cenrd: {
    slug: 'cenrd',
    name: 'City Environment and Natural Resources Department',
    acronym: 'CENRD',
    topic: 'Environment & Agriculture',
    address: 'CARBDP Bldg., Motorpool Compound, Brgy. Doongan, Butuan City',
    email: 'cenrd@butuan.gov.ph',
  },
  cesd: {
    slug: 'cesd',
    name: 'City Employment Services Department',
    acronym: 'CESD',
    topic: 'Jobs, Education & Youth',
    address: 'Basement, City Hall Bldg., J.P. Rosales Avenue, Doongan, Butuan City',
    email: 'cesd@butuan.gov.ph',
    phone: '0930-086-8984 | (085) 226-1366',
    satellites: [
      {
        name: 'DOP Government Center Satellite Office',
        address: 'DOP Building, Government Center, Tiniwisan, Butuan City',
        contact: '(085) 226-1366',
      },
    ],
  },
  cictd: {
    slug: 'cictd',
    name: 'City Information and Communications Technology Department',
    acronym: 'CICTD',
    topic: 'Safety, Legal & Public Info',
    address: '2nd Floor, City Hall Bldg., J.P. Rosales Avenue, Doongan, Butuan City',
    email: 'cictd@butuan.gov.ph',
  },
  cld: {
    slug: 'cld',
    name: 'City Legal Department',
    acronym: 'CLD',
    topic: 'Safety, Legal & Public Info',
    address: '2nd Floor, City Hall Bldg., J.P. Rosales Avenue, Doongan, Butuan City',
    email: 'cld@butuan.gov.ph',
    phone: '(085) 225-4316',
  },
  sp: {
    slug: 'sp',
    name: 'Sangguniang Panlungsod',
    acronym: 'SP',
    topic: 'Barangay & Governance',
    address: 'SP Building, City Hall Grounds, Brgy. Doongan, Butuan City',
    email: 'clmd@butuan.gov.ph',
  },
  cpdd: {
    slug: 'cpdd',
    name: 'City Planning and Development Department',
    acronym: 'CPDD',
    topic: 'Property, Building & Housing',
    address: '3rd Floor, City Hall Bldg., J.P. Rosales Avenue, Doongan, Butuan City',
    email: 'cpdd@butuan.gov.ph',
    phone: '0923-214-2698',
  },
  ctcad: {
    slug: 'ctcad',
    name: 'City Tourism and Cultural Affairs Department',
    acronym: 'CTCAD',
    topic: 'Business & Permits',
    address: 'J.C. Aquino Training Center, City Sports Complex, Brgy. Libertad, Butuan City',
    email: 'ctcad@butuan.gov.ph',
    phone: '0953-422-1017',
  },
  ctd: {
    slug: 'ctd',
    name: 'City Treasury Department',
    acronym: 'CTD',
    topic: 'Taxes & Finance',
    address: '1st Floor, City Hall Bldg., J.P. Rosales Avenue, Doongan, Butuan City',
    email: 'ctd@butuan.gov.ph',
  },
  cttmd: {
    slug: 'cttmd',
    name: 'City Transportation and Traffic Management Department',
    acronym: 'CTTMD',
    topic: 'Infrastructure & Transport',
    address: 'CARBDP Compound, Barangay Doongan, Butuan City',
    email: 'cttmd@butuan.gov.ph',
    phone: '0985-795-2039 | 0961-998-2079 | 0967-198-7468',
    satellites: [
      {
        name: 'Libertad Satellite Office',
        address: 'J.C. Aquino Multi-Purpose Bldg., Sports Complex, Brgy. Libertad, Butuan City',
      },
    ],
  },
  cpmd: {
    slug: 'cpmd',
    name: 'City Procurement Management Department',
    acronym: 'CPMD',
    topic: 'Business & Permits',
    address: 'Basement, City Hall Bldg., J.P. Rosales Avenue, Doongan, Butuan City',
    email: 'cpmd@butuan.gov.ph',
  },
  cad: {
    slug: 'cad',
    name: 'City Accounting Department',
    acronym: 'CAD',
    topic: 'Taxes & Finance',
    address: 'City Hall Bldg., J.P. Rosales Avenue, Doongan, Butuan City',
    email: 'cad@butuan.gov.ph',
  },
  casd: {
    slug: 'casd',
    name: 'City Assessment Services Department',
    acronym: 'CASD',
    topic: 'Property, Building & Housing',
    address: '1st Floor, City Hall Bldg., J.P. Rosales Avenue, Doongan, Butuan City',
    email: 'casd@butuan.gov.ph',
  },
  cbmd: {
    slug: 'cbmd',
    name: 'City Building Management Department',
    acronym: 'CBMD',
    topic: 'Property, Building & Housing',
    address: '2nd Floor, City Hall Bldg., J.P. Rosales Avenue, Doongan, Butuan City',
    email: 'cbmd@butuan.gov.ph',
  },
  cdrrmd: {
    slug: 'cdrrmd',
    name: 'City Disaster Risk Reduction and Management Department',
    acronym: 'CDRRMD',
    topic: 'Safety, Legal & Public Info',
    address: 'OPCEN, City Hall Grounds, Brgy. Doongan, Butuan City',
    email: 'cdrrmd@butuan.gov.ph',
    phone: '0921-768-7287 (Medical) | 0963-816-7159 / 0951-387-7123 (Disaster)',
  },
  cemd: {
    slug: 'cemd',
    name: 'City Executive Management Department',
    acronym: 'CEMD',
    topic: 'Safety, Legal & Public Info',
    address: '3rd Floor, City Hall Bldg., J.P. Rosales Avenue, Doongan, Butuan City',
    email: 'cemd@butuan.gov.ph',
  },
  chd: {
    slug: 'chd',
    name: 'City Health Department',
    acronym: 'CHD',
    topic: 'Health & Hospital',
    address: 'BMC Compound, Brgy. Tiniwisan, Butuan City',
    email: 'chd@butuan.gov.ph',
    phone: '(085) 816-3731',
    satellites: [
      {
        name: 'CHD Satellite Office (City Hall / CBPLD)',
        address: 'Ground Floor, City Hall Bldg., J.P. Rosales Ave., Doongan, Butuan City',
        contact: '0906-181-6429',
      },
      {
        name: 'Ampayon Main Health Center',
        address: 'Purok 3B, Brgy. Ampayon, Butuan City',
        contact: '0919-747-3356',
      },
      {
        name: 'Bilay Main Health Center',
        address: 'Purok 5, Brgy. Bilay, Butuan City',
        contact: '0956-642-6767',
      },
      {
        name: 'Dulag Main Health Center',
        address: 'Purok 5, Brgy. Dulag, Butuan City',
        contact: '0920-784-9264',
      },
      {
        name: 'Libertad Main Health Center',
        address: '5th St., Village 2, Brgy. Libertad, Butuan City',
        contact: '0991-647-4172',
      },
      {
        name: 'Obrero Main Health Center',
        address: 'Anselmo St., Brgy. Obrero, Butuan City',
        contact: '(085) 816-3468',
      },
    ],
  },
  chrmd: {
    slug: 'chrmd',
    name: 'City Human Resource Management Department',
    acronym: 'CHRMD',
    topic: 'Jobs, Education & Youth',
    address: '2nd Floor, City Hall Bldg., J.P. Rosales Avenue, Doongan, Butuan City',
    email: 'chrmd@butuan.gov.ph',
  },
  bmc: {
    slug: 'bmc',
    name: 'Butuan Medical Center',
    acronym: 'BMC',
    topic: 'Health & Hospital',
    address: 'Barangay Tiniwisan / Km. 5 Baan Highway, Butuan City',
    email: 'bmc@butuan.gov.ph',
  },
  cswdd: {
    slug: 'cswdd',
    name: 'City Social Welfare and Development Department',
    acronym: 'CSWDD',
    topic: 'Social Welfare & Seniors',
    address: 'J.P. Rosales Ave., Brgy. Tandang Sora, Butuan City',
    email: 'cswdd@butuan.gov.ph',
    satellites: [
      {
        name: 'Office of Senior Citizen Affairs (OSCA)',
        address: 'At the back of City Library, Brgy. Doongan, Butuan City',
        email: 'butuanosca@gmail.com',
      },
      {
        name: 'Persons with Disability Affairs Office (PDAO)',
        address: 'In front of Registry of Deeds, Brgy. Doongan, Butuan City',
        email: 'pdao.lgu.butuan@gmail.com',
      },
    ],
  },
  cavd: {
    slug: 'cavd',
    name: 'City Agriculture and Veterinary Department',
    acronym: 'CAVD',
    topic: 'Environment & Agriculture',
    address: 'DOP Bldg., DOP Regional Center, Brgy. Tiniwisan, Butuan City',
    email: 'cavd@butuan.gov.ph',
    phone: '(085) 817-8488 / 817-8486 | 0951-752-2659',
    satellites: [
      {
        name: 'Swine Semen Processing Center',
        address: 'Purok 8, Taguibo, Butuan City',
        contact: '0998-184-9084',
      },
      {
        name: 'Butuan City Animal Pound Center',
        address: 'Purok 4, Upper Doongan, Butuan City',
        contact: '0950-217-1682',
      },
      {
        name: 'De Oro Ajecc Slaughterhouse – Meat Inspector’s Office',
        address: 'Brgy. Obrero, Butuan City',
        contact: '0949-862-4726',
      },
    ],
  },
  cedd: {
    slug: 'cedd',
    name: 'City Education Development Department',
    acronym: 'CEDD',
    topic: 'Jobs, Education & Youth',
    address: 'City Library 2nd Floor, J.P. Rosales Avenue, Doongan, Butuan City',
    email: 'cedd@butuan.gov.ph',
    phone: '(085) 225-6743 | 0951-812-8248',
  },
  cebdd: {
    slug: 'cebdd',
    name: 'City Economic and Business Development Department',
    acronym: 'CEBDD',
    topic: 'Business & Permits',
    address: '2nd Floor, Integrated Bus Terminal Bldg., Brgy. Port Poyohon, Butuan City',
    email: 'cebdd@butuan.gov.ph',
    satellites: [
      {
        name: 'Langihan Public Market Sub-Office',
        address: '2nd Floor, Langihan Public Market, Langihan Road, Brgy. Holy Redeemer, Butuan City',
      },
      {
        name: 'Libertad Sports Complex Sub-Office',
        address: 'Jose Aquino Sr. Multi-Purpose Bldg., Sports Complex, Brgy. Libertad, Butuan City',
      },
    ],
  },
  chhdd: {
    slug: 'chhdd',
    name: 'City Housing and Homesite Development Department',
    acronym: 'CHHDD',
    topic: 'Property, Building & Housing',
    address: '2nd Floor, City Hall Bldg., J.P. Rosales Avenue, Doongan, Butuan City',
    email: 'chhdd@butuan.gov.ph',
    phone: '0975-211-0827',
  },
  ccrd: {
    slug: 'ccrd',
    name: 'City Civil Registry Department',
    acronym: 'CCRD',
    topic: 'Civil Registry & IDs',
    address: '1st Floor, City Hall Bldg., J.P. Rosales Avenue, Doongan, Butuan City',
    email: 'ccrd@butuan.gov.ph',
    phone: '0975-844-2831',
  },
};

export const charterOfficeList: CharterOfficeContact[] = Object.values(charterOffices);
