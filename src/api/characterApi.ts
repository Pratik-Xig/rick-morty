import axios from "axios";
import type {
  Character,
  CharacterResponse,
  Episode,
} from "../types/rickAndMorty";

const api = axios.create({
  baseURL: "https://rickandmortyapi.com/api",
});

export const fetchThirtyCharacters = async (): Promise<Character[]> => {
  const [page1, page2] = await Promise.all([
    api.get<CharacterResponse>("/character?page=1"),
    api.get<CharacterResponse>("/character?page=2"),
  ]);

  return [...page1.data.results, ...page2.data.results].slice(0, 30);
};

export const fetchEpisodesByIds = async (ids: number[]): Promise<Episode[]> => {
  if (ids.length === 0) return [];

  const uniqueIds = [...new Set(ids)];

  const response = await api.get<Episode | Episode[]>(
    `/episode/${uniqueIds.join(",")}`,
  );

  return Array.isArray(response.data) ? response.data : [response.data];
};
