## ADDED Requirements

### Requirement: Elem-szintű megértés-jelölés
A rendszer SHALL biztosítson a Tanulás modul minden definíciója, tétele és buktatója mellett egy jelölőt, amellyel a felhasználó három állapot között válthat: nincs jelölés → „értem" → „bizonytalan" → nincs jelölés. Az állapot elemenként, tételhez kötötten tárolódik.

#### Scenario: Elem megértettnek jelölése
- **WHEN** a felhasználó rákattint egy még nem jelölt definíció (vagy tétel/buktató) melletti jelölőre
- **THEN** az elem „értem" állapotba kerül, és ezt vizuálisan egyértelműen jelzi

#### Scenario: Végiglépés az állapotokon
- **WHEN** a felhasználó ismételten kattint ugyanazon a jelölőn
- **THEN** az állapot „értem" → „bizonytalan" → nincs jelölés sorrendben körbejár

#### Scenario: A gráf-vizualizáció nem jelölhető
- **WHEN** a felhasználó egy tétel gráf-vizualizációs szekcióját nézi
- **THEN** ott nem jelenik meg megértés-jelölő, mert az nem diszkrét megtanulandó egység

### Requirement: Haladás perzisztálása böngészőben
A rendszer SHALL mentse a megértés-jelöléseket a böngésző lokális tárolójába backend nélkül, és állítsa vissza azokat az oldal újratöltésekor.

#### Scenario: Állapot megőrzése újratöltéskor
- **WHEN** a felhasználó megjelölt néhány elemet, majd újratölti vagy később visszatér a tételre
- **THEN** a korábbi jelölések változatlanul megjelennek

#### Scenario: Szinkron több nyitott fül között
- **WHEN** ugyanaz a tétel két böngészőfülön nyitva van, és az egyiken a felhasználó módosít egy jelölést
- **THEN** a másik fül is a frissített állapotot tükrözi

#### Scenario: Lokális tároló nem elérhető
- **WHEN** a böngésző letiltja a lokális tárolót (pl. privát mód)
- **THEN** a felület továbbra is használható, a jelölés a munkamenet alatt működik, összeomlás nélkül

### Requirement: Tételen belüli haladás visszaállítása
A rendszer SHALL tegye lehetővé egy adott tétel összes megértés-jelölésének egy lépésben történő törlését.

#### Scenario: Haladás nullázása
- **WHEN** a felhasználó a „Haladás visszaállítása" műveletet választja egy tételen
- **THEN** az adott tétel minden jelölése törlődik, más tételek jelölései érintetlenek maradnak

### Requirement: Szekció-szintű haladás a tartalomjegyzékben
A rendszer SHALL jelenítsen meg a Tanulás oldal tartalomjegyzékében (TOC) minden jelölhető szekció mellett egy összesítést arról, hány elemet jelölt a felhasználó „értem"-nek az adott szekció összes eleméből, és jelezze külön, ha van „bizonytalan" jelölésű elem.

#### Scenario: Szekció-arány megjelenítése
- **WHEN** egy tétel definíciós szekciójában 7 definícióból 4 „értem" jelölésű
- **THEN** a TOC-ban a Definíciók mellett `4/7` arány látszik

#### Scenario: Bizonytalan elem jelzése
- **WHEN** egy szekcióban van legalább egy „bizonytalan" jelölésű elem
- **THEN** a TOC-ban az adott szekció arányához külön jelölés (pl. figyelemfelkeltő pötty) társul

### Requirement: Tételenkénti összesített haladás a tétellistán
A rendszer SHALL jelenítsen meg a Tanulás tétellistáján minden kidolgozott tétel mellett egy kompakt, összesített haladás-jelzőt, amely az adott tétel megértett egységeinek arányát mutatja.

#### Scenario: Haladás a listakártyán
- **WHEN** a felhasználó megnyitja a Tanulás tétellistát, miután egy tétel egységeinek egy részét megjelölte
- **THEN** az adott tétel kártyáján egy kompakt haladás-jelző (arány vagy százalék) mutatja az előrehaladást

#### Scenario: Érintetlen tétel
- **WHEN** egy kidolgozott tételnél a felhasználó még semmit sem jelölt
- **THEN** a kártya haladás-jelzője nulla/üres előrehaladást mutat, félrevezetés nélkül
