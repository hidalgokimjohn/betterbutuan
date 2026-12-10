import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Crosshair,
  ExternalLink,
  MapPin,
  Minus,
  Plus,
  RotateCcw,
  Users,
  Vote,
} from 'lucide-react';
import type {
  BarangayGeoCollection,
  BarangayStat,
  ChoroplethMetric,
} from '../../types/barangayStats';

interface Props {
  geo: BarangayGeoCollection;
  statsBySlug: Map<string, BarangayStat>;
  selectedSlug: string | null;
  onSelect: (slug: string) => void;
  metric: ChoroplethMetric;
  onMetricChange: (m: ChoroplethMetric) => void;
}

const SVG_W = 680;
const SVG_H = 620;
const PAD = 24;
const COS_LAT = Math.cos((8.95 * Math.PI) / 180);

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

function getFillColor(stat: BarangayStat | undefined, metric: ChoroplethMetric): string {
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

export default function ButuanBarangayMap({
  geo,
  statsBySlug,
  selectedSlug,
  onSelect,
  metric,
  onMetricChange,
}: Props) {
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [hoveredSlug, setHoveredSlug] = useState<string | null>(null);
  const [dragging, setDragging] = useState(false);
  const dragStart = useRef({ x: 0, y: 0, panX: 0, panY: 0, moved: false });
  const svgRef = useRef<SVGSVGElement | null>(null);

  // Project GeoJSON lon/lat polygons into SVG coordinates
  const projected = useMemo(() => {
    let minX = Infinity,
      maxX = -Infinity,
      minY = Infinity,
      maxY = -Infinity;

    const walk = (c: unknown) => {
      if (Array.isArray(c) && typeof c[0] === 'number') {
        const x = (c[0] as number) * COS_LAT;
        const y = c[1] as number;
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
      } else if (Array.isArray(c)) {
        c.forEach(walk);
      }
    };
    geo.features.forEach(f => walk(f.geometry.coordinates));

    const spanX = maxX - minX || 1;
    const spanY = maxY - minY || 1;
    const scale = Math.min((SVG_W - PAD * 2) / spanX, (SVG_H - PAD * 2) / spanY);
    const offsetX = (SVG_W - spanX * scale) / 2;
    const offsetY = (SVG_H - spanY * scale) / 2;

    const projectPt = (lon: number, lat: number): [number, number] => [
      offsetX + (lon * COS_LAT - minX) * scale,
      offsetY + (maxY - lat) * scale,
    ];

    const ringToPath = (ring: number[][]) =>
      ring
        .map((pt, idx) => {
          const [x, y] = projectPt(pt[0], pt[1]);
          return `${idx === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`;
        })
        .join('') + 'Z';

    let pobMinX = Infinity,
      pobMaxX = -Infinity,
      pobMinY = Infinity,
      pobMaxY = -Infinity;

    const items = geo.features.map(feat => {
      const polygons: number[][][][] =
        feat.geometry.type === 'Polygon'
          ? [feat.geometry.coordinates as number[][][]]
          : (feat.geometry.coordinates as number[][][][]);

      const d = polygons
        .map(poly => poly.map(ringToPath).join(' '))
        .join(' ');

      // Compute bbox centroid for label placement and zoom-to-feature
      let bMinX = Infinity,
        bMaxX = -Infinity,
        bMinY = Infinity,
        bMaxY = -Infinity;
      for (const poly of polygons) {
        for (const pt of poly[0]) {
          const [px, py] = projectPt(pt[0], pt[1]);
          if (px < bMinX) bMinX = px;
          if (px > bMaxX) bMaxX = px;
          if (py < bMinY) bMinY = py;
          if (py > bMaxY) bMaxY = py;
        }
      }
      if (feat.properties.poblacionNo !== null) {
        if (bMinX < pobMinX) pobMinX = bMinX;
        if (bMaxX > pobMaxX) pobMaxX = bMaxX;
        if (bMinY < pobMinY) pobMinY = bMinY;
        if (bMaxY > pobMaxY) pobMaxY = bMaxY;
      }

      return {
        slug: feat.properties.slug,
        name: feat.properties.name,
        poblacionNo: feat.properties.poblacionNo,
        d,
        cx: (bMinX + bMaxX) / 2,
        cy: (bMinY + bMaxY) / 2,
        bw: bMaxX - bMinX,
        bh: bMaxY - bMinY,
      };
    });

    const pobCenter = {
      x: (pobMinX + pobMaxX) / 2,
      y: (pobMinY + pobMaxY) / 2,
      w: Math.max(pobMaxX - pobMinX, 1),
      h: Math.max(pobMaxY - pobMinY, 1),
    };

    return { items, pobCenter };
  }, [geo]);

  const zoomToPoint = (cx: number, cy: number, targetZoom: number) => {
    const z = Math.min(10, Math.max(1, targetZoom));
    setZoom(z);
    setPan({
      x: SVG_W / 2 - cx * z,
      y: SVG_H / 2 - cy * z,
    });
  };

  const resetView = () => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
  };

  const zoomToPoblacion = () => {
    const { x, y, w, h } = projected.pobCenter;
    const z = Math.min(8.5, Math.max(4.5, Math.min(SVG_W / (w * 1.45), SVG_H / (h * 1.45))));
    zoomToPoint(x, y, z);
  };

  const zoomToUrbanCore = () => {
    const { x, y } = projected.pobCenter;
    zoomToPoint(x + 10, y + 6, 2.7);
  };

  // Auto-zoom into tiny Poblacion barangays when selected from the table below
  useEffect(() => {
    if (!selectedSlug) return;
    const item = projected.items.find(i => i.slug === selectedSlug);
    if (!item) return;
    if (item.poblacionNo !== null && zoom < 4.5) {
      zoomToPoint(item.cx, item.cy, 6.2);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedSlug]);

  const adjustZoom = (delta: number) => {
    setZoom(prev => {
      const next = Math.min(10, Math.max(1, Number((prev * delta).toFixed(2))));
      if (next === 1) {
        setPan({ x: 0, y: 0 });
      } else {
        const cx = (SVG_W / 2 - pan.x) / prev;
        const cy = (SVG_H / 2 - pan.y) / prev;
        setPan({ x: SVG_W / 2 - cx * next, y: SVG_H / 2 - cy * next });
      }
      return next;
    });
  };

  const handlePointerDown = (e: React.PointerEvent<SVGSVGElement>) => {
    if (e.button !== 0) return;
    setDragging(true);
    dragStart.current = {
      x: e.clientX,
      y: e.clientY,
      panX: pan.x,
      panY: pan.y,
      moved: false,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<SVGSVGElement>) => {
    if (!dragging || !svgRef.current) return;
    const rect = svgRef.current.getBoundingClientRect();
    const scaleX = SVG_W / rect.width;
    const scaleY = SVG_H / rect.height;
    const dx = (e.clientX - dragStart.current.x) * scaleX;
    const dy = (e.clientY - dragStart.current.y) * scaleY;
    if (Math.abs(dx) > 4 || Math.abs(dy) > 4) {
      dragStart.current.moved = true;
    }
    setPan({
      x: dragStart.current.panX + dx,
      y: dragStart.current.panY + dy,
    });
  };

  const handlePointerUp = () => {
    setDragging(false);
  };

  const activeStat = selectedSlug ? statsBySlug.get(selectedSlug) : undefined;
  const hoveredStat = hoveredSlug ? statsBySlug.get(hoveredSlug) : undefined;

  const legendItems = useMemo(() => {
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
    return [
      { color: '#ea580c', label: '<-6%' },
      { color: '#fed7aa', label: '-6% to 0%' },
      { color: '#86efac', label: '0% to +5%' },
      { color: '#16a34a', label: '+5% to +12%' },
      { color: '#14532d', label: '+12%+' },
    ];
  }, [metric]);

  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-[minmax(0,1fr)_360px] lg:items-start">
      {/* Left: Interactive Choropleth Map */}
      <div className="border border-ed-rule-strong bg-ed-paper">
        {/* Top Controls Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-ed-rule bg-ed-paper-2 px-3 py-2.5">
          <div className="flex flex-wrap items-center gap-1">
            {(
              [
                ['pop2024', 'PSA 2024 Pop'],
                ['voters2025', '2025 Voters'],
                ['mayor2025', 'May 2025 Mayor'],
                ['growth', 'Pop Growth'],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => onMetricChange(key)}
                className={`border px-2.5 py-1 font-mono text-[11px] font-semibold transition-colors ${
                  metric === key
                    ? 'border-ed-navy bg-ed-navy text-white'
                    : 'border-ed-rule-strong bg-ed-paper text-ed-ink-2 hover:border-ed-navy hover:text-ed-navy'
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-1">
            <button
              type="button"
              onClick={resetView}
              className="border border-ed-rule-strong bg-ed-paper px-2 py-1 font-mono text-[11px] font-medium text-ed-ink-2 hover:border-ed-navy hover:text-ed-navy"
            >
              All 86
            </button>
            <button
              type="button"
              onClick={zoomToUrbanCore}
              className="border border-ed-rule-strong bg-ed-paper px-2 py-1 font-mono text-[11px] font-medium text-ed-ink-2 hover:border-ed-navy hover:text-ed-navy"
            >
              Urban Core
            </button>
            <button
              type="button"
              onClick={zoomToPoblacion}
              className="inline-flex items-center gap-1 border border-ed-navy bg-ed-navy-tint px-2 py-1 font-mono text-[11px] font-semibold text-ed-navy hover:bg-ed-navy hover:text-white"
            >
              <Crosshair className="h-3 w-3" />
              Poblacion 1–27
            </button>
          </div>
        </div>

        {/* SVG Map Canvas */}
        <div className="relative overflow-hidden bg-[#eef3fa]">
          <svg
            ref={svgRef}
            viewBox={`0 0 ${SVG_W} ${SVG_H}`}
            className={`h-[400px] w-full select-none md:h-[520px] ${
              dragging ? 'cursor-grabbing' : 'cursor-grab'
            }`}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerLeave={() => {
              setDragging(false);
              setHoveredSlug(null);
            }}
            role="img"
            aria-label="Interactive map of Butuan City's 86 barangays"
          >
            {/* Subtle Butuan Bay water hint at north-west */}
            <rect width={SVG_W} height={SVG_H} fill="#eef3fa" />

            <g transform={`translate(${pan.x}, ${pan.y}) scale(${zoom})`}>
              {projected.items.map(item => {
                const stat = statsBySlug.get(item.slug);
                const isSelected = selectedSlug === item.slug;
                const isHovered = hoveredSlug === item.slug;
                const fill = getFillColor(stat, metric);
                return (
                  <path
                    key={item.slug}
                    d={item.d}
                    fill={fill}
                    fillOpacity={isHovered ? 0.88 : 1}
                    stroke={isSelected ? '#c8102e' : isHovered ? '#0c1b33' : '#ffffff'}
                    strokeWidth={
                      (isSelected ? 2.4 : isHovered ? 1.4 : 0.7) / zoom
                    }
                    className="cursor-pointer transition-opacity"
                    onMouseEnter={() => setHoveredSlug(item.slug)}
                    onClick={() => {
                      if (dragStart.current.moved) return;
                      onSelect(item.slug);
                    }}
                  />
                );
              })}

              {/* Bring selected boundary outline on top so red highlight never clips */}
              {selectedSlug &&
                (() => {
                  const sel = projected.items.find(i => i.slug === selectedSlug);
                  if (!sel) return null;
                  return (
                    <path
                      d={sel.d}
                      fill="none"
                      stroke="#c8102e"
                      strokeWidth={2.6 / zoom}
                      pointerEvents="none"
                    />
                  );
                })()}

              {/* Dynamic Barangay Labels */}
              {projected.items.map(item => {
                const showLabel =
                  item.slug === selectedSlug ||
                  zoom >= 3.2 ||
                  (zoom >= 2 && item.poblacionNo === null && item.bw > 18) ||
                  MAJOR_LABELS.has(item.slug);
                if (!showLabel) return null;
                const fontSize = Math.max(
                  2.4,
                  Math.min(10.5, (item.slug === selectedSlug ? 10 : 8.5) / Math.pow(zoom, 0.78))
                );
                return (
                  <text
                    key={`lbl-${item.slug}`}
                    x={item.cx}
                    y={item.cy}
                    textAnchor="middle"
                    dominantBaseline="central"
                    fontSize={fontSize}
                    fontWeight={item.slug === selectedSlug ? 800 : 600}
                    fill="#0c1b33"
                    stroke="#ffffff"
                    strokeWidth={fontSize * 0.28}
                    paintOrder="stroke"
                    pointerEvents="none"
                    style={{ fontFamily: 'var(--font-sans)' }}
                  >
                    {item.poblacionNo && zoom >= 4.2
                      ? `${item.name} (${item.poblacionNo})`
                      : item.name}
                  </text>
                );
              })}
            </g>
          </svg>

          {/* Floating Hover Pill (Desktop) */}
          {hoveredStat && (
            <div className="pointer-events-none absolute top-3 left-3 hidden max-w-[260px] border border-ed-ink bg-ed-paper/95 px-3 py-2 text-xs shadow-sm md:block">
              <p className="font-display text-sm font-bold text-ed-ink">
                {hoveredStat.name}
                {hoveredStat.poblacionNo
                  ? ` (Brgy. ${hoveredStat.poblacionNo})`
                  : ''}
              </p>
              <div className="mt-1 flex flex-wrap gap-x-3 gap-y-0.5 font-mono text-[11px] text-ed-ink-2">
                <span>Pop: {hoveredStat.pop2024.toLocaleString()}</span>
                <span>
                  Voters: {hoveredStat.registeredVoters2025.toLocaleString()}
                </span>
              </div>
              <p className="mt-0.5 font-mono text-[10px] text-ed-navy">
                Mayor ’25: {formatCandidateShort(hoveredStat.mayorWinner)} (
                {/FORTUN/i.test(hoveredStat.mayorWinner)
                  ? hoveredStat.fortunSharePct
                  : hoveredStat.plazaSharePct}
                %)
              </p>
            </div>
          )}

          {/* Floating Zoom Buttons */}
          <div className="absolute right-3 bottom-3 flex flex-col border border-ed-rule-strong bg-ed-paper shadow-sm">
            <button
              type="button"
              onClick={() => adjustZoom(1.45)}
              aria-label="Zoom in"
              className="border-b border-ed-rule p-2 text-ed-ink hover:bg-ed-paper-2"
            >
              <Plus className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => adjustZoom(1 / 1.45)}
              aria-label="Zoom out"
              className="border-b border-ed-rule p-2 text-ed-ink hover:bg-ed-paper-2"
            >
              <Minus className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={resetView}
              aria-label="Reset map view"
              className="p-2 text-ed-ink hover:bg-ed-paper-2"
            >
              <RotateCcw className="h-4 w-4" />
            </button>
          </div>
        </div>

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
            Drag to pan · Click any barangay · Zoom {zoom.toFixed(1)}×
          </span>
        </div>
      </div>

      {/* Right: Selected Barangay Inspector */}
      <aside className="border-t-4 border-r border-b border-l border-ed-rule border-t-ed-navy bg-ed-paper p-4">
        {activeStat ? (
          <div className="space-y-4">
            {/* Header */}
            <div className="border-b border-ed-rule pb-3">
              <div className="flex items-center justify-between gap-2">
                <span className="eyebrow text-[10px] text-ed-navy">
                  {activeStat.poblacionNo
                    ? `Barangay ${activeStat.poblacionNo} · Poblacion`
                    : activeStat.classification}
                </span>
                <span className="font-mono text-[10px] text-ed-ink-4">
                  PSGC {activeStat.psgc}
                </span>
              </div>
              <h2 className="mt-1 font-display text-2xl font-bold leading-tight text-ed-ink">
                {activeStat.name}
              </h2>
              <p className="mt-1 font-mono text-[11px] text-ed-ink-3">
                Area: {activeStat.areaKm2.toFixed(2)} km² · Density:{' '}
                {activeStat.density2024.toLocaleString()}/km²
              </p>
            </div>

            {/* PSA Population Strip */}
            <div>
              <p className="eyebrow flex items-center gap-1.5 text-[10px] text-ed-navy">
                <Users className="h-3.5 w-3.5" />
                PSA Population
              </p>
              <dl className="mt-2 grid grid-cols-3 gap-2">
                <div className="border border-ed-rule bg-ed-paper-2 p-2">
                  <dt className="font-mono text-[10px] text-ed-ink-4">2024</dt>
                  <dd className="font-display text-base font-bold text-ed-ink">
                    {activeStat.pop2024.toLocaleString()}
                  </dd>
                </div>
                <div className="border border-ed-rule bg-ed-paper-2 p-2">
                  <dt className="font-mono text-[10px] text-ed-ink-4">2020</dt>
                  <dd className="font-display text-sm font-bold text-ed-ink-2">
                    {activeStat.pop2020.toLocaleString()}
                  </dd>
                </div>
                <div className="border border-ed-rule bg-ed-paper-2 p-2">
                  <dt className="font-mono text-[10px] text-ed-ink-4">
                    ’20–’24
                  </dt>
                  <dd
                    className={`font-mono text-sm font-bold ${
                      activeStat.growth2020to2024Pct >= 0
                        ? 'text-emerald-700'
                        : 'text-orange-700'
                    }`}
                  >
                    {activeStat.growth2020to2024Pct >= 0 ? '+' : ''}
                    {activeStat.growth2020to2024Pct}%
                  </dd>
                </div>
              </dl>
            </div>

            {/* COMELEC 2025 Voters Strip */}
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
                    Mayor Votes
                  </dt>
                  <dd className="font-display text-sm font-bold text-ed-ink">
                    {activeStat.mayorVotesCast2025.toLocaleString()}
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
              {activeStat.votingCenters.length > 0 && (
                <p className="mt-2 flex items-start gap-1.5 text-[11px] leading-snug text-ed-ink-3">
                  <MapPin className="mt-0.5 h-3 w-3 shrink-0 text-ed-navy" />
                  <span>
                    <strong>Voting Center:</strong>{' '}
                    {activeStat.votingCenters.join(' · ')}
                  </span>
                </p>
              )}
            </div>

            {/* May 12, 2025 Mayor Race */}
            <div className="border-t border-ed-rule pt-3">
              <p className="eyebrow text-[10px] text-ed-ink-4">
                May 2025 Mayor Race
              </p>
              <div className="mt-2 space-y-2">
                {activeStat.election2025.mayor.slice(0, 3).map(cand => {
                  const pct =
                    activeStat.mayorVotesCast2025 > 0
                      ? (cand.votes / activeStat.mayorVotesCast2025) * 100
                      : 0;
                  const isFortun = /FORTUN/i.test(cand.name);
                  const isPlaza = /PLAZA/i.test(cand.name);
                  return (
                    <div key={cand.name} className="text-xs">
                      <div className="flex items-baseline justify-between gap-2">
                        <span className="font-semibold text-ed-ink">
                          {formatCandidateShort(cand.name)}{' '}
                          <span className="font-mono text-[10px] font-normal text-ed-ink-4">
                            ({getPartyTag(cand.name)})
                          </span>
                        </span>
                        <span className="font-mono text-[11px] font-bold text-ed-ink">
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
            </div>

            {/* Vice Mayor, Representative & Top 5 Councilors */}
            <div className="grid grid-cols-2 gap-2 border-t border-ed-rule pt-3 text-xs">
              <div>
                <p className="font-mono text-[10px] uppercase text-ed-ink-4">
                  Vice Mayor
                </p>
                <p className="mt-0.5 font-semibold text-ed-ink">
                  {activeStat.election2025.viceMayor[0]
                    ? `${formatCandidateShort(activeStat.election2025.viceMayor[0].name)}`
                    : '—'}
                </p>
                <p className="font-mono text-[11px] text-ed-navy">
                  {activeStat.election2025.viceMayor[0]?.votes.toLocaleString()}{' '}
                  votes
                </p>
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase text-ed-ink-4">
                  Representative
                </p>
                <p className="mt-0.5 font-semibold text-ed-ink">
                  {activeStat.election2025.representative[0]
                    ? `${formatCandidateShort(activeStat.election2025.representative[0].name)}`
                    : '—'}
                </p>
                <p className="font-mono text-[11px] text-ed-navy">
                  {activeStat.election2025.representative[0]?.votes.toLocaleString()}{' '}
                  votes
                </p>
              </div>
            </div>

            <div className="border-t border-ed-rule pt-3">
              <p className="font-mono text-[10px] uppercase text-ed-ink-4">
                Top 5 Councilors in {activeStat.name}
              </p>
              <ol className="mt-1.5 space-y-1 text-xs">
                {activeStat.election2025.topCouncilors.map((c, idx) => (
                  <li
                    key={c.name}
                    className="flex items-baseline justify-between gap-2"
                  >
                    <span className="truncate text-ed-ink-2">
                      <span className="font-mono text-[10px] text-ed-ink-4">
                        {idx + 1}.
                      </span>{' '}
                      {formatCandidateShort(c.name)}
                    </span>
                    <span className="shrink-0 font-mono text-[11px] font-semibold text-ed-ink">
                      {c.votes.toLocaleString()}
                    </span>
                  </li>
                ))}
              </ol>
            </div>

            <a
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                `Barangay ${activeStat.name}, Butuan City, Agusan del Norte`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-1.5 border border-ed-navy bg-ed-paper px-3 py-2 font-mono text-xs font-semibold text-ed-navy no-underline transition-colors hover:bg-ed-navy hover:text-white"
            >
              View on Google Maps
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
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
              Tap a boundary polygon—or click any row in the directory below—to
              inspect its official <strong>PSA 2024 population</strong>,{' '}
              <strong>COMELEC 2025 registered voters</strong>, voting centers,
              and <strong>May 12, 2025 election results</strong>.
            </p>
          </div>
        )}
      </aside>
    </div>
  );
}
