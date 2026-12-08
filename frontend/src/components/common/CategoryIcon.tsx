import { categoryOf } from "@/lib/constants";
import { cn } from "@/lib/utils";
import type { ServiceCategory } from "@/types";

export function CategoryIcon({ category, className, size = "md" }: { category: ServiceCategory; className?: string; size?: "sm" | "md" | "lg" }) {
  const c = categoryOf(category);
  const dims = { sm: "size-8 [&>svg]:size-4", md: "size-10 [&>svg]:size-5", lg: "size-12 [&>svg]:size-6" }[size];
  return (
    <span className={cn("inline-flex shrink-0 items-center justify-center rounded-lg", c.tint, dims, className)} aria-hidden>
      <c.icon />
    </span>
  );
}
