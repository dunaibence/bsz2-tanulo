import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Container, Card, Button } from "../../components/ui";
import { readyTopics } from "../../content/registry";
import type { QuizQuestion } from "../../content/types";
import { Flashcard } from "./Flashcard";
import { Summary } from "./Summary";
import "./practice.css";

type Scope = "all" | string; // "all" vagy egy topic id

interface DeckCard extends QuizQuestion {
  topicNumber: number;
  topicTitle: string;
}

function buildDeck(scope: Scope): DeckCard[] {
  const topics = readyTopics().filter((t) =>
    scope === "all" ? true : t.id === scope,
  );
  const cards: DeckCard[] = [];
  for (const t of topics) {
    for (const q of t.quiz ?? []) {
      cards.push({ ...q, topicNumber: t.number, topicTitle: t.title });
    }
  }
  return cards;
}

export function PracticePage() {
  const ready = readyTopics();
  const [scope, setScope] = useState<Scope>("all");
  const [deck, setDeck] = useState<DeckCard[] | null>(null);
  const [index, setIndex] = useState(0);
  const [missed, setMissed] = useState<DeckCard[]>([]);
  const [known, setKnown] = useState(0);

  const availableCount = useMemo(() => buildDeck(scope).length, [scope]);
  const totalQuestions = useMemo(() => buildDeck("all").length, []);

  function start(cards: DeckCard[]) {
    setDeck(cards);
    setIndex(0);
    setMissed([]);
    setKnown(0);
  }

  function handleGrade(correct: boolean, card: DeckCard) {
    if (correct) setKnown((k) => k + 1);
    else setMissed((m) => [...m, card]);
    setIndex((i) => i + 1);
  }

  // ---- Setup nézet ----
  if (!deck) {
    if (ready.length === 0) {
      return (
        <Container className="practice-narrow">
          <h1>Gyakorlás</h1>
          <p className="prose" style={{ marginTop: "var(--sp-md)" }}>
            Még nincs kidolgozott tétel a gyakorláshoz. Nézd meg a{" "}
            <Link to="/tanulas">Tanulás</Link> modult.
          </p>
        </Container>
      );
    }
    return (
      <Container className="practice-narrow">
        <header className="practice-head">
          <p className="eyebrow">Gyakorlás · önteszt</p>
          <h1>Szúrópróba-kérdések</h1>
          <p className="prose practice-head__lead">
            Minden kérdésnél gondold át a választ, fedd fel a kulcspontot, majd
            értékeld magad. A kör végén megismételheted, amit nem tudtál.
          </p>
        </header>

        <Card className="practice-setup">
          <div className="practice-setup__row">
            <label className="practice-setup__label" htmlFor="scope">
              Miből gyakorolsz?
            </label>
            <select
              id="scope"
              className="practice-setup__select"
              value={scope}
              onChange={(e) => setScope(e.target.value)}
            >
              <option value="all">
                Összes kidolgozott tétel · {totalQuestions} kérdés
              </option>
              {ready.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.number}. {t.title} · {(t.quiz ?? []).length} kérdés
                </option>
              ))}
            </select>
          </div>

          <div className="practice-setup__foot">
            <span className="practice-setup__count">
              <strong>{availableCount}</strong> kérdés a kiválasztott készletben
            </span>
            <Button
              variant="primary"
              disabled={availableCount === 0}
              onClick={() => start(buildDeck(scope))}
            >
              Gyakorlás indítása →
            </Button>
          </div>
        </Card>

        <p className="practice-hint">
          Tipp: a felfedéshez <kbd>Szóköz</kbd>, az értékeléshez{" "}
          <kbd>1</kbd> (nem tudtam) / <kbd>2</kbd> (tudtam).
        </p>
      </Container>
    );
  }

  // ---- Összegzés nézet ----
  if (index >= deck.length) {
    return (
      <Container className="practice-narrow">
        <Summary
          total={deck.length}
          known={known}
          missedCount={missed.length}
          onRetryMissed={missed.length > 0 ? () => start(missed) : undefined}
          onRestart={() => start(buildDeck(scope))}
          onExit={() => setDeck(null)}
        />
      </Container>
    );
  }

  // ---- Kártya nézet (fókusz-mód) ----
  const card = deck[index];
  return (
    <Container className="practice-narrow">
      <div className="practice-runbar">
        <button
          type="button"
          className="practice-runbar__exit"
          onClick={() => setDeck(null)}
        >
          ✕ Kilépés
        </button>
        <span className="practice-runbar__topic">
          {card.topicNumber}. {card.topicTitle}
        </span>
        <span className="practice-runbar__count">
          {index + 1} / {deck.length}
        </span>
      </div>
      <div className="practice-progress__bar" aria-hidden="true">
        <div
          className="practice-progress__fill"
          style={{ transform: `scaleX(${deck.length ? index / deck.length : 0})` }}
        />
      </div>

      <Flashcard
        key={card.id}
        question={card.question}
        answer={card.answer}
        onGrade={(correct) => handleGrade(correct, card)}
      />
    </Container>
  );
}
