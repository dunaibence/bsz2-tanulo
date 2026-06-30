## ADDED Requirements

### Requirement: Újrafelhasználható SVG gráf-komponens
A rendszer SHALL nyújtson egy újrafelhasználható, adat-vezérelt gráf-komponenst, amely csúcsokból és élekből álló gráfot rajzol ki SVG-ben, súlyozott és súlyozatlan, irányított és irányítatlan élekkel.

#### Scenario: Statikus gráf kirajzolása
- **WHEN** egy tétel egy gráfot ad át csúcs- és élleírással
- **THEN** a komponens a gráfot olvashatóan, címkézett csúcsokkal és (ha van) élsúlyokkal jeleníti meg

#### Scenario: Csúcs- és él-kiemelés
- **WHEN** egy ábra adott csúcsokat vagy éleket kiemeltként jelöl meg
- **THEN** a komponens ezeket vizuálisan megkülönbözteti (pl. szín/vastagság) a többitől

### Requirement: Léptethető algoritmus-vizualizáció
A rendszer SHALL támogassa az algoritmusok lépésenkénti vizualizációját, ahol a felhasználó előre és vissza tud lépni az algoritmus állapotai között.

#### Scenario: Lépésenkénti végigjátszás
- **WHEN** egy léptethető ábra (pl. Dijkstra vagy BFS) jelenik meg, és a felhasználó a "következő lépés" vezérlőt használja
- **THEN** az ábra az algoritmus következő állapotát mutatja (frissített címkék/kiemelések), és a lépés rövid magyarázata is megjelenik

#### Scenario: Visszalépés
- **WHEN** a felhasználó a "vissza" vezérlőt használja egy léptethető ábrán
- **THEN** az ábra az előző algoritmus-állapotba tér vissza

#### Scenario: Visszaállítás kezdőállapotra
- **WHEN** a felhasználó a "vissza az elejére" vezérlőt használja
- **THEN** az ábra az algoritmus kiindulási állapotát mutatja

### Requirement: Hozzáférhető és mozgásérzékeny megjelenítés
A rendszer SHALL biztosítson hozzáférhető gráf-megjelenítést, és SHALL tartsa tiszteletben a csökkentett mozgás preferenciát az animációknál.

#### Scenario: Csökkentett mozgás
- **WHEN** a felhasználó rendszerszinten csökkentett mozgást kért
- **THEN** a léptetés azonnali állapotváltással történik, hosszú animáció nélkül, miközben a tartalom teljesen használható marad
