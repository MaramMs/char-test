import { useEffect, useMemo, useState } from 'react';
import { fetchCharacters } from '../api/rickAndMorty';
import CharacterCard from '../components/CharacterCard';

const useDebouncedValue = (value, delay = 400) => {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const id = setTimeout(() => setDebouncedValue(value), delay);
    return () => clearTimeout(id);
  }, [value, delay]);

  return debouncedValue;
};

const CharactersPage = () => {
  const [page, setPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState('');
  const [characters, setCharacters] = useState([]);
  const [pageInfo, setPageInfo] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const debouncedSearch = useDebouncedValue(searchTerm.trim());

  useEffect(() => {
    setPage(1);
  }, [debouncedSearch]);

  useEffect(() => {
    let isActive = true;
    const loadCharacters = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const response = await fetchCharacters({ page, name: debouncedSearch });
        if (!isActive) {
          return;
        }
        setCharacters(response.results ?? []);
        setPageInfo(response.info ?? null);
      } catch (err) {
        if (!isActive) {
          return;
        }
        if (err.message?.includes('Not found')) {
          setCharacters([]);
          setPageInfo(null);
          setError(null);
        } else {
          setError(err.message ?? 'Something went wrong');
        }
      } finally {
        if (isActive) {
          setIsLoading(false);
        }
      }
    };

    loadCharacters();
    return () => {
      isActive = false;
    };
  }, [page, debouncedSearch]);

  const resultsSummary = useMemo(() => {
    if (!pageInfo) {
      return null;
    }
    return `Page ${page} of ${pageInfo.pages}`;
  }, [page, pageInfo]);

  const hasResults = characters.length > 0;

  return (
    <main className="page">
      <section className="page__header">
        <div>
          <p className="eyebrow">Bootcamp Technical Task</p>
          <h1>Rick and Morty Explorer</h1>
          <p>Search, browse, and learn more about your favorite characters.</p>
        </div>
        <form className="search-form" onSubmit={(event) => event.preventDefault()}>
          <label htmlFor="character-search">Search characters</label>
          <input
            id="character-search"
            type="search"
            placeholder="Try “Rick”, “Morty”, or “Summer”"
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
            autoComplete="off"
          />
        </form>
      </section>

      {resultsSummary && <p className="page__meta">{resultsSummary}</p>}

      {error && <p className="state state--error">{error}</p>}
      {isLoading && <p className="state">Loading characters…</p>}

      {!isLoading && !hasResults && !error && (
        <p className="state">No characters found. Try a different search.</p>
      )}

      {hasResults && (
        <>
          <section className="grid">
            {characters.map((character) => (
              <CharacterCard key={character.id} character={character} />
            ))}
          </section>

          <div className="pagination">
            <button
              type="button"
              onClick={() => setPage((prev) => Math.max(1, prev - 1))}
              disabled={page === 1 || isLoading}
            >
              ← Previous
            </button>
            <button
              type="button"
              onClick={() => setPage((prev) => prev + 1)}
              disabled={isLoading || (pageInfo && page >= pageInfo.pages)}
            >
              Next →
            </button>
          </div>
        </>
      )}
    </main>
  );
};

export default CharactersPage;

