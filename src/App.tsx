import { useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import {
  fetchEpisodesByIds,
  fetchThirtyCharacters,
} from "./api/characterApi.ts";
import { ITEMS_PER_PAGE, type StatusFilter } from "./constants/character.ts";
import CharacterCard from "./components/CharacterCard.tsx";
import Pagination from "./components/Pagination.tsx";
import SkeletonCard from "./components/SkeletonCard.tsx";
import Tabs from "./components/Tabs.tsx";
import type { Character, Episode } from "./types/rickAndMorty.ts";

function getEpisodeIdFromUrl(url: string): number {
  return Number(url.split("/").pop());
}

function extractEpisodeIds(characters: Character[]): number[] {
  return [...new Set(characters.flatMap((character) => character.episode.map(getEpisodeIdFromUrl)))];
}

function isEpisode(value: Episode | undefined): value is Episode {
  return Boolean(value);
}

export default function App() {
  const [activeTab, setActiveTab] = useState<StatusFilter>("All");
  const [currentPage, setCurrentPage] = useState(1);

  const {
    data: characters = [],
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["characters", 30],
    queryFn: fetchThirtyCharacters,
  });

  const filteredCharacters = useMemo(() => {
    if (activeTab === "All") return characters;
    return characters.filter((character) => character.status === activeTab);
  }, [characters, activeTab]);

  const totalPages = Math.ceil(filteredCharacters.length / ITEMS_PER_PAGE);
  const safeCurrentPage = Math.min(currentPage, Math.max(totalPages, 1));

  const visibleCharacters = useMemo(() => {
    const start = (safeCurrentPage - 1) * ITEMS_PER_PAGE;
    const end = start + ITEMS_PER_PAGE;
    return filteredCharacters.slice(start, end);
  }, [filteredCharacters, safeCurrentPage]);

  const visibleEpisodeIds = useMemo(
    () => extractEpisodeIds(visibleCharacters),
    [visibleCharacters],
  );

  const { data: visibleEpisodes = [] } = useQuery({
    queryKey: ["episodes", visibleEpisodeIds],
    queryFn: () => fetchEpisodesByIds(visibleEpisodeIds),
    enabled: visibleEpisodeIds.length > 0,
  });

  const episodeMap = useMemo(() => {
    return new Map(visibleEpisodes.map((episode) => [episode.id, episode]));
  }, [visibleEpisodes]);

  const handleTabChange = (tab: StatusFilter) => {
    setActiveTab(tab);
    setCurrentPage(1);
  };

  if (isError) {
    return (
      <main className="container">
        <h1>Rick and Morty Characters Viewer</h1>
        <p>Something went wrong while loading data.</p>
        <p>{error instanceof Error ? error.message : "Unknown error"}</p>
      </main>
    );
  }

  return (
    <main className="container">
      <header className="header">
        <h1>Rick and Morty Characters Viewer</h1>
        <p>Showing 30 characters with their episode appearances</p>
      </header>

      <Tabs activeTab={activeTab} onChange={handleTabChange} />

      {isLoading ? (
        <section className="grid">
          {Array.from({ length: 6 }).map((_, index) => (
            <SkeletonCard key={index} />
          ))}
        </section>
      ) : filteredCharacters.length === 0 ? (
        <p>No characters found for this tab.</p>
      ) : (
        <>
          <section className="grid">
            {visibleCharacters.map((character) => {
              const characterEpisodes = character.episode
                .map(getEpisodeIdFromUrl)
                .map((id) => episodeMap.get(id))
                .filter(isEpisode);

              return (
                <CharacterCard
                  key={character.id}
                  character={character}
                  episodes={characterEpisodes}
                />
              );
            })}
          </section>

          {totalPages > 1 ? (
            <Pagination
              currentPage={safeCurrentPage}
              totalPages={totalPages}
              onPageChange={setCurrentPage}
            />
          ) : null}
        </>
      )}
    </main>
  );
}
