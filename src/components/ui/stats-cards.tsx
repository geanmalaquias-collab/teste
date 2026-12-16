"use client";

import { cn } from "@/lib/utils";

export interface StatItem {
  name: string;
  value: string;
  change: string;
  changeType: "positive" | "negative";
  href?: string;
  cta?: string;
}

export function StatsCards({ data }: { data: StatItem[] }) {
  return (
    <dl className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 w-full">
      {data.map((item) => (
        <div
          key={item.name}
          className="flex flex-col rounded-xl border border-border bg-card shadow-sm overflow-hidden"
        >
          <div className="p-5 flex-1">
            <dd className="text-sm leading-snug text-muted-foreground">
              {item.name}
            </dd>
            <dd className="mt-2 flex items-baseline gap-2">
              <span className="text-3xl font-display font-semibold text-foreground">
                {item.value}
              </span>
              <span
                className={cn(
                  "text-xs font-semibold rounded-full px-2 py-0.5",
                  item.changeType === "positive"
                    ? "text-emerald-400 bg-emerald-500/10"
                    : "text-red-400 bg-red-500/10"
                )}
              >
                {item.change}
              </span>
            </dd>
          </div>
          {item.href && (
            <div className="flex justify-end border-t border-border">
              <a
                href={item.href}
                className="px-5 py-3 text-sm font-medium text-primary hover:text-primary/80"
              >
                {item.cta || "Ver mais →"}
              </a>
            </div>
          )}
        </div>
      ))}
    </dl>
  );
}
