import type { Character, Episode } from "../types/rickAndMorty";

interface CharacterCardProps {
  character: Character;
  episodes: Episode[];
}

export default function CharacterCard({
  character,
  episodes,
}: CharacterCardProps) {
  return (
    <article className="card">
      <img
        src={character.image}
        alt={character.name}
        className="character-image"
      />

      <div className="card-content">
        <h2>{character.name}</h2>

        <p>
          <strong>Status:</strong>{" "}
          {character.status === "Alive" ? (
            <span className="alive">Alive</span>
          ) : character.status === "Dead" ? (
            <span className="dead">Dead</span>
          ) : (
            <span className="unknown">Unknown</span>
          )}
        </p>

        <p>
          <strong>Species:</strong> {character.species}
        </p>

        <p>
          <strong>Gender:</strong> {character.gender}
        </p>

        <p>
          <strong>Origin:</strong> {character.origin.name}
        </p>

        <div>
          <strong>Episodes:</strong>
          {episodes.length > 0 ? (
            <ul className="episode-list">
              {episodes.map((ep) => (
                <li key={ep.id}>
                  {ep.episode} - {ep.name}
                </li>
              ))}
            </ul>
          ) : (
            <p>No episode data</p>
          )}
        </div>
      </div>
    </article>
  );
}
