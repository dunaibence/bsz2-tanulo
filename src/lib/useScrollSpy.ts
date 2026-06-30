import { useEffect, useState } from "react";

/**
 * Scroll-spy: figyeli, melyik szekció van épp a nézetben, és visszaadja
 * az aktív szekció id-jét. A dokumentációs tartalomjegyzék emeli ki vele
 * az aktuális helyet.
 *
 * @param ids a figyelt szekciók DOM id-jei (sorrendben)
 * @param offset felső eltolás px-ben (sticky nav magassága)
 */
export function useScrollSpy(ids: string[], offset = 80): string | null {
  const [active, setActive] = useState<string | null>(ids[0] ?? null);

  useEffect(() => {
    if (ids.length === 0) return;

    const handler = () => {
      let current: string | null = null;
      for (const id of ids) {
        const el = document.getElementById(id);
        if (!el) continue;
        const top = el.getBoundingClientRect().top;
        // Az utolsó olyan szekció, amelynek teteje már elhaladt az offset felett.
        if (top - offset <= 1) current = id;
      }
      // Ha az oldal alján vagyunk, az utolsó szekció legyen aktív.
      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 2;
      setActive(atBottom ? (ids[ids.length - 1] ?? current) : (current ?? ids[0]));
    };

    handler();
    window.addEventListener("scroll", handler, { passive: true });
    window.addEventListener("resize", handler);
    return () => {
      window.removeEventListener("scroll", handler);
      window.removeEventListener("resize", handler);
    };
  }, [ids, offset]);

  return active;
}
