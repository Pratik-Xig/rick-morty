import type { Character } from "../types/rickAndMorty.ts";

export type StatusFilter = "All" | Character["status"];

export const STATUS_FILTERS: StatusFilter[] = [
  "All",
  "Alive",
  "Dead",
  "unknown",
];

export const ITEMS_PER_PAGE = 10;
