import { useEffect, useMemo, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import {
  ArrowLeftRight,
  Crosshair,
  Download,
  ExternalLink,
  Layers,
  LocateFixed,
  MapPin,
  Maximize2,
  Minimize2,
  Search,
  Tag,
  Users,
  Vote,
  X,
} from 'lucide-react';
import type {
  BarangayGeoCollection,
  BarangayStat,
  ChoroplethMetric,
} from '../../types/barangayStats';
import {
  exportBarangaysCsv,
  findBarangayAtPoint,
  getFeatureCenterLatLng,
} from '../../lib/geoUtils';

type BasemapId = 'topo' | 'streets' | 'satellite' | 'gray' | 'minimal';
type InspectorTab = 'mayor' | 'vmrep' | 'councilors' | 'centers';

interface Props {
  geo: BarangayGeoCollection;
  statsBySlug: Map<string, BarangayStat>;
  allBarangays: BarangayStat[];
  selectedSlug: string | null;
  flyRequest?: { slug: string; nonce: number } | null;
  onSelect: (slug: string) => void;
  metric: ChoroplethMetric;
  onMetricChange: (m: ChoroplethMetric) => void;
}

const MAJOR_LABELS = new Set([
  'libertad',
  'san-vicente',
  'ampayon',
  'ambago',
  'baan-km-3',
  'doongan',
  'bancasi',
  'tungao',
  'maguinda',
  'taguibo',
  'los-angeles',
  'anticala',
  'manila-de-bugabus',
  'lumbocan',
  'masao',
  'villa-kananga',
  'taligaman',
  'de-oro',
]);

const BASEMAPS: Record<
  BasemapId,
  { label: string; url?: string; attribution?: string }
> = {
  topo: {
    label: 'Terrain',
    url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}',
    attribution: 'Tiles &copy; Esri',
  },
  streets: {
    label: 'Streets',
    url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Street_Map/MapServer/tile/{z}/{y}/{x}',
    attribution: 'Tiles &copy; Esri',
  },
  satellite: {
    label: 'Satellite',
    url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
    attribution: 'Tiles &copy; Esri',
  },
  gray: {
    label: 'Clean',
    url: 'https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}',
    attribution: 'Tiles &copy; Esri',
  },
  minimal: {
    label: 'Vector',
  },
};

const METRIC_OPTIONS: Array<{ id: ChoroplethMetric; label: string }> = [
  { id: 'pop2024', label: 'PSA 2024 Pop' },
  { id: 'density', label: 'Density /km²' },
  { id: 'growth', label: 'Pop Growth' },
  { id: 'voters2025', label: '2025 Voters' },
  { id: 'mayor2025', label: 'May ’25 Mayor' },
  { id: 'turnout', label: 'Turnout %' },
];

function getFillColor(
  stat: BarangayStat | undefined,
  metric: ChoroplethMetric
): string {
  if (!stat) return '#e6ecf5';
  if (metric === 'pop2024') {
    const p = stat.pop2024;
    if (p >= 14000) return '#08286e';
    if (p >= 8000) return '#0b4fd9';
    if (p >= 5000) return '#3b78eb';
    if (p >= 2500) return '#84aef5';
    if (p >= 1200) return '#bfd5fb';
    return '#e3edfd';
  }
  if (metric === 'density') {
    const d = stat.density2024;
    if (d >= 12000) return '#4c1d95';
    if (d >= 6000) return '#6d28d9';
    if (d >= 2500) return '#8b5cf6';
    if (d >= 800) return '#a78bfa';
    if (d >= 250) return '#ddd6fe';
    return '#f3e8ff';
  }
  if (metric === 'voters2025') {
    const v = stat.registeredVoters2025;
    if (v >= 7000) return '#0b3b4c';
    if (v >= 4500) return '#0e647a';
    if (v >= 2800) return '#1d8fa8';
    if (v >= 1600) return '#66bdd0';
    if (v >= 900) return '#b0dfe9';
    return '#dff3f7';
  }
  if (metric === 'mayor2025') {
    const isFortun = /FORTUN/i.test(stat.mayorWinner);
    const share = isFortun ? stat.fortunSharePct : stat.plazaSharePct;
    if (isFortun) {
      if (share >= 68) return '#08286e';
      if (share >= 60) return '#0b4fd9';
      if (share >= 54) return '#4b83ec';
      return '#9bbdf8';
    }
    if (share >= 58) return '#b45309';
    return '#f59e0b';
  }
  if (metric === 'turnout') {
    const t = stat.mayorTurnoutApproxPct;
    if (t >= 83) return '#065f46';
    if (t >= 79) return '#059669';
    if (t >= 75) return '#34d399';
    if (t >= 70) return '#a7f3d0';
    return '#e2e8f0';
  }
  // Population growth 2020 -> 2024
  const g = stat.growth2020to2024Pct;
  if (g >= 12) return '#14532d';
  if (g >= 5) return '#16a34a';
  if (g >= 0) return '#86efac';
  if (g >= -6) return '#fed7aa';
  return '#ea580c';
}

function formatCandidateShort(raw: string): string {
  return raw
    .replace(/\s*\([^)]+\)\s*$/, '')
    .split(',')
    .map(part =>
      part
        .trim()
        .toLowerCase()
        .replace(/\b\w/g, c => c.toUpperCase())
    )
    .join(', ');
}

function getPartyTag(raw: string): string {
  const m = raw.match(/\(([^)]+)\)\s*$/);
  return m ? m[1] : '';
}

function getLegendItems(metric: ChoroplethMetric) {
  if (metric === 'pop2024') {
    return [
      { color: '#e3edfd', label: '<1.2k' },
      { color: '#bfd5fb', label: '1.2k–2.5k' },
      { color: '#84aef5', label: '2.5k–5k' },
      { color: '#3b78eb', label: '5k–8k' },
      { color: '#0b4fd9', label: '8k–14k' },
      { color: '#08286e', label: '14k+' },
    ];
  }
  if (metric === 'density') {
    return [
      { color: '#f3e8ff', label: '<250' },
      { color: '#ddd6fe', label: '250–800' },
      { color: '#a78bfa', label: '800–2.5k' },
      { color: '#8b5cf6', label: '2.5k–6k' },
      { color: '#6d28d9', label: '6k–12k' },
      { color: '#4c1d95', label: '12k+/km²' },
    ];
  }
  if (metric === 'voters2025') {
    return [
      { color: '#dff3f7', label: '<900' },
      { color: '#b0dfe9', label: '900–1.6k' },
      { color: '#66bdd0', label: '1.6k–2.8k' },
      { color: '#1d8fa8', label: '2.8k–4.5k' },
      { color: '#0e647a', label: '4.5k–7k' },
      { color: '#0b3b4c', label: '7k+' },
    ];
  }
  if (metric === 'mayor2025') {
    return [
      { color: '#08286e', label: 'Fortun 68%+' },
      { color: '#0b4fd9', label: 'Fortun 60–68%' },
      { color: '#4b83ec', label: 'Fortun 54–60%' },
      { color: '#9bbdf8', label: 'Fortun <54%' },
      { color: '#f59e0b', label: 'Plaza <58%' },
      { color: '#b45309', label: 'Plaza 58%+' },
    ];
  }
  if (metric === 'turnout') {
    return [
      { color: '#e2e8f0', label: '<70%' },
      { color: '#a7f3d0', label: '70–75%' },
      { color: '#34d399', label: '75–79%' },
      { color: '#059669', label: '79–83%' },
      { color: '#065f46', label: '83%+' },
    ];
  }
  return [
    { color: '#ea580c', label: '<-6%' },
    { color: '#fed7aa', label: '-6% to 0%' },
    { color: '#86efac', label: '0% to +5%' },
    { color: '#16a34a', label: '+5% to +12%' },
    { color: '#14532d', label: '+12%+' },
  ];
}

export default function ButuanBarangayMap({
  geo,
  statsBySlug,
  allBarangays,
  selectedSlug,
  flyRequest,
  onSelect,
  metric,
  onMetricChange,
}: Props) {
  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<L.Map | null>(null);
  const tileLayerRef = useRef<L.TileLayer | null>(null);
  const geoLayerRef = useRef<L.GeoJSON | null>(null);
  const featureLayersRef = useRef<Map<string, L.Layer>>(new Map());
  const labelLayerRef = useRef<L.LayerGroup | null>(null);
  const gpsMarkerRef = useRef<L.CircleMarker | null>(null);

  const [basemap, setBasemap] = useState<BasemapId>('topo');
  const [fillOpacity, setFillOpacity] = useState(0.76);
  const [showLabels, setShowLabels] = useState(true);
  const [mapZoom, setMapZoom] = useState(11);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const [mapSearch, setMapSearch] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);
  const [locating, setLocating] = useState(false);
  const [locateMsg, setLocateMsg] = useState<string | null>(null);

  const [compareSlug, setCompareSlug] = useState<string>('');
  const [inspectorTab, setInspectorTab] = useState<InspectorTab>('mayor');

  const onSelectRef = useRef(onSelect);
  onSelectRef.current = onSelect;
  const metricRef = useRef(metric);
  metricRef.current = metric;
  const selectedSlugRef = useRef(selectedSlug);
  selectedSlugRef.current = selectedSlug;
  const compareSlugRef = useRef(compareSlug);
  compareSlugRef.current = compareSlug;
  const opacityRef = useRef(fillOpacity);
  opacityRef.current = fillOpacity;

  const featureCenters = useMemo(() => {
    const map = new Map<string, [number, number]>();
    for (const feat of geo.features) {
      map.set(feat.properties.slug, getFeatureCenterLatLng(feat));
    }
    return map;
  }, [geo]);

  const searchSuggestions = useMemo(() => {
    const q = mapSearch.trim().toLowerCase();
    if (!q) return [];
    return allBarangays
      .filter(
        b =>
          b.name.toLowerCase().includes(q) ||
          (b.poblacionNo && `brgy ${b.poblacionNo}`.includes(q)) ||
          (b.poblacionNo && `barangay ${b.poblacionNo}`.includes(q)) ||
          b.votingCenters.some(vc => vc.toLowerCase().includes(q))
      )
      .slice(0, 7);
  }, [allBarangays, mapSearch]);

  // Compute Leaflet bounds presets
  const allBounds = useMemo(() => {
    const layer = L.geoJSON(geo as unknown as GeoJSON.GeoJsonObject);
    return layer.getBounds();
  }, [geo]);

  const poblacionBounds = useMemo(() => {
    const pobGeo = {
      type: 'FeatureCollection',
      features: geo.features.filter(f => f.properties.poblacionNo !== null),
    };
    return L.geoJSON(pobGeo as unknown as GeoJSON.GeoJsonObject).getBounds();
  }, [geo]);

  const getPolygonStyle = (slug: string, hovered = false): L.PathOptions => {
    const stat = statsBySlug.get(slug);
    const isSelected = slug === selectedSlugRef.current;
    const isCompare = Boolean(compareSlugRef.current && slug === compareSlugRef.current);

    return {
      fillColor: getFillColor(stat, metricRef.current),
      fillOpacity: hovered
        ? Math.min(0.95, opacityRef.current + 0.14)
        : opacityRef.current,
      color: isSelected
        ? '#c8102e'
        : isCompare
          ? '#059669'
          : hovered
            ? '#0c1b33'
            : '#ffffff',
      weight: isSelected ? 3 : isCompare ? 2.6 : hovered ? 2 : 1,
      dashArray: isCompare && !isSelected ? '5 4' : undefined,
    };
  };

  // Initialize Leaflet map once
  useEffect(() => {
    if (!mapContainerRef.current || mapRef.current) return;

    const map = L.map(mapContainerRef.current, {
      center: [8.9475, 125.5406],
      zoom: 11,
      minZoom: 10,
      maxZoom: 17,
      zoomControl: false,
      scrollWheelZoom: true,
    });

    L.control.zoom({ position: 'bottomright' }).addTo(map);
    L.control.scale({ position: 'bottomleft', imperial: false }).addTo(map);

    map.on('zoomend', () => {
      setMapZoom(map.getZoom());
    });

    // Add GeoJSON barangay polygons
    const featureLayers = new Map<string, L.Layer>();
    const geoLayer = L.geoJSON(geo as unknown as GeoJSON.GeoJsonObject, {
      style: feature => {
        const slug = (feature?.properties as { slug?: string })?.slug ?? '';
        return getPolygonStyle(slug, false);
      },
      onEachFeature: (feature, layer) => {
        const slug = (feature.properties as { slug: string }).slug;
        const stat = statsBySlug.get(slug);
        featureLayers.set(slug, layer);

        if (stat) {
          const isFortun = /FORTUN/i.test(stat.mayorWinner);
          const winPct = isFortun ? stat.fortunSharePct : stat.plazaSharePct;
          const html = `
            <div style="min-width:170px">
              <div style="font-weight:700;font-size:13px;line-height:1.2;color:#0c1b33">
                ${stat.name}${stat.poblacionNo ? ` <span style="font-weight:500;color:#8a95aa">(Brgy. ${stat.poblacionNo})</span>` : ''}
              </div>
              <div style="margin-top:4px;font-family:var(--font-mono);font-size:11px;color:#2b3a55">
                Pop ’24: <strong>${stat.pop2024.toLocaleString()}</strong> · Voters: <strong>${stat.registeredVoters2025.toLocaleString()}</strong>
              </div>
              <div style="margin-top:2px;font-family:var(--font-mono);font-size:10px;color:#0b4fd9">
                Mayor ’25: ${isFortun ? 'Fortun' : 'Plaza'} ${winPct}% · ${stat.clusteredPrecincts2025} precinct${stat.clusteredPrecincts2025 > 1 ? 's' : ''}
              </div>
            </div>
          `;
          layer.bindTooltip(html, {
            sticky: true,
            direction: 'top',
            offset: [0, -8],
            className: 'butuan-leaflet-tooltip',
          });
        }

        layer.on({
          mouseover: () => {
            if ('setStyle' in layer) {
              (layer as L.Path).setStyle(getPolygonStyle(slug, true));
              (layer as L.Path).bringToFront();
            }
          },
          mouseout: () => {
            if ('setStyle' in layer) {
              (layer as L.Path).setStyle(getPolygonStyle(slug, false));
            }
          },
          click: () => {
            onSelectRef.current(slug);
          },
        });
      },
    }).addTo(map);

    map.fitBounds(allBounds, { padding: [18, 18] });

    const labels = L.layerGroup().addTo(map);
    labelLayerRef.current = labels;
    geoLayerRef.current = geoLayer;
    featureLayersRef.current = featureLayers;
    mapRef.current = map;

    return () => {
      map.remove();
      mapRef.current = null;
      tileLayerRef.current = null;
      geoLayerRef.current = null;
      labelLayerRef.current = null;
      featureLayersRef.current.clear();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [geo]);

  // Swap basemap tiles dynamically
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    if (tileLayerRef.current) {
      map.removeLayer(tileLayerRef.current);
      tileLayerRef.current = null;
    }

    const cfg = BASEMAPS[basemap];
    if (cfg.url) {
      const tl = L.tileLayer(cfg.url, {
        attribution: cfg.attribution,
        maxZoom: 18,
      });
      tl.addTo(map);
      tl.bringToBack();
      tileLayerRef.current = tl;
    }
  }, [basemap]);

  // Re-style all polygons when metric, opacity, selectedSlug, or compareSlug changes
  useEffect(() => {
    const geoLayer = geoLayerRef.current;
    if (!geoLayer) return;

    geoLayer.eachLayer(layer => {
      const f = (layer as L.GeoJSON & { feature?: { properties?: { slug?: string } } }).feature;
      const slug = f?.properties?.slug;
      if (slug && 'setStyle' in layer) {
        (layer as L.Path).setStyle(getPolygonStyle(slug, false));
      }
    });

    // Bring highlighted layers to front so borders never clip
    if (compareSlug) {
      const cLayer = featureLayersRef.current.get(compareSlug);
      if (cLayer && 'bringToFront' in cLayer) (cLayer as L.Path).bringToFront();
    }
    if (selectedSlug) {
      const sLayer = featureLayersRef.current.get(selectedSlug);
      if (sLayer && 'bringToFront' in sLayer) (sLayer as L.Path).bringToFront();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [metric, fillOpacity, selectedSlug, compareSlug]);

  // Rebuild zoom-adaptive barangay labels
  useEffect(() => {
    const labels = labelLayerRef.current;
    if (!labels) return;
    labels.clearLayers();
    if (!showLabels) return;

    for (const feat of geo.features) {
      const { slug, name, poblacionNo } = feat.properties;
      const isSelected = slug === selectedSlug;
      const isCompare = slug === compareSlug;
      const visible =
        isSelected ||
        isCompare ||
        mapZoom >= 13 ||
        (mapZoom >= 12 && poblacionNo === null) ||
        MAJOR_LABELS.has(slug);
      if (!visible) continue;

      const center = featureCenters.get(slug);
      if (!center) continue;

      const labelText =
        poblacionNo && mapZoom >= 14 ? `${name} (${poblacionNo})` : name;

      const icon = L.divIcon({
        className: `butuan-brgy-label${isSelected ? ' butuan-brgy-label-selected' : ''}`,
        html: `<span>${labelText}</span>`,
        iconSize: [0, 0],
      });
      L.marker(center, { icon, interactive: false }).addTo(labels);
    }
  }, [geo, featureCenters, showLabels, mapZoom, selectedSlug, compareSlug]);

  // Smoothly fly to selected barangay when triggered from table or search
  const flyToBarangay = (slug: string) => {
    const map = mapRef.current;
    const layer = featureLayersRef.current.get(slug);
    if (!map || !layer || !('getBounds' in layer)) return;
    const b = (layer as L.Polygon).getBounds();
    map.flyToBounds(b, { padding: [48, 48], maxZoom: 15, duration: 0.75 });
  };

  useEffect(() => {
    if (!flyRequest) return;
    flyToBarangay(flyRequest.slug);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [flyRequest]);

  // Trigger map size recalculation when toggling fullscreen
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    const id = window.setTimeout(() => map.invalidateSize(), 120);
    return () => window.clearTimeout(id);
  }, [isFullscreen]);

  // Escape exits fullscreen
  useEffect(() => {
    if (!isFullscreen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsFullscreen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isFullscreen]);

  const fitAll = () => {
    mapRef.current?.flyToBounds(allBounds, { padding: [18, 18], duration: 0.7 });
  };

  const fitUrbanCore = () => {
    mapRef.current?.flyTo([8.949, 125.543], 13, { duration: 0.7 });
  };

  const fitPoblacion = () => {
    mapRef.current?.flyToBounds(poblacionBounds, {
      padding: [28, 28],
      maxZoom: 15,
      duration: 0.75,
    });
  };

  const fitComparedPair = () => {
    const map = mapRef.current;
    if (!map || !selectedSlug || !compareSlug) return;
    const l1 = featureLayersRef.current.get(selectedSlug) as L.Polygon | undefined;
    const l2 = featureLayersRef.current.get(compareSlug) as L.Polygon | undefined;
    if (!l1 || !l2) return;
    const combined = l1.getBounds().extend(l2.getBounds());
    map.flyToBounds(combined, { padding: [40, 40], maxZoom: 14, duration: 0.75 });
  };

  const handleFindMyBarangay = () => {
    if (!('geolocation' in navigator)) {
      setLocateMsg('Location services are not available in this browser.');
      return;
    }
    setLocating(true);
    setLocateMsg(null);
    navigator.geolocation.getCurrentPosition(
      pos => {
        setLocating(false);
        const { latitude, longitude } = pos.coords;
        const map = mapRef.current;
        if (map) {
          if (gpsMarkerRef.current) map.removeLayer(gpsMarkerRef.current);
          gpsMarkerRef.current = L.circleMarker([latitude, longitude], {
            radius: 7,
            fillColor: '#0b4fd9',
            color: '#ffffff',
            weight: 2.5,
            fillOpacity: 1,
          })
            .bindPopup('Your current location')
            .addTo(map);
        }
        const match = findBarangayAtPoint(geo, longitude, latitude);
        if (match) {
          onSelect(match.properties.slug);
          flyToBarangay(match.properties.slug);
          setLocateMsg(`You are in Barangay ${match.properties.name}.`);
        } else {
          setLocateMsg(
            'Your current GPS position is outside Butuan City barangay boundaries.'
          );
        }
      },
      () => {
        setLocating(false);
        setLocateMsg('Location permission denied or unavailable.');
      },
      { enableHighAccuracy: true, timeout: 8000 }
    );
  };

  const handlePickSuggestion = (slug: string) => {
    setMapSearch('');
    setSearchFocused(false);
    onSelect(slug);
    flyToBarangay(slug);
  };

  const activeStat = selectedSlug ? statsBySlug.get(selectedSlug) : undefined;
  const compareStat = compareSlug ? statsBySlug.get(compareSlug) : undefined;
  const legendItems = useMemo(() => getLegendItems(metric), [metric]);

  const popBarMax = activeStat
    ? Math.max(activeStat.pop2015, activeStat.pop2020, activeStat.pop2024, 1)
    : 1;

  return (
    <div
      className={
        isFullscreen
          ? 'fixed inset-0 z-50 flex flex-col bg-ed-paper p-3 md:p-4'
          : 'grid grid-cols-1 gap-5 lg:grid-cols-[minmax(0,1fr)_370px] lg:items-start'
      }
    >
      {/* Left: Interactive Leaflet GIS Map */}
      <div
        className={`flex flex-col border border-ed-rule-strong bg-ed-paper ${
          isFullscreen ? 'min-h-0 flex-1' : ''
        }`}
      >
        {/* Row 1: Metric Layers + Map Search + Tools */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-ed-rule bg-ed-paper-2 px-3 py-2">
          {/* 6 Choropleth Layer Buttons */}
          <div className="flex flex-wrap items-center gap-1">
            {METRIC_OPTIONS.map(opt => (
              <button
                key={opt.id}
                type="button"
                onClick={() => onMetricChange(opt.id)}
                className={`border px-2 py-1 font-mono text-[11px] font-semibold transition-colors ${
                  metric === opt.id
                    ? 'border-ed-navy bg-ed-navy text-white'
                    : 'border-ed-rule-strong bg-ed-paper text-ed-ink-2 hover:border-ed-navy hover:text-ed-navy'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          {/* Utility Buttons: GPS Locate, CSV Export, Fullscreen */}
          <div className="flex flex-wrap items-center gap-1">
            <button
              type="button"
              onClick={handleFindMyBarangay}
              disabled={locating}
              title="Use GPS to find your barangay"
              className="inline-flex items-center gap-1 border border-ed-navy bg-ed-navy-tint px-2 py-1 font-mono text-[11px] font-semibold text-ed-navy hover:bg-ed-navy hover:text-white disabled:opacity-60"
            >
              <LocateFixed className="h-3.5 w-3.5" />
              {locating ? 'Locating…' : 'My Barangay'}
            </button>
            <button
              type="button"
              onClick={() => exportBarangaysCsv(allBarangays)}
              title="Download all 86 barangays PSA 2024 & COMELEC 2025 data as CSV"
              className="inline-flex items-center gap-1 border border-ed-rule-strong bg-ed-paper px-2 py-1 font-mono text-[11px] font-semibold text-ed-ink-2 hover:border-ed-navy hover:text-ed-navy"
            >
              <Download className="h-3.5 w-3.5" />
              CSV
            </button>
            <button
              type="button"
              onClick={() => setIsFullscreen(prev => !prev)}
              aria-label={isFullscreen ? 'Exit fullscreen' : 'Fullscreen map'}
              title={isFullscreen ? 'Exit fullscreen (Esc)' : 'Fullscreen map'}
              className="inline-flex items-center gap-1 border border-ed-rule-strong bg-ed-paper px-2 py-1 font-mono text-[11px] font-semibold text-ed-ink-2 hover:border-ed-navy hover:text-ed-navy"
            >
              {isFullscreen ? (
                <Minimize2 className="h-3.5 w-3.5" />
              ) : (
                <Maximize2 className="h-3.5 w-3.5" />
              )}
            </button>
          </div>
        </div>

        {/* Row 2: In-Map Search, Basemap Switcher, Opacity, Labels & Zoom Presets */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-ed-rule bg-ed-paper px-3 py-2 text-xs">
          {/* Instant Barangay Fly-To Search */}
          <div className="relative w-full sm:w-52">
            <Search className="pointer-events-none absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2 text-ed-ink-4" />
            <input
              type="search"
              value={mapSearch}
              onFocus={() => setSearchFocused(true)}
              onBlur={() => window.setTimeout(() => setSearchFocused(false), 180)}
              onChange={e => setMapSearch(e.target.value)}
              onKeyDown={e => {
                if (e.key === 'Enter' && searchSuggestions[0]) {
                  handlePickSuggestion(searchSuggestions[0].slug);
                }
              }}
              placeholder="Fly to barangay…"
              aria-label="Fly to barangay on map"
              className="w-full border border-ed-rule-strong bg-ed-paper-2 py-1 pr-2 pl-8 text-xs text-ed-ink placeholder:text-ed-ink-4 focus:border-ed-navy focus:bg-white focus:outline-none"
            />
            {searchFocused && searchSuggestions.length > 0 && (
              <ul className="absolute top-full left-0 z-[1000] mt-1 w-full border border-ed-ink bg-white shadow-md">
                {searchSuggestions.map(b => (
                  <li key={b.slug}>
                    <button
                      type="button"
                      onMouseDown={e => {
                        e.preventDefault();
                        handlePickSuggestion(b.slug);
                      }}
                      className="flex w-full items-center justify-between px-2.5 py-1.5 text-left text-xs hover:bg-ed-navy-tint"
                    >
                      <span className="font-semibold text-ed-ink">
                        {b.name}
                        {b.poblacionNo ? ` (${b.poblacionNo})` : ''}
                      </span>
                      <span className="font-mono text-[10px] text-ed-ink-4">
                        {b.pop2024.toLocaleString()}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Basemap + Opacity + Labels */}
          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex items-center gap-1">
              <Layers className="h-3.5 w-3.5 text-ed-ink-4" />
              {(Object.keys(BASEMAPS) as BasemapId[]).map(id => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setBasemap(id)}
                  className={`border px-1.5 py-0.5 font-mono text-[10px] font-semibold transition-colors ${
                    basemap === id
                      ? 'border-ed-ink bg-ed-ink text-white'
                      : 'border-ed-rule bg-ed-paper-2 text-ed-ink-2 hover:border-ed-ink'
                  }`}
                >
                  {BASEMAPS[id].label}
                </button>
              ))}
            </div>

            <label className="inline-flex items-center gap-1.5 font-mono text-[10px] text-ed-ink-3">
              <span>Fill</span>
              <input
                type="range"
                min={0.2}
                max={0.95}
                step={0.05}
                value={fillOpacity}
                onChange={e => setFillOpacity(parseFloat(e.target.value))}
                aria-label="Polygon fill opacity"
                className="h-1 w-14 accent-ed-navy"
              />
            </label>

            <button
              type="button"
              onClick={() => setShowLabels(prev => !prev)}
              className={`inline-flex items-center gap-1 border px-1.5 py-0.5 font-mono text-[10px] font-semibold ${
                showLabels
                  ? 'border-ed-navy bg-ed-navy-tint text-ed-navy'
                  : 'border-ed-rule bg-ed-paper-2 text-ed-ink-3'
              }`}
            >
              <Tag className="h-3 w-3" />
              Labels
            </button>
          </div>

          {/* Zoom Presets */}
          <div className="flex flex-wrap items-center gap-1">
            <button
              type="button"
              onClick={fitAll}
              className="border border-ed-rule-strong bg-ed-paper px-2 py-0.5 font-mono text-[10px] font-semibold text-ed-ink-2 hover:border-ed-navy hover:text-ed-navy"
            >
              All 86
            </button>
            <button
              type="button"
              onClick={fitUrbanCore}
              className="border border-ed-rule-strong bg-ed-paper px-2 py-0.5 font-mono text-[10px] font-semibold text-ed-ink-2 hover:border-ed-navy hover:text-ed-navy"
            >
              Urban Core
            </button>
            <button
              type="button"
              onClick={fitPoblacion}
              className="inline-flex items-center gap-1 border border-ed-navy bg-ed-navy-tint px-2 py-0.5 font-mono text-[10px] font-semibold text-ed-navy hover:bg-ed-navy hover:text-white"
            >
              <Crosshair className="h-3 w-3" />
              Poblacion 1–27
            </button>
          </div>
        </div>

        {/* GPS Feedback Banner */}
        {locateMsg && (
          <div className="flex items-center justify-between border-b border-ed-rule bg-ed-navy-tint px-3 py-1.5 text-xs text-ed-navy">
            <span className="font-medium">{locateMsg}</span>
            <button
              type="button"
              onClick={() => setLocateMsg(null)}
              aria-label="Dismiss location notice"
              className="p-0.5 hover:text-ed-ink"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        )}

        {/* Leaflet Map Canvas */}
        <div
          ref={mapContainerRef}
          className={`w-full bg-[#eef3fa] ${
            isFullscreen ? 'min-h-0 flex-1' : 'h-[430px] md:h-[540px]'
          }`}
        />

        {/* Legend Footer */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-ed-rule bg-ed-paper-2 px-3 py-2 text-[11px]">
          <div className="flex flex-wrap items-center gap-2.5">
            {legendItems.map(item => (
              <span key={item.label} className="inline-flex items-center gap-1">
                <span
                  className="inline-block h-2.5 w-3.5 border border-black/15"
                  style={{ backgroundColor: item.color }}
                />
                <span className="font-mono text-[10px] text-ed-ink-2">
                  {item.label}
                </span>
              </span>
            ))}
          </div>
          <span className="font-mono text-[10px] text-ed-ink-4">
            Scroll/pinch to zoom · Click any boundary
          </span>
        </div>
      </div>

      {/* Right: Barangay Inspector & Side-by-Side Compare Panel */}
      {!isFullscreen && (
        <aside className="border-t-4 border-r border-b border-l border-ed-rule border-t-ed-navy bg-ed-paper p-4">
          {activeStat ? (
            <div className="space-y-3.5">
              {/* Inspector Header + Compare Selector */}
              <div className="border-b border-ed-rule pb-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="eyebrow text-[10px] text-ed-navy">
                    {activeStat.poblacionNo
                      ? `Barangay ${activeStat.poblacionNo} · Poblacion`
                      : activeStat.classification}
                  </span>
                  <button
                    type="button"
                    onClick={() => flyToBarangay(activeStat.slug)}
                    className="inline-flex items-center gap-1 font-mono text-[10px] font-semibold text-ed-navy hover:underline"
                  >
                    <Crosshair className="h-3 w-3" />
                    Zoom Here
                  </button>
                </div>

                <h2 className="mt-1 font-display text-2xl font-bold leading-tight text-ed-ink">
                  {activeStat.name}
                </h2>
                <p className="mt-0.5 font-mono text-[11px] text-ed-ink-3">
                  PSGC {activeStat.psgc} · {activeStat.areaKm2.toFixed(2)} km² ·{' '}
                  {activeStat.density2024.toLocaleString()}/km²
                </p>

                {/* Compare With Control */}
                <div className="mt-2.5 flex items-center gap-1.5">
                  <ArrowLeftRight className="h-3.5 w-3.5 shrink-0 text-ed-ink-4" />
                  <select
                    value={compareSlug}
                    onChange={e => setCompareSlug(e.target.value)}
                    aria-label="Compare with another barangay"
                    className="min-w-0 flex-1 border border-ed-rule-strong bg-ed-paper-2 px-2 py-1 font-mono text-[11px] font-medium text-ed-ink focus:border-ed-navy focus:outline-none"
                  >
                    <option value="">Compare with another barangay…</option>
                    {allBarangays
                      .filter(b => b.slug !== activeStat.slug)
                      .map(b => (
                        <option key={b.slug} value={b.slug}>
                          {b.name}
                          {b.poblacionNo ? ` (Brgy. ${b.poblacionNo})` : ''}
                        </option>
                      ))}
                  </select>
                  {compareSlug && (
                    <button
                      type="button"
                      onClick={() => setCompareSlug('')}
                      aria-label="Exit compare mode"
                      className="border border-ed-rule-strong px-1.5 py-1 text-ed-ink-3 hover:border-ed-ink hover:text-ed-ink"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
              </div>

              {/* Side-by-Side Compare View */}
              {compareStat ? (
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2 text-[11px]">
                    <span className="font-mono font-bold text-ed-red">
                      ■ {activeStat.name}
                    </span>
                    <span className="font-mono font-bold text-emerald-700">
                      ■ {compareStat.name}
                    </span>
                  </div>

                  <div className="border border-ed-rule">
                    <table className="w-full border-collapse text-xs">
                      <thead>
                        <tr className="border-b border-ed-ink bg-ed-paper-2 font-mono text-[10px] uppercase text-ed-ink-3">
                          <th className="px-2.5 py-1.5 text-left">Metric</th>
                          <th className="px-2.5 py-1.5 text-right text-ed-red">
                            {activeStat.name.slice(0, 12)}
                          </th>
                          <th className="px-2.5 py-1.5 text-right text-emerald-700">
                            {compareStat.name.slice(0, 12)}
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-ed-rule font-mono text-[11px]">
                        <tr>
                          <td className="px-2.5 py-1.5 text-ed-ink-3">
                            PSA ’24 Pop
                          </td>
                          <td className="px-2.5 py-1.5 text-right font-bold text-ed-ink">
                            {activeStat.pop2024.toLocaleString()}
                          </td>
                          <td className="px-2.5 py-1.5 text-right font-bold text-ed-ink">
                            {compareStat.pop2024.toLocaleString()}
                          </td>
                        </tr>
                        <tr>
                          <td className="px-2.5 py-1.5 text-ed-ink-3">
                            Growth ’20–’24
                          </td>
                          <td className="px-2.5 py-1.5 text-right">
                            {activeStat.growth2020to2024Pct >= 0 ? '+' : ''}
                            {activeStat.growth2020to2024Pct}%
                          </td>
                          <td className="px-2.5 py-1.5 text-right">
                            {compareStat.growth2020to2024Pct >= 0 ? '+' : ''}
                            {compareStat.growth2020to2024Pct}%
                          </td>
                        </tr>
                        <tr>
                          <td className="px-2.5 py-1.5 text-ed-ink-3">
                            Density /km²
                          </td>
                          <td className="px-2.5 py-1.5 text-right">
                            {activeStat.density2024.toLocaleString()}
                          </td>
                          <td className="px-2.5 py-1.5 text-right">
                            {compareStat.density2024.toLocaleString()}
                          </td>
                        </tr>
                        <tr>
                          <td className="px-2.5 py-1.5 text-ed-ink-3">
                            Area (km²)
                          </td>
                          <td className="px-2.5 py-1.5 text-right">
                            {activeStat.areaKm2.toFixed(2)}
                          </td>
                          <td className="px-2.5 py-1.5 text-right">
                            {compareStat.areaKm2.toFixed(2)}
                          </td>
                        </tr>
                        <tr>
                          <td className="px-2.5 py-1.5 text-ed-ink-3">
                            2025 Voters
                          </td>
                          <td className="px-2.5 py-1.5 text-right font-bold text-ed-navy">
                            {activeStat.registeredVoters2025.toLocaleString()}
                          </td>
                          <td className="px-2.5 py-1.5 text-right font-bold text-ed-navy">
                            {compareStat.registeredVoters2025.toLocaleString()}
                          </td>
                        </tr>
                        <tr>
                          <td className="px-2.5 py-1.5 text-ed-ink-3">
                            Precincts
                          </td>
                          <td className="px-2.5 py-1.5 text-right">
                            {activeStat.clusteredPrecincts2025}
                          </td>
                          <td className="px-2.5 py-1.5 text-right">
                            {compareStat.clusteredPrecincts2025}
                          </td>
                        </tr>
                        <tr>
                          <td className="px-2.5 py-1.5 text-ed-ink-3">
                            Turnout (est.)
                          </td>
                          <td className="px-2.5 py-1.5 text-right">
                            {activeStat.mayorTurnoutApproxPct}%
                          </td>
                          <td className="px-2.5 py-1.5 text-right">
                            {compareStat.mayorTurnoutApproxPct}%
                          </td>
                        </tr>
                        <tr>
                          <td className="px-2.5 py-1.5 text-ed-ink-3">
                            Fortun ’25
                          </td>
                          <td className="px-2.5 py-1.5 text-right font-semibold text-ed-navy">
                            {activeStat.fortunSharePct}%
                          </td>
                          <td className="px-2.5 py-1.5 text-right font-semibold text-ed-navy">
                            {compareStat.fortunSharePct}%
                          </td>
                        </tr>
                        <tr>
                          <td className="px-2.5 py-1.5 text-ed-ink-3">
                            Plaza ’25
                          </td>
                          <td className="px-2.5 py-1.5 text-right font-semibold text-amber-800">
                            {activeStat.plazaSharePct}%
                          </td>
                          <td className="px-2.5 py-1.5 text-right font-semibold text-amber-800">
                            {compareStat.plazaSharePct}%
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={fitComparedPair}
                      className="border border-ed-navy bg-ed-navy px-2.5 py-1.5 font-mono text-[11px] font-semibold text-white hover:bg-ed-navy-ink"
                    >
                      Fit Both on Map
                    </button>
                    <button
                      type="button"
                      onClick={() => setCompareSlug('')}
                      className="border border-ed-rule-strong bg-ed-paper px-2.5 py-1.5 font-mono text-[11px] font-semibold text-ed-ink hover:border-ed-navy"
                    >
                      Exit Compare
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  {/* PSA 2015 -> 2020 -> 2024 Visual Trend */}
                  <div>
                    <div className="flex items-center justify-between">
                      <p className="eyebrow flex items-center gap-1.5 text-[10px] text-ed-navy">
                        <Users className="h-3.5 w-3.5" />
                        PSA Population Trend
                      </p>
                      <span
                        className={`font-mono text-[11px] font-bold ${
                          activeStat.growth2020to2024Pct >= 0
                            ? 'text-emerald-700'
                            : 'text-orange-700'
                        }`}
                      >
                        {activeStat.growth2020to2024Pct >= 0 ? '+' : ''}
                        {activeStat.growth2020to2024Pct}% (’20–’24)
                      </span>
                    </div>
                    <div className="mt-2 grid grid-cols-3 gap-2">
                      {[
                        { yr: '2015', val: activeStat.pop2015, accent: false },
                        { yr: '2020', val: activeStat.pop2020, accent: false },
                        { yr: '2024', val: activeStat.pop2024, accent: true },
                      ].map(bar => (
                        <div
                          key={bar.yr}
                          className="border border-ed-rule bg-ed-paper-2 p-2"
                        >
                          <div className="flex items-baseline justify-between">
                            <span className="font-mono text-[10px] text-ed-ink-4">
                              {bar.yr}
                            </span>
                            <span
                              className={`font-display text-sm font-bold ${
                                bar.accent ? 'text-ed-navy' : 'text-ed-ink'
                              }`}
                            >
                              {bar.val.toLocaleString()}
                            </span>
                          </div>
                          <div className="mt-1.5 h-1.5 w-full bg-ed-paper-3">
                            <div
                              className="h-full"
                              style={{
                                width: `${Math.max(
                                  10,
                                  (bar.val / popBarMax) * 100
                                )}%`,
                                backgroundColor: bar.accent
                                  ? '#0b4fd9'
                                  : '#9fb2cc',
                              }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* COMELEC May 2025 Voters Summary */}
                  <div>
                    <p className="eyebrow flex items-center gap-1.5 text-[10px] text-ed-navy">
                      <Vote className="h-3.5 w-3.5" />
                      COMELEC May 2025 Voters
                    </p>
                    <dl className="mt-2 grid grid-cols-3 gap-2">
                      <div className="border border-ed-rule bg-ed-paper-2 p-2">
                        <dt className="font-mono text-[10px] text-ed-ink-4">
                          Registered
                        </dt>
                        <dd className="font-display text-base font-bold text-ed-navy">
                          {activeStat.registeredVoters2025.toLocaleString()}
                        </dd>
                      </div>
                      <div className="border border-ed-rule bg-ed-paper-2 p-2">
                        <dt className="font-mono text-[10px] text-ed-ink-4">
                          Turnout (est.)
                        </dt>
                        <dd className="font-display text-sm font-bold text-ed-ink">
                          {activeStat.mayorTurnoutApproxPct}%
                        </dd>
                      </div>
                      <div className="border border-ed-rule bg-ed-paper-2 p-2">
                        <dt className="font-mono text-[10px] text-ed-ink-4">
                          Precincts
                        </dt>
                        <dd className="font-mono text-sm font-bold text-ed-ink-2">
                          {activeStat.clusteredPrecincts2025}
                        </dd>
                      </div>
                    </dl>
                  </div>

                  {/* Tabbed May 2025 Election Details */}
                  <div className="border-t border-ed-rule pt-3">
                    <div className="grid grid-cols-4 border border-ed-rule-strong bg-ed-paper-2 p-0.5 text-center">
                      {(
                        [
                          ['mayor', 'Mayor'],
                          ['vmrep', 'VM/Rep'],
                          ['councilors', 'Council'],
                          ['centers', 'Centers'],
                        ] as const
                      ).map(([id, label]) => (
                        <button
                          key={id}
                          type="button"
                          onClick={() => setInspectorTab(id)}
                          className={`py-1 font-mono text-[10px] font-semibold transition-colors ${
                            inspectorTab === id
                              ? 'bg-ed-navy text-white'
                              : 'text-ed-ink-2 hover:text-ed-navy'
                          }`}
                        >
                          {label}
                        </button>
                      ))}
                    </div>

                    <div className="mt-3">
                      {inspectorTab === 'mayor' && (
                        <div className="space-y-2">
                          {activeStat.election2025.mayor.map(cand => {
                            const pct =
                              activeStat.mayorVotesCast2025 > 0
                                ? (cand.votes / activeStat.mayorVotesCast2025) *
                                  100
                                : 0;
                            const isFortun = /FORTUN/i.test(cand.name);
                            const isPlaza = /PLAZA/i.test(cand.name);
                            return (
                              <div key={cand.name} className="text-xs">
                                <div className="flex items-baseline justify-between gap-2">
                                  <span className="truncate font-semibold text-ed-ink">
                                    {formatCandidateShort(cand.name)}{' '}
                                    <span className="font-mono text-[10px] font-normal text-ed-ink-4">
                                      ({getPartyTag(cand.name)})
                                    </span>
                                  </span>
                                  <span className="shrink-0 font-mono text-[11px] font-bold text-ed-ink">
                                    {cand.votes.toLocaleString()}{' '}
                                    <span className="font-normal text-ed-ink-4">
                                      ({pct.toFixed(1)}%)
                                    </span>
                                  </span>
                                </div>
                                <div className="mt-1 h-1.5 w-full bg-ed-paper-3">
                                  <div
                                    className="h-full"
                                    style={{
                                      width: `${Math.min(100, pct)}%`,
                                      backgroundColor: isFortun
                                        ? '#0b4fd9'
                                        : isPlaza
                                          ? '#d97706'
                                          : '#64748b',
                                    }}
                                  />
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      )}

                      {inspectorTab === 'vmrep' && (
                        <div className="space-y-2.5 text-xs">
                          <div className="border border-ed-rule bg-ed-paper-2 p-2.5">
                            <p className="font-mono text-[10px] uppercase text-ed-ink-4">
                              City Vice Mayor
                            </p>
                            <p className="mt-0.5 font-display text-sm font-bold text-ed-ink">
                              {activeStat.election2025.viceMayor[0]
                                ? formatCandidateShort(
                                    activeStat.election2025.viceMayor[0].name
                                  )
                                : '—'}
                            </p>
                            <p className="font-mono text-xs font-bold text-ed-navy">
                              {activeStat.election2025.viceMayor[0]?.votes.toLocaleString()}{' '}
                              votes (NP)
                            </p>
                          </div>
                          <div className="border border-ed-rule bg-ed-paper-2 p-2.5">
                            <p className="font-mono text-[10px] uppercase text-ed-ink-4">
                              House Representative (Lone District)
                            </p>
                            <p className="mt-0.5 font-display text-sm font-bold text-ed-ink">
                              {activeStat.election2025.representative[0]
                                ? formatCandidateShort(
                                    activeStat.election2025.representative[0]
                                      .name
                                  )
                                : '—'}
                            </p>
                            <p className="font-mono text-xs font-bold text-ed-navy">
                              {activeStat.election2025.representative[0]?.votes.toLocaleString()}{' '}
                              votes (LAKAS)
                            </p>
                          </div>
                        </div>
                      )}

                      {inspectorTab === 'councilors' && (
                        <ol className="space-y-1.5 text-xs">
                          {activeStat.election2025.topCouncilors.map(
                            (c, idx) => {
                              const maxV =
                                activeStat.election2025.topCouncilors[0]
                                  ?.votes || 1;
                              return (
                                <li key={c.name}>
                                  <div className="flex items-baseline justify-between gap-2">
                                    <span className="truncate font-medium text-ed-ink">
                                      <span className="font-mono text-[10px] text-ed-ink-4">
                                        {idx + 1}.
                                      </span>{' '}
                                      {formatCandidateShort(c.name)}
                                    </span>
                                    <span className="shrink-0 font-mono text-[11px] font-bold text-ed-navy">
                                      {c.votes.toLocaleString()}
                                    </span>
                                  </div>
                                  <div className="mt-0.5 h-1 w-full bg-ed-paper-3">
                                    <div
                                      className="h-full bg-ed-navy/70"
                                      style={{
                                        width: `${(c.votes / maxV) * 100}%`,
                                      }}
                                    />
                                  </div>
                                </li>
                              );
                            }
                          )}
                        </ol>
                      )}

                      {inspectorTab === 'centers' && (
                        <div className="space-y-2 text-xs">
                          <p className="font-mono text-[10px] uppercase text-ed-ink-4">
                            COMELEC Voting Centers (
                            {activeStat.clusteredPrecincts2025} clustered
                            precinct
                            {activeStat.clusteredPrecincts2025 > 1 ? 's' : ''})
                          </p>
                          <ul className="space-y-1.5">
                            {activeStat.votingCenters.map(vc => (
                              <li
                                key={vc}
                                className="flex items-start gap-1.5 border border-ed-rule bg-ed-paper-2 p-2 text-ed-ink"
                              >
                                <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-ed-navy" />
                                <span>{vc}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  </div>

                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                      `Barangay ${activeStat.name}, Butuan City, Agusan del Norte`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-1.5 border border-ed-navy bg-ed-paper px-3 py-2 font-mono text-xs font-semibold text-ed-navy no-underline transition-colors hover:bg-ed-navy hover:text-white"
                  >
                    Open in Google Maps
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </>
              )}
            </div>
          ) : (
            <div className="space-y-3 text-xs text-ed-ink-2">
              <span className="eyebrow text-[10px] text-ed-navy">
                Barangay Inspector
              </span>
              <p className="font-display text-lg font-bold text-ed-ink">
                Select any barangay on the map
              </p>
              <p className="leading-relaxed">
                Click any boundary polygon, use <strong>My Barangay</strong>{' '}
                GPS, or search above to view PSA population trends, COMELEC
                registered voters, and May 2025 election results.
              </p>
            </div>
          )}
        </aside>
      )}
    </div>
  );
}
