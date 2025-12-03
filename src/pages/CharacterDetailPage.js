import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { fetchCharacter, fetchEpisodesByIds } from '../api/rickAndMorty';

const CharacterDetailPage = () => {
  const { id } = useParams();
  const [character, setCharacter] = useState(null);
  const [episodes, setEpisodes] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let isActive = true;

    const loadCharacter = async () => {
      setIsLoading(true);
      setError(null);
      try {
        const characterData = await fetchCharacter(id);
        if (!isActive) {
          return;
        }
        setCharacter(characterData);

        const orderedEpisodeIds = Array.from(
          new Set(
            (characterData.episode ?? []).map((episodeUrl) =>
              episodeUrl.split('/').pop()
            )
          )
        ).filter(Boolean);

        if (!orderedEpisodeIds.length) {
          setEpisodes([]);
          return;
        }

        const episodeData = await fetchEpisodesByIds(orderedEpisodeIds);
        if (!isActive) {
          return;
        }

        const sortedEpisodes = orderedEpisodeIds
          .map((idFromOrder) =>
            episodeData.find((episode) => String(episode.id) === String(idFromOrder))
          )
          .filter(Boolean);

        setEpisodes(sortedEpisodes);
      } catch (err) {
        if (isActive) {
          setError(err.message ?? 'Something went wrong');
        }
      } finally {
        if (isActive) {
          setIsLoading(false);
        }
      }
    };

    loadCharacter();
    return () => {
      isActive = false;
    };
  }, [id]);

  const characterFacts = useMemo(() => {
    if (!character) {
      return [];
    }
    return [
      { label: 'Status', value: character.status },
      { label: 'Species', value: character.species },
      { label: 'Type', value: character.type || '—' },
      { label: 'Gender', value: character.gender },
      { label: 'Origin', value: character.origin?.name ?? 'Unknown' },
      { label: 'Last known location', value: character.location?.name ?? 'Unknown' },
    ];
  }, [character]);

  return (
    <main className="page page--detail">
      <nav className="breadcrumbs">
        <Link to="/">← Back to characters</Link>
      </nav>

      {isLoading && <p className="state">Loading character…</p>}
      {error && <p className="state state--error">{error}</p>}

      {!isLoading && !error && character && (
        <article className="detail-card">
          <img src={character.image} alt={character.name} />
          <section>
            <header>
              <p className="eyebrow">Character</p>
              <h1>{character.name}</h1>
            </header>

            <dl className="detail-card__facts">
              {characterFacts.map((fact) => (
                <div key={fact.label}>
                  <dt>{fact.label}</dt>
                  <dd>{fact.value}</dd>
                </div>
              ))}
            </dl>

            <section className="episode-section">
              <h2>Episodes</h2>
              {!episodes.length && <p>This character has no episode data.</p>}
              {episodes.length > 0 && (
                <ul className="episode-list">
                  {episodes.map((episode) => (
                    <li key={episode.id}>
                      <span>
                        {episode.episode} · {episode.name}
                      </span>
                      <span>{episode.air_date}</span>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          </section>
        </article>
      )}
    </main>
  );
};

export default CharacterDetailPage;

