import { Link } from 'react-router-dom';

const statusColor = {
  Alive: '#4caf50',
  Dead: '#f44336',
  unknown: '#9e9e9e',
};

const CharacterCard = ({ character }) => {
  const chipColor = statusColor[character.status] || statusColor.unknown;

  return (
    <article className="character-card">
      <Link to={`/character/${character.id}`} className="character-card__image-wrapper">
        <img src={character.image} alt={character.name} loading="lazy" />
      </Link>
      <div className="character-card__body">
        <header>
          <h3>{character.name}</h3>
          <span className="character-card__status" style={{ backgroundColor: chipColor }}>
            {character.status}
          </span>
        </header>
        <dl>
          <div>
            <dt>Species</dt>
            <dd>{character.species}</dd>
          </div>
          <div>
            <dt>Origin</dt>
            <dd>{character.origin?.name ?? 'Unknown'}</dd>
          </div>
          <div>
            <dt>Last known location</dt>
            <dd>{character.location?.name ?? 'Unknown'}</dd>
          </div>
        </dl>
        <Link to={`/character/${character.id}`} className="character-card__link">
          View details →
        </Link>
      </div>
    </article>
  );
};

export default CharacterCard;

