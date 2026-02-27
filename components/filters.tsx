"use client";

import { useQueryState } from "nuqs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";

const STATUS = ["all", "alive", "dead", "unknown"] as const;
const GENDER = ["all", "female", "male", "genderless", "unknown"] as const;

export default function Filters() {
  const [status, setStatus] = useQueryState("status", { shallow: false });
  const [gender, setGender] = useQueryState("gender", { shallow: false });
  const [, setPage] = useQueryState("page", { shallow: false });

  return (
    <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
      <div className="flex flex-col gap-3 md:flex-row">
        <div className="w-full md:w-56">
          <div className="mb-1 text-sm text-muted-foreground">Status</div>
          <Select
            value={status ?? "all"}
            onValueChange={async (v) => {
              await setStatus(v === "all" ? null : v);
              await setPage(null);
            }}
          >
            <SelectTrigger>
              <SelectValue placeholder="Seç" />
            </SelectTrigger>
            <SelectContent>
              {STATUS.map((s) => (
                <SelectItem key={s} value={s}>
                  {s}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="w-full md:w-56">
          <div className="mb-1 text-sm text-muted-foreground">Gender</div>
          <Select
            value={gender ?? "all"}
            onValueChange={async (v) => {
              await setGender(v === "all" ? null : v);
              await setPage(null);
            }}
          >
            <SelectTrigger>
              <SelectValue placeholder="Seç" />
            </SelectTrigger>
            <SelectContent>
              {GENDER.map((g) => (
                <SelectItem key={g} value={g}>
                  {g}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <Button
        variant="secondary"
        onClick={async () => {
          await setStatus(null);
          await setGender(null);
          await setPage(null);
        }}
      >
        Filtreyi Temizle
      </Button>
    </div>
  );
}
