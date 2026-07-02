import { useCallback, useEffect, useState } from "react";

/**
 * Tanulási haladás-követés — elem-szintű megértés-jelölés, offline
 * (localStorage), backend nélkül.
 *
 * Adatmodell (kulcs: `bsz2:progress`):
 *   { [topicId]: { [anchorId]: "known" | "unsure" } }
 * A hiányzó bejegyzés = `untouched` (még nem néztem). Csak a `known`/`unsure`
 * tárolódik, így a tárolás kompakt marad.
 *
 * Az `anchorId` a tartalom-szekciók meglévő `data-scroll-anchor` értéke
 * (`def-0`, `thm-1`, `pitfall-2` ...), tehát nincs külön azonosító-rendszer.
 */

export type Status = "known" | "unsure";
export type ProgressState = Record<string, Record<string, Status>>;

const STORAGE_KEY = "bsz2:progress";

/** Összesítés egy tételre (aggregált megjelenítéshez). */
export interface ProgressSummary {
  knownCount: number;
  unsureCount: number;
  /** A követhető egységek száma (definíciók + tételek + buktatók). */
  total: number;
}

function readStore(): ProgressState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as unknown;
    if (parsed && typeof parsed === "object") {
      return parsed as ProgressState;
    }
    return {};
  } catch {
    // Privát mód / letiltott tároló / sérült JSON — üres állapot.
    return {};
  }
}

function writeStore(state: ProgressState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Nem menthető (pl. privát mód): a memóriabeli állapot marad az igazság
    // a munkamenet alatt. Nincs összeomlás.
  }
}

/** Egy tétel megértettségi arányát 0..1 közé súlyozza (known=1, unsure=0.5). */
export function progressRatio(summary: ProgressSummary): number {
  if (summary.total <= 0) return 0;
  const weighted = summary.knownCount + summary.unsureCount * 0.5;
  return Math.min(1, weighted / summary.total);
}

/**
 * Haladás-hook egy konkrét tételre. A `topicId` az aktuális tétel; a
 * `topicSummary` tetszőleges tételre lekérdezhető (tétellista-nézethez).
 */
export function useProgress(topicId: string) {
  const [state, setState] = useState<ProgressState>(() => readStore());

  // Több-tabos szinkron: másik fül írása frissíti ezt a nézetet is.
  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY || e.key === null) {
        setState(readStore());
      }
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const persist = useCallback((next: ProgressState) => {
    setState(next);
    writeStore(next);
  }, []);

  /** Az aktuális tétel egy elemének állapota (vagy undefined = untouched). */
  const get = useCallback(
    (anchorId: string): Status | undefined => state[topicId]?.[anchorId],
    [state, topicId],
  );

  /** Végiglép: untouched → known → unsure → untouched. */
  const cycle = useCallback(
    (anchorId: string) => {
      const current = state[topicId]?.[anchorId];
      const next: ProgressState = { ...state, [topicId]: { ...state[topicId] } };
      if (current === undefined) {
        next[topicId][anchorId] = "known";
      } else if (current === "known") {
        next[topicId][anchorId] = "unsure";
      } else {
        // "unsure" → törlés (untouched)
        delete next[topicId][anchorId];
      }
      // Üres tétel-objektum takarítása.
      if (Object.keys(next[topicId]).length === 0) {
        delete next[topicId];
      }
      persist(next);
    },
    [state, topicId, persist],
  );

  /** Egy tétel összes jelölésének törlése. */
  const reset = useCallback(
    (targetTopicId: string = topicId) => {
      if (!state[targetTopicId]) return;
      const next = { ...state };
      delete next[targetTopicId];
      persist(next);
    },
    [state, topicId, persist],
  );

  /** Összesítés tetszőleges tételre; a `total` a hívó adja (követhető egységek). */
  const topicSummary = useCallback(
    (targetTopicId: string, total: number): ProgressSummary => {
      const entries = Object.values(state[targetTopicId] ?? {});
      let knownCount = 0;
      let unsureCount = 0;
      for (const s of entries) {
        if (s === "known") knownCount += 1;
        else if (s === "unsure") unsureCount += 1;
      }
      return { knownCount, unsureCount, total };
    },
    [state],
  );

  /** Összesítés az aktuális tételre; a `total` a hívó adja (követhető egységek). */
  const summary = useCallback(
    (total: number): ProgressSummary => topicSummary(topicId, total),
    [topicId, topicSummary],
  );

  return { get, cycle, reset, summary, topicSummary };
}
