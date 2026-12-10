import { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router';
import {
  ArrowRight,
  BookOpen,
  Calendar,
  Compass,
  ExternalLink,
  LayoutGrid,
  MapPin,
  Search,
  Table2,
  Utensils,
} from 'lucide-react';
import SEO from '../components/SEO';
import Container from '../components/ui/Container';
import Section from '../components/ui/Section';
import Breadcrumbs from '../components/ui/Breadcrumbs';
import ButuanTourismMap from '../components/tourism/ButuanTourismMap';
import {
  butuanFestivals,
  butuanFoodAndCrafts,
  consolidatedArticles,
  suggestedItineraries,
  tourismAttractions,
  visitorEssentials,
  type AttractionCategory,
} from '../data/tourismData';
import {
  handleRowClick,
  handleRowKeyDown,
  openExternal,
} from '../lib/tableRow';

type ActiveTab = 'destinations' | 'festivals' | 'food' | 'articles';

const CATEGORIES: Array<'All' | AttractionCategory> = [
  'All',
  'Heritage & Museums',
  'Nature & Eco-Adventure',
  'Landmarks & Bridges',
  'Culture & Worship',
  'Food & Markets',
];

const ARTICLE_TOPICS = [
  'All',
  'Heritage',
  'Nature',
  'Festivals',
  'Food',
  'Travel Guide',
] as const;

export default function Tourism() {
  const navigate = useNavigate();

  const [selectedId, setSelectedId] = useState<string>(
    tourismAttractions[0].id
  );
  const [flyNonce, setFlyNonce] = useState(0);
  const [selectedCategory, setSelectedCategory] =
    useState<(typeof CATEGORIES)[number]>('All');
  const [activeTab, setActiveTab] = useState<ActiveTab>('destinations');
  const [destView, setDestView] = useState<'table' | 'gallery'>('gallery');
  const [query, setQuery] = useState('');
  const [articleTopic, setArticleTopic] =
    useState<(typeof ARTICLE_TOPICS)[number]>('All');

  const filteredAttractions = useMemo(() => {
    const q = query.trim().toLowerCase();
    return tourismAttractions.filter(a => {
      const matchesCat =
        selectedCategory === 'All' || a.category === selectedCategory;
      const matchesQ =
        !q ||
        a.name.toLowerCase().includes(q) ||
        a.barangay.toLowerCase().includes(q) ||
        a.tagline.toLowerCase().includes(q) ||
        a.description.toLowerCase().includes(q);
      return matchesCat && matchesQ;
    });
  }, [selectedCategory, query]);

  const filteredArticles = useMemo(() => {
    if (articleTopic === 'All') return consolidatedArticles;
    return consolidatedArticles.filter(a => a.topic === articleTopic);
  }, [articleTopic]);

  const focusSpotOnMap = (id: string) => {
    setSelectedId(id);
    setFlyNonce(n => n + 1);
    document
      .getElementById('tourism-map-section')
      ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      <SEO
        title="Discover Butuan City — Tourism, Heritage, Festivals & Travel Guides"
        description="Consolidated Butuan City tourism guide: National Museum, Balangay Shrine, Banza Ruins, Mt. Mayapay, Delta Discovery Park, Bood Promontory, Kahimunan & Balangay Festivals, Palagsing food guide, itineraries, and interactive map."
      />

      {/* Compact Band Navy Tourism Header */}
      <section className="relative overflow-hidden bg-ed-navy-2 py-5 text-white md:py-7">
        <img
          src={`${import.meta.env.BASE_URL}images/tourism/agusan-river.jpg`}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full select-none object-cover object-center opacity-35"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#08286e]/95 via-[#0a44bd]/82 to-[#0a44bd]/45"
        />
        <img
          src={`${import.meta.env.BASE_URL}images/logos/butuan-city-seal-lg.png`}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 right-[6%] hidden h-[170px] w-[170px] -translate-y-1/2 select-none object-contain opacity-[0.20] md:block lg:right-[11%] lg:h-[200px] lg:w-[200px] xl:right-[13%]"
        />
        <Container className="relative z-10">
          <Breadcrumbs
            className="mb-3 text-white/80 [&_a]:text-white/85 [&_span]:text-white"
            items={[
              { label: 'Home', href: '/' },
              { label: 'Tourism', href: '/tourism' },
            ]}
          />
          <div className="max-w-[740px]">
            <p className="eyebrow text-[11px] text-white/75">
              Home of the Balangays · Caraga Region XIII
            </p>
            <h1 className="mt-1.5 font-display text-[clamp(24px,3.4vw,36px)] font-bold leading-[1.08] tracking-[-0.02em] text-white">
              Discover Butuan City
            </h1>
            <p className="mt-1.5 text-sm text-white/85">
              14 verified destinations, 4 annual festivals, local delicacies,
              itineraries, and consolidated travel guides in one place.
            </p>
          </div>
        </Container>
      </section>

      {/* Interactive Tourism Map + Live Destination Photo Inspector */}
      <Section id="tourism-map-section" className="py-5 md:py-7">
        {/* Category Filter Strip */}
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap gap-1.5">
            {CATEGORIES.map(cat => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`border px-2.5 py-1 font-mono text-[11px] font-semibold transition-colors ${
                  selectedCategory === cat
                    ? 'border-ed-navy bg-ed-navy text-white'
                    : 'border-ed-rule-strong bg-ed-paper text-ed-ink-2 hover:border-ed-navy hover:text-ed-navy'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
          <Link
            to="/offices/ctcad"
            className="font-mono text-[11px] font-semibold text-ed-navy no-underline hover:underline"
          >
            City Tourism Office (CTCAD) →
          </Link>
        </div>

        <ButuanTourismMap
          attractions={
            filteredAttractions.length > 0
              ? filteredAttractions
              : tourismAttractions
          }
          selectedId={selectedId}
          flyNonce={flyNonce}
          onSelect={setSelectedId}
        />
      </Section>

      {/* Consolidated Tabbed Explorer */}
      <Section tone="tint" className="py-6 md:py-8">
        {/* Main Section Tabs */}
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-ed-rule pb-3">
          <div className="flex flex-wrap border border-ed-rule-strong bg-ed-paper p-0.5">
            {(
              [
                [
                  'destinations',
                  `Destinations (${filteredAttractions.length})`,
                  Compass,
                ],
                ['festivals', `Festivals (${butuanFestivals.length})`, Calendar],
                ['food', 'Food & Itineraries', Utensils],
                [
                  'articles',
                  `Articles & Guides (${consolidatedArticles.length})`,
                  BookOpen,
                ],
              ] as const
            ).map(([id, label, Icon]) => (
              <button
                key={id}
                type="button"
                onClick={() => setActiveTab(id)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 font-mono text-xs font-semibold transition-colors ${
                  activeTab === id
                    ? 'bg-ed-navy text-white'
                    : 'text-ed-ink-2 hover:text-ed-navy'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                {label}
              </button>
            ))}
          </div>

          {activeTab === 'destinations' && (
            <div className="flex flex-wrap items-center gap-2">
              <div className="relative w-56">
                <Search className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-ed-ink-4" />
                <input
                  type="search"
                  value={query}
                  onChange={e => setQuery(e.target.value)}
                  placeholder="Filter spots or barangay…"
                  aria-label="Filter tourism spots"
                  className="w-full border border-ed-rule-strong bg-ed-paper py-1.5 pr-3 pl-8 text-xs text-ed-ink placeholder:text-ed-ink-4 focus:border-ed-navy focus:outline-none"
                />
              </div>

              <div className="inline-flex border border-ed-rule-strong bg-ed-paper p-0.5">
                <button
                  type="button"
                  onClick={() => setDestView('gallery')}
                  className={`inline-flex items-center gap-1 px-2.5 py-1 font-mono text-[11px] font-semibold ${
                    destView === 'gallery'
                      ? 'bg-ed-ink text-white'
                      : 'text-ed-ink-2 hover:text-ed-ink'
                  }`}
                >
                  <LayoutGrid className="h-3.5 w-3.5" />
                  Photos
                </button>
                <button
                  type="button"
                  onClick={() => setDestView('table')}
                  className={`inline-flex items-center gap-1 px-2.5 py-1 font-mono text-[11px] font-semibold ${
                    destView === 'table'
                      ? 'bg-ed-ink text-white'
                      : 'text-ed-ink-2 hover:text-ed-ink'
                  }`}
                >
                  <Table2 className="h-3.5 w-3.5" />
                  Table
                </button>
              </div>
            </div>
          )}
        </div>

        {/* TAB 1: DESTINATIONS (Table on desktop / Mobile cards, OR Photo Gallery) */}
        {activeTab === 'destinations' &&
          (destView === 'table' ? (
            <div className="ed-table-wrap overflow-x-auto border border-ed-rule bg-ed-paper">
              <table className="w-full min-w-[760px] border-collapse text-left">
                <thead>
                  <tr className="border-b-2 border-ed-ink bg-ed-paper-2">
                    <th className="w-[34%] px-4 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-ed-ink">
                      Destination
                    </th>
                    <th className="w-40 px-3 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-ed-ink">
                      Category
                    </th>
                    <th className="w-36 px-3 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-ed-ink">
                      Admission
                    </th>
                    <th className="w-36 px-3 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-ed-ink">
                      PUJ Route
                    </th>
                    <th className="w-24 px-4 py-2.5 text-right font-mono text-[11px] font-semibold uppercase tracking-wider text-ed-ink">
                      Map
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {filteredAttractions.map(spot => {
                    const isSelected = spot.id === selectedId;
                    return (
                      <tr
                        key={spot.id}
                        role="button"
                        tabIndex={0}
                        onClick={e =>
                          handleRowClick(e, () => focusSpotOnMap(spot.id))
                        }
                        onKeyDown={e =>
                          handleRowKeyDown(e, () => focusSpotOnMap(spot.id))
                        }
                        className={`cursor-pointer border-b border-ed-rule transition-colors ${
                          isSelected
                            ? 'bg-ed-navy-tint/60'
                            : 'hover:bg-ed-paper-2/80'
                        }`}
                      >
                        <td className="px-4 py-2.5 align-top">
                          <div className="flex items-start gap-3">
                            <img
                              src={`${import.meta.env.BASE_URL}${spot.image}`}
                              alt={spot.name}
                              loading="lazy"
                              className="h-12 w-16 shrink-0 border border-ed-rule object-cover"
                            />
                            <div className="min-w-0">
                              <p className="font-display text-sm font-bold leading-snug text-ed-ink">
                                {spot.name}
                              </p>
                              <p className="mt-0.5 line-clamp-1 text-xs text-ed-ink-2">
                                {spot.tagline}
                              </p>
                              <p className="mt-0.5 font-mono text-[10px] text-ed-ink-4">
                                Brgy. {spot.barangay}
                              </p>
                            </div>
                          </div>
                        </td>
                        <td
                          data-label="Category"
                          className="px-3 py-2.5 align-top"
                        >
                          <span className="inline-block border border-ed-rule bg-ed-paper-2 px-2 py-0.5 font-mono text-[10px] font-semibold text-ed-navy">
                            {spot.category}
                          </span>
                        </td>
                        <td
                          data-label="Admission"
                          className="px-3 py-2.5 align-top text-xs text-ed-ink-2"
                        >
                          <span className="font-medium text-ed-ink">
                            {spot.admission}
                          </span>
                          <span className="mt-0.5 block font-mono text-[10px] text-ed-ink-4">
                            {spot.hours}
                          </span>
                        </td>
                        <td
                          data-label="Multicab"
                          className="px-3 py-2.5 align-top font-mono text-xs font-semibold text-ed-navy"
                        >
                          {spot.pujRoutes.join(', ')}
                        </td>
                        <td
                          data-cell="action"
                          className="px-4 py-2.5 align-top text-right"
                        >
                          <span className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-ed-navy">
                            <MapPin className="h-3 w-3" />
                            {isSelected ? 'Shown' : 'View'}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                  {filteredAttractions.length === 0 && (
                    <tr>
                      <td
                        colSpan={5}
                        className="px-4 py-8 text-center text-sm text-ed-ink-2"
                      >
                        No destinations match &ldquo;{query}&rdquo;.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {filteredAttractions.map(spot => (
                <button
                  key={spot.id}
                  type="button"
                  onClick={() => focusSpotOnMap(spot.id)}
                  className={`group flex flex-col overflow-hidden border bg-ed-paper text-left transition-colors ${
                    spot.id === selectedId
                      ? 'border-ed-navy ring-1 ring-ed-navy'
                      : 'border-ed-rule hover:border-ed-navy'
                  }`}
                >
                  <div className="aspect-[16/10] w-full overflow-hidden border-b border-ed-rule bg-ed-paper-2">
                    <img
                      src={`${import.meta.env.BASE_URL}${spot.image}`}
                      alt={spot.name}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-3.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[10px] font-semibold uppercase text-ed-navy">
                        {spot.category}
                      </span>
                      <span className="font-mono text-[10px] text-ed-ink-4">
                        {spot.pujRoutes.join('/')}
                      </span>
                    </div>
                    <h3 className="mt-1 font-display text-base font-bold text-ed-ink group-hover:text-ed-navy">
                      {spot.name}
                    </h3>
                    <p className="mt-1 line-clamp-2 text-xs text-ed-ink-2">
                      {spot.tagline}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          ))}

        {/* TAB 2: FESTIVALS */}
        {activeTab === 'festivals' && (
          <div className="ed-table-wrap overflow-x-auto border border-ed-rule bg-ed-paper">
            <table className="w-full min-w-[740px] border-collapse text-left">
              <thead>
                <tr className="border-b-2 border-ed-ink bg-ed-paper-2">
                  <th className="w-[34%] px-4 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-ed-ink">
                    Festival
                  </th>
                  <th className="w-44 px-3 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-ed-ink">
                    Schedule &amp; Venue
                  </th>
                  <th className="px-4 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-ed-ink">
                    History &amp; Highlights
                  </th>
                </tr>
              </thead>
              <tbody>
                {butuanFestivals.map(fest => (
                  <tr key={fest.id} className="border-b border-ed-rule">
                    <td className="px-4 py-3 align-top">
                      <div className="flex items-start gap-3">
                        <img
                          src={`${import.meta.env.BASE_URL}${fest.image}`}
                          alt={fest.name}
                          loading="lazy"
                          className="h-16 w-24 shrink-0 border border-ed-rule object-cover"
                        />
                        <div>
                          <p className="font-display text-base font-bold text-ed-ink">
                            {fest.name}
                          </p>
                          <p className="mt-0.5 font-mono text-[10px] text-ed-ink-4">
                            {fest.imageCredit}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td
                      data-stack-label="Schedule & Venue"
                      className="px-3 py-3 align-top text-xs"
                    >
                      <span className="inline-block border border-ed-navy/30 bg-ed-navy-tint px-2 py-0.5 font-mono text-[11px] font-semibold text-ed-navy">
                        {fest.schedule}
                      </span>
                      <p className="mt-1.5 text-ed-ink-2">{fest.location}</p>
                    </td>
                    <td
                      data-stack-label="Highlights"
                      className="px-4 py-3 align-top text-xs leading-relaxed text-ed-ink-2"
                    >
                      <p>{fest.summary}</p>
                      <p className="mt-1 text-ed-ink">
                        <strong>Highlights:</strong> {fest.highlights}
                      </p>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* TAB 3: FOOD, ITINERARIES & VISITOR ESSENTIALS */}
        {activeTab === 'food' && (
          <div className="space-y-6">
            <div>
              <h2 className="mb-2.5 font-display text-lg font-bold text-ed-ink">
                Signature Butuan Food, Delicacies &amp; Crafts
              </h2>
              <div className="ed-table-wrap overflow-x-auto border border-ed-rule bg-ed-paper">
                <table className="w-full min-w-[700px] border-collapse text-left">
                  <thead>
                    <tr className="border-b-2 border-ed-ink bg-ed-paper-2">
                      <th className="w-[30%] px-4 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-ed-ink">
                        Delicacy / Craft
                      </th>
                      <th className="w-44 px-3 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-ed-ink">
                        Where to Find
                      </th>
                      <th className="px-4 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-ed-ink">
                        About
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {butuanFoodAndCrafts.map(item => (
                      <tr key={item.id} className="border-b border-ed-rule">
                        <td className="px-4 py-3 align-top">
                          <div className="flex items-start gap-3">
                            <img
                              src={`${import.meta.env.BASE_URL}${item.image}`}
                              alt={item.name}
                              loading="lazy"
                              className="h-12 w-16 shrink-0 border border-ed-rule object-cover"
                            />
                            <div>
                              <p className="font-display text-sm font-bold text-ed-ink">
                                {item.name}
                              </p>
                              <span className="font-mono text-[10px] font-semibold text-ed-navy">
                                {item.type}
                              </span>
                            </div>
                          </div>
                        </td>
                        <td
                          data-stack-label="Where to Find"
                          className="px-3 py-3 align-top text-xs text-ed-ink-2"
                        >
                          {item.whereToFind}
                        </td>
                        <td
                          data-stack-label="About"
                          className="px-4 py-3 align-top text-xs leading-relaxed text-ed-ink-2"
                        >
                          {item.description}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div>
              <h2 className="mb-2.5 font-display text-lg font-bold text-ed-ink">
                Suggested Itineraries (1–3 Days)
              </h2>
              <div className="ed-table-wrap overflow-x-auto border border-ed-rule bg-ed-paper">
                <table className="w-full min-w-[700px] border-collapse text-left">
                  <thead>
                    <tr className="border-b-2 border-ed-ink bg-ed-paper-2">
                      <th className="w-24 px-4 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-ed-ink">
                        Length
                      </th>
                      <th className="w-[28%] px-3 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-ed-ink">
                        Itinerary
                      </th>
                      <th className="px-4 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-ed-ink">
                        Recommended Stops
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {suggestedItineraries.map(it => (
                      <tr key={it.id} className="border-b border-ed-rule">
                        <td className="px-4 py-3 align-top">
                          <span className="inline-block bg-ed-navy px-2 py-0.5 font-mono text-xs font-bold text-white">
                            {it.duration}
                          </span>
                        </td>
                        <td className="px-3 py-3 align-top">
                          <p className="font-display text-sm font-bold text-ed-ink">
                            {it.title}
                          </p>
                          <p className="mt-0.5 font-mono text-[10px] text-ed-ink-4">
                            Best for: {it.bestFor}
                          </p>
                        </td>
                        <td
                          data-stack-label="Stops"
                          className="px-4 py-3 align-top text-xs leading-relaxed text-ed-ink-2"
                        >
                          {it.stops.join(' → ')}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div>
              <h2 className="mb-2.5 font-display text-lg font-bold text-ed-ink">
                Getting to Butuan &amp; Official Visitor Info
              </h2>
              <div className="ed-table-wrap overflow-x-auto border border-ed-rule bg-ed-paper">
                <table className="w-full min-w-[640px] border-collapse text-left">
                  <thead>
                    <tr className="border-b-2 border-ed-ink bg-ed-paper-2">
                      <th className="w-40 px-4 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-ed-ink">
                        Mode / Desk
                      </th>
                      <th className="w-[30%] px-3 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-ed-ink">
                        Gateway / Office
                      </th>
                      <th className="px-4 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-ed-ink">
                        Details
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {visitorEssentials.map(v => (
                      <tr key={v.label} className="border-b border-ed-rule">
                        <td className="px-4 py-2.5 align-top font-mono text-xs font-bold text-ed-navy">
                          {v.label}
                        </td>
                        <td className="px-3 py-2.5 align-top font-display text-sm font-bold text-ed-ink">
                          {v.title}
                        </td>
                        <td
                          data-stack-label="Details"
                          className="px-4 py-2.5 align-top text-xs leading-relaxed text-ed-ink-2"
                        >
                          {v.detail}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: CONSOLIDATED ARTICLES & GUIDES */}
        {activeTab === 'articles' && (
          <>
            <div className="mb-4 flex flex-wrap gap-1.5">
              {ARTICLE_TOPICS.map(topic => (
                <button
                  key={topic}
                  type="button"
                  onClick={() => setArticleTopic(topic)}
                  className={`border px-2.5 py-1 font-mono text-[11px] font-semibold transition-colors ${
                    articleTopic === topic
                      ? 'border-ed-navy bg-ed-navy text-white'
                      : 'border-ed-rule-strong bg-ed-paper text-ed-ink-2 hover:border-ed-navy hover:text-ed-navy'
                  }`}
                >
                  {topic}
                </button>
              ))}
            </div>

            <div className="ed-table-wrap overflow-x-auto border border-ed-rule bg-ed-paper">
              <table className="w-full min-w-[740px] border-collapse text-left">
                <thead>
                  <tr className="border-b-2 border-ed-ink bg-ed-paper-2">
                    <th className="w-28 px-4 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-ed-ink">
                      Topic
                    </th>
                    <th className="px-3 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-ed-ink">
                      Article / Reference &amp; Summary
                    </th>
                    <th className="w-56 px-3 py-2.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-ed-ink">
                      Key Takeaway
                    </th>
                    <th className="w-24 px-4 py-2.5 text-right font-mono text-[11px] font-semibold uppercase tracking-wider text-ed-ink">
                      Read
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {filteredArticles.map(art => {
                    const openArticle = () =>
                      art.isInternal ? navigate(art.url) : openExternal(art.url);
                    return (
                      <tr
                        key={art.id}
                        role="link"
                        tabIndex={0}
                        onClick={e => handleRowClick(e, openArticle)}
                        onKeyDown={e => handleRowKeyDown(e, openArticle)}
                        className="cursor-pointer border-b border-ed-rule transition-colors hover:bg-ed-paper-2/80"
                      >
                        <td className="px-4 py-3 align-top">
                          <span className="inline-block border border-ed-rule bg-ed-paper-2 px-2 py-0.5 font-mono text-[10px] font-semibold text-ed-navy">
                            {art.topic}
                          </span>
                        </td>
                        <td className="px-3 py-3 align-top">
                          <p className="font-display text-sm font-bold leading-snug text-ed-ink">
                            {art.title}
                          </p>
                          <p className="mt-1 text-xs leading-relaxed text-ed-ink-2">
                            {art.readSummary}
                          </p>
                          <p className="mt-1 font-mono text-[10px] text-ed-ink-4">
                            Source: {art.source}
                          </p>
                        </td>
                        <td
                          data-stack-label="Key Takeaway"
                          className="px-3 py-3 align-top text-xs font-medium text-ed-ink"
                        >
                          {art.keyTakeaway}
                        </td>
                        <td
                          data-cell="action"
                          className="px-4 py-3 align-top text-right"
                        >
                          {art.isInternal ? (
                            <Link
                              to={art.url}
                              className="inline-flex items-center gap-1 whitespace-nowrap font-mono text-xs font-semibold text-ed-navy no-underline hover:underline"
                            >
                              Open
                              <ArrowRight className="h-3.5 w-3.5" />
                            </Link>
                          ) : (
                            <a
                              href={art.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 whitespace-nowrap font-mono text-xs font-semibold text-ed-navy no-underline hover:underline"
                            >
                              Read
                              <ExternalLink className="h-3.5 w-3.5" />
                            </a>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </>
        )}
      </Section>
    </>
  );
}
