"use client";

import { useState } from "react";
import type { Finding, FindingStatus } from "@/lib/content";

type Filter = "all" | FindingStatus;

const FILTERS: readonly { key: Filter; label: string }[] = [
  { key: "all", label: "All" },
  { key: "Fixed", label: "Fixed" },
  { key: "Reported", label: "Reported" },
  { key: "Study", label: "Study" },
];

export function Findings({ items }: { items: readonly Finding[] }) {
  const [filter, setFilter] = useState<Filter>("all");
  const count = (key: Filter) => (key === "all" ? items.length : items.filter((f) => f.status === key).length);

  return (
    <>
      <div className="filters" role="group" aria-label="Show findings by status">
        {FILTERS.map(({ key, label }) => (
          <button key={key} type="button" aria-pressed={filter === key} onClick={() => setFilter(key)}>
            {label} <span className="n">{count(key)}</span>
          </button>
        ))}
      </div>
      <ol className="finds">
        {items.map((f) => (
          <li key={f.id} id={`f-${f.id}`} hidden={filter !== "all" && f.status !== filter}>
            <div className="bench">
              {f.bench}
              <small data-status={f.status}>{f.status}</small>
            </div>
            <div>
              <h3>{f.title}</h3>
              {f.note ? <p className="note">{f.note}</p> : null}
              <p className="res">
                {f.links.map((l) => (
                  <a key={l.href} href={l.href} target="_blank" rel="noreferrer">
                    {l.label}
                  </a>
                ))}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </>
  );
}
