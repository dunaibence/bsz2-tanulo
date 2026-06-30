## ADDED Requirements

### Requirement: Gyakorló kérdéskészlet a tételekből
A rendszer SHALL gyűjtse össze a tételek szúrópróba-kérdéseit egy gyakorló készletbe, amely tételenként és összevontan is használható.

#### Scenario: Gyakorlás indítása minden tételből
- **WHEN** a felhasználó a Gyakorlás modulban "összes tétel" módot választ
- **THEN** a rendszer a regisztrált, kidolgozott tételek összes szúrópróba-kérdését felhasználja a gyakorláshoz

#### Scenario: Gyakorlás egy adott tételből
- **WHEN** a felhasználó egyetlen tételt választ a gyakorláshoz
- **THEN** csak az adott tétel szúrópróba-kérdései jelennek meg

### Requirement: Önteszt flashcard-folyamat
A rendszer SHALL mutasson egyszerre egy kérdést, lehetőséget adva a válasz átgondolására, majd a megoldás/kulcspont felfedésére, végül önértékelésre.

#### Scenario: Kérdés és felfedés
- **WHEN** egy kérdés megjelenik
- **THEN** a felhasználó előbb csak a kérdést látja, és egy művelettel felfedheti a hozzá tartozó kulcspontot/választ

#### Scenario: Önértékelés
- **WHEN** a felhasználó felfedte a választ
- **THEN** megjelölheti "tudtam" vagy "nem tudtam" eredménnyel, és a rendszer a következő kérdésre lép

#### Scenario: Kör végi összegzés
- **WHEN** a gyakorló kör minden kérdése elfogyott
- **THEN** a rendszer összegzi az eredményt (hány "tudtam" / "nem tudtam"), és felajánlja az újrakezdést vagy a nem tudott kérdések ismétlését

### Requirement: Ismétlési prioritás a nem tudott kérdésekre
A rendszer SHALL biztosítson módot a "nem tudtam" jelölésű kérdések célzott újragyakorlására a kör végén.

#### Scenario: Csak a nem tudott kérdések ismétlése
- **WHEN** a kör végén voltak "nem tudtam" jelölésű kérdések, és a felhasználó az ismétlést választja
- **THEN** egy új kör indul, amely csak ezeket a kérdéseket tartalmazza
