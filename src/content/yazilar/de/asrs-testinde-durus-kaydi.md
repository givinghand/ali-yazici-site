---
title: "Wem gehört ein 15-Minuten-Stillstand im AS/RS-Test?"
seo: "Stillstände im AS/RS-Test erfassen und Verfügbarkeit berechnen"
description: "Trennen Sie im einstündigen Abnahmetest eine RBG-Störung vom Warten auf Paletten und sehen Sie, warum dieselben Stillstände nach einer Regel 90 % und nach der anderen 75 % ergeben."
answer: "Die Antwort steht in der Vertragsklausel, die die Testgrenze festlegt. Gehört nur das Regalbediengerät dazu, ist das Warten auf Paletten am Einlauf extern und wird von der Messzeit abgezogen; gehört das ganze Lager dazu, zählt dieselbe Wartezeit als Stillstand der Anlage. Einigen Sie sich für jeden Stillstand auf Beginn, Ende, Ursache und Zuständigkeit, bevor jemand einen Prozentsatz ausrechnet."
date: 2026-12-22
updated: 2026-12-26
category: Kalite
tags: [AS/RS, Abnahmetest, Verfügbarkeit, automatisches Lager, Regalbediengerät, Protokoll]
---

Im einstündigen Probelauf stand das RBG 5 Minuten. Außerdem wartete es 10 Minuten auf eine Palette am Einlauf. Welche Zahl kommt in den Testbericht?

Schreiben Sie 2 Dinge auf, bevor Sie einen Prozentsatz berechnen: wo der Test beginnt und endet und wem jeder Stillstand gehört. Die Zeiten und Quoten unten sind Beispiele und stammen aus keiner bestimmten Anlage.

## Die Testgrenze

Dieselben 10 Minuten werden zu externer Wartezeit oder zu Anlagenstillstand, je nachdem, wo Sie die Grenze ziehen. Kommt das Essen zu spät, ist dann der Koch schuld oder der Kellner? Bewerten Sie den Koch, zählt der Service nicht; bewerten Sie das Restaurant, saß der Gast trotzdem hungrig da.

![Messgrenze im AS/RS-Test: nur das Regalbediengerät oder das ganze Lager](/yazilar/saha/test-siniri-de.svg)

- **Nur das Regalbediengerät:** Die Grenze beginnt am Übergabepunkt in die Gasse und endet am Übergabepunkt aus der Gasse. Zeit, die verloren geht, weil keine Palette kam, ist keine Störung des RBG.
- **Das ganze Lager:** Fördertechnik, Konturenkontrolle, Lagersoftware und RBG werden zusammen gemessen. Liegt die Wartezeit innerhalb dieser Grenze, ist sie Stillstand.

## Das Stillstandsprotokoll

Der Test läuft von 10:00 bis 11:00 Uhr. Bediener, Fördertechnik-Team und Softwareingenieur führen je ein eigenes Protokoll:

| Code | Beginn–Ende | Dauer | Was ist passiert | Erfasst von |
|---|---|---:|---|---|
| D1 | 10:05–10:10 | 5 min | Fehler der Gabelposition, RBG stand | Bediener |
| D2 | 10:20–10:30 | 10 min | Keine Palette am Einlauf, RBG bereit und wartend | Bediener |
| D3 | 10:22–10:26 | 4 min | Kein neuer Auftrag erhalten | Software |

Wer die 3 Zeilen addiert, kommt auf 19 Minuten. D3 liegt aber innerhalb von D2: Weil keine Palette kam, hatte die Software keinen Auftrag zu vergeben. Dieselben Minuten zählen nicht 2-mal, der Stillstand beträgt also insgesamt **15 Minuten**. Lassen Sie die Zeile D3 stehen und vermerken Sie daneben: „überschneidet sich mit D2, nicht addiert“. Klingeln Telefon und Haustür gleichzeitig, haben Sie nicht 2-mal 5 Minuten verloren, sondern einmal.

## Ein Protokoll, 2 Ergebnisse

| | Regel A: nur Regalbediengerät | Regel B: ganzes Lager |
|---|---|---|
| Beobachtungszeit | 60 min | 60 min |
| Ausgenommene externe Wartezeit | 10 min (D2) | Keine |
| Zeit im Nenner | 50 min | 60 min |
| Gezählter Stillstand | 5 min (D1) | 15 min (D1 + D2) |
| Laufzeit | 45 min | 45 min |
| **Verfügbarkeit** | **45 ÷ 50 = 90 %** | **45 ÷ 60 = 75 %** |

Beide Ergebnisse sind richtig gerechnet, beantworten aber verschiedene Fragen. Steht im Bericht nur „90 %“, weiß nach 6 Monaten niemand mehr, welche Grenze galt.

## Den Nenner prüfen

Der häufigste Fehler nimmt den Zähler aus der einen und den Nenner aus der anderen Regel. Wer nur D1 abzieht und durch 60 Minuten teilt, erhält (60 − 5) ÷ 60 = 91,7 %. Diese Zahl passt zu keiner Regel: Das Warten auf die Palette wurde weder als Stillstand gezählt noch aus der Zeit herausgenommen. Das ist, als würde man einen Schüler als abwesend führen und ihm trotzdem eine Null in den Schnitt rechnen. Eines von beiden geht, nicht beides.

Prüfen Sie so: **Laufzeit + gezählter Stillstand + ausgenommene Zeit = Beobachtungszeit.** Regel A ergibt 45 + 5 + 10 = 60, Regel B 45 + 15 + 0 = 60. Stimmt die Summe nicht, hören Sie vor dem Prozentsatz auf.

## Wer unterschreibt die Zeiten?

Lassen Sie nach dem Test zuerst die Zeiten und erst danach die Quote unterschreiben:

1. Legen Sie die Rohprotokolle (RBG, Software, handschriftliche Notizen) auf derselben Uhrzeit nebeneinander.
2. Markieren Sie überlappende Zeilen und fassen Sie sie zu einer Dauer zusammen.
3. Lassen Sie die Vertreter beider Seiten Ursache und Zuständigkeit jedes Stillstands bestätigen. Eine strittige Zeile bleibt als „strittig“ markiert.
4. Ist eine Zeile strittig, rechnen Sie die Quote auf beide Arten und nehmen beide in den Bericht auf.
5. Nennen Sie die Vertragsklausel mit Testdauer, Zahl der Proben und Zielquote.

Wer sich vor dem Spiel nicht einigt, wer die Zeit nimmt, wird sich danach auch über das Ergebnis streiten.

Ein einstündiger Probelauf prüft das Protokoll selbst. Für die Abnahmequote gilt die Dauer aus dem Vertrag oder dem gewählten Verfahren. Wie sich FEM 9.222 und VDI 4486 unterscheiden, steht im Beitrag über [AS/RS-Normen](/de/posts/asrs-standards-guide-fem-en-vdi). Warum die Palette zu spät kam, ist eine eigene Aufgabe; siehe das [Beispiel zur Palettenspur](/de/posts/wms-wcs-plc-pallet-trace).

## Häufige Fragen

**Zählt geplante Wartung als Stillstand?**
Das hängt vom Vertrag ab. Die meisten Verfahren lassen geplante Wartung außerhalb der Beobachtungszeit; notieren Sie die Stunden trotzdem, falls es später Streit gibt.

**Was schreibt man, wenn die Ursache im Moment unbekannt ist?**
Schreiben Sie „Ursache wird untersucht“ und den Fehlercode der Maschine dazu. Tragen Sie keine Vermutung ein; schließen Sie die Zeile, bevor der Testbericht unterschrieben wird.

**Ist Verfügbarkeit dasselbe wie Durchsatz?**
Nein. Die Verfügbarkeit misst, wie lange die Anlage arbeitsbereit ist, der Durchsatz, wie viele Paletten sie pro Stunde bewegt. Ein RBG kann ohne einen einzigen Stillstand laufen und das Palettenziel trotzdem verfehlen.

## Quellen

- [FEM 9.222 (englischer Text)](https://www.fem-eur.com/wp-content/uploads/2016/03/FEM-9_222_Englisch.pdf)
- [VDI 4486: Zuverlässigkeit in der Intralogistik](https://www.vdi.de/mitgliedschaft/vdi-richtlinien/details/vdi-4486-zuverlaessigkeit-in-der-intralogistik-leistungsverfuegbarkeit)
