/*
 * Tételregiszter — egyetlen igazságforrás az elérhető tételekről.
 * A modulok innen olvasnak; új tétel hozzáadása = import + bejegyzés.
 *
 * A még ki nem dolgozott tételek `status: 'planned'` placeholderek (külön
 * proposal-ban dolgozzuk ki). A regiszter ettől függetlenül listázza mind a 10-et.
 */
import type { Topic } from "./types";
import { topic01 } from "./topics/topic-01";
import { topic02 } from "./topics/topic-02";
import { topic03 } from "./topics/topic-03";
import { topic04 } from "./topics/topic-04";
import { topic05 } from "./topics/topic-05";
import { topic06 } from "./topics/topic-06";
import { topic07 } from "./topics/topic-07";
import { topic08 } from "./topics/topic-08";
import { topic09 } from "./topics/topic-09";
import { topic10 } from "./topics/topic-10";

/**
 * Sorrendezett lista. A kidolgozott tételek importból, a többi placeholder.
 * Sorszám szerint rendezve marad.
 */
export const topics: Topic[] = [
  topic01,
  topic02,
  topic03,
  topic04,
  topic05,
  topic06,
  topic07,
  topic08,
  topic09,
  topic10,
].sort((a, b) => a.number - b.number);

/** Tétel lekérése azonosító alapján. `undefined`, ha nincs ilyen. */
export function getTopic(id: string): Topic | undefined {
  return topics.find((t) => t.id === id);
}

/** Csak a kidolgozott tételek (pl. gyakorláshoz). */
export function readyTopics(): Topic[] {
  return topics.filter((t) => t.status === "ready");
}

/** Igaz, ha a tétel létezik és kidolgozott. */
export function isReady(id: string): boolean {
  return getTopic(id)?.status === "ready";
}
