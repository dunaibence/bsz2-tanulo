# Design eszközök és skillek (pi agenthez)

Ez a mappa összefoglalja a négy design-erőforrást, és hogy pontosan hogyan
használd őket ebben a projektben pi aganttel.

Gyors státusz:

| Erőforrás   | Típus                         | Telepítve ide? | Hogyan használd                                  |
| ----------- | ----------------------------- | -------------- | ------------------------------------------------ |
| Taste Skill | pi/Claude SKILL.md csomag      | IGEN           | `.pi/skills/` alá másolva, pi automatikusan látja |
| Impeccable  | Multi-harness skill + CLI     | IGEN (pi natív) | `.pi/skills/impeccable/`, lentebbi módon          |
| Get DESIGN.md | Letölthető DESIGN.md fájlok | Igény szerint  | `npx getdesign add <brand>` a projekt gyökerében  |
| Aura        | Hosztolt webapp (aura.build)  | NEM (külső)    | Böngészőben, nincs mit telepíteni                 |

---

## 1. Taste Skill — TELEPÍTVE

Forrás: https://github.com/Leonxlnx/taste-skill

Ez egy "anti-slop" frontend skill-gyűjtemény AI agenteknek. Mindegyik egy
sima `SKILL.md`, ezért natívan működik pi-vel. Bemásoltam őket a
`.pi/skills/` mappába, így a pi automatikusan felismeri.

Telepített skillek (mappa → install név):

- `taste-skill` → `design-taste-frontend` — alap anti-slop frontend (v2). Ezzel kezdj.
- `taste-skill-v1` → `design-taste-frontend-v1` — régi v1, ha pontos visszafelé kompatibilitás kell.
- `gpt-tasteskill` → `gpt-taste` — szigorúbb GPT/Codex variáns, erős GSAP/layout szabályok.
- `image-to-code-skill` → `image-to-code` — kép → elemzés → kód workflow.
- `redesign-skill` → `redesign-existing-projects` — meglévő UI auditja és felújítása.
- `soft-skill` → `high-end-visual-design` — prémium, lágy, "drága" UI.
- `minimalist-skill` → `minimalist-ui` — editorial, Notion/Linear hangulat.
- `brutalist-skill` → `industrial-brutalist-ui` — Swiss/brutalista, kemény kontraszt.
- `output-skill` → `full-output-enforcement` — ha az agent félbehagyja a kódot.
- `stitch-skill` → `stitch-design-taste` — Google Stitch + DESIGN.md export.
- `imagegen-frontend-web` → website referencia képek (csak kép, nem kód).
- `imagegen-frontend-mobile` → mobil app képek (csak kép).
- `brandkit` → brand kit boardok (csak kép).

Használat pi-ben: egyszerűen kérd a feladatot, és hivatkozz a skillre, pl.:

```text
Használd a design-taste-frontend skillt és csinálj egy landing page hero szekciót.
```

Vagy redesignhoz:

```text
Auditáld a jelenlegi UI-t a redesign-existing-projects skill szerint, majd javítsd.
```

Frissítés később (felülírja a meglévőt):

```bash
npx skills add https://github.com/Leonxlnx/taste-skill
# vagy egy konkrét skill:
npx skills add https://github.com/Leonxlnx/taste-skill --skill "design-taste-frontend"
```

---

## 2. Impeccable — TELEPÍTVE (pi natív)

Forrás: https://impeccable.style — repo: https://github.com/pbakaus/impeccable

Az Impeccable hivatalosan támogatja a pi-t (`pi` provider). A hivatalos
telepítővel raktam be, így natívan a `.pi/skills/impeccable/` alá került,
érvényes pi SKILL.md frontmatterrel. A pi a leírás alapján automatikusan
betölti, amikor frontend/design feladatot kérsz.

Így telepítettem (újrafuttatható frissítéshez is):

```bash
npx impeccable@latest install --providers=pi --scope=project
# frissítés később:
npx impeccable@latest update
```

> Megjegyzés: a telepítő Node >=24-et kér (EBADENGINE warning Node 22-n),
> de a szkriptek Node 22-vel is futnak — teszteltem.

### Hogyan használd pi-ben (nincs `/impeccable` slash parancs)

Claude Code-ban `/impeccable <command>` a hívás. pi-ben nincs ilyen slash
parancs — helyette **természetes nyelven hivatkozol a skillre és a parancsra**,
a pi pedig betölti a `reference/<command>.md`-t. Példák:

```text
Használd az impeccable skillt: init — állítsd be a design kontextust (PRODUCT.md).
Használd az impeccable polish parancsát a settings oldalon.
Futtasd az impeccable audit-ot a landing oldalra.
Impeccable craft: csinálj egy hero szekciót a meglévő design rendszer szerint.
```

Első lépés mindig (egyszer projektenként): ez írja meg a `PRODUCT.md`-t,
amire az összes többi parancs épít.

```text
Futtasd az impeccable init-et.
```

### CLI rész (harnesstől függetlenül működik)

A determinisztikus "slop" detektor (44 szabály, LLM nélkül) közvetlenül hívható:

```bash
# közvetlenül a telepített szkripttel:
node .pi/skills/impeccable/scripts/detect.mjs src/
node .pi/skills/impeccable/scripts/detect.mjs --json --quiet src/

# vagy npx-szel:
npx impeccable detect src/
```

Elérhető parancsok (mind `reference/<name>.md`-ként telepítve):
craft, init, document, extract, shape, critique, audit, polish, bolder,
quieter, distill, harden, onboard, animate, colorize, typeset, layout,
delight, overdrive, clarify, adapt, optimize, live.

---

## 3. Get DESIGN.md — letölthető design rendszerek

Forrás: https://getdesign.md — katalógus: https://github.com/VoltAgent/awesome-design-md

Ez kész `DESIGN.md` fájlok gyűjteménye ismert brandek stílusában (Linear,
Vercel, Stripe, Apple, Notion, stb.). A `DESIGN.md` egy hordozható design
spec (tokenek, színek, tipográfia, spacing, komponens szabályok), amit a
coding agent beolvas és követ.

Telepítés (projekt gyökerében):

```bash
# Egy adott brand DESIGN.md-je a projektbe:
npx getdesign@latest add linear.app
npx getdesign@latest add vercel
npx getdesign@latest add stripe
```

Ez letesz egy `DESIGN.md`-t a projektbe. Utána pi-ben:

```text
Használd a DESIGN.md-t a UI munkához és építsd e szerint a komponenseket.
```

Tipp: kösd be egy `AGENTS.md`-be, hogy az agent mindig a `DESIGN.md`-t tekintse
a design igazságforrásnak.

---

## 4. Aura — hosztolt webapp (külső)

Forrás: https://aura.build

AI alapú web/UI design eszköz: promptból, képből vagy Figma designból generál
landing page-eket és többoldalas oldalakat, böngészőben szerkeszthető és
publikálható, kódot is exportál. Nincs lokálisan telepíthető skill.

Ajánlott workflow:
1. aura.build-on generálj design referenciát vagy kész layoutot.
2. Exportáld a HTML/kódot, vagy ments képet róla.
3. Add át pi-nek implementálásra a `image-to-code` vagy `design-taste-frontend`
   skill-lel kombinálva.

```text
Itt az Aura export / screenshot. Implementáld az image-to-code skill szerint.
```

---

## Összefoglaló: melyiket mikor

- Új, szép frontendhez agentben → **Taste Skill** (`design-taste-frontend`).
- Meglévő UI felújítása → **Taste Skill** (`redesign-existing-projects`) vagy **Impeccable** (`/impeccable polish`).
- Konkrét brand-stílus átvétele → **Get DESIGN.md** (`npx getdesign add <brand>`).
- Vizuális koncepció gyors legyártása böngészőben → **Aura**, majd image-to-code.
- Slop-szűrés CI-ben → **Impeccable** (`npx impeccable detect`).
