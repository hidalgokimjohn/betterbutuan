import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { useQueryState } from 'nuqs';
import { ArrowRight, Search as SearchIcon } from 'lucide-react';
import { searchClient, SEARCH_INDEX } from '../lib/meilisearch';
import type { SearchHit } from '../lib/meilisearch';
import Container from '../components/ui/Container';
import Badge from '../components/ui/Badge';
import Notice from '../components/ui/Notice';
import { handleRowClick, handleRowKeyDown } from '../lib/tableRow';

export default function Search() {
  const navigate = useNavigate();
  const [query, setQuery] = useQueryState('q', { defaultValue: '' });
  const [results, setResults] = useState<SearchHit[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      setHasSearched(false);
      setError(null);
      return;
    }

    const timer = setTimeout(async () => {
      setIsLoading(true);
      setError(null);
      try {
        const index = searchClient!.index(SEARCH_INDEX);
        const res = await index.search<SearchHit>(query, { limit: 20 });
        setResults(res.hits);
        setHasSearched(true);
      } catch {
        setError('Search is unavailable. Please try again later.');
        setResults([]);
      } finally {
        setIsLoading(false);
      }
    }, 300);

    return () => clearTimeout(timer);
  }, [query]);

  return (
    <main className="flex-grow">
      <section className="bg-ed-navy-2 py-5 text-white md:py-7">
        <Container>
          <p className="eyebrow text-[11px] text-white/75">Search</p>
          <h1 className="mt-1.5 font-display text-[clamp(24px,3.2vw,34px)] font-bold leading-[1.08] tracking-[-0.02em] text-white">
            Find a service or office
          </h1>
          <div className="mt-4 flex max-w-xl items-center border border-white bg-ed-paper">
            <SearchIcon
              className="ml-3.5 h-4 w-4 shrink-0 text-ed-ink-4"
              aria-hidden
            />
            <input
              type="search"
              value={query}
              onChange={e => setQuery(e.target.value || null)}
              placeholder="Try: business permit"
              aria-label="Search services, departments, guides"
              className="min-w-0 flex-1 border-0 bg-transparent px-3 py-2.5 text-sm text-ed-ink outline-none placeholder:italic placeholder:text-ed-ink-4"
              autoFocus
            />
          </div>
        </Container>
      </section>

      <Container className="py-10">
        {error && <Notice title="Search unavailable" description={error} />}

        {!error && isLoading && (
          <p className="eyebrow py-12 text-center text-ed-ink-3">Searching…</p>
        )}

        {!error && !isLoading && hasSearched && results.length === 0 && (
          <p className="py-12 text-center text-ed-ink-2">
            No results for{' '}
            <span className="font-medium text-ed-ink">
              &ldquo;{query}&rdquo;
            </span>
          </p>
        )}

        {!error && !isLoading && results.length > 0 && (
          <>
            <p className="eyebrow mb-4 text-ed-ink-3">
              {results.length} result{results.length !== 1 ? 's' : ''} for
              &ldquo;{query}&rdquo;
            </p>
            <div className="ed-table-wrap overflow-x-auto border border-ed-rule bg-ed-paper">
              <table className="w-full min-w-[640px] border-collapse text-left">
                <thead>
                  <tr className="border-b-2 border-ed-ink bg-ed-paper-2">
                    <th className="w-40 px-4 py-3 font-mono text-[11px] font-semibold uppercase tracking-wider text-ed-ink">
                      Category
                    </th>
                    <th className="px-4 py-3 font-mono text-[11px] font-semibold uppercase tracking-wider text-ed-ink">
                      Result
                    </th>
                    <th className="w-24 px-4 py-3 text-right font-mono text-[11px] font-semibold uppercase tracking-wider text-ed-ink">
                      Open
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {results.map(hit => (
                    <tr
                      key={hit.id}
                      role="link"
                      tabIndex={0}
                      onClick={e => handleRowClick(e, () => navigate(hit.url))}
                      onKeyDown={e =>
                        handleRowKeyDown(e, () => navigate(hit.url))
                      }
                      className="cursor-pointer border-b border-ed-rule transition-colors hover:bg-ed-paper-2/80"
                    >
                      <td className="px-4 py-3.5 align-top">
                        <Badge
                          variant={hit.type === 'service' ? 'navy' : 'neutral'}
                        >
                          {hit.category}
                        </Badge>
                      </td>
                      <td className="px-4 py-3.5 align-top">
                        <Link
                          to={hit.url}
                          className="font-display text-base font-bold text-ed-ink no-underline hover:text-ed-navy hover:underline"
                        >
                          {hit.title}
                        </Link>
                        {hit.description && (
                          <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-ed-ink-2">
                            {hit.description}
                          </p>
                        )}
                      </td>
                      <td data-cell="action" className="px-4 py-3.5 align-top text-right">
                        <Link
                          to={hit.url}
                          className="inline-flex items-center gap-1 whitespace-nowrap font-mono text-xs font-semibold text-ed-navy no-underline hover:underline"
                        >
                          Open
                          <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}

        {!hasSearched && !isLoading && !error && (
          <p className="py-12 text-center text-ed-ink-2">
            Start typing to search across services and government information.
          </p>
        )}
      </Container>
    </main>
  );
}
