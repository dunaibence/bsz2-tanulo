import type {
  Definition,
  Theorem,
  Pitfall,
  RichText,
} from "../../content/types";
import type { SimpleTheoremText } from "../../content/simpleMode";
import type { Status } from "../../lib/useProgress";
import { RichTextView, Latex } from "../../components/math";
import { ProgressCheck } from "./ProgressCheck";

/** Elem-szintű haladás elérése/váltása (a `data-scroll-anchor` kulcs alapján). */
export interface ProgressApi {
  get: (anchorId: string) => Status | undefined;
  cycle: (anchorId: string) => void;
}

type SectionVariant =
  | "opening"
  | "def"
  | "thm"
  | "graph"
  | "pitfall";

export function Section({
  id,
  label,
  title,
  variant = "def",
  count,
  children,
}: {
  id?: string;
  label: string;
  title?: string;
  variant?: SectionVariant;
  count?: number;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      data-scroll-anchor={id}
      className={`topic-section topic-section--${variant}`}
    >
      <div className="topic-section__head">
        <span className="topic-section__marker" aria-hidden="true" />
        <h2 className="topic-section__label">{label}</h2>
        {count != null && (
          <span className="topic-section__count">{count}</span>
        )}
      </div>
      {title && (
        <p className="topic-section__title">
          <RichTextView value={title} autoGlossary={false} />
        </p>
      )}
      {children}
    </section>
  );
}

export function OralOpening({ text }: { text: RichText }) {
  // Sima string esetén üres sor (\n\n) mentén bekezdésekre bontunk, hogy a
  // hosszú szóbeli nyitás olvasható, tagolt szövegként jelenjen meg.
  if (typeof text === "string") {
    const paragraphs = text
      .split(/\n\s*\n/)
      .map((p) => p.trim())
      .filter(Boolean);
    return (
      <div className="oral-opening">
        {paragraphs.map((p, i) => (
          <p key={i} className="oral-opening__p">
            <RichTextView value={p} />
          </p>
        ))}
      </div>
    );
  }
  return (
    <div className="oral-opening">
      <p className="oral-opening__p">
        <RichTextView value={text} />
      </p>
    </div>
  );
}

export function DefinitionList({
  items,
  simpleBodies,
  progress,
}: {
  items: Definition[];
  simpleBodies?: RichText[];
  progress?: ProgressApi;
}) {
  return (
    <dl className="def-list">
      {items.map((d, i) => (
        <div className="def" key={i} data-scroll-anchor={`def-${i}`}>
          <dt className="def__term">
            {progress && (
              <ProgressCheck
                status={progress.get(`def-${i}`)}
                onCycle={() => progress.cycle(`def-${i}`)}
              />
            )}
            <RichTextView value={d.term} autoGlossary={false} />
          </dt>
          <dd className="def__body">
            <RichTextView value={simpleBodies?.[i] ?? d.body} />
            {d.formula && <Latex block>{d.formula}</Latex>}
          </dd>
        </div>
      ))}
    </dl>
  );
}

export function TheoremList({
  items,
  simpleTheorems,
  progress,
}: {
  items: Theorem[];
  simpleTheorems?: SimpleTheoremText[];
  progress?: ProgressApi;
}) {
  return (
    <div className="thm-list">
      {items.map((t, i) => {
        const simple = simpleTheorems?.[i];
        return (
        <article className="thm" key={i} data-scroll-anchor={`thm-${i}`}>
          <h3 className="thm__name">
            {progress && (
              <ProgressCheck
                status={progress.get(`thm-${i}`)}
                onCycle={() => progress.cycle(`thm-${i}`)}
              />
            )}
            <RichTextView value={t.name} autoGlossary={false} />
          </h3>
          <p className="thm__statement">
            <RichTextView value={simple?.statement ?? t.statement} />
          </p>
          {t.formula && <Latex block>{t.formula}</Latex>}
          {(simple?.intuition ?? t.intuition) && (
            <p className="thm__intuition">
              <span className="thm__tag">Intuíció</span>
              <RichTextView value={simple?.intuition ?? t.intuition!} />
            </p>
          )}
          {(simple?.proofSketch ?? t.proofSketch) &&
            (simple?.proofSketch ?? t.proofSketch)!.length > 0 && (
            <details className="thm__proof">
              <summary>Bizonyítás-váz</summary>
              <ol className="thm__proof-steps">
                {(simple?.proofSketch ?? t.proofSketch)!.map((s, j) => (
                  <li key={j}>
                    <RichTextView value={s} />
                  </li>
                ))}
              </ol>
            </details>
          )}
        </article>
      );})}
    </div>
  );
}

export function PitfallList({
  items,
  progress,
}: {
  items: Pitfall[];
  progress?: ProgressApi;
}) {
  return (
    <ul className="pitfall-list">
      {items.map((p, i) => (
        <li key={i} className="pitfall" data-scroll-anchor={`pitfall-${i}`}>
          {progress && (
            <ProgressCheck
              status={progress.get(`pitfall-${i}`)}
              onCycle={() => progress.cycle(`pitfall-${i}`)}
            />
          )}
          <span className="pitfall__text">
            <RichTextView value={p.text} />
          </span>
        </li>
      ))}
    </ul>
  );
}
