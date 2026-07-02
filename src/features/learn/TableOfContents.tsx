import { useScrollSpy } from "../../lib/useScrollSpy";

export interface TocEntry {
  id: string;
  label: string;
  variant: string;
  /** Opcionális haladás-összesítés a szekcióra (jelölhető szekcióknál). */
  progress?: { known: number; unsure: number; total: number };
}

export function TableOfContents({ entries }: { entries: TocEntry[] }) {
  const ids = entries.map((e) => e.id);
  const active = useScrollSpy(ids, 84);

  function go(id: string) {
    const el = document.getElementById(id);
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY - 76;
    window.scrollTo({ top, behavior: "smooth" });
  }

  return (
    <nav className="toc" aria-label="Ezen az oldalon">
      <p className="toc__title">Ezen az oldalon</p>
      <ul className="toc__list">
        {entries.map((e) => (
          <li key={e.id}>
            <a
              href={`#${e.id}`}
              className={`toc__link toc__link--${e.variant} ${
                active === e.id ? "is-active" : ""
              }`}
              aria-current={active === e.id ? "true" : undefined}
              onClick={(ev) => {
                ev.preventDefault();
                go(e.id);
              }}
            >
              <span className="toc__dot" aria-hidden="true" />
              <span className="toc__label">{e.label}</span>
              {e.progress && e.progress.total > 0 && (
                <span
                  className={`toc__count ${
                    e.progress.known >= e.progress.total ? "is-complete" : ""
                  }`}
                  aria-label={`${e.progress.known} a ${e.progress.total} elemből megértve${
                    e.progress.unsure > 0
                      ? `, ${e.progress.unsure} bizonytalan`
                      : ""
                  }`}
                >
                  {e.progress.known}/{e.progress.total}
                  {e.progress.unsure > 0 && (
                    <span className="toc__unsure-dot" aria-hidden="true" />
                  )}
                </span>
              )}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
