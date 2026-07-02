import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Link, useParams, useLocation } from "react-router-dom";
import { Container, Button, Badge } from "../../components/ui";
import { StepPlayer } from "../../components/graph";
import { RichTextView } from "../../components/math";
import { getTopic, topics } from "../../content/registry";
import { getSimpleTopic } from "../../content/simpleMode";
import { useProgress, progressRatio } from "../../lib/useProgress";
import { stripMarkup } from "../../lib/stripMarkup";
import {
  Section,
  OralOpening,
  DefinitionList,
  TheoremList,
  PitfallList,
} from "./TopicSections";
import { TableOfContents, type TocEntry } from "./TableOfContents";
import "./learn.css";

export function TopicDetail() {
  const { id } = useParams();
  const { hash } = useLocation();
  const [viewMode, setViewMode] = useState<"official" | "simple">(() => {
    return localStorage.getItem("bsz2:view-mode") === "simple"
      ? "simple"
      : "official";
  });
  const topic = id ? getTopic(id) : undefined;
  const simpleContent = topic ? getSimpleTopic(topic.id) : undefined;
  // A hookot feltétel nélkül hívjuk (React-szabály); üres id-ra is biztonságos.
  const { get, cycle, reset, summary } = useProgress(topic?.id ?? "");
  const progress = { get, cycle };
  const isSimpleMode = viewMode === "simple" && Boolean(simpleContent);
  const pendingScrollRestore = useRef<{ anchor: string; top: number } | null>(null);

  function switchViewMode(nextMode: "official" | "simple") {
    if (nextMode === viewMode) return;

    const anchors = Array.from(
      document.querySelectorAll<HTMLElement>("[data-scroll-anchor]"),
    );
    const target = anchors
      .filter((el) => {
        const rect = el.getBoundingClientRect();
        return rect.bottom > 96 && rect.top < window.innerHeight;
      })
      .sort((a, b) => {
        const aDist = Math.abs(a.getBoundingClientRect().top - 112);
        const bDist = Math.abs(b.getBoundingClientRect().top - 112);
        return aDist - bDist;
      })[0];

    if (target?.dataset.scrollAnchor) {
      pendingScrollRestore.current = {
        anchor: target.dataset.scrollAnchor,
        top: target.getBoundingClientRect().top,
      };
    }
    setViewMode(nextMode);
  }

  useEffect(() => {
    localStorage.setItem("bsz2:view-mode", viewMode);
  }, [viewMode]);

  // Nézetváltáskor ugyanaz a definíció/tétel maradjon ugyanott a képernyőn.
  useLayoutEffect(() => {
    const pending = pendingScrollRestore.current;
    if (!pending) return;

    const el = document.querySelector<HTMLElement>(
      `[data-scroll-anchor="${pending.anchor}"]`,
    );
    if (el) {
      window.scrollBy({
        top: el.getBoundingClientRect().top - pending.top,
        behavior: "auto",
      });
    }
    pendingScrollRestore.current = null;
  }, [viewMode]);

  // Tételváltáskor / hash-navigációkor a megfelelő helyre görgetünk: ha van
  // hash (#definiciok stb.), oda; egyébként az oldal tetejére.
  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1));
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
        return;
      }
    }
    window.scrollTo({ top: 0 });
  }, [id, hash]);

  if (!topic) {
    return (
      <Container>
        <h1>Nincs ilyen tétel</h1>
        <p className="prose" style={{ marginBlock: "var(--sp-md) var(--sp-lg)" }}>
          A keresett tétel nem található a tételsorban.
        </p>
        <Link to="/tanulas">
          <Button variant="primary">Vissza a tételekhez</Button>
        </Link>
      </Container>
    );
  }

  if (topic.status !== "ready") {
    return (
      <Container>
        <Link to="/tanulas" className="topic-back">
          ← Tételek
        </Link>
        <p className="eyebrow">{topic.number}. tétel</p>
        <h1>{stripMarkup(topic.title)}</h1>
        <div className="topic-placeholder">
          <Badge tone="planned">Kidolgozás alatt</Badge>
          <p className="prose">
            Ez a tétel még nincs kidolgozva. A tartalom külön bővítésben
            érkezik — addig nézd meg a már kész tételeket.
          </p>
          <Link to="/tanulas">
            <Button variant="secondary">Kész tételek megtekintése</Button>
          </Link>
        </div>
      </Container>
    );
  }

  // ---- Szekciók adat-vezérelten: a tartalom ÉS a TOC ebből generálódik ----
  const toc: TocEntry[] = [];
  if (topic.oralOpening)
    toc.push({ id: "nyitas", label: "Szóbeli nyitás", variant: "opening" });
  // Szekció-szintű haladás-összesítés a `data-scroll-anchor` kulcsokból.
  function sectionProgress(prefix: string, count: number) {
    let known = 0;
    let unsure = 0;
    for (let i = 0; i < count; i += 1) {
      const s = get(`${prefix}-${i}`);
      if (s === "known") known += 1;
      else if (s === "unsure") unsure += 1;
    }
    return { known, unsure, total: count };
  }

  if (topic.definitions?.length)
    toc.push({
      id: "definiciok",
      label: "Definíciók",
      variant: "def",
      progress: sectionProgress("def", topic.definitions.length),
    });
  if (topic.theorems?.length)
    toc.push({
      id: "tetelek",
      label: "Tételek",
      variant: "thm",
      progress: sectionProgress("thm", topic.theorems.length),
    });
  topic.graphs?.forEach((g, i) =>
    toc.push({
      id: `vizualizacio-${i}`,
      label: g.title ? stripMarkup(g.title) : "Vizualizáció",
      variant: "graph",
    }),
  );
  if (topic.pitfalls?.length)
    toc.push({
      id: "buktatok",
      label: "Vizsgán figyelj",
      variant: "pitfall",
      progress: sectionProgress("pitfall", topic.pitfalls.length),
    });

  // Tétel-szintű összesítés: mennyit értek ebből a tételből.
  // Követhető egységek = definíciók + tételek + buktaók. Értem=1, bizonytalan=0,5.
  const trackableTotal =
    (topic.definitions?.length ?? 0) +
    (topic.theorems?.length ?? 0) +
    (topic.pitfalls?.length ?? 0);
  const overall = summary(trackableTotal);
  const overallPct = Math.round(progressRatio(overall) * 100);
  const knownPct =
    trackableTotal > 0 ? (overall.knownCount / trackableTotal) * 100 : 0;
  const unsurePct =
    trackableTotal > 0 ? (overall.unsureCount / trackableTotal) * 100 : 0;
  const untouched = trackableTotal - overall.knownCount - overall.unsureCount;

  // Prev / next tétel (csak kidolgozottak között).
  const idx = topics.findIndex((t) => t.id === topic.id);
  const prev = topics
    .slice(0, idx)
    .reverse()
    .find((t) => t.status === "ready");
  const next = topics.slice(idx + 1).find((t) => t.status === "ready");

  return (
    <Container className="topic-layout">
      <article className="topic">
        <Link to="/tanulas" className="topic-back">
          ← Tételek
        </Link>
        <header className="topic-header">
          <div className="topic-header__bar">
            <p className="eyebrow">{topic.number}. tétel</p>
          </div>
          <h1>{stripMarkup(topic.title)}</h1>
          {topic.fullTitle && (
            <p className="prose topic-header__full">
              <RichTextView value={topic.fullTitle} autoGlossary={false} />
            </p>
          )}
          {trackableTotal > 0 && (
            <div
              className={`topic-progress ${overallPct >= 100 ? "is-complete" : ""}`}
              role="group"
              aria-label={`Állásom ebből a tételből: ${overallPct}% — ${overall.knownCount} értve, ${overall.unsureCount} bizonytalan, ${untouched} még nincs átnézve, összesen ${trackableTotal} egység`}
            >
              <div className="topic-progress__head">
                <span className="topic-progress__label">Hol tartok?</span>
                <span className="topic-progress__pct">{overallPct}%</span>
              </div>
              <div
                className="topic-progress__bar"
                role="presentation"
              >
                <span
                  className="topic-progress__seg topic-progress__seg--known"
                  style={{ width: `${knownPct}%` }}
                />
                <span
                  className="topic-progress__seg topic-progress__seg--unsure"
                  style={{ width: `${unsurePct}%` }}
                />
              </div>
              <ul className="topic-progress__legend">
                <li className="topic-progress__key topic-progress__key--known">
                  <span className="topic-progress__swatch" aria-hidden="true" />
                  {overall.knownCount} értem
                </li>
                <li className="topic-progress__key topic-progress__key--unsure">
                  <span className="topic-progress__swatch" aria-hidden="true" />
                  {overall.unsureCount} bizonytalan
                </li>
                <li className="topic-progress__key topic-progress__key--rest">
                  <span className="topic-progress__swatch" aria-hidden="true" />
                  {untouched} még nem néztem
                </li>
              </ul>
            </div>
          )}
        </header>

        {topic.oralOpening && (
          <Section id="nyitas" label="Szóbeli nyitás" variant="opening">
            <OralOpening
              text={
                isSimpleMode && simpleContent?.oralOpening
                  ? simpleContent.oralOpening
                  : topic.oralOpening
              }
            />
          </Section>
        )}

        {topic.definitions && topic.definitions.length > 0 && (
          <Section
            id="definiciok"
            label="Definíciók"
            variant="def"
            count={topic.definitions.length}
          >
            <DefinitionList
              items={topic.definitions}
              simpleBodies={isSimpleMode ? simpleContent?.definitionBodies : undefined}
              progress={progress}
            />
          </Section>
        )}

        {topic.theorems && topic.theorems.length > 0 && (
          <Section
            id="tetelek"
            label="Tételek"
            variant="thm"
            count={topic.theorems.length}
          >
            <TheoremList
              items={topic.theorems}
              simpleTheorems={isSimpleMode ? simpleContent?.theorems : undefined}
              progress={progress}
            />
          </Section>
        )}

        {topic.graphs?.map((g, i) => (
          <Section
            key={g.id}
            id={`vizualizacio-${i}`}
            label="Vizualizáció"
            variant="graph"
            title={g.title}
          >
            <StepPlayer spec={g} />
          </Section>
        ))}

        {topic.pitfalls && topic.pitfalls.length > 0 && (
          <Section
            id="buktatok"
            label="Vizsgán figyelj"
            variant="pitfall"
            count={topic.pitfalls.length}
          >
            <PitfallList items={topic.pitfalls} progress={progress} />
          </Section>
        )}

        <nav className="topic-pager" aria-label="Tétel-navigáció">
          {prev ? (
            <Link to={`/tanulas/${prev.id}`} className="topic-pager__link topic-pager__link--prev">
              <span className="topic-pager__dir">← Előző</span>
              <span className="topic-pager__name">
                {prev.number}. {stripMarkup(prev.title)}
              </span>
            </Link>
          ) : (
            <span />
          )}
          {next ? (
            <Link to={`/tanulas/${next.id}`} className="topic-pager__link topic-pager__link--next">
              <span className="topic-pager__dir">Következő →</span>
              <span className="topic-pager__name">
                {next.number}. {stripMarkup(next.title)}
              </span>
            </Link>
          ) : (
            <span />
          )}
        </nav>

        <div className="topic-cta">
          <Link to="/gyakorlas">
            <Button variant="primary">Gyakorlás ebből a tételből →</Button>
          </Link>
        </div>
      </article>

      <aside className="topic-aside">
        <TableOfContents entries={toc} />
        <button
          type="button"
          className="progress-reset"
          onClick={() => {
            if (
              window.confirm(
                "Biztosan törlöd a jelöléseket ehhez a tételhez? Ez csak ezt a tételt érinti.",
              )
            ) {
              reset();
            }
          }}
        >
          Haladás visszaállítása
        </button>
      </aside>

      {simpleContent && (
        <div className="view-switcher" aria-label="Szöveg nézet váltása">
          <span className="view-switcher__hint">
            {isSimpleMode ? "Érthető verzió" : "Nem világos?"}
          </span>
          <div className="view-toggle">
            <button
              type="button"
              className={`view-toggle__btn ${!isSimpleMode ? "is-active" : ""}`}
              aria-pressed={!isSimpleMode}
              onClick={() => switchViewMode("official")}
            >
              Hivatalos
            </button>
            <button
              type="button"
              className={`view-toggle__btn ${isSimpleMode ? "is-active" : ""}`}
              aria-pressed={isSimpleMode}
              onClick={() => switchViewMode("simple")}
            >
              Egyszerű
            </button>
          </div>
        </div>
      )}
    </Container>
  );
}
