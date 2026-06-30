## ADDED Requirements

### Requirement: Tétellista a Tanulás modulban
A rendszer SHALL listázza a regiszterben elérhető összes tételt sorszám és cím szerint, és jelölje azok kidolgozottsági állapotát.

#### Scenario: Tételek böngészése
- **WHEN** a felhasználó megnyitja a Tanulás modult
- **THEN** a 10 tétel sorszámozott listája megjelenik, és a kidolgozás alatt álló tételek megkülönböztethetők a késztől

#### Scenario: Tétel kiválasztása
- **WHEN** a felhasználó rákattint egy kidolgozott tételre
- **THEN** a tétel részletes nézete jelenik meg minden szekciójával

### Requirement: Tétel részletes megjelenítése
A rendszer SHALL jelenítse meg egy tétel teljes tartalmát strukturált szekciókban: szóbeli nyitás, definíciók, tételek és intuíció, bizonyítás-vázak, buktatók.

#### Scenario: Szekciók megjelenítése
- **WHEN** a felhasználó megnyit egy kidolgozott tételt
- **THEN** a szekciók vizuálisan elkülönülten, olvasható hierarchiában jelennek meg

#### Scenario: Még ki nem dolgozott tétel
- **WHEN** a felhasználó "kidolgozás alatt" tételt nyit meg
- **THEN** érthető helykitöltő állapot jelenik meg, ami közli, hogy a tartalom külön bővítésben érkezik

### Requirement: LaTeX képletek renderelése
A rendszer SHALL renderelje a tartalomban szereplő LaTeX-forrású matematikai képleteket vizuálisan helyes formában, soron belüli és blokk formában is.

#### Scenario: Soron belüli képlet
- **WHEN** egy bekezdés soron belüli képletet (pl. fokszám, halmazjelölés) tartalmaz
- **THEN** a képlet a szöveg folyásában, helyesen renderelve jelenik meg

#### Scenario: Blokk-képlet
- **WHEN** egy tétel kiemelt, blokk-szintű képletet tartalmaz (pl. kézfogás-lemma)
- **THEN** a képlet külön sorban, kiemelten, helyesen renderelve jelenik meg

### Requirement: Gráf-vizualizáció beágyazása a tartalomba
A rendszer SHALL jelenítse meg a tételhez tartozó gráf-vizualizáció(ka)t a megfelelő szekcióban, ott, ahol az a megértést segíti.

#### Scenario: Tétel gráf-ábrával
- **WHEN** a megnyitott tételhez tartozik gráf-vizualizáció
- **THEN** az ábra a tartalom releváns pontján jelenik meg, a szöveggel összhangban
