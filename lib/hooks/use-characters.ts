import { useQuery } from "@tanstack/react-query";
import { fetcher } from "@/lib/api/client";
import type { CharactersResponse } from "@/lib/api/types";

export type StatusParam = "alive" | "dead" | "unknown";
export type GenderParam = "female" | "male" | "genderless" | "unknown";

export interface CharactersParams {
  status?: StatusParam;
  gender?: GenderParam;
  page: number;
}

export function buildCharactersUrl(params: CharactersParams) {
  const qs = new URLSearchParams();
  if (params.status) qs.set("status", params.status);
  if (params.gender) qs.set("gender", params.gender);
  qs.set("page", String(params.page));
  return `https://rickandmortyapi.com/api/character?${qs.toString()}`;
}

export function useCharacters(params: CharactersParams) {
  return useQuery({
    queryKey: [
      "characters",
      params.status ?? "",
      params.gender ?? "",
      params.page,
    ],
    queryFn: () => fetcher<CharactersResponse>(buildCharactersUrl(params)),
  });
}
