"use client";

import Image from "next/image";
import type { Character } from "@/lib/api/types";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useCharacterStore } from "@/lib/store/character-store";
import { cn } from "@/lib/utils";

export default function CharacterCard({ character }: { character: Character }) {
  const toggleSelected = useCharacterStore((s) => s.toggleSelected);
  const isSelected = useCharacterStore((s) => s.isSelected(character.id));

  return (
    <Card
      className={cn(
        "overflow-hidden transition hover:shadow-lg cursor-pointer",
        isSelected && "ring-2 ring-primary",
      )}
      onClick={() => toggleSelected(character)}
    >
      <div className="relative h-48 w-full">
        <Image
          src={character.image}
          alt={character.name}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 25vw"
        />
      </div>

      <CardContent className="p-4 space-y-2">
        <div className="flex items-start justify-between gap-2">
          <div className="font-semibold leading-tight">{character.name}</div>
          {isSelected ? <Badge>Selected</Badge> : null}
        </div>

        <div className="flex flex-wrap gap-2">
          <Badge variant="secondary">{character.status}</Badge>
          <Badge variant="outline">{character.gender}</Badge>
          <Badge variant="outline">{character.species}</Badge>
        </div>
      </CardContent>
    </Card>
  );
}
