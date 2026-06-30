# BSZ2 Tanuló – fejlesztési jegyzet

## Tartalmi cél

- Az oldal szóbeli vizsgára készít fel, ezért két nézet fontos:
  - **Hivatalos mód:** pontos, tételszerű, vizsgán mondható megfogalmazás.
  - **Egyszerű mód:** emberi, példás, nagyon érthető magyarázat.
- Új tételnél törekedj arra, hogy legyen hivatalos kidolgozás és egyszerű magyarázat is.

## Hivatalos / egyszerű mód

- Az egyszerű mód tartalma itt van: `src/content/simpleMode.ts`.
- A kapcsoló a tételoldalon **lebegő jobb alsó panelként** jelenik meg, hogy görgetés közben is elérhető legyen: `src/features/learn/TopicDetail.tsx` + `src/features/learn/learn.css`.
- A választott nézet `localStorage`-ban mentődik `bsz2:view-mode` kulccsal.
- Ha új kidolgozott tétel jön, adj hozzá ugyanazzal az ID-val bejegyzést a `simpleTopics` objektumba.
- Az egyszerű mód **nem külön oldal** és **nem másik vázlat**: ugyanazok a szekciók maradnak (`Szóbeli nyitás`, `Definíciók`, `Tételek`, ábrák, buktatók), csak a definíciók és tételek szövege kap alternatív, emberibb megfogalmazást.
- Ne hozz létre külön `SimpleTopicView`-t vagy külön egyszerű oldalt; a meglévő `DefinitionList` és `TheoremList` kap alternatív szöveget.
- `oralOpening` opcionálisan felülírja a szóbeli nyitást egyszerű módban.
- `definitionBodies` sorrendje pontosan kövesse a topic fájl `definitions` tömbjét.
- `theorems` sorrendje pontosan kövesse a topic fájl `theorems` tömbjét; egy elemben `statement`, `intuition`, `proofSketch` írható felül.
- A nézetváltás scroll-pozíciót őriz: `data-scroll-anchor` attribútumok vannak a szekciókon, definíciókon és tételeken. Ezeket ne töröld, különben váltáskor elugorhat az oldal.
- Az egyszerű mód ne legyen pongyola: legyen érthető, de matematikailag ne mondjon hamisat.
- Jó egyszerű megfogalmazás: rövidebb mondatok, hétköznapi példa, de ugyanaz a matematikai állítás.

## LaTeX szabály

- Sima szövegben inline LaTeX: `$...$`.
- TypeScript stringben a backslash duplázandó:
  - jó: `"$\\lambda_G(s,t)$"`
  - rossz: `"$\lambda_G(s,t)$"`
- `RichTextView` rendereli a `$...$` jelölést KaTeX-szel.
- TOC/sidebar nem KaTeX, ott a `stripMarkup()` sima szövegre alakítja a jelöléseket.
- Gráfcímek és gráf-captionök is átmennek `RichTextView`-on, ezért ott is használható `$...$`.
- Kommentekben ne cserélj jelöléseket `$...$` formára; csak felhasználónak látható szövegben kell KaTeX.

## Fogalomtár / tooltip hivatkozások

- Fogalomtár: `src/content/glossary.ts`.
- Szövegben hivatkozás:
  - `[[menger]]` – alap megjelenítés,
  - `[[menger|Menger tétele]]` – egyedi megjelenített szöveg.
- Tooltip szaggatott aláhúzásként jelenik meg, rövid magyarázattal.
- Ha a fogalomnak van `topicId`, a tooltip linket ad a megfelelő tételhez.
- A tooltip CSS-e: `src/components/glossary/glossary.css`.
- Fontos: a tooltip és a link között ne legyen hover-holt tér; a CSS-ben láthatatlan híd és eltűnési késleltetés van.

## Kulcsszó-kiemelés

- Szövegben kiemelés: `**fontos kifejezés**`.
- Ezt a `RichTextView` rendereli `.rt-key` stílussal.
- Ne jelölj túl sok mindent; csak a vizsgán tényleg kapaszkodó fő szavakat.

## Olvashatóság

- Hosszú szöveget ne hagyj egy blokkban.
- Szóbeli nyitásnál használj bekezdéseket üres sorral (`\n\n`).
- Magyar ékezetekre figyelj: `először`, `egyszerű`, `termelő`, `nyelő`, `különböző`, `értékű`.

## Ellenőrzés módosítás után

- Mindig futtasd:
  - `npx tsc -p tsconfig.app.json --noEmit`
- Vizuális változásnál nézd meg legalább egy tételoldalon:
  - hivatalos mód,
  - egyszerű mód,
  - váltás közben nem ugrik-e el a scroll,
  - tooltip hover,
  - sidebar TOC.
