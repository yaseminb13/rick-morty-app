import { dehydrate, QueryClient } from "@tanstack/react-query";
import type { DehydratedState } from "@tanstack/react-query";
import { fetcher } from "@/lib/api/client";
import type { CharactersResponse } from "@/lib/api/types";
import CharactersView from "@/components/characters-view";
import { buildCharactersUrl } from "@/lib/hooks/use-characters";

type SearchParams = {
  status?: string;
  gender?: string;
  page?: string;
};

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<SearchParams>;
}) {
  const sp = await searchParams;

  const status =
    sp.status === "alive" || sp.status === "dead" || sp.status === "unknown"
      ? sp.status
      : undefined;

  const gender =
    sp.gender === "female" ||
    sp.gender === "male" ||
    sp.gender === "genderless" ||
    sp.gender === "unknown"
      ? sp.gender
      : undefined;

  const page = Math.max(1, Number(sp.page ?? "1") || 1);

  const qc = new QueryClient();

  await qc.prefetchQuery({
    queryKey: ["characters", status ?? "", gender ?? "", page],
    queryFn: () =>
      fetcher<CharactersResponse>(buildCharactersUrl({ status, gender, page })),
  });
  const state: DehydratedState = dehydrate(qc);
  return <CharactersView state={state} />;
}
