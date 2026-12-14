"use client";

import * as React from "react";
import { BookOpen, ClipboardList, HelpCircle, User } from "lucide-react";

import { cn } from "@/lib/utils";

const ICONS = { overview: ClipboardList, curriculum: BookOpen, instructor: User, faqs: HelpCircle };

/** Jump links under the hero; the one for the section on screen is underlined. */
export function SectionTabs({ tabs }: { tabs: { id: keyof typeof ICONS; label: string }[] }) {
  const [active, setActive] = React.useState<string>(tabs[0]?.id ?? "");

  React.useEffect(() => {
    const onScroll = () => {
      // The last section whose top has passed under the sticky bar.
      const passed = tabs
        .map((t) => ({ id: t.id, top: document.getElementById(t.id)?.getBoundingClientRect().top ?? Infinity }))
        .filter((s) => s.top < 160)
        .sort((a, b) => b.top - a.top);
      setActive(passed[0]?.id ?? tabs[0]?.id ?? "");
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [tabs]);

  return (
    <nav className="sticky top-16 z-20 flex gap-1 overflow-x-auto border-b border-border/70 bg-background/95 backdrop-blur">
      {tabs.map((tab) => {
        const Icon = ICONS[tab.id];
        return (
          <a
            key={tab.id}
            href={`#${tab.id}`}
            onClick={() => setActive(tab.id)}
            aria-current={active === tab.id ? "location" : undefined}
            className={cn(
              "flex shrink-0 items-center gap-2 border-b-[3px] px-4 py-3 text-sm font-medium",
              active === tab.id ? "border-primary text-primary" : "border-transparent text-muted-foreground hover:text-foreground",
            )}
          >
            <Icon className="size-4" /> {tab.label}
          </a>
        );
      })}
    </nav>
  );
}
