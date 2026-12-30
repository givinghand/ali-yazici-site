---
title: "Der Kran fuhr, aber keine Palette kam. Wo anfangen?"
seo: "Eine Palette durch WMS, WCS und SPS verfolgen"
description: "Auftrag offen, Förderer leer, Regalbediengerät bereit: Verfolgen Sie eine Palette durch Auftrag, Fahrbefehl, Übergabe und Bestand."
answer: "Nehmen Sie eine einzige Palettennummer und verfolgen Sie die Datensätze der Reihe nach: Auftrag (WMS), Transportauftrag (WCS), Fahrbefehl und Sensorsignal (SPS), Übergabebestätigung und Bestandsbuchung. Der erste fehlende Datensatz zeigt, wo Sie suchen müssen. Im Beispiel hat das Gerät die Palette abgesetzt, aber der Sensor am Förderereinlauf hat die Übergabe nie gemeldet."
date: 2026-12-22
updated: 2026-12-26
tags: [AS/RS, WMS, WCS, SPS, Regalbediengerät, automatisches Lager, Inbetriebnahme]
---

Der Auftrag ist im WMS offen, der Förderer ist leer und das Regalbediengerät bereit. Welcher Datensatz fehlt, wenn man nur diese 3 Tatsachen kennt?

Zusammen beweisen sie nicht, ob die Palette das Regal verlassen hat. Sie zeigen nur, dass der Auftrag nicht abgeschlossen ist. Grenzen Sie die Suche auf eine Palettennummer ein und lesen Sie ihre Datensätze der Reihe nach. Palette, Uhrzeiten und Anlagenaufbau unten sind ein Beispiel.

<aside class="anlati" aria-label="Kurzes Beispiel">
<p>Steht in der App noch „wird vorbereitet“, während der Bote klingelt, hinkt der Bildschirm hinterher. Auch im Lager beschreiben Auftrag, Maschinenbefehl und Sensorereignis verschiedene Stufen.</p>
</aside>

## 3 Systeme, 3 Aufgaben

![Weg eines Palettendatensatzes zwischen WMS, WCS und SPS](/yazilar/saha/palet-izi-de.svg)

- **WMS (Lagerverwaltung):** weiß, welche Palette zu welchem Auftrag gehört und wo der Bestand steht.
- **WCS (Lagersteuerung):** zerlegt den Auftrag in Transportaufträge und reiht Regalbediengerät und Förderer.
- **SPS (Maschinensteuerung):** treibt den Motor an, liest den Sensor und meldet „fertig“ oder „Störung“.

Diese Aufteilung ist nicht in jedem Projekt gleich. In manchen Anlagen übernimmt die Software des Kranlieferanten einen Teil des WCS, in anderen schreibt das WMS die Aufträge direkt an das Gerät. Öffnen Sie die Telegrammliste Ihres Projekts, bevor Sie anhand dieses Schemas über Zuständigkeiten entscheiden.

<aside class="anlati" aria-label="Kurzes Beispiel">
<p>Im Restaurant nimmt die Kasse die Bestellung an, der Küchenchef verteilt, wer was wann macht, und die Hand des Kochs zündet den Herd. Im Lager sind das WMS, WCS und SPS.</p>
</aside>

## Eine Palette auf der Zeitachse

Die Datensätze der Palette P-000418 nebeneinander:

| Zeit | Erfasst von | Datensatz | Status |
|---|---|---|---|
| 09:14:02 | WMS | Auftrag eröffnet, Palette zugeteilt | Vorhanden |
| 09:14:05 | WMS → WCS | Auslagerauftrag 7731 gesendet | Vorhanden |
| 09:14:06 | WCS | Auftrag angenommen, Gasse 2 zugeteilt | Vorhanden |
| 09:14:09 | WCS → SPS | Befehl „holen und absetzen“ an das Gerät | Vorhanden |
| 09:15:02 | SPS | Spiel beendet, Palette am Übergabepunkt K2 | Vorhanden |
| 09:15:03 | SPS | Sensor B12 am Förderereinlauf hat die Palette erkannt | **Fehlt** |
| 09:15:33 | WCS | 30 Sekunden vorbei, keine Übergabebestätigung | Vorhanden |
| – | WMS | Bestand auf „im Versandbereich“ gebucht | **Fehlt** |

Die erste fehlende Zeile ist 09:15:03. Die WMS-Zeile fehlt auch, aber als Folge: Der Bestand wird erst gebucht, wenn die Übergabe bestätigt ist. Die Suche beginnt am Sensor B12.

## Worauf die erste Lücke deutet

| Erster fehlender Datensatz | Zuerst hier nachsehen | Fragen |
|---|---|---|
| Kein Auftrag im WCS | Verbindung WMS–WCS, abgewiesene Telegramme | Softwareteam |
| Kein Fahrbefehl | Ist die Gasse gesperrt? Steht ein Auftrag davor? | WCS-Verantwortliche |
| Spiel nicht beendet | Störcode; liegt die Palette noch auf den Gabeln? | Kranteam |
| Kein Übergabesignal | Sensor, Lage der Palette, läuft der Förderer? | Förderer und Steuerung |
| Nur die Bestandsbuchung fehlt | Rückmeldung WCS–WMS, doppelte Datensätze | Softwareteam |

Schließen Sie den Datensatz nicht von Hand, bevor Sie vor Ort nachgesehen haben. Die Palette steht vielleicht am Punkt K2; tippt jemand „versandt“ ins WMS, laufen Bestand und Wirklichkeit auseinander, und bei der nächsten Zählung taucht dieselbe Palette als Überbestand auf.

## Telegrammtabelle

Benennen Sie vor Testbeginn für jedes Telegramm einen Verantwortlichen. Bei einer Störung verkürzt diese Tabelle die Runde „bei uns ist alles in Ordnung“:

| Datensatz | Erzeugt von | Erwartet von | Zeitgrenze | Wer prüft danach? |
|---|---|---|---:|---|
| Auslagerauftrag | WMS | WCS | 10 s | WMS-Verantwortliche |
| Fahrbefehl | WCS | SPS | 5 s | WCS-Verantwortliche |
| Übergabesignal | SPS | WCS | 30 s | Steuerungsteam |
| Bestandsbestätigung | WCS | WMS | 10 s | WCS-Verantwortliche |

In einer WG-Küche ohne Spülplan ist jeder unschuldig, wenn das Becken voll ist.

Die Zeitgrenzen sind Beispiele; nehmen Sie Ihre aus der Schnittstellenliste. Tragen Sie die Firma hinter jeder Zeile auch in die [Matrix für Leistungsumfang und Zuständigkeiten](/de/glossary/interface-matrix) ein.

## Was zu notieren ist

- Paletten-, Auftrags- und Transportauftragsnummer zusammen,
- Zeit und System des ersten fehlenden Datensatzes,
- wo die Palette vor Ort gefunden wurde, mit Foto,
- die vorläufige Lösung und die dauerhafte Korrektur in getrennten Zeilen,
- läuft gerade ein Abnahmetest, der Code der Wartezeit im [Stillstandsprotokoll](/de/posts/asrs-test-downtime-record).

Sind Ihnen die Teile der Anlage neu, beginnen Sie mit [Was ist ein AS/RS?](/de/posts/what-is-asrs-automated-warehouse).

## Häufige Fragen

**Was, wenn die Systemuhren nicht übereinstimmen?**
Zuerst synchronisieren und die Abweichung notieren. Schon 2 Sekunden Unterschied zwischen 3 Systemen können die Reihenfolge der Ereignisse umkehren.

**Braucht bei derselben Störung jede Palette einen eigenen Eintrag?**
Ja, wenn auch einen kurzen. 3 an einem Sensor stehende Paletten haben dieselbe Ursache, aber die Zahl der Wiederholungen bestimmt, wie dringend die Behebung ist.

**Ändert sich die Reihenfolge in einem Lager ohne WCS?**
Ja. Setzen Sie in diese Zeile die Software, die Transportaufträge und Übergaben führt. Die Spur bleibt gleich: Auftrag, Transportauftrag, Bewegung, Übergabe, Bestand.
