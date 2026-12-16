"use client";

import { useId, useState } from "react";

type TabId = "personal" | "companies";

type ProjectsTabsProps = {
  label: string;
  personalLabel: string;
  companiesLabel: string;
  personal: React.ReactNode;
  companies: React.ReactNode;
};

const TABS: TabId[] = ["personal", "companies"];

export function ProjectsTabs({
  label,
  personalLabel,
  companiesLabel,
  personal,
  companies,
}: ProjectsTabsProps) {
  const [tab, setTab] = useState<TabId>("personal");
  const baseId = useId();
  const labels: Record<TabId, string> = {
    personal: personalLabel,
    companies: companiesLabel,
  };
  const panels: Record<TabId, React.ReactNode> = {
    personal,
    companies,
  };

  const focusTab = (next: TabId) => {
    setTab(next);
    document.getElementById(`${baseId}-${next}`)?.focus();
  };

  return (
    <div>
      <div
        role="tablist"
        aria-label={label}
        className="mb-8 grid grid-cols-1 gap-2 sm:grid-cols-2"
      >
        {TABS.map((id, index) => {
          const selected = tab === id;
          return (
            <button
              key={id}
              type="button"
              role="tab"
              id={`${baseId}-${id}`}
              aria-selected={selected}
              aria-controls={`${baseId}-${id}-panel`}
              tabIndex={selected ? 0 : -1}
              className={`rounded-md px-4 py-2.5 text-sm font-semibold transition-colors ${
                selected
                  ? "bg-primary text-primary-foreground"
                  : "border border-border bg-background text-foreground hover:bg-muted"
              }`}
              onClick={() => setTab(id)}
              onKeyDown={(event) => {
                if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") {
                  return;
                }
                event.preventDefault();
                const direction = event.key === "ArrowRight" ? 1 : -1;
                const next = TABS[(index + direction + TABS.length) % TABS.length];
                focusTab(next);
              }}
            >
              {labels[id]}
            </button>
          );
        })}
      </div>

      {TABS.map((id) => (
        <div
          key={id}
          role="tabpanel"
          id={`${baseId}-${id}-panel`}
          aria-labelledby={`${baseId}-${id}`}
          hidden={tab !== id}
        >
          {panels[id]}
        </div>
      ))}
    </div>
  );
}
