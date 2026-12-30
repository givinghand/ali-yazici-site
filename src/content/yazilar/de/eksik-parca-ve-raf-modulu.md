---
title: "Welche Regalmodule stoppt ein fehlendes Verbindungsstück?"
seo: "Fehlende Teile nach Regalmodul verfolgen"
description: "Gleichen Sie die Lieferliste mit der Zählung auf der Baustelle und dem Modulcode ab. So finden Sie heraus, welche Module 8 fehlende, beschädigte und falsch codierte Teile wirklich stoppen."
answer: "Die Gesamtzahl der fehlenden Teile sagt es nicht; die Teile müssen den Modulcodes zugeordnet werden. Ziehen Sie für jedes Modul die brauchbaren Teile vom Bedarf ab. Im Beispiel verteilen sich 8 offene Teile auf 3 Module: 3 in M-08, 2 in M-09 und 3 in M-10. M-07 ist vollständig, dort geht die Montage weiter."
date: 2026-12-22
updated: 2026-12-26
tags: [Regalmontage, Lieferung, fehlende Teile, automatisches Lager, Montagefolge, Baustellenprotokoll]
---

Dem Lkw fehlen offenbar 8 Teile. Was das bedeutet, lässt sich erst sagen, wenn wir wissen, zu welchen Modulen sie gehören.

„Es fehlen 8 Teile“ sagt dem Polier nicht, an welche Achse er gehen soll. Er braucht eine Liste, die Modul für Modul zeigt, was vollständig ist. Die Lieferliste unten ist ein Beispiel; weder Codes noch Mengen stammen aus einem echten Projekt. Denken Sie an den Möbelaufbau mit einer fehlenden Schraube. Wichtiger als die Zahl der Schrauben in der Tüte ist, welche Tür nun nicht hängt.

<aside class="anlati" aria-label="Kurzes Beispiel">
<p>Beim Aufbau des neuen Schranks fehlt ein Scharnier: Die anderen hundert Teile sind da, doch die Tür hält nicht. So kann auch ein billiges fehlendes Verbindungsteil die Abnahme eines ganzen Regalfelds stoppen.</p>
</aside>

## 3 Arten von Fehlmengen

Nicht jedes offene Teil wurde beim Verladen vergessen:

- **Fehlend:** steht auf der Lieferliste, ist aber nicht auf der Baustelle. Fragen Sie den Lieferanten oder die Spedition.
- **Beschädigt:** angekommen, aber nicht einbaubar. Fotografieren Sie das Teil; ob es repariert werden kann, entscheidet eine befugte Person.
- **Falsch codiert:** angekommen, gehört aber zu einem anderen Modul oder Planstand. Das richtige Teil liegt oft in einem anderen Bündel.

Jede Art hat einen anderen Zuständigen und eine andere Wartezeit. Landet alles in der Spalte „fehlend“, warten Sie am Ende auf die Neufertigung von 2 Teilen, die nur falsch beschriftet sind. Nie verschickt, kaputt angekommen oder beim Nachbarn abgegeben: Das Paket fehlt in allen 3 Fällen, aber Sie rufen jedes Mal jemand anderen an.

## Lieferliste und Zählung

Jedes der 4 Module braucht 40 Verbindungsbleche vom Typ BL-12. Die Kisten werden bei der Lieferung geöffnet und gezählt:

| Modul | Lieferliste | Gezählt | Beschädigt | Falscher Code | Brauchbar |
|---|---:|---:|---:|---:|---:|
| M-07 | 40 | 40 | 0 | 0 | 40 |
| M-08 | 40 | 38 | 1 | 0 | 37 |
| M-09 | 40 | 40 | 0 | 2 | 38 |
| M-10 | 40 | 37 | 0 | 0 | 37 |
| **Summe** | **160** | **155** | **1** | **2** | **152** |

Brauchbar = gezählt − beschädigt − falscher Code. Gegenüber der Lieferliste fehlen 160 − 155 = 5 Teile. Für die Montage sind 160 − 152 = **8 Teile** offen. Der Lieferant bekommt die Zahl 5, der Bauzeitenplan die 8.

## Offenes Material je Modul

| Modul | Bedarf | Brauchbar | Offen | Ursache | Status |
|---|---:|---:|---:|---|---|
| M-07 | 40 | 40 | 0 | – | Montagebereit |
| M-08 | 40 | 37 | 3 | 2 fehlend, 1 beschädigt | Gestoppt |
| M-09 | 40 | 38 | 2 | 2 falsch codiert | Codes werden geprüft |
| M-10 | 40 | 37 | 3 | 3 fehlend | Gestoppt |

Die 8 Teile betreffen 3 Module; das vierte wartet nicht. Der Montagetrupp beginnt mit M-07. Tauchen die 2 Bleche für M-09 inzwischen auf, ist dieses Modul ohne Neufertigung frei.

## Darf man Teile verschieben?

Es scheint möglich, 3 der 37 Bleche aus M-10 an M-08 zu geben. M-08 wäre vollständig, und in M-10 stiege die Fehlmenge von 3 auf 6. Die Summe bleibt gleich, nur der Ort ändert sich. Prüfen Sie vor der Entscheidung:

1. Sind Teilecode und Planstand in beiden Modulen gleich?
2. Erlaubt die freigegebene Montagefolge, dass M-08 zuerst fertig wird?
3. Ist die neue Lieferung auf der Baustelle, bevor M-10 an der Reihe ist?
4. Wurde das Verschieben mit Datum und Namen der freigebenden Person notiert?

Lautet eine der 4 Antworten nein, lassen Sie die Teile, wo sie sind. Eine nicht notierte Umlagerung kommt 2 Wochen später zurück: 6 fehlende Bleche in M-10, die niemand erklären kann. Es ist wie mit einer zu kurzen Decke: Zieht man sie über die Schultern, schauen die Füße heraus.

## Kann die Montage weitergehen?

Ob man mit einem fehlenden Blech eine Ebene höher gehen darf, entscheidet nicht der Polier. Statik und freigegebener Montageplan legen fest, ob die Verbindung im Bauzustand Last trägt. Ohne schriftliche Freigabe halten Sie das Modul auf dieser Ebene an, schicken den Trupp zu einem montagebereiten Modul und erfassen die Wartezeit [in Arbeitsstunden](/de/posts/crane-waiting-time-and-crew).

## Was die Aufzeichnung braucht

| Feld | Beispiel |
|---|---|
| Lieferschein und Kistennr. | SVK-031, Kiste 4 |
| Teilecode und Planstand | BL-12, Rev. C |
| Modul | M-08 |
| Offene Menge und Ursache | 3; 2 fehlend, 1 beschädigt |
| Foto | Beschädigtes Teil und Kistenetikett |
| Meldung an den Lieferanten | Datum, Schreiben Nr., erwartete Lieferung |
| Betroffene Arbeit | M-08, Verbindungen der Ebene 3 |
| Abschluss | Erhaltene Menge, Einbaudatum, geprüft von |

Tragen Sie das erwartete Lieferdatum in die Hindernisspalte der [3-Wochen-Vorschau](/de/templates/three-week-look-ahead) ein. Wie Sie jedes Produkt vom Werk bis zur Montage verfolgen, zeigt der Beitrag zum [Bestand auf der Baustelle](/de/posts/construction-site-inventory-tracking). Die Regalarten finden Sie unter [Lagerregalsysteme](/de/posts/warehouse-racking-system-types).

## Häufige Fragen

**Wann sollte gezählt werden?**
Kisten beim Abladen des Lkw, Teile noch am selben Tag. Wird der Lieferschein ohne den Vermerk „ungezählt angenommen“ unterschrieben, lässt sich eine Fehlmenge später schwer beweisen.

**Muss jedes Teil gezählt werden?**
Teile, die ein Modul stoppen können, ja: Verbindungsbleche, Sonderschrauben, Anker. Bei lose gelieferten Standardschrauben reichen meist Kistenzahl und Stichproben.

**Kann ein fehlendes Teil auf der Baustelle gefertigt werden?**
Nur mit schriftlicher Zustimmung von Planer und Hersteller. Ein Blech ohne Werkstoffzeugnis oder bekannte Beschichtung schließt die Lücke, öffnet aber einen neuen Punkt bei der Abnahme.
