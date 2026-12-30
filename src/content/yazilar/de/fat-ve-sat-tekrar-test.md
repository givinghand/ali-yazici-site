---
title: "Muss ein im Werk bestandener Punkt vor Ort neu geprüft werden?"
seo: "FAT und SAT: Welche Prüfungen sind zu wiederholen?"
description: "Entscheiden Sie anhand von Seriennummer, Softwarestand, Last und Schnittstelle, wann ein Ergebnis aus der Werksabnahme vor Ort noch gilt."
answer: "Ein Punkt, der die Werksabnahme (FAT) bestanden hat, bleibt geschlossen, solange die geprüfte Bedingung vor Ort unverändert ist. Haben sich Seriennummer, Softwarestand, Last oder Schnittstelle geändert, wird bei der Abnahme vor Ort (SAT) nur der betroffene Teil neu geprüft. Punkte, die im Werk nicht prüfbar waren, stehen von Anfang an auf der SAT-Liste."
date: 2026-12-22
updated: 2026-12-26
tags: [AS/RS, FAT, SAT, Abnahmeprüfung, automatisches Lager, Regalbediengerät, Softwarestand]
---

Eine Konturenkontrolle hat im Werk bestanden. Dann wurde vor Ort der Zuförderer ausgetauscht. Welcher Teil der Prüfung gilt noch?

Nicht alles, aber auch nicht nichts. Gehen Sie Zeile für Zeile vor: Was wurde im Werk geprüft, was hat sich vor Ort geändert? Geräte, Softwarestände und Maße unten sind ein Beispiel. Sie haben das Auto beim Händler Probe gefahren und danach die Reifen gewechselt. Den Motor müssen Sie nicht neu testen, die Bremse schon.

<aside class="anlati" aria-label="Kurzes Beispiel">
<p>Die Kaffeemaschine, die im Laden lief, passt zu Hause vielleicht nicht an die Steckdose. Auch im Werk abgenommene Lagertechnik arbeitet auf der Baustelle erstmals mit Software, Sensoren und Fördertechnik zusammen.</p>
</aside>

## Was FAT und SAT messen

| | Werksabnahme (FAT) | Abnahme vor Ort (SAT) |
|---|---|---|
| Ort | Werk des Herstellers | Baustelle, nach der Montage |
| Geprüft wird | Das Gerät selbst, Grundfunktionen | Gerät, Schnittstelle vor Ort und andere Systeme zusammen |
| Last | Prüflast oder Simulation | Die vor Ort tatsächlich genutzten Paletten |
| Software | Der Stand dieses Tages | Der vor Ort installierte Stand |
| Ergebnis | Freigabe zum Versand | Nachweis für die Abnahmeakte |

Ein FAT-Protokoll verkürzt den SAT, ersetzt ihn aber nicht. Dafür muss darin stehen, was unter welchen Bedingungen geprüft wurde. Ein Formular, auf dem nur „bestanden“ steht, hilft vor Ort nicht.

## 4 Fragen zur Änderung

Fragen Sie vor Ort zu jedem im Werk geschlossenen Punkt:

1. **Gleiche Seriennummer?** Ist es das geprüfte Gerät, und wurde ein Teil getauscht?
2. **Gleicher Softwarestand?** Prüfen Sie neben der Hauptversion auch die Parameterdatei.
3. **Gleiche Last?** Stimmen Palettentyp, Ladehöhe und Gewicht mit der Werksprüfung überein?
4. **Gleiche Schnittstelle?** Hat sich das Gerät davor oder dahinter, die Höhe, die Geschwindigkeit oder die Signalliste geändert?

Lauten alle 4 Antworten „gleich“, bleibt der Punkt geschlossen. Lautet eine „geändert“, schreiben Sie auf, welche Messung davon betroffen ist. Ändert sich eine Zutat, erfinden Sie nicht das ganze Rezept neu. Sie probieren dort, wo sie hineinkam.

## Beispiel: Konturenkontrolle

Das Kontrolltor wurde im Werk mit einer Palette 1.200 × 800 mm und 1.800 mm Ladehöhe geprüft. Vor Ort wurde der Zuförderer durch ein schnelleres Modell ersetzt und die Torsoftware aktualisiert.

| Anforderung | Nachweis aus dem FAT | Unterschied vor Ort | Ergebnis im SAT |
|---|---|---|---|
| Lasten über 1.800 mm abweisen | 20 von 20 richtig, Version 2.3 | Version 2.4, gleiche Höheneinstellung | Mit 5 Versuchen bestätigt, bestanden |
| Lasten mit 30 mm Überstand abweisen | 20 von 20 richtig bei 0,30 m/s | Förderer mit 0,45 m/s | **20 Versuche wiederholt**, 2 Fehler; nach Anpassung der Geschwindigkeit bestanden |
| Abgewiesene Paletten auf eigene Bahn leiten | Simuliert | Echte Ausschleusbahn erstmals angeschlossen | Erstmals vor Ort geprüft, bestanden |
| Barcode lesen | 100 von 100 Etiketten gelesen | Gleiche Etiketten und gleicher Leser | Nicht wiederholt, FAT-Protokoll gilt |
| Torrahmen nach Zeichnungsmaß | Maßprotokoll, Seriennr. BK-07 | Gleiche Seriennummer, kein Transportschaden | Sichtprüfung, FAT-Protokoll gilt |

Von 5 Punkten an einem Tor galten 2 wie geprüft, einer wurde verkürzt wiederholt, einer vollständig, und einer wurde vor Ort zum ersten Mal erprobt. „Die Konturenkontrolle wurde wiederholt“ verwischt diesen Unterschied.

## Entscheidung über die Wiederholung

| Lage | Entscheidung |
|---|---|
| Gleiche Bedingung, ausführlicher Nachweis | FAT-Protokoll gilt, Sichtprüfung im SAT |
| Bedingung geändert, begrenzte Wirkung | Nur die betroffene Messung, weniger Versuche |
| Bedingung geändert, wirkt direkt auf das Ergebnis | Vollständige Wiederholung mit der Versuchszahl aus dem Werk |
| Im Werk nicht geprüft oder simuliert | Erste Prüfung im SAT, mit echter Anlage |
| FAT-Protokoll nennt die Bedingung nicht | Gilt als kein Nachweis, Prüfung wird wiederholt |

Entscheiden Sie nicht allein über weniger Versuche. Schreiben Sie den Grund auf und lassen Sie ihn vom Hersteller und vom Vertreter des Auftraggebers freigeben; nennt der Vertrag eine Zahl, gilt diese.

## Was in die SAT-Akte gehört

- der FAT-Bericht mit Seriennummer und Softwarestand,
- eine Liste der nach dem Versand geänderten Teile und Einstellungen,
- die 4-spaltige Tabelle oben, eine Zeile je Anforderung,
- die Rohergebnisse der wiederholten Prüfungen, auch die Fehlversuche,
- offene Punkte mit ihren Nummern in der [Mängelliste](/de/templates/snag-list).

Diese Akte gehört zu den Nachweisen für die vorläufige Abnahme. Kommission, Bescheinigung und Schlussrechnung behandelt der Beitrag [Schlussrechnung und Abnahme](/de/posts/final-account-and-acceptance). Wie man Wartezeit während einer Prüfung erfasst, zeigt das Beispiel [Stillstandsprotokoll](/de/posts/asrs-test-downtime-record).

## Häufige Fragen

**Müssen nach einem Softwareupdate alle Prüfungen wiederholt werden?**
Nein. Sehen Sie in den Versionshinweisen nach, welche Funktionen sich geändert haben, und wiederholen Sie die Prüfungen, die sie nutzen. Fehlen die Hinweise, fordern Sie sie beim Hersteller an; bei einem Stand mit unbekannten Änderungen lässt sich der Umfang nicht eingrenzen.

**Reicht ein SAT, wenn kein FAT gemacht wurde?**
Das kann reichen, dauert aber länger, und Mängel werden vor Ort behoben. Ein Teil, das im Werk an einem Tag getauscht ist, kann zur Wartezeit auf eine Lieferung werden. Planen Sie diese Zeit im SAT ein.

**Wer schließt einen Punkt, der vor Ort nicht bestanden hat?**
Die ausführende Firma meldet ihn als „behoben“; die befugte Person, die bei der Wiederholung dabei war, zeichnet ihn ab. Halten Sie beide Schritte in der Liste getrennt.
