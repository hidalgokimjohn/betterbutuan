/**
 * Official Butuan City Elected Officials, Portrait Photos, and 17th Sangguniang
 * Panlungsod Standing Committees sourced from https://www.butuan.gov.ph/city-officials/
 */

export interface OfficialProfile {
  name: string;
  title: string;
  branch: 'Executive' | 'Congressional' | 'Legislative' | 'Ex-Officio';
  image: string;
  term: string;
  roleDetail: string;
  office: string;
  chairs: string[];
  viceChairs: string[];
  memberships: string[];
}

export interface StandingCommittee {
  title: string;
  chairman: string;
  viceChairman: string;
  members: string[];
}

export const officialLogos = {
  citySeal: 'images/logos/butuan-city-seal.png',
  citySealSmall: 'images/logos/butuan-city-seal-sm.png',
  sourceUrl: 'https://www.butuan.gov.ph/',
};

export const officialProfiles: OfficialProfile[] = [
  {
    "name": "Hon. Lawrence Lemuel H. Fortun",
    "title": "City Mayor",
    "branch": "Executive",
    "image": "images/officials/hon-lawrence-lemuel-h-fortun.jpg",
    "term": "2025–2028",
    "roleDetail": "Chief Executive of the City Government of Butuan",
    "office": "3rd Floor, City Hall Bldg., J.P. Rosales Ave., Doongan",
    "chairs": [],
    "viceChairs": [],
    "memberships": []
  },
  {
    "name": "Hon. Reynante B. Desiata",
    "title": "City Vice Mayor",
    "branch": "Executive",
    "image": "images/officials/hon-reynante-b-desiata.jpg",
    "term": "2025–2028",
    "roleDetail": "Presiding Officer, 17th Sangguniang Panlungsod",
    "office": "SP Building, City Hall Grounds, Brgy. Doongan",
    "chairs": [],
    "viceChairs": [],
    "memberships": []
  },
  {
    "name": "Cong. Jose S. Aquino II",
    "title": "Congressman",
    "branch": "Congressional",
    "image": "images/officials/cong-jose-s-aquino-ii.jpg",
    "term": "2025–2028",
    "roleDetail": "Representative, 1st District of Agusan del Norte / Lone District of Butuan City",
    "office": "House of Representatives / Butuan District Office",
    "chairs": [],
    "viceChairs": [],
    "memberships": []
  },
  {
    "name": "Hon. Ronaldo C. Montero",
    "title": "SP Member",
    "branch": "Legislative",
    "image": "images/officials/hon-ronaldo-c-montero.jpg",
    "term": "2025–2028",
    "roleDetail": "City Councilor, 17th Sangguniang Panlungsod",
    "office": "SP Building, City Hall Grounds, Brgy. Doongan",
    "chairs": [
      "Committee on Development Planning and Land Use",
      "Committee on Infrastructure and Utilities"
    ],
    "viceChairs": [
      "Committee on Economic Enterprise",
      "Committee on Franchises, Licenses, and Permits"
    ],
    "memberships": [
      "Committee on Appropriations",
      "Committee on Barangay Affairs",
      "Committee on Disaster Risk Reduction and Climate Change Adaptation",
      "Committee on Family, Women, and Children'S Welfare",
      "Committee on Good Government, Ethics, and Human Rights",
      "Committee on Transportation and Traffic Management",
      "Committee on Ways and Means",
      "Committee on Civil Service and Reorganization"
    ]
  },
  {
    "name": "Hon. Theodore Gabriel T. Salcedo",
    "title": "SP Member",
    "branch": "Legislative",
    "image": "images/officials/hon-theodore-gabriel-t-salcedo.jpg",
    "term": "2025–2028",
    "roleDetail": "City Councilor, 17th Sangguniang Panlungsod",
    "office": "SP Building, City Hall Grounds, Brgy. Doongan",
    "chairs": [
      "Committee on Civil Service and Reorganization",
      "Committee on Health and Sanitation"
    ],
    "viceChairs": [
      "Committee on Social Welfare",
      "Committee on Ways and Means"
    ],
    "memberships": [
      "Committee on Agriculture, Fisheries, and Agro-Forestry, and Animal Welfare",
      "Committee on Barangay Affairs",
      "Committee on Economic Enterprise",
      "Committee on Education",
      "Committee on Family, Women, and Children'S Welfare",
      "Committee on Franchises, Licenses, and Permits",
      "Committee on Laws, Rules and Styles",
      "Committee on Science and Technology",
      "Committee on Transportation and Traffic Management"
    ]
  },
  {
    "name": "Hon. Victor Vicente G. Plaza",
    "title": "SP Member",
    "branch": "Legislative",
    "image": "images/officials/hon-victor-vicente-g-plaza.jpg",
    "term": "2025–2028",
    "roleDetail": "City Councilor, 17th Sangguniang Panlungsod",
    "office": "SP Building, City Hall Grounds, Brgy. Doongan",
    "chairs": [
      "Committee on Social Welfare",
      "Committee on Tourism, Culture, Arts, and Heritage"
    ],
    "viceChairs": [
      "Committee on Health and Sanitation",
      "Committee on Laws, Rules, and Styles"
    ],
    "memberships": [
      "Committee on Agriculture, Fisheries, and Agro-Forestry, and Animal Welfare",
      "Committee on Development Planning and Land Use",
      "Committee on Economic Enterprise",
      "Committee on Environment and Natural Resources",
      "Committee on Housing and Human Resettlement",
      "Committee on Infrastructure and Utilities",
      "Committee on Science and Technology",
      "Committee on Trade, Industry, and Cooperatives",
      "Committee on Ways and Means"
    ]
  },
  {
    "name": "Hon. Arturo P. Gado",
    "title": "SP Member",
    "branch": "Legislative",
    "image": "images/officials/hon-arturo-p-gado.jpg",
    "term": "2025–2028",
    "roleDetail": "City Councilor, 17th Sangguniang Panlungsod",
    "office": "SP Building, City Hall Grounds, Brgy. Doongan",
    "chairs": [
      "Committee on Agriculture, Fisheries and Agroforestry, and Animal Welfare",
      "Committee on Disaster Risk Reduction and Climate Change Adaptation"
    ],
    "viceChairs": [
      "Committee on Environment and Natural Resources",
      "Committee on Transportation and Traffic Management"
    ],
    "memberships": [
      "Committee on Appropriations and Accounts",
      "Committee on Civil Service and Reorganization",
      "Committee on Franchises, Licenses, and Permits",
      "Committee on Good Government, Ethics and Human Rights",
      "Committee on Laws Rules and Styles",
      "Committee on People Participation",
      "Committee on Public Order and Safety",
      "Committee on Ways and Means",
      "Committee on Labor, Employment, and Human Resources"
    ]
  },
  {
    "name": "Hon. Clint T. Dabalos",
    "title": "SP Member",
    "branch": "Legislative",
    "image": "images/officials/hon-clint-t-dabalos.jpg",
    "term": "2025–2028",
    "roleDetail": "City Councilor, 17th Sangguniang Panlungsod",
    "office": "SP Building, City Hall Grounds, Brgy. Doongan",
    "chairs": [
      "Committee on Transaportation and Traffic Management",
      "Committee on Ways and Means"
    ],
    "viceChairs": [
      "Committee on Good Government, Ethics, and Human Rights",
      "Committee on People Participation"
    ],
    "memberships": [
      "Committee on Appropriations",
      "Committee on Development Planning and Land Use",
      "Committee on Family, Women, and Children'S Welfare",
      "Committee on Franchises, Licenses, and Permtis",
      "Committee on Health and Sanitation",
      "Committee on Housing and Human Resettlement",
      "Committee on Labor, Employment, and Human Resources",
      "Committee on Public Order and Safety",
      "Committee on Disaster Risk Reduction and Climate Change Adaptation"
    ]
  },
  {
    "name": "Hon. Dendo G. Udarbe",
    "title": "SP Member",
    "branch": "Legislative",
    "image": "images/officials/hon-dendo-g-udarbe.jpg",
    "term": "2025–2028",
    "roleDetail": "City Councilor, 17th Sangguniang Panlungsod",
    "office": "SP Building, City Hall Grounds, Brgy. Doongan",
    "chairs": [
      "Committee on Appropriations",
      "Committee on Franchises, Licenses, and Permits"
    ],
    "viceChairs": [
      "Committee on Education",
      "Committee on Labor, Employment, and Human Resources"
    ],
    "memberships": [
      "Committee on Disaster Risk Reduction and Climate Change Adaptation",
      "Committee on Economic Enterprise",
      "Committee on Good Government, Ethics, and Human Rights",
      "Committee on Housing and Human Resettlement",
      "Committee on People Participation",
      "Committee on Tourism, Culture, Arts and Heritage",
      "Committee on Trade, Industry, and Cooperatives",
      "Committee on Transportation and Traffic Management",
      "Committee on Youth, Sports, and Recreation"
    ]
  },
  {
    "name": "Hon. Dennis M. Bacala",
    "title": "SP Member",
    "branch": "Legislative",
    "image": "images/officials/hon-dennis-m-bacala.jpg",
    "term": "2025–2028",
    "roleDetail": "City Councilor, 17th Sangguniang Panlungsod",
    "office": "SP Building, City Hall Grounds, Brgy. Doongan",
    "chairs": [
      "Committee on Environment and Natural Resources",
      "Committee on Public Order and Safety"
    ],
    "viceChairs": [
      "Committee Barangay Affairs",
      "Committee on Infrastructure and Utilities"
    ],
    "memberships": [
      "Committee on Development Planning and Land Use",
      "Committee on Disaster Risk Reduction and Climate Change Adaptation",
      "Committee on Education",
      "Committee on Good Government, Ethics, and Human Rights",
      "Committee on Labor, Employment, and Human Resources",
      "Committee on Laws, Rules and Styles",
      "Committee on Social Welfare",
      "Committee on Tourism, Culture, Arts, and Heritage",
      "Committee on Youth, Sports, and Recreation"
    ]
  },
  {
    "name": "Hon. Ferdinand E. Nalcot",
    "title": "SP Member",
    "branch": "Legislative",
    "image": "images/officials/hon-ferdinand-e-nalcot.jpg",
    "term": "2025–2028",
    "roleDetail": "City Councilor, 17th Sangguniang Panlungsod",
    "office": "SP Building, City Hall Grounds, Brgy. Doongan",
    "chairs": [
      "Committee Labor, Employment, and Human Resources",
      "Committee on People Participation"
    ],
    "viceChairs": [
      "Committee on Appropriations",
      "Committee on Trade, Industry, and Cooperatives"
    ],
    "memberships": [
      "Committee on Agriculture, Fisheries, and Agro-Forestry, and Annual Animal Welfare",
      "Committee on Education",
      "Committee on Family, Women, and Children'S Welfare",
      "Committee on Health and Sanitation",
      "Committee on Infrastructure and Utilities",
      "Committee on Public Order and Safety",
      "Committee on Social Welfare",
      "Committee on Transportation and Traffic Management",
      "Committee on Youth, Sports, and Recreation"
    ]
  },
  {
    "name": "Hon. Gian Carlo M. Sanchez",
    "title": "SP Member",
    "branch": "Legislative",
    "image": "images/officials/hon-gian-carlo-m-sanchez.jpg",
    "term": "2025–2028",
    "roleDetail": "City Councilor, 17th Sangguniang Panlungsod",
    "office": "SP Building, City Hall Grounds, Brgy. Doongan",
    "chairs": [
      "Committee on Economic Enterprise",
      "Committee on Trade, Industry, and Cooperatives"
    ],
    "viceChairs": [
      "Committee on Science and Technology",
      "Committee on Youth, Sports, and Recreation"
    ],
    "memberships": [
      "Committee on Barangay Affairs",
      "Committee on Development Planning and Land Use",
      "Committee on Franchises, Licenses, and Permits",
      "Committee on Housing and Human Resettlement",
      "Committee on Infrastructure and Utilities",
      "Committee on Labor, Employment, and Human Resources",
      "Committee on Tourism, Culture, Arts, and Heritage",
      "Committee on Ways and Means",
      "Committee on Social Welfare"
    ]
  },
  {
    "name": "Hon. Glenn C. Carampatana",
    "title": "SP Member",
    "branch": "Legislative",
    "image": "images/officials/hon-glenn-c-carampatana.jpg",
    "term": "2025–2028",
    "roleDetail": "City Councilor, 17th Sangguniang Panlungsod",
    "office": "SP Building, City Hall Grounds, Brgy. Doongan",
    "chairs": [
      "Committee on Education",
      "Committee on Laws, Rules, and Styles"
    ],
    "viceChairs": [
      "Committee on Agriculture, Fisheries, and Agro-Forestry, and Animal Welfare",
      "Committee on Tourism, Culture, Arts, and Heritage"
    ],
    "memberships": [
      "Committee on Disaster Risk Reduction and Climate Change Adaptation",
      "Committee on Economic Enterprise",
      "Committee on Family, Women, and Children'S Welfare",
      "Committee on Good Government, Ethics, and Human Rights",
      "Committee on Labor, Employment, and Human Resources",
      "Committee on Science and Technology",
      "Committee on Social Welfare",
      "Committee on Trade, Industry, and Cooperatives",
      "Committee on Youth, Sports, and Recreation"
    ]
  },
  {
    "name": "Hon. Marlon R. Labis",
    "title": "SP Member",
    "branch": "Legislative",
    "image": "images/officials/hon-marlon-r-labis.jpg",
    "term": "2025–2028",
    "roleDetail": "City Councilor, 17th Sangguniang Panlungsod",
    "office": "SP Building, City Hall Grounds, Brgy. Doongan",
    "chairs": [
      "Committee on Housing and Human Resettlement",
      "Committee on Science and Technology"
    ],
    "viceChairs": [
      "Committee on Disaster Risk Reduction and Climate Change Adaptation",
      "Committee on Public Order and Safety"
    ],
    "memberships": [
      "Committee on Civil Service and Reorganization",
      "Committee on Education",
      "Committee on Environment and Natural Resources",
      "Committee on Laws, Rules and Styles",
      "Committee on Infrastructure and Utilities",
      "Committee on People Participation",
      "Committee on Tourism, Culture, Arts, and Heritage",
      "Committee on Trade, Industry, and Cooperatives",
      "Committee on Youth, Sports, and Recreation"
    ]
  },
  {
    "name": "Hon. Rema D. Erigbuagas-Burdeos",
    "title": "SP Member",
    "branch": "Legislative",
    "image": "images/officials/hon-rema-d-erigbuagas-burdeos.jpg",
    "term": "2025–2028",
    "roleDetail": "City Councilor, 17th Sangguniang Panlungsod",
    "office": "SP Building, City Hall Grounds, Brgy. Doongan",
    "chairs": [
      "Committee on Family, Women, and Children'S Welfare",
      "Committee on Good Government, Ethics, and Human Rights"
    ],
    "viceChairs": [
      "Committee on Development Planning and Land Use"
    ],
    "memberships": [
      "Committee on Agriculture, Fisheries, and Agro-Forestry, and Animal Welfare",
      "Committee on Barangay Affairs",
      "Committee on Economic Enterprise",
      "Committee on Environment and Natural Resources",
      "Committee on Health and Sanitation",
      "Committee on People Participation",
      "Committee on Public Order and Safety",
      "Committee on Science and Technology",
      "Committee on Social Welfare"
    ]
  },
  {
    "name": "Hon. Gemma P. Tabada",
    "title": "SP Member, President Liga ng mga Barangay",
    "branch": "Ex-Officio",
    "image": "images/officials/hon-gemma-p-tabada.jpg",
    "term": "2025–2028",
    "roleDetail": "Ex-Officio Member — President, Liga ng mga Barangay",
    "office": "SP Building, City Hall Grounds, Brgy. Doongan",
    "chairs": [
      "Committee on Barangay Affairs"
    ],
    "viceChairs": [
      "Committee on Family, Women and Children'S Welfare",
      "Committee on Housing and Human Resettlement"
    ],
    "memberships": [
      "Committee on Appropriations",
      "Committee on Civil Service and Reorganization",
      "Committee on Development Planning and Land Use",
      "Committee on Education",
      "Committee on Environment and Natural Resources",
      "Committee on Franchises, Licenses, and Permits",
      "Committee on Health and Sanitation",
      "Committee on Laws, Rules, and Styles",
      "Committee on Infrastructure and Utilities",
      "Committee on People Participation"
    ]
  },
  {
    "name": "Hon. Joseph Manuel L. Morcilla",
    "title": "SP Member, President SK Federation",
    "branch": "Ex-Officio",
    "image": "images/officials/hon-joseph-manuel-l-morcilla.jpg",
    "term": "2025–2028",
    "roleDetail": "Ex-Officio Member — President, Sangguniang Kabataan Federation",
    "office": "SP Building, City Hall Grounds, Brgy. Doongan",
    "chairs": [
      "Committee on Youth, Sports, and Recreation"
    ],
    "viceChairs": [
      "Committee on Civil Service and Reorganization"
    ],
    "memberships": [
      "Committee on Agriculture, Fisheries, and Agro-Forestry, and Animal Welfare",
      "Committee on Appropriations",
      "Committee on Barangay Affairs",
      "Committee on Environment and Natural Resources",
      "Committee on Health and Sanitation",
      "Committee on Public Order and Safety",
      "Committee on Science and Technology",
      "Committee on Toursim, Culture, Arts and Hertitage",
      "Committee on Trade, Industry, and Cooperatives",
      "Committee on Transportation and Traffic Management",
      "Committee on Ways and Means"
    ]
  }
];

export const standingCommittees: StandingCommittee[] = [
  {
    "title": "Committee on Agriculture, Fisheries and Agro-Forestry",
    "chairman": "Hon. Arturo P. Gado",
    "viceChairman": "Hon. Glenn C. Carampatana",
    "members": [
      "Hon. Theodore Gabriel T. Salcedo",
      "Hon. Victor Vicente G. Plaza",
      "Hon. Ferdinand E. Nalcot",
      "Hon. Rema D. Erigbuagas-Burdeos",
      "Hon. Joseph Manuel L. Morcilla"
    ]
  },
  {
    "title": "Committee on Appropriations",
    "chairman": "Hon. Dendo G. Udarbe",
    "viceChairman": "Hon. Ferdinand E. Nalcot",
    "members": [
      "Hon. Ronaldo C. Montero",
      "Hon. Arturo P. Gado",
      "Hon. Clint T. Dabalos",
      "Hon. Gemma P. Tabada",
      "Hon. Joseph Manuel L. Morcilla"
    ]
  },
  {
    "title": "Committee on Barangay Affairs",
    "chairman": "Hon. Gemma P. Tabada",
    "viceChairman": "Hon. Ferdinand E. Nalcot",
    "members": [
      "Hon. Ronaldo C. Montero",
      "Hon. Arturo P. Gado",
      "Hon. Clint T. Dabalos",
      "Hon. Gemma P. Tabada",
      "Hon. Joseph Manuel L. Morcilla"
    ]
  },
  {
    "title": "Committee on Civil Service and Reorganization",
    "chairman": "Hon. Theodore Gabriel T. Salcedo",
    "viceChairman": "Hon. Joseph Manuel L. Morcilla",
    "members": [
      "Hon. Ronaldo C. Montero",
      "Hon. Arturo P. Gado",
      "Hon. Marlon R. Labis",
      "Hon. Gemma P. Tabada",
      "Hon. Rema D. Erigbuagas Burdeos"
    ]
  },
  {
    "title": "Committee on Development Planning and Land Use",
    "chairman": "Hon. Theodore Gabriel T. Salcedo",
    "viceChairman": "Hon. Joseph Manuel L. Morcilla",
    "members": [
      "Hon. Victor Vicente G. Plaza",
      "Hon. Clint T. Dabalos",
      "Hon. Dennis M. Bacala",
      "Hon. Gian Carlo M. Sanchez",
      "Hon. Gemma P. Tabada"
    ]
  },
  {
    "title": "Commitee on Disaster Risk Reduction and Climate Change Adaptation",
    "chairman": "Hon. Arturo P. Gado",
    "viceChairman": "Hon. Marlon R. Labis",
    "members": [
      "Hon. Glenn C. Carampatana",
      "Hon. Dennis M. Bacala",
      "Hon. Dendo G. Udarbe",
      "Hon. Ronaldo C. Montero",
      "Hon. Clint T. Dabalos"
    ]
  },
  {
    "title": "Commitee on Economic Enterprise",
    "chairman": "Hon. Gian Carlo M. Sanchez",
    "viceChairman": "Hon. Ronaldo C. Montero",
    "members": [
      "Hon. Glenn C. Carampatana",
      "Hon. Victor Vicente G. Plaza",
      "Hon. Dendo G. Udarbe",
      "Hon. Rema D. Erigbuagas-Burdeos",
      "Hon. Theodore Gabriel T. Salcedo"
    ]
  },
  {
    "title": "Commitee on Education",
    "chairman": "Hon. Glenn C. Carampatana",
    "viceChairman": "Hon. Dendo G. Udarbe",
    "members": [
      "Hon. Dennis M. Bacala",
      "Hon. Marlon R. Labis",
      "Hon. Ferdinand E. Nalcot",
      "Hon. Theodore Gabriel T. Salcedo",
      "Hon. Gemma P. Tabada"
    ]
  },
  {
    "title": "Commitee on Environment and Natural Resources",
    "chairman": "Hon. Dennis M. Bacala",
    "viceChairman": "Hon. Arturo P. Gado",
    "members": [
      "Hon. Victor Vicente G. Plaza",
      "Hon. Marlon R. Labis",
      "Hon. Joseph Manuel L. Morcilla",
      "Hon. Rema D. Erigbuagas-Burdeos",
      "Hon. Gemma P. Tabada"
    ]
  },
  {
    "title": "Commitee on Family, Women, and Children'S Welfare",
    "chairman": "Hon. Rema D. Erigbuagas-Burdeos",
    "viceChairman": "Hon. Gemma P. Tabada",
    "members": [
      "Hon. Glenn C. Carampatana",
      "Hon. Ferdinand E. Nalcot",
      "Hon. Clint T. Dabalos",
      "Hon. Theodore Gabriel T. Salcedo",
      "Hon. Ronaldo C. Montero"
    ]
  },
  {
    "title": "Committee on Franchises, Licenses, and Permits",
    "chairman": "Hon. Dendo G. Udarbe",
    "viceChairman": "Hon. Ronaldo C. Montero",
    "members": [
      "Hon. Arturo P. Gado",
      "Hon. Clint T. Dabalos",
      "Hon. Gian Carlo M. Sanchez",
      "Hon. Theodore Gabriel T. Salcedo",
      "Hon. Gemma P. Tabada"
    ]
  },
  {
    "title": "Committee on Franchises, Licenses, and Permits",
    "chairman": "Hon. Dendo G. Udarbe",
    "viceChairman": "Hon. Ronaldo C. Montero",
    "members": [
      "Hon. Arturo P. Gado",
      "Hon. Clint T. Dabalos",
      "Hon. Gian Carlo M. Sanchez",
      "Hon. Theodore Gabriel T. Salcedo",
      "Hon. Gemma P. Tabada"
    ]
  },
  {
    "title": "Committee on Good Government, Ethics, and Human Rights",
    "chairman": "Hon. Rema D. Erigbuagas-Burdeos",
    "viceChairman": "Hon. Clint T. Dabalos",
    "members": [
      "Hon. Arturo P. Gado",
      "Hon. Ronaldo C. Montero",
      "Hon. Glenn C. Carampatana",
      "Hon. Dendo G. Udarbe",
      "Hon. Dennis M. Bacala"
    ]
  },
  {
    "title": "Committee on Health and Sanitation",
    "chairman": "Hon. Theodore Gabriel T. Salcedo",
    "viceChairman": "Hon. Victor Vicente G. Plaza",
    "members": [
      "Hon. Ferdinand E. Nalcot",
      "Hon. Rema D. Erigbuagas-Burdeos",
      "Hon. Clint T. Dabalos",
      "Hon. Gemma P. Tabada",
      "Hon. Joseph Manuel L. Morcilla"
    ]
  },
  {
    "title": "Committee on Housing and Human Resettlement",
    "chairman": "Hon. Marlon R. Labis",
    "viceChairman": "Hon. Victor Vicente G. Plaza",
    "members": [
      "Hon. Gian Carlo M. Sanchez",
      "Hon. Ronaldo C. Montero",
      "Hon. Clint T. Dabalos",
      "Hon. Victor Vicente G. Plaza",
      "Hon. Dendo G. Udarbe"
    ]
  },
  {
    "title": "Committee on Infrastructure and Utilities",
    "chairman": "Hon. Ronaldo C. Montero",
    "viceChairman": "Hon. Dennis M. Bacala",
    "members": [
      "Hon. Ferdinand E. Nalcot",
      "Hon. Gian Carlo M. Sanchez",
      "Hon. Victor Vicente G. Plaza",
      "Hon. Marlon R. Labis",
      "Hon. Gemma P. Tabada"
    ]
  },
  {
    "title": "Committee on Labor, Employment, and Human Resources",
    "chairman": "Hon. Ferdinand E. Nalcot",
    "viceChairman": "Hon. Dendo G. Udarbe",
    "members": [
      "Hon. Gian Carlo M. Sanchez",
      "Hon. Dennis M. Bacala",
      "Hon. Arturo P. Gado",
      "Hon. Clint T. Dabalos",
      "Hon. Glenn C. Carampatana"
    ]
  },
  {
    "title": "Committee on Laws, Rules, and Styles",
    "chairman": "Hon. Glenn C. Carampatana",
    "viceChairman": "Hon. Victor Vicente G. Plaza",
    "members": [
      "Hon. Marlon R. Labis",
      "Hon. Dennis M. Bacala",
      "Hon. Theodore Gabriel T. Salcedo",
      "Hon. Gemma P. Tabada",
      "Hon. Arturo P. Gado"
    ]
  },
  {
    "title": "Committee on People Participation",
    "chairman": "Hon. Ferdinand E. Nalcot",
    "viceChairman": "Hon. Clint T. Dabalos",
    "members": [
      "Hon. Arturo P. Gado",
      "Hon. Dendo G. Udarbe",
      "Hon. Marlon R. Labis",
      "Hon. Rema D. Erigbuagas-Burdeos",
      "Hon. Gemma P. Tabada"
    ]
  },
  {
    "title": "Committee on Public Order and Safety",
    "chairman": "Hon. Dennis M. Bacala",
    "viceChairman": "Hon. Marlon R. Labis",
    "members": [
      "Hon. Ferdinand E. Nalcot",
      "Hon. Arturo P. Gado",
      "Hon. Clint T. Dabalos",
      "Hon. Rema D. Erigbuagas-Burdeos",
      "Hon. Joseph Manuel L. Morcilla"
    ]
  },
  {
    "title": "Committee on Science and Technology",
    "chairman": "Hon. Marlon R. Labis",
    "viceChairman": "Hon. Gian Carlo M. Sanchez",
    "members": [
      "Hon. Glenn C. Carampatana",
      "Hon. Victor Vicente G. Plaza",
      "Hon. Theodore Gabriel T. Salcedo",
      "Hon. Rema D. Erigbuagas-Burdeos",
      "Hon. Joseph Manuel L. Morcilla"
    ]
  },
  {
    "title": "Committee on Social Welfare",
    "chairman": "Hon. Victor Vicente G. Plaza",
    "viceChairman": "Hon. Theodore Gabriel T. Salcedo",
    "members": [
      "Hon. Glenn C. Carampatana",
      "Hon. Ferdinand E. Nalcot",
      "Hon. Gian Carlo M. Sanchez",
      "Hon. Rema D. Erigbuagas-Burdeos",
      "Hon. Dennis M. Bacala"
    ]
  },
  {
    "title": "Committee on Tourism, Culture, Arts, and Heritage",
    "chairman": "Hon. Victor Vicente G. Plaza",
    "viceChairman": "Hon. Glenn C. Carampatana",
    "members": [
      "Hon. Gian Carlo M. Sanchez",
      "Hon. Dendo G. Udarbe",
      "Hon. Dennis M. Bacala",
      "Hon. Marlon R. Labis",
      "Hon. Joseph Manuel L. Morcilla"
    ]
  },
  {
    "title": "Committee on Trade, Industry, and Cooperatives",
    "chairman": "Hon. Gian Carlo M. Sanchez",
    "viceChairman": "Hon. Ferdinand E. Nalcot",
    "members": [
      "Hon. Glenn C. Carampatana",
      "Hon. Victor Vicente G. Plaza",
      "Hon. Dendo G. Udarbe",
      "Hon. Marlon R. Labis",
      "Hon. Joseph Manuel L. Morcilla"
    ]
  },
  {
    "title": "Committee on Transportation and Traffic Management",
    "chairman": "Hon. Clint T. Dabalos",
    "viceChairman": "Hon. Arturo P. Gado",
    "members": [
      "Hon. Ferdinand E. Nalcot",
      "Hon. Theodore Gabriel T. Salcedo",
      "Hon. Ronaldo C. Montero",
      "Hon. Dendo G. Udarbe",
      "Hon. Joseph Manuel L. Morcilla"
    ]
  },
  {
    "title": "Committee on Ways and Means",
    "chairman": "Hon. Clint T. Dabalos",
    "viceChairman": "Hon. Theodore Gabriel T. Salcedo",
    "members": [
      "Hon. Arturo P. Gado",
      "Hon. Ronaldo C. Montero",
      "Hon. Gian Carlo M. Sanchez",
      "Hon. Victor Vicente G. Plaza",
      "Hon. Joseph Manuel L. Morcilla"
    ]
  },
  {
    "title": "Committee on Youth, Sports, and Recreation",
    "chairman": "Hon. Joseph Manuel L. Morcilla",
    "viceChairman": "Hon. Gian Carlo M. Sanchez",
    "members": [
      "Hon. Glenn C. Carampatana",
      "Hon. Ferdinand E. Nalcot",
      "Hon. Dennis M. Bacala",
      "Hon. Dendo G. Udarbe",
      "Hon. Marlon R. Labis"
    ]
  }
];
