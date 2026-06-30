## ADDED Requirements

### Requirement: Tipizált tétel-adatmodell
A rendszer SHALL definiáljon egy TypeScript adatmodellt egy vizsgatételhez, amely strukturáltan tartalmazza a következő szekciókat: azonosító és cím, szóbeli nyitás, definíciók, tételek (állítás + intuíció), bizonyítás-vázak, vizsgán figyelendő buktatók, szúrópróba-kérdések, valamint opcionális gráf-vizualizáció(k).

#### Scenario: Egy tétel teljes adatszerkezete
- **WHEN** egy tétel adatfájlja létrejön a modell szerint
- **THEN** a típusellenőrzés kikényszeríti a kötelező mezők meglétét (azonosító, cím, legalább a definíciók és a szúrópróba-kérdések), és engedi az opcionális mezők (pl. gráf-ábra) elhagyását

#### Scenario: LaTeX tartalom jelölése
- **WHEN** egy definíció vagy tétel szövege matematikai képletet tartalmaz
- **THEN** a modell támogatja a képletek LaTeX-forrásként való tárolását, hogy a megjelenítő réteg renderelni tudja őket

### Requirement: Tételregiszter
A rendszer SHALL tartson nyilván egy központi regisztert az összes elérhető tételről, amelyből a modulok sorrendben és azonosító szerint is le tudják kérni a tételeket.

#### Scenario: Új tétel hozzáadása
- **WHEN** egy fejlesztő új tétel-adatfájlt hoz létre és regisztrálja
- **THEN** a tétel megjelenik a Tanulás és a Gyakorlás modulban anélkül, hogy a modulok kódját módosítani kellene

#### Scenario: Tétel lekérése azonosító alapján
- **WHEN** egy modul egy adott tételt kér le az azonosítója alapján
- **THEN** a regiszter visszaadja a teljes tétel-adatot, vagy egyértelmű "nincs ilyen tétel" jelzést ad

#### Scenario: Hiányos tartalmú (még ki nem dolgozott) tétel
- **WHEN** egy tétel regisztrálva van, de tartalma még nincs kidolgozva
- **THEN** a regiszter képes megjelölni a tételt "hamarosan / kidolgozás alatt" állapotúként, hogy a UI ennek megfelelően jeleníthesse meg
