---
title: "Ein Vorkostenmodell für automatische Lager in Silobauweise"
description: "Geschätzte Kosten eines automatischen Lagers mit 4 Gassen in 17 Positionen. Prüfen Sie die Annahmen des Modells und die nicht enthaltenen Arbeiten."
type: Makale
venue: "Arbeitspapier, AKY Technical Report Series"
series: "AKY-TR-2026-01"
version: "0.4"
date: 2026-12-18
updated: 2026-12-21
finding: "Im Beispiel mit 4 Gassen und 3.000 Tonnen Stahl entfallen 61 % der Kosten auf die Stahlkonstruktion. In diesem Fall reagierten die Kosten am stärksten auf die Zahl der Gassen und die Stahltonnage."
scope: "Kostenschätzung vor der Ausschreibung. Ohne Grundstück, Bodenplatte, Bürogebäude, Dach- und Wandverkleidung, Planung, Gewinn und MwSt."
next: "Version 0.5 folgt, sobald die Beiwerte mit den Istkosten von mindestens 3 fertigen Projekten verglichen sind."
changelog:
  - "0.4 · 21.12.2026 · Das Beispiel wurde in Version v11 des Rechners neu aufgebaut und beide Ergebnisse verglichen; Preisstand und Ausschlüsse festgelegt; Wortlaut zum Steuereinbehalt berichtigt. Am 22.12.2026 wurden Titel, Kurzfassung und Begriffe überarbeitet; Rechnung und Ergebnisse blieben gleich."
  - "0.3 · 18.12.2026 · Erste veröffentlichte Fassung."
authors: ["Ali K. Yazıcı"]
abstract: "Diese Arbeit beschreibt ein Vorkostenmodell für automatische Lagersysteme in Silobauweise (AS/RS) vor der Ausschreibung. Mit 3.000 Tonnen Stahl und 4 Gassen ergibt das Modell für 17 Positionen rund 10,3 Mio. €: 1.839 € je m² Grundfläche und 468 € je Palettenplatz; 61 % des Betrags entfallen auf die Stahlkonstruktion. Gewinn, MwSt. und die ausgeschlossenen Arbeiten sind nicht enthalten. Die weiter gefasste Rechnung v11 ergibt mit denselben Eingaben rund 11,88 Mio. €. Positionen in Lira werden mit dem Verbraucherpreisindex, dem türkischen Erzeugerpreisindex (Yİ-ÜFE) und dem Eurokurs der türkischen Zentralbank fortgeschrieben. In diesem Fall reagierten die Kosten am stärksten auf die Zahl der Gassen und die Stahltonnage: +12,8 % bei 6 statt 4 Gassen und +10,4 % bei 3.500 statt 3.000 t, jeweils bei sonst gleichen Eingaben. Der Vergleich mit Istkosten ist noch nicht abgeschlossen."
keywords: ["AS/RS", "automatisches Lager", "Silobauweise", "Kostenschätzung", "Vorkostenmodell", "Leistungsverzeichnis", "Regalbediengerät", "Preisfortschreibung"]
tags: [ASRS, Kosten, Lager]
lang: de
wip: true
draft: false
---

## Einleitung

Automatische Lagersysteme (AS/RS) können auf demselben Grundstück mehr Palettenplätze bieten als ein herkömmliches Lager. Eingesetzt werden sie in Logistik, Lebensmittelindustrie, Pharma und Handel. Bei großer Höhe ist das Regal oft zugleich das Tragwerk des Gebäudes, Dach- und Wandverkleidung sitzen direkt auf den Regalrahmen. In der Branche heißt das *Silobauweise* (engl. *rack-supported* oder *rack-clad*).

Am Anfang der Investitionsentscheidung haben Bauherr und Auftragnehmer meist nur eine Zielkapazität, eine grobe Anordnung und eine geschätzte Stahltonnage. Lieferantenangebote einzuholen dauert Wochen, für die Freigabe des Budgets braucht es aber eine begründbare Zahl, aufgeteilt nach Positionen. Diese Arbeit beschreibt ein Kostenmodell mit wenigen Eingaben, sichtbarer Aufteilung und einzeln nachvollziehbaren Beiwerten.

Das Modell ist die Methode der ersten Version des [Budgetrechners für automatische Lager](/de/tools/asrs-turnkey) auf der Website des Autors. Diese Arbeit hält Begründung, Annahmen und Grenzen der Methode fest. Seitdem wurde der Rechner von 17 auf über 100 Positionen aufgeteilt; den Unterschied der beiden Versionen für denselben Fall zeigt [Vergleich mit v11](#vergleich-mit-v11).

<aside class="anlati" aria-label="Kurzes Beispiel">
<p>Sie erneuern die Küche, doch Schreiner, Arbeitsplattenbauer und Installateur haben noch kein Angebot abgegeben. Trotzdem setzen Sie für jede Arbeit eine eigene Zeile an und bilden aus bekannten Maßen und aktuellen Preisspannen eine erste Summe.</p>
</aside>

## Umfang und Begriffe

**Kostenumfang.** Das Ergebnis sind die Investitionskosten für einen festgelegten Umfang. Das Modell enthält Fertigung und Montage der Regalstahlkonstruktion, Regalbediengeräte und Fördertechnik, Bodenschiene und elektrische Infrastruktur, Verankerung und Unterguss, Brandmeldung und Löschanlage, Software, Planung, Projektleitung, Transport und Inbetriebnahme. Grundstück, Bodenverbesserung, Bodenplatte und Bürogebäude sind nicht enthalten; im Beispiel sind auch Dach- und Wandverkleidung sowie Planung ausgeschaltet.

**Schätzklasse.** Es handelt sich um eine Kostenschätzung vor der Ausschreibung: Außer Zielkapazität, grober Anordnung und Stahltonnage liegt keine Projektdefinition vor. Die AACE-Empfehlung 18R-97 wurde für die Prozessindustrie geschrieben [1]; deshalb habe ich diesem Lagermodell keine ihrer Schätzklassen und Genauigkeitsspannen zugeordnet. Die eigene Fehlerspanne des Modells folgt, wenn es mit fertigen Projekten verglichen ist.

**Währung.** Automatisierungstechnik und Stahl werden auf dem europäischen Markt in Euro bepreist, daher ist der Euro die Basiswährung. Örtliche Lohn- und Dienstleistungen werden in türkischer Lira gerechnet und mit dem Kurs des Zeitraums umgerechnet.

## Methode

### Eingaben

Das Modell verwendet 3 Gruppen von Eingaben:

1. **Geometrie und Kapazität:** Zahl der Gassen *n*, Stahltonnage *T*, Länge und Breite der Grundfläche (*L*, *W*), Bauhöhe *H*, Zahl der Palettenplätze, Zahl der Regalstützen und Anker je Stütze, Länge der Bodenschiene.
2. **Technische Optionen:** Lagertyp, Grundrissform, Stahlgüte (S235–S460), Korrosionsschutz, Schraubengüte, Abstand der Erdbebenaussteifung, Typ des Regalbediengeräts, Fördertyp und Übergabedichte, Softwareumfang, Boden- und Vergusstyp, Brandschutz, Schichtmodell.
3. **Wirtschaftliche Eingaben:** VPI, Yİ-ÜFE und Eurokurs (aktuell oder als Annahme), Gewinnaufschlag, MwSt.- und Einbehaltssatz.

Fehlt eine Eingabe, kennzeichnet das Modell die Position mit „DATEN FEHLEN“, statt null einzusetzen. So kann eine fehlende Eingabe die Summe nicht unbemerkt senken.

### Kostengliederung

Die Gesamtkosten sind in 17 Positionen unter 4 Gruppen aufgeteilt (Tabelle 1). Der Einheitspreis jeder Position stammt aus einer Beiwerttabelle, die Menge wird aus den Eingaben abgeleitet. Jede Position trägt zudem eine *Datenquelle*: Lieferantenangebot, Istwert aus einem früheren Projekt, ungeprüfte Schätzung oder nicht eingetragen. Daraus ergibt sich der Anteil der Gesamtkosten, der auf geprüften Daten beruht.

<div class="tbl-cap">Tabelle 1. Aufbau des Leistungsverzeichnisses</div>

| Gruppe | Pos. | Beschreibung | Einheit |
|---|---|---|---|
| 1. Stahlkonstruktion | 1.01 | Stahlmaterial (Fertigung, Beschichtung, Schrauben) | t |
| | 1.02 | Lohn der Stahlmontage (Kolonnen, Krane, Verbrauchsmaterial) | Personentag |
| 2. Automation | 2.01 | Regalbediengerät (RBG) | St. |
| | 2.02 | Fördertechnik | m |
| | 2.03 | Bodenschiene und Stromschiene | m |
| | 2.04 | Elektrik, Schaltschränke und Verkabelung | Gasse |
| 3. Bau, Hülle, Brandschutz | 3.01–3.02 | Verbundanker (Material, Lohn) | St. |
| | 3.03–3.04 | Unterguss der Stützen (Material, Lohn) | Stütze |
| | 3.05 | Brandmeldung und Sprinkler (ESFR, im Regal) | m² |
| | 3.06 | Dach- und Wandverkleidung (Hülle am Regal) | m² |
| 4. Software, Leitung, Risiko | 4.01 | Software WMS / WCS / SPS | Gasse |
| | 4.02 | Planung und Tragwerksplanung | pauschal |
| | 4.03 | Projektleitung und Überwachung | Monat |
| | 4.04 | Transport, FAT/SAT und Inbetriebnahme | t |
| | 4.05 | Gemeinkosten, Versicherung und Risiko | pauschal |

### Einheitspreis des Stahlmaterials

Der Stahlpreis je Tonne ist der Grundpreis für S235 mal Gütefaktor, zuzüglich Beschichtungs- und Schraubenzuschlag:

<div class="eq"><span><i>c</i><sub>s</sub> = <i>p</i><sub>0</sub> · <i>k</i><sub>Güte</sub> + Δ<sub>Beschichtung</sub> + Δ<sub>Schrauben</sub></span><span class="eqn">(1)</span></div>

Dabei ist *p*<sub>0</sub> = 1.350 €/t. Der Gütefaktor beträgt 1,00 für S235, 1,09 für S355 und 1,16 für S420/S460. Der Beschichtungszuschlag beträgt 140 €/t für bandverzinkten und 340 €/t für feuerverzinkten Stahl; der Schraubenzuschlag 65 €/t für galvanisch verzinkte Schrauben der Güte 8.8. Regalbauteile werden nach EN 15512 [2] und in Erdbebenzonen nach EN 16681 [3] und FEM 10.2.08 [4] bemessen. Deshalb wirkt der Abstand der Erdbebenaussteifung auf Montagelohn und Tonnage, nicht auf den Stahlpreis.

### Montagelohn

Der Montagelohn wird in Personentagen (*N*) gerechnet: Stahltonnage mal Aufwandswert der Montage, mit einem Faktor für die Projektgröße:

<div class="eq"><span><i>β</i> = <i>k</i><sub>Typ</sub> · <i>k</i><sub>Form</sub> · ( 0,7 + 0,3 · <i>n</i> · <i>t</i><sub>0</sub> / <i>T</i> )</span><span class="eqn">(2)</span></div>

<div class="eq"><span><i>N</i> = <i>T</i> · <i>e</i> · <i>β</i></span><span class="eqn">(3)</span></div>

mit *e* = 3,15 Personentage/t und *t*<sub>0</sub> = 900 t je Gasse. Steigt die Tonnage je Gasse (große Projekte), sinkt *β* und damit der Aufwand je Tonne. Die Personentage werden auf 5 Teilkolonnen verteilt (Tabelle 2). Für jede Kolonne berechnet das Modell auch die Spitzenbesetzung, einen Faktor für Personalwechsel, Drehmomentwerkzeug und Hebebühnen; der Abstand der Erdbebenaussteifung wirkt nur auf Kolonne 2, die die Verbände zwischen den Modulen einbaut.

<div class="tbl-cap">Tabelle 2. Montagekolonnen und Anteile an den Personentagen</div>

| Nr. | Kolonne | Anteil |
|---|---|---|
| 1 | Vormontage und Anziehen der Module | 0,28 |
| 2 | Aussteifung zwischen Modulen (Erdbeben, Zugang) | 0,30 |
| 3 | Restverschraubung und Drehmoment | 0,20 |
| 4 | Einmessen und Vorbereiten der Stützen | 0,10 |
| 5 | Vormontage der Stützen | 0,12 |

Hinzu kommen Kranführer, Hilfskräfte für Vermessung und Stapler, die Miete von Turmdreh- oder Mobilkran und Handwerkzeug. Die Dauer ergibt sich aus den Personentagen geteilt durch eine übliche Monatskapazität von 1.440, mindestens aber 3 Monate. Je 2 Gassen wird ein Kran angenommen.

### Automation

Der Preis des Regalbediengeräts beginnt bei 380.000 € für ein einfachtiefes Palettengerät und wird mit dem Gerätetyp (doppelttief ×1,18, schnelles Zweimastgerät ×1,32) und dem Faktor des Lagertyps multipliziert. Das Modell nimmt ein Gerät je Gasse an. Spielzeiten und Berechnungsgrundlagen stehen in FEM 9.851 [5] und FEM 9.831 [6]; diese Version nimmt die Spielzeit nicht als Eingabe und geht davon aus, dass die Zahl der Gassen das Kapazitätsziel deckt. Der Preis der Fördertechnik beträgt 1.650 €/m als Basis, multipliziert mit Fördertyp und Übergabedichte.

### Fortschreibung mit Index und Kurs

Lohn- und Dienstleistungspreise in Lira werden vom Basismonat des Modells bis zum letzten veröffentlichten Monat fortgeschrieben. Für Lohnpositionen gilt der einfache Mittelwert aus VPI und Mindestlohnanstieg, für Positionen wie Unterkunft und Verbrauchsmaterial der türkische Erzeugerpreisindex (Yİ-ÜFE):

<div class="eq"><span><i>ε</i><sub>Arbeit</sub> = 0,5 · ( VPI<sub>t</sub> / VPI<sub>0</sub> ) + 0,5 · ( ML<sub>t</sub> / ML<sub>0</sub> )</span><span class="eqn">(4)</span></div>

Dabei ist ML der Mindestlohn, der Index 0 der Basismonat und *t* der letzte veröffentlichte Monat. Die fortgeschriebenen Lira-Beträge werden mit dem Euro-Verkaufskurs der türkischen Zentralbank umgerechnet; ist der aktuelle Kurs nicht verfügbar, gilt der letzte veröffentlichte. Die Preisgleitung nach Vertragsschluss regeln bei öffentlichen Bauaufträgen in der Türkei eigene Grundsätze [7]; das Modell wendet sie nicht an und bildet nur die Änderung bis zum Ausschreibungstermin ab.

### Gemeinkosten, Gewinn und Steuer

Auf die Summe der Positionen kommt ein Zuschlag von 5 % für Gemeinkosten, Versicherung (CAR/EAR) und Unvorhergesehenes. Den Gewinnaufschlag wählt der Nutzer. Die MwSt. wird auf die volle Bemessungsgrundlage gerechnet. Der Steuereinbehalt senkt weder diesen Betrag noch die Baukosten, er bestimmt nur, wer die Steuer abführt: Bei Bauleistungen mit 4/10 Einbehalt zahlt der Käufer 8 Punkte der 20 % MwSt. direkt an das Finanzamt, der Auftragnehmer erhält 12 Punkte. Diese Aufteilung gehört in Zahlungseingang und Liquidität, nicht in die Kostensumme.

## Beispielrechnung

Das Modell wurde mit dem Beispiel aus Tabelle 3 gerechnet. Der Fall ist angenommen und steht für kein bestimmtes Projekt. Die Preise gelten zum 18.12.2026: Indizes auf Basis (×1,00), Kurs 55,00 TL/€. Dach- und Wandverkleidung und das Planungspaket sind nicht enthalten, ebenso wenig Grundstück, Bodenverbesserung, Bodenplatte, Bürogebäude, Gewinn und MwSt.

<div class="tbl-cap">Tabelle 3. Eingaben des Beispiels</div>

| Eingabe | Wert |
|---|---|
| Lagertyp / Gassen | Paletten-AS/RS / 4 |
| Stahltonnage, Güte, Beschichtung | 3.000 t, S355, bandverzinkt |
| Grundfläche, Höhe | 140 m × 40 m, 32 m |
| Palettenplätze / Regalstützen | 22.000 / 1.400 (4 Anker je Stütze) |
| Fördertechnik / Bodenschiene | 350 m Palettenförderer / 560 m |
| Gerät / Software / Brandschutz | Einfachtief / WCS + ERP / Decke + im Regal |
| Schichten | 2 Schichten mit Sonntag und Überstunden |
| Preisstand / Kurs | 18.12.2026 / 55,00 TL/€ |
| Nicht enthalten | Dach und Wände, Planung, Bodenplatte, Grundstück, Bürogebäude, Gewinn, MwSt. |

Tabelle 4 fasst die Ergebnisse je Gruppe zusammen. Die Gesamtkosten ohne Gewinn und MwSt. betragen 10.298.226 € (rund 566,4 Mio. TL bei 55,00 TL/€). Die Montage braucht 10.017 Personentage in rund 7 Monaten.

<div class="tbl-cap">Tabelle 4. Ergebnisse des Beispiels (ohne Gewinn und MwSt.)</div>

| Gruppe | Betrag (€) | Anteil |
|---|---:|---:|
| 1. Stahlkonstruktion | 6.288.570 | 61,1 % |
| 2. Automation und Fördertechnik | 2.351.100 | 22,8 % |
| 3. Bau, Hülle und Brandschutz | 625.164 | 6,1 % |
| 4. Software, Leitung und Risiko | 1.033.392 | 10,0 % |
| **Summe** | **10.298.226** | **100 %** |
| Kosten je Grundfläche | 1.839 €/m² | |
| Kosten je Palettenplatz | 468 €/Palette | |

Der Anteil von 61 % für die Stahlkonstruktion zeigt, dass die Kosten in diesem Fall vor allem von der Tonnage abhängen. Mit Verkleidung und Planung würde dieser Anteil etwas sinken.

## Vergleich mit v11

Derselbe Fall wurde auch in Version v11 des Rechners gerechnet. Tonnage, Gassen, Grundfläche, Paletten, Stützen, Schiene, Fördertechnik und der Kurs von 55,00 TL/€ sind gleich; Hülle und Planung sind ausgeschaltet. Mit diesen Eingaben ergibt der Rechner 11.878.847 €, also 1.580.621 € (15,3 %) mehr als diese Arbeit.

<div class="tbl-cap">Tabelle 5. 2 Versionen, derselbe Fall (ohne Gewinn und MwSt.)</div>

| Kennzahl | Diese Arbeit (17 Positionen) | Rechner v11 (109 Positionen) |
|---|---:|---:|
| Gesamtkosten | 10.298.226 € | 11.878.847 € |
| Montagelohn | 10.017 Personentage | 10.017 Personentage |
| Montagedauer | rund 7 Monate | 10 Monate |
| Anteil Stahlmaterial und Montage | 61,1 % | 43,2 % |
| Finanzpositionen | 5 % Gemeinkosten und Risiko | 1.122.276 € (Versicherung, Bürgschaften, Finanzierung, Kursrisiko, Unvorhergesehenes) |
| Baustelleneinrichtung und laufende Baustellenkosten | in anderen Positionen | 1.007.983 € als eigene Positionen |

Der Unterschied kommt nicht aus Tonnage oder Leistung; die Personentage sind in beiden gleich. Der Rechner bepreist Gemeinkosten und Risiko, Baustelleneinrichtung, laufende Baustellenkosten und Prüfungen getrennt, wo diese Arbeit einen einzigen Prozentsatz verwendet. Zudem leitet er die Dauer aus der Zahl der Krane und ihrer Monatsleistung ab, was mehr Zeit ergibt. Aus demselben Grund sinkt der Stahlanteil auf 43 %: Der Stahl ist nicht billiger geworden, die Positionen daneben sind sichtbar geworden. Lira-Positionen im Rechner folgen den aktuellen Indizes, das Ergebnis ändert sich also mit der Zeit; der Wert hier ist vom 21.12.2026. Version v13 des Rechners (22.12.2026) baut die Positionen für Regalbediengerät und Gebäude mit den Preiskarten einer unabhängigen technischen Prüfung neu auf und koppelt Türen, Ladetore und Gerätefracht an die Projektgröße. Seit dem 24.12.2026 zählt sie Bodenplatte, Brandschutz, elektrische Infrastruktur und Gebäudehülle nicht mehr zum AS/RS-Umfang. Dieselben Eingaben (einfachtief, 14 Ebenen) ergaben daher am 24.12.2026 10.300.867 € (Kalibrierungssatz mit 30 m Traufhöhe); Tabelle 5 behält die Werte von v11. Mit diesen Eingaben warnt der Rechner auch, dass Kapazität und Tonnage nicht zur Geometrie passen. Das ist die zweite Einschränkung unten, in Zahlen.

## Sensitivitätsanalyse

Jede Eingabe wurde einzeln geändert und die Änderung der Gesamtkosten notiert (Tabelle 6), alle anderen Eingaben blieben auf den Werten des Beispiels. Verwendet wurde das Modell mit 17 Positionen.

<div class="tbl-cap">Tabelle 6. Sensitivität bei Änderung je einer Eingabe (Gesamtkosten, €)</div>

| Änderung | Summe (€) | Unterschied |
|---|---:|---:|
| Gassen 4 → 6 | 11.613.472 | +12,8 % |
| Stahltonnage 3.000 → 3.500 t | 11.374.057 | +10,4 % |
| Stahltonnage 3.000 → 2.500 t | 9.228.137 | −10,4 % |
| Beschichtung: feuerverzinkt | 10.928.226 | +6,1 % |
| VPI +25 % | 10.618.998 | +3,1 % |
| Gerät: doppelttief | 10.585.506 | +2,8 % |
| Erdbebenaussteifung in jeder Achse | 10.452.857 | +1,5 % |
| Kurs 55 → 50 TL/€ | 10.427.741 | +1,3 % |
| Schichten: nur Tagschicht | 10.159.139 | −1,3 % |
| Kurs 55 → 70 TL/€ | 10.020.692 | −2,7 % |
| Stahlgüte: S235 | 9.915.501 | −3,7 % |

In diesem Fall reagierten die Kosten am stärksten auf die Zahl der Gassen und die Stahltonnage. Die Gassen wurden von 4 auf 6 geändert, die Tonnage von 3.000 t auf 2.500 und 3.500 t, die übrigen Eingaben blieben jeweils auf den Werten aus Tabelle 3. Die Spannen sind verschieden, die Prozentwerte sind also keine direkte Rangfolge. Der Kurs wirkt umgekehrt: Die Eurosumme *sinkt*, wenn die Lira schwächer wird, weil örtliche Löhne und Leistungen mit Indizes fortgeschrieben werden, die langsamer steigen als der Kurs. Das gilt nur kurzfristig, solange die Indizes dem Kurs nachlaufen; in echten Projekten sollten Index und Kurs gemeinsam geprüft werden.

## Diskussion und Grenzen

Die wichtigste Einschränkung ist die Herkunft der Beiwerte. Jeder Wert der Beiwerttabelle ist derzeit als „ungeprüfte Schätzung“ gekennzeichnet, der Kostenanteil mit geprüften Daten beträgt im Beispiel also 0 %. Die Ergebnisse taugen deshalb zum Vergleichen und Durchspielen von Fällen, nicht direkt als Budgetzahl.

Zweitens verknüpft das Modell Kapazität und Geometrie nicht. Tonnage, Gassen- und Palettenzahl sind unabhängige Eingaben, hängen aber in Wirklichkeit über Regalhöhe, Palettenmaß und Lastklasse zusammen. Drittens folgt die Zahl der Regalbediengeräte nur aus der Gassenzahl; stündliche Durchsatzziele und Spielzeiten sind noch nicht berücksichtigt.

Schließlich liegen die Ebenheitstoleranzen des Bodens (EN 15620 [8]) und ihre Wirkung auf die Betonkosten außerhalb des Modells. In Silobauweise gehören sie in ein eigenes Baubudget.

## Nächste Schritte

Geplante Arbeiten für spätere Versionen:

1. Die Beiwerte an Istkosten von mindestens 3 fertigen Projekten abgleichen und den Anteil geprüfter Daten angeben.
2. Ein Teilmodell ergänzen, das die Tonnage aus Palettenmaß, Lastklasse und Höhe schätzt.
3. Die Zahl der Geräte aus dem stündlichen Durchsatz nach den Spielzeitregeln der FEM 9.851 ableiten.
4. Die Einzelschätzung durch eine Spanne aus einer Monte-Carlo-Simulation ersetzen.
5. Die Sensitivitätsanalyse mit der Positionsstruktur von v11 wiederholen.

## Quellen

1. AACE International. *Recommended Practice No. 18R-97: Cost Estimate Classification System — As Applied in Engineering, Procurement, and Construction for the Process Industries.* Morgantown, WV: AACE International.
2. CEN. *EN 15512: Steel static storage systems — Adjustable pallet racking systems — Principles for structural design.* Brussels: European Committee for Standardization.
3. CEN. *EN 16681: Steel static storage systems — Adjustable pallet racking systems — Principles for seismic design.* Brussels: European Committee for Standardization.
4. FEM. *FEM 10.2.08: Recommendations for the design of static steel pallet racking in seismic conditions.* Brussels: Fédération Européenne de la Manutention.
5. FEM. *FEM 9.851: Performance data of S/R machines — Cycle times.* Brussels: Fédération Européenne de la Manutention.
6. FEM. *FEM 9.831: Calculation principles of storage and retrieval machines.* Brussels: Fédération Européenne de la Manutention.
7. Ministerrat der Republik Türkei. *Yapım İşleri Fiyat Farkı Esasları* (Grundsätze der Preisgleitung bei Bauarbeiten). Amtsblatt, 2013.
8. CEN. *EN 15620: Steel static storage systems — Adjustable pallet racking — Tolerances, deformations and clearances.* Brussels: European Committee for Standardization.
