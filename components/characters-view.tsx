"use client";

import { HydrationBoundary, type DehydratedState } from "@tanstack/react-query";
import { useSearchParams } from "next/navigation";
import { useQueryState } from "nuqs";
import { useCharacters } from "@/lib/hooks/use-characters";
import CharacterCard from "./character-card";
import Filters from "./filters";
import { Skeleton } from "@/components/ui/skeleton";
import { Button } from "@/components/ui/button";
import { useCharacterStore } from "@/lib/store/character-store";

function clampPage(n: number) {
  if (!Number.isFinite(n) || n < 1) return 1;
  return n;
}

export default function CharactersView({ state }: { state: DehydratedState }) {
  const sp = useSearchParams();
  const status = (sp.get("status") ?? undefined) as
    | "alive"
    | "dead"
    | "unknown"
    | undefined;
  const gender = (sp.get("gender") ?? undefined) as
    | "female"
    | "male"
    | "genderless"
    | "unknown"
    | undefined;
  const page = clampPage(Number(sp.get("page") ?? "1"));

  const [, setPage] = useQueryState("page", { shallow: false });

  const selectedCount = useCharacterStore((s) => s.selectedIds.length);
  const clearSelected = useCharacterStore((s) => s.clear);

  return (
    <HydrationBoundary state={state}>
      <div className="mx-auto max-w-6xl p-6 space-y-6">
        <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-2xl font-bold">Rick & Morty Characters</h1>
            <p className="text-muted-foreground">
              URL ile filtrele (status & gender) + SSR + React Query + Zustand
            </p>
          </div>
        </div>

        <Filters />

        <CharactersGrid
          status={status}
          gender={gender}
          page={page}
          onPrev={() => setPage(String(Math.max(1, page - 1)))}
          onNext={() => setPage(String(page + 1))}
        />
      </div>
    </HydrationBoundary>
  );
}

function CharactersGrid({
  status,
  gender,
  page,
  onPrev,
  onNext,
}: {
  status?: "alive" | "dead" | "unknown";
  gender?: "female" | "male" | "genderless" | "unknown";
  page: number;
  onPrev: () => void;
  onNext: () => void;
}) {
  const { data, isLoading, isError } = useCharacters({ status, gender, page });

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 8 }).map((_, i) => (
          <Skeleton key={i} className="h-[320px] w-full rounded-xl" />
        ))}
      </div>
    );
  }

  if (isError) {
    return (
      <div className="rounded-xl border p-6">
        <div className="font-semibold">Bir hata oluştu.</div>
        <div className="text-muted-foreground">
          Filtre kombinasyonu sonuç vermiyor olabilir.
        </div>
      </div>
    );
  }

  if (!data?.results?.length) {
    return (
      <div className="rounded-xl border p-6">
        <div className="font-semibold">Sonuç bulunamadı.</div>
        <div className="text-muted-foreground">
          Farklı status/gender kombinasyonu deneyin.
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {data.results.map((c) => (
          <CharacterCard key={c.id} character={c} />
        ))}
      </div>

      <div className="flex items-center justify-between">
        <Button variant="secondary" onClick={onPrev} disabled={page <= 1}>
          Önceki
        </Button>

        <div className="text-sm text-muted-foreground">
          Sayfa {page} / {data.info.pages}
        </div>

        <Button
          variant="secondary"
          onClick={onNext}
          disabled={page >= data.info.pages}
        >
          Sonraki
        </Button>
      </div>
    </div>
  );
}
