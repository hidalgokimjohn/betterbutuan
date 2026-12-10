import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import {
  Bus,
  Clock,
  Crosshair,
  ExternalLink,
  Layers,
  MapPin,
  Ticket,
} from 'lucide-react';
import type {
  AttractionCategory,
  TourismAttraction,
} from '../../data/tourismData';

type BasemapId = 'topo' | 'streets' | 'satellite';

const BASEMAPS: Record<
  BasemapId,
  { label: string; url: string; attribution: string }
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
};

const CATEGORY_COLORS: Record<AttractionCategory, string> = {
  'Heritage & Museums': '#0b4fd9',
  'Nature & Eco-Adventure': '#15803d',
  'Landmarks & Bridges': '#7c3aed',
  'Culture & Worship': '#b45309',
  'Food & Markets': '#c8102e',
};

interface Props {
  attractions: TourismAttraction[];
  selectedId: string;
  flyNonce: number;
  onSelect: (id: string) => void;
}

export default function ButuanTourismMap({
  attractions,
  selectedId,
  flyNonce,
  onSelect,
}: Props) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<L.Map | null>(null);
  const tileRef = useRef<L.TileLayer | null>(null);
  const markersRef = useRef<Map<string, L.CircleMarker>>(new Map());
  const onSelectRef = useRef(onSelect);
  onSelectRef.current = onSelect;

  const [basemap, setBasemap] = useState<BasemapId>('topo');

  const active =
    attractions.find(a => a.id === selectedId) ?? attractions[0] ?? null;

  // Initialize Leaflet map once
  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;
    const map = L.map(containerRef.current, {
      center: [8.947, 125.525],
      zoom: 12,
      minZoom: 10,
      maxZoom: 17,
      zoomControl: false,
    });
    L.control.zoom({ position: 'bottomright' }).addTo(map);
    L.control.scale({ position: 'bottomleft', imperial: false }).addTo(map);
    mapRef.current = map;

    return () => {
      map.remove();
      mapRef.current = null;
      tileRef.current = null;
      markersRef.current.clear();
    };
  }, []);

  // Swap Esri basemap tiles (no API key, no OpenStreetMap)
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    if (tileRef.current) {
      map.removeLayer(tileRef.current);
    }
    const cfg = BASEMAPS[basemap];
    const tl = L.tileLayer(cfg.url, {
      attribution: cfg.attribution,
      maxZoom: 18,
    }).addTo(map);
    tl.bringToBack();
    tileRef.current = tl;
  }, [basemap]);

  // Render / update attraction markers
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    for (const m of markersRef.current.values()) {
      map.removeLayer(m);
    }
    markersRef.current.clear();

    const bounds = L.latLngBounds([]);
    for (const spot of attractions) {
      const isSelected = spot.id === selectedId;
      const color = CATEGORY_COLORS[spot.category] || '#0b4fd9';
      const marker = L.circleMarker([spot.lat, spot.lng], {
        radius: isSelected ? 10 : 7,
        fillColor: color,
        color: isSelected ? '#0c1b33' : '#ffffff',
        weight: isSelected ? 3 : 2,
        fillOpacity: 0.95,
      })
        .bindTooltip(
          `<div><strong>${spot.name}</strong><div style="font-size:10px;color:#52607a">${spot.category} · Brgy. ${spot.barangay}</div></div>`,
          {
            direction: 'top',
            offset: [0, -8],
            className: 'butuan-leaflet-tooltip',
          }
        )
        .on('click', () => onSelectRef.current(spot.id))
        .addTo(map);

      if (isSelected) marker.bringToFront();
      markersRef.current.set(spot.id, marker);
      bounds.extend([spot.lat, spot.lng]);
    }

    if (attractions.length > 0 && flyNonce === 0) {
      map.fitBounds(bounds, { padding: [32, 32], maxZoom: 13 });
    }
  }, [attractions, selectedId, flyNonce]);

  // Fly smoothly to selected spot when triggered from list/gallery
  useEffect(() => {
    if (!flyNonce || !active || !mapRef.current) return;
    mapRef.current.flyTo([active.lat, active.lng], 14, { duration: 0.75 });
  }, [flyNonce, active]);

  const fitAllSpots = () => {
    const map = mapRef.current;
    if (!map || attractions.length === 0) return;
    const bounds = L.latLngBounds(attractions.map(a => [a.lat, a.lng]));
    map.flyToBounds(bounds, { padding: [32, 32], maxZoom: 13, duration: 0.7 });
  };

  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-[minmax(0,1fr)_380px] lg:items-start">
      {/* Left: Interactive Tourism Map */}
      <div className="border border-ed-rule-strong bg-ed-paper">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-ed-rule bg-ed-paper-2 px-3 py-2">
          <div className="flex flex-wrap items-center gap-1.5">
            <Layers className="h-3.5 w-3.5 text-ed-ink-4" />
            {(Object.keys(BASEMAPS) as BasemapId[]).map(id => (
              <button
                key={id}
                type="button"
                onClick={() => setBasemap(id)}
                className={`border px-2 py-0.5 font-mono text-[10px] font-semibold transition-colors ${
                  basemap === id
                    ? 'border-ed-ink bg-ed-ink text-white'
                    : 'border-ed-rule-strong bg-ed-paper text-ed-ink-2 hover:border-ed-ink'
                }`}
              >
                {BASEMAPS[id].label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={fitAllSpots}
            className="inline-flex items-center gap-1 border border-ed-navy bg-ed-navy-tint px-2 py-0.5 font-mono text-[10px] font-semibold text-ed-navy hover:bg-ed-navy hover:text-white"
          >
            <Crosshair className="h-3 w-3" />
            Fit All {attractions.length} Spots
          </button>
        </div>

        <div ref={containerRef} className="h-[360px] w-full bg-[#eef3fa] md:h-[460px]" />

        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 border-t border-ed-rule bg-ed-paper-2 px-3 py-2 font-mono text-[10px] text-ed-ink-2">
          {(Object.entries(CATEGORY_COLORS) as [AttractionCategory, string][]).map(
            ([cat, color]) => (
              <span key={cat} className="inline-flex items-center gap-1">
                <span
                  className="inline-block h-2.5 w-2.5 rounded-full border border-white shadow-xs"
                  style={{ backgroundColor: color }}
                />
                {cat}
              </span>
            )
          )}
        </div>
      </div>

      {/* Right: Selected Attraction Photo & Guide Panel */}
      {active && (
        <aside className="border-t-4 border-r border-b border-l border-ed-rule border-t-ed-navy bg-ed-paper">
          <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-ed-rule bg-ed-paper-2">
            <img
              src={`${import.meta.env.BASE_URL}${active.image}`}
              alt={active.name}
              className="h-full w-full object-cover"
            />
            <span
              className="absolute top-2.5 left-2.5 px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-white"
              style={{ backgroundColor: CATEGORY_COLORS[active.category] }}
            >
              {active.category}
            </span>
          </div>

          <div className="space-y-3 p-4">
            <div>
              <h2 className="font-display text-xl font-bold leading-snug text-ed-ink">
                {active.name}
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-ed-ink-2">
                {active.description}
              </p>
            </div>

            <dl className="space-y-1.5 border-t border-ed-rule pt-3 text-xs text-ed-ink-2">
              <div className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-ed-navy" />
                <span>{active.address}</span>
              </div>
              <div className="flex items-start gap-2">
                <Clock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-ed-navy" />
                <span>{active.hours}</span>
              </div>
              <div className="flex items-start gap-2">
                <Ticket className="mt-0.5 h-3.5 w-3.5 shrink-0 text-ed-navy" />
                <span>
                  <strong className="text-ed-ink">{active.admission}</strong> ·
                  Best time: {active.bestTime}
                </span>
              </div>
              <div className="flex items-start gap-2">
                <Bus className="mt-0.5 h-3.5 w-3.5 shrink-0 text-ed-navy" />
                <span>
                  <strong className="text-ed-ink">
                    {active.pujRoutes.join(' / ')}:
                  </strong>{' '}
                  {active.howToGetThere}
                </span>
              </div>
            </dl>

            <div className="grid grid-cols-2 gap-2 border-t border-ed-rule pt-3">
              <a
                href={`https://www.google.com/maps/search/?api=1&query=${active.lat},${active.lng}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1 border border-ed-navy bg-ed-navy px-3 py-2 font-mono text-xs font-semibold text-white no-underline hover:bg-ed-navy-ink"
              >
                Directions
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
              <Link
                to="/routes"
                className="inline-flex items-center justify-center gap-1 border border-ed-navy bg-ed-paper px-3 py-2 font-mono text-xs font-semibold italic text-ed-navy no-underline hover:bg-ed-navy hover:text-white"
              >
                Lugar lang!
              </Link>
            </div>

            <p className="font-mono text-[10px] text-ed-ink-4">
              Photo: {active.imageCredit}
            </p>
          </div>
        </aside>
      )}
    </div>
  );
}
