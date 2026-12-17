"use client";

import Image from "next/image";
import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

export interface BentoItem {
  title: string;
  description: string;
  icon?: ReactNode;
  status?: string;
  tags?: string[];
  meta?: string;
  cta?: string;
  href?: string;
  colSpan?: number;
  hasPersistentHover?: boolean;
  images?: string[];
}

interface BentoGridProps {
  items: BentoItem[];
}

export function BentoGrid({ items }: BentoGridProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 w-full">
      {items.map((item, index) => {
        const Wrapper = item.href ? "a" : "div";
        return (
          <Wrapper
            key={index}
            {...(item.href ? { href: item.href, target: "_blank", rel: "noopener" } : {})}
            className={cn(
              "group relative p-5 rounded-2xl overflow-hidden transition-all duration-300",
              "border border-border bg-card",
              "hover:shadow-[0_8px_30px_rgba(0,0,0,0.35)]",
              "hover:-translate-y-1 will-change-transform",
              item.colSpan === 2 ? "md:col-span-2" : "col-span-1",
              item.hasPersistentHover && "shadow-[0_8px_30px_rgba(0,0,0,0.35)] -translate-y-1"
            )}
          >
            <div
              className={`absolute inset-0 ${
                item.hasPersistentHover ? "opacity-100" : "opacity-0 group-hover:opacity-100"
              } transition-opacity duration-300`}
            >
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[length:4px_4px]" />
            </div>

            <div className="relative flex flex-col space-y-3">
              {item.images && item.images.length > 0 && (
                <div
                  className={cn(
                    "grid gap-1.5 -mx-5 -mt-5 mb-1 overflow-hidden",
                    item.images.length > 1 ? "grid-cols-3" : "grid-cols-1"
                  )}
                >
                  {item.images.slice(0, 3).map((src, i) => (
                    <div key={src} className="relative aspect-[4/3] bg-muted/40">
                      <Image
                        src={src}
                        alt={`${item.title} — captura ${i + 1}`}
                        fill
                        className="object-cover"
                      />
                    </div>
                  ))}
                </div>
              )}
              <div className="flex items-center justify-between">
                <div className="w-9 h-9 rounded-lg flex items-center justify-center bg-primary/10 text-primary group-hover:bg-primary/20 transition-all duration-300">
                  {item.icon}
                </div>
                <span className="text-xs font-medium px-2 py-1 rounded-lg bg-white/5 text-muted-foreground transition-colors duration-300 group-hover:bg-white/10">
                  {item.status || "Em produção"}
                </span>
              </div>

              <div className="space-y-1.5">
                <h3 className="font-display font-semibold text-foreground tracking-tight text-[15px]">
                  {item.title}
                  {item.meta && (
                    <span className="ml-2 text-xs text-muted-foreground font-normal font-sans">
                      {item.meta}
                    </span>
                  )}
                </h3>
                <p className="text-sm text-muted-foreground leading-snug">
                  {item.description}
                </p>
              </div>

              <div className="flex items-center justify-between mt-2 flex-wrap gap-2">
                <div className="flex items-center flex-wrap gap-1.5 text-xs text-muted-foreground">
                  {item.tags?.map((tag, i) => (
                    <span
                      key={i}
                      className="px-2 py-1 rounded-md bg-white/5 transition-all duration-200 group-hover:bg-primary/10 group-hover:text-primary"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
                {item.cta && (
                  <span className="text-xs text-primary opacity-0 group-hover:opacity-100 transition-opacity">
                    {item.cta}
                  </span>
                )}
              </div>
            </div>
          </Wrapper>
        );
      })}
    </div>
  );
}
