import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { PageMeta } from "@/types";

export function Pagination({ meta, onChange }: { meta: PageMeta; onChange: (page: number) => void }) {
  if (meta.totalPages <= 1) return null;
  return (
    <div className="mt-8 flex items-center justify-between gap-4">
      <p className="text-sm text-muted-foreground">
        Page <span className="font-medium text-foreground">{meta.page}</span> of {meta.totalPages} · {meta.total} results
      </p>
      <div className="flex gap-2">
        <Button variant="outline" size="sm" disabled={meta.page <= 1} onClick={() => onChange(meta.page - 1)}>
          <ChevronLeftIcon /> Prev
        </Button>
        <Button variant="outline" size="sm" disabled={meta.page >= meta.totalPages} onClick={() => onChange(meta.page + 1)}>
          Next <ChevronRightIcon />
        </Button>
      </div>
    </div>
  );
}
