import type {
  BarangayGeoCollection,
  BarangayGeoFeature,
  BarangayStat,
} from '../types/barangayStats';

function pointInRing(lon: number, lat: number, ring: number[][]): boolean {
  let inside = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const xi = ring[i][0];
    const yi = ring[i][1];
    const xj = ring[j][0];
    const yj = ring[j][1];
    const intersect =
      yi > lat !== yj > lat &&
      lon < ((xj - xi) * (lat - yi)) / (yj - yi + 1e-12) + xi;
    if (intersect) inside = !inside;
  }
  return inside;
}

function pointInPolygon(lon: number, lat: number, rings: number[][][]): boolean {
  if (!rings.length || !pointInRing(lon, lat, rings[0])) return false;
  // Exclude interior holes
  for (let i = 1; i < rings.length; i++) {
    if (pointInRing(lon, lat, rings[i])) return false;
  }
  return true;
}

export function findBarangayAtPoint(
  geo: BarangayGeoCollection,
  lon: number,
  lat: number
): BarangayGeoFeature | null {
  for (const feat of geo.features) {
    if (feat.geometry.type === 'Polygon') {
      if (pointInPolygon(lon, lat, feat.geometry.coordinates as number[][][])) {
        return feat;
      }
    } else if (feat.geometry.type === 'MultiPolygon') {
      const polys = feat.geometry.coordinates as number[][][][];
      for (const poly of polys) {
        if (pointInPolygon(lon, lat, poly)) return feat;
      }
    }
  }
  return null;
}

/**
 * Computes a clean visual centroid [lat, lon] using the largest ring of a Polygon/MultiPolygon.
 */
export function getFeatureCenterLatLng(
  feat: BarangayGeoFeature
): [number, number] {
  const polys: number[][][][] =
    feat.geometry.type === 'Polygon'
      ? [feat.geometry.coordinates as number[][][]]
      : (feat.geometry.coordinates as number[][][][]);

  let bestRing = polys[0][0];
  let bestArea = -1;

  for (const poly of polys) {
    const ring = poly[0];
    let minX = Infinity,
      maxX = -Infinity,
      minY = Infinity,
      maxY = -Infinity;
    for (const pt of ring) {
      if (pt[0] < minX) minX = pt[0];
      if (pt[0] > maxX) maxX = pt[0];
      if (pt[1] < minY) minY = pt[1];
      if (pt[1] > maxY) maxY = pt[1];
    }
    const area = (maxX - minX) * (maxY - minY);
    if (area > bestArea) {
      bestArea = area;
      bestRing = ring;
    }
  }

  let minX = Infinity,
    maxX = -Infinity,
    minY = Infinity,
    maxY = -Infinity;
  for (const pt of bestRing) {
    if (pt[0] < minX) minX = pt[0];
    if (pt[0] > maxX) maxX = pt[0];
    if (pt[1] < minY) minY = pt[1];
    if (pt[1] > maxY) maxY = pt[1];
  }
  return [(minY + maxY) / 2, (minX + maxX) / 2];
}

export function exportBarangaysCsv(barangays: BarangayStat[]): void {
  const headers = [
    'PSGC',
    'Barangay',
    'Poblacion_No',
    'Classification',
    'Area_km2',
    'Density_2024_per_km2',
    'PSA_Pop_2015',
    'PSA_Pop_2020',
    'PSA_Pop_2024',
    'Pop_Growth_2020_2024_Pct',
    'COMELEC_2025_Registered_Voters',
    'COMELEC_2025_Clustered_Precincts',
    'Voting_Centers',
    'May2025_Mayor_Votes_Cast',
    'May2025_Approx_Turnout_Pct',
    'May2025_Mayor_Winner',
    'May2025_Fortun_Votes',
    'May2025_Fortun_Pct',
    'May2025_Plaza_Votes',
    'May2025_Plaza_Pct',
    'May2025_ViceMayor_Desiata_Votes',
    'May2025_Rep_Aquino_Votes',
  ];

  const escape = (v: string | number | null | undefined) => {
    const s = v === null || v === undefined ? '' : String(v);
    return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
  };

  const rows = barangays.map(b =>
    [
      b.psgc,
      b.name,
      b.poblacionNo ?? '',
      b.classification,
      b.areaKm2,
      b.density2024,
      b.pop2015,
      b.pop2020,
      b.pop2024,
      b.growth2020to2024Pct,
      b.registeredVoters2025,
      b.clusteredPrecincts2025,
      b.votingCenters.join(' | '),
      b.mayorVotesCast2025,
      b.mayorTurnoutApproxPct,
      b.mayorWinner,
      b.fortunVotes,
      b.fortunSharePct,
      b.plazaVotes,
      b.plazaSharePct,
      b.election2025.viceMayor[0]?.votes ?? 0,
      b.election2025.representative[0]?.votes ?? 0,
    ]
      .map(escape)
      .join(',')
  );

  const csv = [headers.join(','), ...rows].join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'butuan-city-86-barangays-psa2024-comelec2025.csv';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
