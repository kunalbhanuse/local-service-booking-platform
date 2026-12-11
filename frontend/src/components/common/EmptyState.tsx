import type { ReactNode } from "react";
import { InboxIcon } from "lucide-react";

interface Props {
  title: string;
  description?: string;
  icon?: typeof InboxIcon;
  action?: ReactNode;
}

export function EmptyState({ title, description, icon: Icon = InboxIcon, action }: Props) {
  return (
    <div className="flex flex-col items-center justify-center rounded-xl border border-dashed px-6 py-16 text-center">
      <div className="mb-4 flex size-12 items-center justify-center rounded-full bg-muted text-muted-foreground">
        <Icon className="size-5" />
      </div>
      <h3 className="text-base font-semibold">{title}</h3>
      {description && <p className="mt-1 max-w-sm text-sm text-muted-foreground">{description}</p>}
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}
