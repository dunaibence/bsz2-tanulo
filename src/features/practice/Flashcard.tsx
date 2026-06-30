import { useEffect, useState } from "react";
import { Card, Button } from "../../components/ui";
import { RichTextView } from "../../components/math";
import type { RichText } from "../../content/types";

export function Flashcard({
  question,
  answer,
  onGrade,
}: {
  question: RichText;
  answer: RichText;
  onGrade: (correct: boolean) => void;
}) {
  const [revealed, setRevealed] = useState(false);

  // Billentyűparancsok: Szóköz/Enter = felfedés, 1 = nem tudtam, 2 = tudtam.
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;

      if (!revealed && (e.code === "Space" || e.code === "Enter")) {
        e.preventDefault();
        setRevealed(true);
      } else if (revealed && (e.key === "1" || e.key === "2")) {
        e.preventDefault();
        onGrade(e.key === "2");
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [revealed, onGrade]);

  return (
    <Card className="flashcard">
      <div className="flashcard__body">
        <p className="eyebrow">Kérdés</p>
        <p className="flashcard__question">
          <RichTextView value={question} />
        </p>

        {revealed && (
          <div className="flashcard__answer">
            <p className="eyebrow flashcard__answer-label">Kulcspont</p>
            <p className="flashcard__answer-text">
              <RichTextView value={answer} />
            </p>
          </div>
        )}
      </div>

      <div className="flashcard__foot">
        {!revealed ? (
          <Button
            variant="primary"
            className="flashcard__reveal"
            onClick={() => setRevealed(true)}
          >
            Válasz felfedése <kbd>Szóköz</kbd>
          </Button>
        ) : (
          <div className="flashcard__grade">
            <span className="flashcard__grade-q">Tudtad?</span>
            <div className="flashcard__grade-btns">
              <Button variant="secondary" onClick={() => onGrade(false)}>
                Nem tudtam <kbd>1</kbd>
              </Button>
              <Button variant="primary" onClick={() => onGrade(true)}>
                Tudtam <kbd>2</kbd>
              </Button>
            </div>
          </div>
        )}
      </div>
    </Card>
  );
}
