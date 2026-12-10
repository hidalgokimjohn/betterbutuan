import React, { useMemo, useRef, useState } from 'react';
import {
  Box,
  Compass,
  Layers,
  Maximize2,
  Minus,
  Plus,
  RotateCcw,
} from 'lucide-react';
import {
  pujRoutes,
  routeStops,
  type LandmarkCategory,
  type RouteStop,
} from '../../data/pujRoutes';

interface Butuan3DRouteMapProps {
  activeRouteIds: string[];
  selectedStopId: string | null;
  fromStopId: string | null;
  toStopId: string | null;
  transferStopId: string | null;
  onSelectStop: (stop: RouteStop) => void;
}

const CATEGORY_COLORS: Record<
  LandmarkCategory,
  { top: string; left: string; right: string; badge: string }
> = {
  government: {
    top: '#1D4ED8',
    left: '#1E3A8A',
    right: '#2563EB',
    badge: 'Gov',
  },
  mall: {
    top: '#D97706',
    left: '#92400E',
    right: '#F59E0B',
    badge: 'Mall',
  },
  terminal: {
    top: '#0F766E',
    left: '#115E59',
    right: '#14B8A6',
    badge: 'Hub',
  },
  hospital: {
    top: '#DC2626',
    left: '#991B1B',
    right: '#EF4444',
    badge: 'Med',
  },
  school: {
    top: '#0284C7',
    left: '#075985',
    right: '#38BDF8',
    badge: 'Edu',
  },
  airport: {
    top: '#475569',
    left: '#1E293B',
    right: '#64748B',
    badge: 'BXU',
  },
  park: {
    top: '#15803D',
    left: '#166534',
    right: '#22C55E',
    badge: 'Park',
  },
  community: {
    top: '#64748B',
    left: '#334155',
    right: '#94A3B8',
    badge: 'Stop',
  },
};

function pointsToSvgPath(pts: Array<[number, number]>): string {
  if (pts.length === 0) return '';
  return pts
    .map(([x, y], i) => `${i === 0 ? 'M' : 'L'} ${x} ${y}`)
    .join(' ');
}

/**
 * Draws an extruded 3D isometric building block centered at (x, y) with height h.
 */
function LandmarkBuilding3D({
  stop,
  is3D,
  isSelected,
  isFrom,
  isTo,
  isTransfer,
  isHighlighted,
  onClick,
  onHover,
}: {
  stop: RouteStop;
  is3D: boolean;
  isSelected: boolean;
  isFrom: boolean;
  isTo: boolean;
  isTransfer: boolean;
  isHighlighted: boolean;
  onClick: () => void;
  onHover: (stop: RouteStop | null) => void;
}) {
  const palette = CATEGORY_COLORS[stop.category];
  const isMajor =
    stop.popular ||
    stop.category === 'government' ||
    stop.category === 'hospital' ||
    stop.category === 'mall' ||
    stop.category === 'terminal' ||
    stop.category === 'airport';

  const baseSize = isMajor ? 10 : 6;
  const h = is3D ? stop.height * (isSelected || isFrom || isTo ? 1.3 : 1) : 0;

  // Isometric prism vertices (projected upward along -y in SVG space so it rises cleanly out of tilted plane)
  const x = stop.x;
  const y = stop.y;
  const s = baseSize;

  const pinColor = isFrom
    ? '#16A34A'
    : isTo
      ? '#DC2626'
      : isTransfer
        ? '#D97706'
        : isSelected
          ? '#0B4FD9'
          : palette.top;

  return (
    <g
      className="cursor-pointer"
      onClick={e => {
        e.stopPropagation();
        onClick();
      }}
      onMouseEnter={() => onHover(stop)}
      onMouseLeave={() => onHover(null)}
      style={{ opacity: isHighlighted ? 1 : 0.35 }}
    >
      {/* Ground pulse ring for Start / End / Transfer / Selected */}
      {(isFrom || isTo || isTransfer || isSelected) && (
        <circle
          cx={x}
          cy={y}
          r={isMajor ? 20 : 15}
          fill={pinColor}
          fillOpacity="0.22"
          stroke={pinColor}
          strokeWidth="2"
        >
          <animate
            attributeName="r"
            values={`${isMajor ? 15 : 11};${isMajor ? 24 : 18};${isMajor ? 15 : 11}`}
            dur="2s"
            repeatCount="indefinite"
          />
          <animate
            attributeName="stroke-opacity"
            values="1;0.2;1"
            dur="2s"
            repeatCount="indefinite"
          />
        </circle>
      )}

      {/* Ground shadow */}
      <ellipse
        cx={x + (is3D ? 5 : 0)}
        cy={y + (is3D ? 4 : 0)}
        rx={s + 3}
        ry={s * 0.6 + 2}
        fill="#0C1B33"
        fillOpacity={is3D ? 0.24 : 0.14}
      />

      {is3D && isMajor ? (
        <>
          {/* Left wall */}
          <polygon
            points={`${x - s},${y} ${x},${y + s * 0.55} ${x},${y + s * 0.55 - h} ${x - s},${y - h}`}
            fill={palette.left}
          />
          {/* Right wall */}
          <polygon
            points={`${x + s},${y} ${x},${y + s * 0.55} ${x},${y + s * 0.55 - h} ${x + s},${y - h}`}
            fill={palette.right}
          />
          {/* Roof face */}
          <polygon
            points={`${x},${y - s * 0.55 - h} ${x + s},${y - h} ${x},${y + s * 0.55 - h} ${x - s},${y - h}`}
            fill={pinColor}
            stroke="#FFFFFF"
            strokeWidth="1.2"
          />
          {/* Medical cross on hospital roofs */}
          {stop.category === 'hospital' && (
            <g transform={`translate(${x}, ${y - h})`}>
              <rect x="-4" y="-1.3" width="8" height="2.6" fill="#FFFFFF" />
              <rect x="-1.3" y="-4" width="2.6" height="8" fill="#FFFFFF" />
            </g>
          )}
        </>
      ) : (
        <circle
          cx={x}
          cy={y - h * 0.35}
          r={isMajor ? 7.5 : 5}
          fill={isFrom || isTo || isTransfer || isSelected ? pinColor : '#FFFFFF'}
          stroke={pinColor}
          strokeWidth={isMajor ? 2.8 : 2.2}
        />
      )}

      {/* Floating Status Beacon (START / DEST / TRANSFER) */}
      {(isFrom || isTo || isTransfer) && (
        <g transform={`translate(${x}, ${y - h - 18})`}>
          <rect
            x="-26"
            y="-12"
            width="52"
            height="17"
            rx="3"
            fill={pinColor}
            stroke="#FFFFFF"
            strokeWidth="1.2"
          />
          <text
            x="0"
            y="0"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="8.5"
            fontWeight="800"
            fontFamily="monospace"
          >
            {isFrom ? 'START' : isTo ? 'DEST' : 'TRANSFER'}
          </text>
        </g>
      )}

      {/* Readable Landmark Label */}
      {(isMajor || isSelected || isFrom || isTo || isTransfer) && (
        <g transform={`translate(${x}, ${y - h + (isMajor ? -10 : -8)})`}>
          <text
            x="0"
            y="0"
            textAnchor="middle"
            fontSize={isMajor ? '10.5' : '9'}
            fontWeight={isMajor || isSelected ? '700' : '600'}
            fill="#0C1B33"
            stroke="#FFFFFF"
            strokeWidth="3.5"
            paintOrder="stroke"
            style={{ pointerEvents: 'none' }}
          >
            {stop.shortName}
          </text>
        </g>
      )}
    </g>
  );
}

export default function Butuan3DRouteMap({
  activeRouteIds,
  selectedStopId,
  fromStopId,
  toStopId,
  transferStopId,
  onSelectStop,
}: Butuan3DRouteMapProps) {
  const [is3D, setIs3D] = useState(false);
  const [tilt, setTilt] = useState(0); // rotateX degrees (0 = clean 2D top-down default)
  const [yaw, setYaw] = useState(0); // rotateZ degrees
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [hoveredStop, setHoveredStop] = useState<RouteStop | null>(null);

  const draggingRef = useRef<{
    active: boolean;
    mode: 'pan' | 'orbit';
    startX: number;
    startY: number;
    origPanX: number;
    origPanY: number;
    origTilt: number;
    origYaw: number;
  }>({
    active: false,
    mode: 'pan',
    startX: 0,
    startY: 0,
    origPanX: 0,
    origPanY: 0,
    origTilt: 44,
    origYaw: -10,
  });

  const activeSet = useMemo(() => new Set(activeRouteIds), [activeRouteIds]);

  const highlightedStopIds = useMemo(() => {
    const set = new Set<string>();
    for (const r of pujRoutes) {
      if (activeSet.has(r.id)) {
        r.stops.forEach(id => set.add(id));
      }
    }
    if (fromStopId) set.add(fromStopId);
    if (toStopId) set.add(toStopId);
    if (transferStopId) set.add(transferStopId);
    if (selectedStopId) set.add(selectedStopId);
    return set;
  }, [activeSet, fromStopId, toStopId, transferStopId, selectedStopId]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const mode = e.shiftKey || e.button === 2 ? 'orbit' : 'pan';
    draggingRef.current = {
      active: true,
      mode,
      startX: e.clientX,
      startY: e.clientY,
      origPanX: pan.x,
      origPanY: pan.y,
      origTilt: tilt,
      origYaw: yaw,
    };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current.active) return;
    const dx = e.clientX - draggingRef.current.startX;
    const dy = e.clientY - draggingRef.current.startY;
    if (draggingRef.current.mode === 'orbit' && is3D) {
      setTilt(Math.max(15, Math.min(62, draggingRef.current.origTilt - dy * 0.25)));
      setYaw(Math.max(-45, Math.min(45, draggingRef.current.origYaw + dx * 0.25)));
    } else {
      setPan({
        x: Math.max(-280, Math.min(280, draggingRef.current.origPanX + dx)),
        y: Math.max(-220, Math.min(220, draggingRef.current.origPanY + dy)),
      });
    }
  };

  const handlePointerUp = () => {
    draggingRef.current.active = false;
  };

  const resetCamera = () => {
    if (is3D) {
      setTilt(44);
      setYaw(-10);
      setZoom(1.06);
      setPan({ x: 0, y: -12 });
    } else {
      setTilt(0);
      setYaw(0);
      setZoom(1);
      setPan({ x: 0, y: 0 });
    }
  };

  const toggle3D = () => {
    if (is3D) {
      setIs3D(false);
      setTilt(0);
      setYaw(0);
      setZoom(1);
      setPan({ x: 0, y: 0 });
    } else {
      setIs3D(true);
      setTilt(44);
      setYaw(-10);
      setZoom(1.06);
      setPan({ x: 0, y: -12 });
    }
  };

  const hoveredRoutes = useMemo(() => {
    if (!hoveredStop) return [];
    return pujRoutes.filter(r => r.stops.includes(hoveredStop.id));
  }, [hoveredStop]);

  return (
    <div className="relative overflow-hidden border border-ed-rule-strong bg-gradient-to-b from-[#E8F0FC] via-[#EFF5FD] to-[#DDE8F8]">
      {/* Floating Top-Left View Controls */}
      <div className="absolute top-3 left-3 z-20 flex flex-wrap items-center gap-1.5">
        <button
          type="button"
          onClick={toggle3D}
          className={`inline-flex items-center gap-1.5 border px-3 py-1.5 text-xs font-semibold shadow-sm transition-colors ${
            is3D
              ? 'border-ed-navy bg-ed-navy text-white'
              : 'border-ed-rule-strong bg-white text-ed-ink hover:border-ed-navy'
          }`}
        >
          {is3D ? <Layers className="h-3.5 w-3.5" /> : <Box className="h-3.5 w-3.5" />}
          {is3D ? 'Switch to 2D Map' : 'Try 3D Isometric View'}
        </button>

        <div className="inline-flex border border-ed-rule-strong bg-white shadow-sm">
          <button
            type="button"
            onClick={() => setZoom(z => Math.max(0.75, +(z - 0.15).toFixed(2)))}
            aria-label="Zoom out"
            className="px-2.5 py-1.5 text-ed-ink hover:bg-ed-paper-2"
          >
            <Minus className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => setZoom(z => Math.min(1.75, +(z + 0.15).toFixed(2)))}
            aria-label="Zoom in"
            className="border-l border-ed-rule px-2.5 py-1.5 text-ed-ink hover:bg-ed-paper-2"
          >
            <Plus className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={resetCamera}
            aria-label="Reset camera"
            title="Reset 3D camera"
            className="border-l border-ed-rule px-2.5 py-1.5 text-ed-ink hover:bg-ed-paper-2"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Floating Top-Right 3D Tilt & Rotate Sliders */}
      {is3D && (
        <div className="absolute top-3 right-3 z-20 hidden items-center gap-3 border border-ed-rule-strong bg-white/95 px-3 py-1.5 text-[11px] shadow-sm backdrop-blur sm:flex">
          <label className="flex items-center gap-1.5 font-mono text-ed-ink-2">
            <span>Tilt</span>
            <input
              type="range"
              min={15}
              max={60}
              value={Math.round(tilt)}
              onChange={e => setTilt(Number(e.target.value))}
              className="w-16 accent-ed-navy"
            />
          </label>
          <label className="flex items-center gap-1.5 font-mono text-ed-ink-2">
            <span>Rotate</span>
            <input
              type="range"
              min={-40}
              max={40}
              value={Math.round(yaw)}
              onChange={e => setYaw(Number(e.target.value))}
              className="w-16 accent-ed-navy"
            />
          </label>
        </div>
      )}

      {/* Hover Tooltip HUD */}
      {hoveredStop && (
        <div className="pointer-events-none absolute bottom-3 left-3 z-20 max-w-xs border border-ed-navy bg-white/95 p-3 shadow-lg backdrop-blur">
          <p className="eyebrow text-[9px] text-ed-navy">
            {CATEGORY_COLORS[hoveredStop.category].badge} · Click to inspect
          </p>
          <p className="mt-0.5 font-display text-sm font-bold text-ed-ink">
            {hoveredStop.name}
          </p>
          <p className="mt-1 text-xs text-ed-ink-2">{hoveredStop.description}</p>
          <div className="mt-2 flex flex-wrap gap-1">
            {hoveredRoutes.map(r => (
              <span
                key={r.id}
                className="px-1.5 py-0.5 font-mono text-[10px] font-bold text-white"
                style={{ backgroundColor: r.color }}
              >
                {r.code}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Bottom-Right Compass / Interaction Hint */}
      <div className="pointer-events-none absolute right-3 bottom-3 z-20 hidden items-center gap-1.5 border border-ed-rule bg-white/90 px-2.5 py-1 font-mono text-[10px] text-ed-ink-3 md:flex">
        <Compass className="h-3.5 w-3.5 text-ed-navy" />
        <span>
          {is3D
            ? 'Drag to pan · Shift+Drag to orbit · Click any stop'
            : 'Drag to pan · Click any landmark · Switch to 3D anytime'}
        </span>
      </div>

      {/* Interactive 3D Perspective Stage */}
      <div
        className="flex h-[500px] w-full cursor-grab items-center justify-center overflow-hidden active:cursor-grabbing md:h-[620px]"
        style={{ perspective: '1500px' }}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onContextMenu={e => e.preventDefault()}
      >
        <div
          className="relative transition-transform duration-150 ease-out"
          style={{
            width: '1000px',
            maxWidth: '96%',
            transformStyle: 'preserve-3d',
            transform: `translate3d(${pan.x}px, ${pan.y}px, 0px) scale(${zoom}) rotateX(${is3D ? tilt : 0}deg) rotateZ(${is3D ? yaw : 0}deg)`,
          }}
        >
          {/* 3D Tabletop Architectural Diorama Slab Depth */}
          <div
            className="relative rounded-xl border-2 border-[#B9CCE6] bg-[#F8FBFF]"
            style={{
              boxShadow: is3D
                ? '0 22px 0 -2px #B7CAE4, 0 26px 0 -2px #8EA9CE, 0 42px 60px rgba(12, 27, 51, 0.28)'
                : '0 8px 24px rgba(12, 27, 51, 0.08)',
            }}
          >
            <svg
              viewBox="0 0 1000 820"
              className="block h-auto w-full select-none"
              role="img"
              aria-label="Interactive 3D Butuan City PUJ Multicab Route Map"
            >
              <defs>
                {/* Subtle Blueprint City Grid */}
                <pattern
                  id="butuan-grid"
                  width="40"
                  height="40"
                  patternUnits="userSpaceOnUse"
                >
                  <path
                    d="M 40 0 L 0 0 0 40"
                    fill="none"
                    stroke="#DCE6F5"
                    strokeWidth="0.9"
                  />
                </pattern>

                {/* Agusan River Gradient */}
                <linearGradient id="agusan-river" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#14B8C4" />
                  <stop offset="50%" stopColor="#26C6DA" />
                  <stop offset="100%" stopColor="#0E9AA7" />
                </linearGradient>

                {/* Route Elevation Glow */}
                <filter id="route-shadow" x="-10%" y="-10%" width="120%" height="120%">
                  <feDropShadow
                    dx="0"
                    dy="5"
                    stdDeviation="2.5"
                    floodColor="#0C1B33"
                    floodOpacity="0.22"
                  />
                </filter>
              </defs>

              {/* Base Landmass & Grid */}
              <rect width="1000" height="820" rx="10" fill="#F4F8FE" />
              <rect width="1000" height="820" rx="10" fill="url(#butuan-grid)" />

              {/* District Green Zones (City Hall Park, Guingona Park, River Park, CSU Green) */}
              <ellipse cx="312" cy="264" rx="46" ry="38" fill="#DCFCE7" fillOpacity="0.65" />
              <rect x="572" y="348" width="44" height="44" rx="6" fill="#DCFCE7" fillOpacity="0.7" />
              <ellipse cx="896" cy="418" rx="42" ry="30" fill="#DCFCE7" fillOpacity="0.6" />

              {/* Stylized Agusan River Channel (3D recessed bank + water) */}
              <path
                d="M 600 10 C 625 90, 668 180, 700 265 C 722 330, 718 440, 718 530 C 718 620, 700 715, 765 815"
                fill="none"
                stroke="#0F766E"
                strokeWidth="52"
                strokeLinecap="round"
                opacity="0.22"
              />
              <path
                d="M 600 10 C 625 90, 668 180, 700 265 C 722 330, 718 440, 718 530 C 718 620, 700 715, 765 815"
                fill="none"
                stroke="url(#agusan-river)"
                strokeWidth="42"
                strokeLinecap="round"
              />
              {/* Animated Flowing River Shimmer */}
              <path
                d="M 600 10 C 625 90, 668 180, 700 265 C 722 330, 718 440, 718 530 C 718 620, 700 715, 765 815"
                fill="none"
                stroke="#E0F7FA"
                strokeWidth="3"
                strokeDasharray="14 26"
                strokeOpacity="0.7"
              >
                <animate
                  attributeName="stroke-dashoffset"
                  from="0"
                  to="-80"
                  dur="3.5s"
                  repeatCount="indefinite"
                />
              </path>

              {/* River Name Label */}
              <text
                x="668"
                y="198"
                transform="rotate(42 668 198)"
                fill="#FFFFFF"
                fontSize="14"
                fontWeight="800"
                letterSpacing="2"
                opacity="0.92"
              >
                AGUSAN RIVER
              </text>

              {/* 3D Bridge Decks (Magsaysay Bridge & Macapagal Bridge) */}
              <g>
                {/* Magsaysay Bridge Deck */}
                <rect
                  x="686"
                  y="390"
                  width="58"
                  height="42"
                  rx="4"
                  fill="#CBD5E1"
                  stroke="#64748B"
                  strokeWidth="1.5"
                />
                <text
                  x="715"
                  y="445"
                  textAnchor="middle"
                  fontSize="9"
                  fontWeight="700"
                  fill="#0F4C5C"
                >
                  Magsaysay Bridge
                </text>

                {/* Macapagal Bridge Deck */}
                <rect
                  x="684"
                  y="614"
                  width="58"
                  height="32"
                  rx="4"
                  fill="#CBD5E1"
                  stroke="#64748B"
                  strokeWidth="1.5"
                />
                <text
                  x="713"
                  y="660"
                  textAnchor="middle"
                  fontSize="9"
                  fontWeight="700"
                  fill="#0F4C5C"
                >
                  Macapagal Bridge
                </text>
              </g>

              {/* Major Corridor Labels */}
              <text x="235" y="380" fontSize="9" fontWeight="700" fill="#64748B" letterSpacing="1">
                J.C. AQUINO AVE. (JAQNO)
              </text>
              <text
                x="286"
                y="340"
                transform="rotate(-90 286 340)"
                fontSize="8.5"
                fontWeight="700"
                fill="#64748B"
                letterSpacing="1"
              >
                J.P. ROSALES AVE.
              </text>
              <text
                x="505"
                y="578"
                transform="rotate(-90 505 578)"
                fontSize="8.5"
                fontWeight="700"
                fill="#64748B"
                letterSpacing="1"
              >
                SOUTH MONTILLA BLVD.
              </text>
              <text
                x="964"
                y="345"
                transform="rotate(90 964 345)"
                fontSize="8.5"
                fontWeight="700"
                fill="#64748B"
                letterSpacing="1"
              >
                PAN-PHILIPPINE HIGHWAY
              </text>

              {/* All 8 PUJ Route Tracks (3D shadow + elevated colored track + animated multicabs) */}
              {pujRoutes.map(route => {
                const isActive = activeSet.has(route.id);
                const d = pointsToSvgPath(route.path);
                const pathId = `route-path-${route.id}`;
                return (
                  <g
                    key={route.id}
                    style={{
                      opacity: isActive ? 1 : 0.16,
                      transition: 'opacity 220ms ease',
                    }}
                  >
                    {/* Elevated track ground shadow */}
                    {is3D && isActive && (
                      <path
                        d={d}
                        fill="none"
                        stroke="#0C1B33"
                        strokeOpacity="0.16"
                        strokeWidth="6"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        transform="translate(3, 6)"
                      />
                    )}

                    {/* Main PUJ Route Line */}
                    <path
                      id={pathId}
                      d={d}
                      fill="none"
                      stroke={route.color}
                      strokeWidth={isActive ? 5.2 : 3}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      filter={isActive && is3D ? 'url(#route-shadow)' : undefined}
                    />

                    {/* Subtle white center highlight for 3D tube look */}
                    {isActive && (
                      <path
                        d={d}
                        fill="none"
                        stroke="#FFFFFF"
                        strokeOpacity="0.35"
                        strokeWidth="1.4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    )}

                    {/* Animated Multicab Shuttles gliding along active routes! */}
                    {isActive && activeRouteIds.length <= 3 && (
                      <>
                        <g>
                          <circle
                            r="6.5"
                            fill={route.color}
                            stroke="#FFFFFF"
                            strokeWidth="2"
                          />
                          <text
                            y="2.5"
                            textAnchor="middle"
                            fill="#FFFFFF"
                            fontSize="6"
                            fontWeight="800"
                            fontFamily="monospace"
                          >
                            {route.code}
                          </text>
                          <animateMotion
                            dur="14s"
                            repeatCount="indefinite"
                            path={d}
                          />
                        </g>
                        <g>
                          <circle
                            r="6.5"
                            fill={route.color}
                            stroke="#FFFFFF"
                            strokeWidth="2"
                          />
                          <text
                            y="2.5"
                            textAnchor="middle"
                            fill="#FFFFFF"
                            fontSize="6"
                            fontWeight="800"
                            fontFamily="monospace"
                          >
                            {route.code}
                          </text>
                          <animateMotion
                            dur="14s"
                            begin="-7s"
                            repeatCount="indefinite"
                            path={d}
                          />
                        </g>
                      </>
                    )}
                  </g>
                );
              })}

              {/* 3D Extruded Landmark Buildings & Interactive Stop Pins */}
              {routeStops.map(stop => (
                <LandmarkBuilding3D
                  key={stop.id}
                  stop={stop}
                  is3D={is3D}
                  isSelected={selectedStopId === stop.id}
                  isFrom={fromStopId === stop.id}
                  isTo={toStopId === stop.id}
                  isTransfer={transferStopId === stop.id}
                  isHighlighted={highlightedStopIds.has(stop.id)}
                  onClick={() => onSelectStop(stop)}
                  onHover={setHoveredStop}
                />
              ))}
            </svg>
          </div>
        </div>
      </div>

      {/* Compact Legend Footer inside Map Frame */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-ed-rule bg-white/90 px-4 py-2 text-[11px] text-ed-ink-2">
        <div className="flex flex-wrap items-center gap-3">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 bg-[#1D4ED8]" /> Gov
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 bg-[#DC2626]" /> Hospital
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 bg-[#0284C7]" /> School / Univ
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 bg-[#D97706]" /> Mall / Market
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 bg-[#0F766E]" /> Terminal
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 bg-[#475569]" /> Airport
          </span>
        </div>
        <span className="inline-flex items-center gap-1 font-mono text-[10px] text-ed-ink-4">
          <Maximize2 className="h-3 w-3" />
          Not geographically to scale · LPTRP Oct 2026
        </span>
      </div>
    </div>
  );
}
