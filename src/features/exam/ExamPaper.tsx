import { Fragment, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { Container } from "../../components/ui";
import { Latex } from "../../components/math";
import {
  examTitle,
  examSubtitle,
  examTopics,
  type ExamSegment,
} from "../../content/examPaper";
import "./exam.css";

/**
 * Egy szövegdarab renderelése inline `$...$` LaTeX-szel.
 * (A vizsgalapon a képletek — pl. $\chi(G)$ — szedve jelennek meg.)
 */
function renderInline(text: string, keyPrefix: string): ReactNode[] {
  const out: ReactNode[] = [];
  const re = /\$([^$]+)\$/g;
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(text)) !== null) {
    if (m.index > last) {
      out.push(<Fragment key={`${keyPrefix}-t${last}`}>{text.slice(last, m.index)}</Fragment>);
    }
    out.push(<Latex key={`${keyPrefix}-m${m.index}`}>{m[1]}</Latex>);
    last = re.lastIndex;
  }
  if (last < text.length) {
    out.push(<Fragment key={`${keyPrefix}-t${last}`}>{text.slice(last)}</Fragment>);
  }
  return out;
}

/** A tooltip magyarázó szövegében is engedjük az inline képletet. */
function NoteText({ text }: { text: string }) {
  return <>{renderInline(text, "note")}</>;
}

function Segment({ seg, id }: { seg: ExamSegment; id: string }) {
  const content = renderInline(seg.text, id);

  // Nincs magyarázat → sima szöveg (a lap "üres" kötőrészei).
  if (!seg.note) {
    if (seg.bold) {
      return <strong className="exam-bold">{content}</strong>;
    }
    return <>{content}</>;
  }

  const href = seg.topicId
    ? `/tanulas/${seg.topicId}#${seg.anchor ?? "definiciok"}`
    : undefined;

  return (
    <span
      className={`exam-hot${seg.bold ? " exam-hot--bold" : ""}`}
      tabIndex={0}
    >
      <span className="exam-hot__label">{content}</span>
      <span className="exam-hot__tip" role="tooltip">
        <span className="exam-hot__tip-head">Mit akarhatnak itt?</span>
        <span className="exam-hot__tip-body">
          <NoteText text={seg.note} />
        </span>
        {href && (
          <Link className="exam-hot__tip-link" to={href}>
            Megnyitás a tananyagban →
          </Link>
        )}
      </span>
    </span>
  );
}

export function ExamPaper() {
  return (
    <Container>
      <header className="exam-head">
        <p className="eyebrow">Vizsgalap</p>
        <h1>Így néz ki a kiosztott tételsor</h1>
        <p className="prose exam-head__lead">
          Ez ugyanaz a lap, amit a vizsgán kézhez kapsz. Itt viszont
          <strong> bármelyik</strong> pontozottan aláhúzott részre ráhúzhatod
          az egeret (vagy rákoppinthatsz) — rövid emlékeztetőt kapsz arról,
          mit kérdezhetnek ott, és átugorhatsz a részletes kidolgozáshoz. A
          <strong> félkövér</strong> részek a kötelező minimum-tudás (elégségeshez).
          Így papíron viszontlátva is beugranak a fontos dolgok.
        </p>
      </header>

      <article className="exam-sheet" aria-label="Vizsgatételsor">
        <div className="exam-sheet__title">
          <h2>{examTitle}</h2>
          <p>{examSubtitle}</p>
        </div>

        <ol className="exam-sheet__list">
          {examTopics.map((topic) => (
            <li key={topic.number} className="exam-item" id={`tetel-${topic.number}`}>
              <span className="exam-item__num">{topic.number}.</span>
              <p className="exam-item__text">
                {topic.segments.map((seg, i) => (
                  <Segment key={i} seg={seg} id={`t${topic.number}-s${i}`} />
                ))}
              </p>
            </li>
          ))}
        </ol>
      </article>

      <p className="exam-foot prose">
        A <strong>félkövér</strong> részeket az elégséges jegyhez is tudni és
        érteni kell; a többit legfeljebb egy-két hiányossággal. A
        bizonyítások a közepes vagy jobb jegyhez kellenek.
      </p>
    </Container>
  );
}
