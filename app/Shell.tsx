"use client";

import { useEffect, useState } from "react";
import Backdrop from "./Backdrop";
import { themes, type ThemeId } from "./data";

export default function Shell({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<ThemeId | null>(null);

  useEffect(() => {
    setTheme((document.documentElement.dataset.theme as ThemeId) || "midnight");
  }, []);

  const choose = (id: ThemeId) => {
    document.documentElement.dataset.theme = id;
    try {
      localStorage.setItem("tema", id);
      const url = new URL(location.href);
      url.searchParams.set("tema", id);
      history.replaceState(null, "", url);
    } catch {}
    setTheme(id);
  };

  return (
    <>
      {theme && <Backdrop theme={theme} />}
      <div className="veil" aria-hidden="true" />
      {children}
      <fieldset className="switcher">
        <legend className="sr-only">Theme</legend>
        {themes.map((t) => (
          <button
            key={t.id}
            type="button"
            aria-pressed={theme === t.id}
            onClick={() => choose(t.id)}
            data-swatch={t.id}
          >
            <span className="swatch" aria-hidden="true" />
            {t.label}
          </button>
        ))}
      </fieldset>
    </>
  );
}
