---
title: "Modellmengen prüfen, bevor man danach abrechnet"
seo: "Aufmaß mit BIM und 5D-Kosten"
description: "Vergleichen Sie das Betonvolumen aus dem Modell mit Zeichnung und Aufmaßregel des Vertrags und verknüpfen Sie Positionscodes mit 5D-Kosten."
answer: "Modellmengen müssen meist angepasst werden, bevor sie in eine Abschlagsrechnung gehen. Die im Modell hinterlegte Aufmaßregel kann vom Vertrag abweichen; Kreuzungen von Balken und Decke, Öffnungsabzug und Verschnitt werden gesondert geprüft. Der Bauzeitenplan am Modell ergibt 4D, die Kosten ergeben 5D. Vergleichen Sie Modell- und Zeichnungsmengen zuerst an einem Geschoss; gehen Sie weiter, sobald der Unterschied erklärt ist."
date: 2026-09-25
updated: 2026-12-26
tags: [BIM, 5D, Aufmaß, Kosten, digitales Bauen]
---

BIM (Building Information Modelling) hält ein dreidimensionales Modell zusammen mit Mengen-, Material- und Ortsdaten. Mit dem Bauzeitenplan entsteht **4D**, mit den Kosten **5D**.

Bevor Sie nach Modellmengen abrechnen, prüfen Sie die Aufmaßregeln im Vertrag. Wo ein Balken auf eine Decke trifft, kann derselbe Beton 2-mal gemessen werden. Nehmen Sie zuerst ein Geschoss und vergleichen Sie das Modellvolumen mit der Zeichnung. Können Sie den Unterschied erklären, übertragen Sie die Rechnung auf die übrigen Geschosse. Denken Sie an den Hochzeitsgast, der auf der Liste der Braut und auf der des Bräutigams steht: Es kommt eine Person, bezahlt sind 2 Teller.

<aside class="anlati" aria-label="Kurzes Beispiel">
<p>Das Rezept nennt ein Kilo Tomaten; auf dem Markt rechnen Sie Druckstellen und Putzabfall mit ein. Das Betonvolumen im Modell ist wie das Rezept; Bestell- und Abrechnungsmenge klärt erst das Aufmaß.</p>
</aside>

## Aufmaß aus dem Modell

- **Schnell:** Mengen für Beton, Schalung, Wände und Ausbau kommen als eine Liste aus dem Modell.
- **Stimmig:** Kommt eine Revision, werden die Mengen neu berechnet; geänderte Mengen lassen sich vergleichen.
- **Sichtbar:** Woher eine Menge stammt, zeigt ein Klick im Modell; bei der Rechnungsprüfung muss niemand das Maß suchen.

## Stolperfallen

1. **Die Aufmaßregel kann abweichen.** Die Regel im Modell passt vielleicht nicht zum Vertrag. Kreuzungen, Öffnungsabzug und Verschnitt müssen gesondert behandelt werden. Diese Regeln erkläre ich im [Beitrag zum Aufmaß](/de/posts/quantity-takeoff-accuracy).
2. **Der Detaillierungsgrad reicht vielleicht nicht.** Im Entwurfsmodell fehlen oft Bewehrung, Anker oder kleine Details. Welche Position aus dem Modell und welche klassisch gemessen wird, gehört an den Anfang.
3. **Modellierfehler landen in den Mengen.** Überlappende Bauteile, falsche Materialien oder doppelt modellierte Wände ändern die Summe. Die Kollisionsprüfung gehört auch zur Mengenkontrolle.

Das Modell ist ein Praktikant, der alles tut und nie nachfragt. Zeichnen Sie etwas falsch, misst er es mit demselben Ernst.

## Eine Decke, 2 Revisionen

Die Beispieldecke misst 12,00 × 8,00 m. In Revision A ist sie 15 cm dick. In Revision B werden es 18 cm, und ein Schacht von 2,00 × 1,50 m kommt dazu. Der Schacht steht im Architekturmodell, ist im Tragwerksmodell aber nicht aus der Decke geschnitten.

<div data-gorsel="doseme"></div>

| Posten | A: Modell | A: von Hand | B: Modell | B: von Hand | Unterschied B |
|---|---:|---:|---:|---:|---:|
| Deckenfläche (m²) | 96,00 | 96,00 | 96,00 | 93,00 | +3,00 |
| Beton (m³) | 14,40 | 14,40 | 17,28 | 16,74 | +0,54 |
| Schalung unten (m²) | 96,00 | 96,00 | 96,00 | 93,00 | +3,00 |
| Randschalung Schacht (m²) | 0,00 | 0,00 | 0,00 | 1,26 | −1,26 |

In Revision A stimmen Modell und Handaufmaß überein; der Fehler zeigt sich erst in B. Der Beton liegt 3 % zu hoch, und die Randschalung fehlt ganz. Wiederholt sich das Geschoss 12-mal, sind es 6,48 m³ Beton Unterschied. Verglichen wird deshalb **Position für Position und bei jeder Revision**, nicht an der Summe. Für das Handaufmaß dient das [Aufmaßblatt](/sablonlar/quantity-take-off-sheet.xlsx), und das [Rohbauwerkzeug](/de/tools/structural-frame-cost) zeigt, ob die Verhältnisse von Beton und Schalung stimmen. In der Summe verstecken sich Fehler hintereinander: einer zu viel, einer zu wenig, und das Ergebnis wirkt unschuldig.

## Klassifikation

Um Modellbauteile mit der Positionsliste zu verbinden, braucht es eine gemeinsame **Klassifikation**. Trägt jedes Bauteil einen Positions- oder Kostencode, lässt sich die Modellmenge mit dem [Einheitspreis](/de/posts/how-to-do-unit-rate-analysis) der Position multiplizieren. Vergleichen Sie zuerst die Einheiten: Ist die Position je m² bepreist und das Modell rechnet in m³, ist das Ergebnis sinnlos.

## 4D und 5D

Sind Bauteile mit den Vorgängen im [Bauzeitenplan](/de/posts/construction-schedule-and-critical-path) verknüpft, lässt sich der Bauablauf simulieren. Kommen über dieselbe Verknüpfung Kosten dazu, liefert das Modell die geplanten Ausgaben je Monat, und die [S-Kurve](/de/posts/cash-flow-and-s-curve) ändert sich mit dem Modell.

## Womit anfangen?

- Messen Sie zuerst das Betonvolumen einer Decke auf 2 Wegen: aus dem Modell und aus der Zeichnung.
- Schreiben Sie den Grund des Unterschieds und den Modellstand auf das Aufmaßblatt.
- Halten Sie Modellier- und Klassifikationsregeln schriftlich fest.
- Richten Sie für die Dokumente eine gemeinsame Datenumgebung ein; den Ablauf beschreibt der [Beitrag zur Dokumentenlenkung](/de/posts/construction-document-control-and-revisions).

## Checkliste Aufmaß mit BIM

- Reicht der Detaillierungsgrad (LOD) für den Zweck (Angebot, Budget, Abrechnung)?
- Sind Bauteile in der richtigen Kategorie mit dem richtigen Code modelliert?
- Wurden die Modellmengen an die Aufmaßregel des Vertrags angepasst?
- Stehen Positionen, die im Modell fehlen (Gerüst, Verschnitt, Baubehelfe), auf einer eigenen Liste?
- Werden Mengen zwischen Revisionen verglichen?
- Wurde mindestens eine Position mit einem Handaufmaß überprüft?

## Häufige Fragen

**Was sind 4D und 5D BIM?**
Der Bauzeitenplan am 3D-Modell ergibt 4D (Zeit), die Kosten ergeben 5D. Wann jedes Bauteil gebaut wird und was es kostet, lässt sich dann im selben Modell verfolgen.

**Darf man nach Modellmengen abrechnen?**
Ja, wenn der Vertrag es erlaubt und das Modell den gebauten Zustand zeigt. Die Aufmaßregel im Vertrag kann aber von der Modellrechnung abweichen, Anpassung und Prüfung sind also nötig.

**Welche Software nutzt man für das Aufmaß mit BIM?**
Neben Modellierwerkzeugen wie Revit, Tekla und Archicad sind Navisworks, Solibri oder Kostensoftware üblich. Welches Werkzeug Sie auch wählen: Schreiben Sie zuerst Klassifikation und Modellierregeln auf.

**Womit fängt das technische Büro bei BIM an?**
Mit dem Betonvolumen einer einzigen Decke. Vergleichen Sie Modell und Zeichnung, machen Sie aus dem Unterschied eine Regel und nehmen Sie dann Geschosse und Blöcke dazu. Die Regeln des Handaufmaßes stehen unter [Genaues Aufmaß](/de/posts/quantity-takeoff-accuracy).

**[Aufmaßblatt herunterladen (.xlsx)](/sablonlar/quantity-take-off-sheet.xlsx)**: Tragen Sie die Modellmenge als erste und das Handaufmaß als zweite Messung ein; die Datei berechnet den Unterschied.
