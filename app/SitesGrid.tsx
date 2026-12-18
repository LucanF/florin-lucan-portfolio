"use client";

import { useState } from "react";
import ClipVideo from "./ClipVideo";
import { groups, sites, type Group } from "./data";

export default function SitesGrid() {
  const [filter, setFilter] = useState<Group | "All">("All");
  const visible = filter === "All" ? sites : sites.filter((s) => s.group === filter);
  const count = (g: Group) => sites.filter((s) => s.group === g).length;

  return (
    <>
      <div className="filters" role="group" aria-label="Filter sites by industry">
        {(["All", ...groups] as const).map((g) => (
          <button key={g} type="button" aria-pressed={filter === g} onClick={() => setFilter(g)}>
            {g} <span>{g === "All" ? sites.length : count(g)}</span>
          </button>
        ))}
      </div>
      <ul className="grid">
        {visible.map((s) => (
          <li key={s.slug}>
            <a href={s.url} target="_blank" rel="noreferrer" className="tile">
              <span className="thumb">
                <ClipVideo slug={s.slug} label={`Scrolling through the ${s.name} website`} hoverOnly />
              </span>
              <span className="tile-name">{s.name}</span>
              <span className="tile-meta">
                {s.kind}, {s.city}
              </span>
            </a>
          </li>
        ))}
      </ul>
    </>
  );
}
