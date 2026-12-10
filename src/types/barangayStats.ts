export interface CandidateVote {
  name: string;
  votes: number;
}

export interface BarangayStat {
  slug: string;
  psgc: string;
  name: string;
  poblacionNo: number | null;
  classification: 'Poblacion (Urban)' | 'Non-Poblacion';
  areaKm2: number;
  density2024: number;
  pop2015: number;
  pop2020: number;
  pop2024: number;
  growth2020to2024Pct: number;
  registeredVoters2025: number;
  clusteredPrecincts2025: number;
  votingCenters: string[];
  mayorVotesCast2025: number;
  mayorTurnoutApproxPct: number;
  mayorWinner: string;
  fortunVotes: number;
  fortunSharePct: number;
  plazaVotes: number;
  plazaSharePct: number;
  election2025: {
    mayor: CandidateVote[];
    viceMayor: CandidateVote[];
    representative: CandidateVote[];
    topCouncilors: CandidateVote[];
  };
}

export interface BarangayStatsDataset {
  meta: {
    city: string;
    psgc: string;
    barangayCount: number;
    poblacionCount: number;
    nonPoblacionCount: number;
    pop2024Total: number;
    pop2020Total: number;
    registeredVoters2025: number;
    actualVoters2025: number;
    officialTurnoutPct2025: number;
    clusteredPrecincts2025: number;
    sources: {
      boundaries: string;
      population: string;
      voters: string;
      electionResults: string;
    };
  };
  cityElection2025: {
    mayor: CandidateVote[];
    viceMayor: CandidateVote[];
    representative: CandidateVote[];
    councilorsTop12: CandidateVote[];
  };
  barangays: BarangayStat[];
}

export interface BarangayGeoFeature {
  type: 'Feature';
  properties: {
    slug: string;
    psgc: string;
    name: string;
    poblacionNo: number | null;
  };
  geometry: {
    type: 'Polygon' | 'MultiPolygon';
    coordinates: number[][][] | number[][][][];
  };
}

export interface BarangayGeoCollection {
  type: 'FeatureCollection';
  features: BarangayGeoFeature[];
}

export type ChoroplethMetric =
  | 'pop2024'
  | 'density'
  | 'growth'
  | 'voters2025'
  | 'mayor2025'
  | 'turnout';
