---
title: "Wie richtet man eine Bestandsverfolgung auf der Baustelle ein?"
seo: "Bestandsverfolgung auf der Baustelle: Stahlbau und AS/RS"
description: "Gesamtmenge, gelieferte und an den Nachunternehmer ausgegebene Menge in einer Codeliste, mit Prüfungen, Vertragsklauseln und Lieferterminen."
answer: "Zu jedem Produktcode werden 3 Mengen verfolgt: die Gesamtmenge, die auf der Baustelle angekommene und die an die Stahlmontage ausgegebene. Die Differenzen zeigen, ob das Material im Werk, im Lager oder beim Nachunternehmer ist. Der Bestandsverantwortliche des Nachunternehmers berichtet dem Hauptunternehmer täglich, eine gemeinsame Zählung prüft die Aufzeichnung wöchentlich. Der nächste Liefertermin ergibt sich daraus, wie viele Tage das Material vor Ort reicht."
date: 2026-12-24
updated: 2026-12-26
tags: [Bestand, Materialverfolgung, Lieferungen, Nachunternehmer, Stahlmontage, Automatiklager]
---

Auf der Baustelle liegen 11.400 Träger, und die Kolonne steht trotzdem. Sie wartet nicht auf einen Träger, sondern auf eine Erdbebenstrebe.

Zum Stahlbau gehören viele Produkte: 15 Schraubentypen, Muttern, Träger, Stützen, Erdbebenstützen, Streben, Sigma-Profile. Die Gesamttonnage sagt nicht, welches zuerst ausgeht. Das folgende System verfolgt jedes Produkt nach Code, vom Werk bis zum Einbauort. Codes und Mengen im Beispiel sind angenommen.

<aside class="anlati" aria-label="Kurzes Beispiel">
<p>Notieren Sie nicht, dass der Nachbar Ihren einzigen Bohrer hat, suchen Sie am nächsten Tag das ganze Haus ab. Auf der Baustelle wandert gemeinsames Gerät durch weit mehr Hände.</p>
</aside>

## 3 Mengen

Führen Sie zu jedem Produktcode 3 Mengen:

1. **Gesamtmenge:** Wie viele Stück braucht die freigegebene Planung?
2. **Auf der Baustelle angekommen:** Wie viele sind da, gezählt und als einwandfrei angenommen?
3. **An den Nachunternehmer ausgegeben:** Wie viele davon gingen gegen Unterschrift an die Stahlmontage? Rückgaben werden abgezogen.

Eine vierte Zahl kommt aus dem Fortschrittsbericht: **die montierte Menge.** Die Differenzen zeigen, wo das Material ist.

![4 Mengen, die 3 Prüfungen dazwischen und wo das Material ist](/yazilar/saha/envanter-akisi-de.svg)

| Differenz | Was zeigt sie? | Wen fragt man? |
|---|---|---|
| Gesamt − angekommen | Im Werk oder unterwegs | Hersteller |
| Angekommen − ausgegeben | Sollte im Lager des Hauptunternehmers sein | Lagerist |
| Ausgegeben − montiert | Sollte beim Nachunternehmer sein | Dessen Bestandsverantwortlicher |

## Beispiel: 310 Module

Ein AS/RS-Lager braucht 310 Regalmodule. Bei 120 Modulen ist die Stahlmontage fertig. Schrauben und Muttern enthalten 3 % Reserve.

| Code | Produkt | Gesamt | Angekommen | Ausgegeben | Montiert |
|---|---|---:|---:|---:|---:|
| AY-01 | Stütze | 1.240 | 880 | 640 | 480 |
| KR-27 | Palettenträger | 18.600 | 11.400 | 8.700 | 7.200 |
| DK-01 | Erdbebenstütze | 310 | 200 | 160 | 120 |
| DC-01 | Erdbebenstrebe | 1.550 | 780 | 690 | 600 |
| SG-20 | Sigma-Profil | 2.480 | 1.520 | 1.200 | 960 |
| CV-16 | Schraube M16 | 95.790 | 66.000 | 45.000 | 36.000 |
| SM-16 | Mutter M16 | 95.790 | 60.000 | 45.000 | 36.000 |

Die Differenzen derselben Tabelle zeigen, wo das Material ist:

| Code | Werk oder unterwegs | Im Lager | Beim Nachunternehmer |
|---|---:|---:|---:|
| AY-01 | 360 | 240 | 160 |
| KR-27 | 7.200 | 2.700 | 1.500 |
| DK-01 | 110 | 40 | 40 |
| DC-01 | 770 | 90 | 90 |
| SG-20 | 960 | 320 | 240 |
| CV-16 | 29.790 | 21.000 | 9.000 |
| SM-16 | 35.790 | 15.000 | 9.000 |

Diese Zahlen stammen aus der Aufzeichnung. Ob wirklich 2.700 Träger im Lager liegen, zeigt nur eine Zählung.

## Die Codeliste

Die Verfolgung beginnt, wenn alle auf denselben Code schauen. Nennen Hersteller, Lager und Nachunternehmer dasselbe Produkt verschieden, stimmen die 3 Listen nie überein.

<aside class="anlati" aria-label="Kurzes Beispiel">
<p>Auch mit 5 Kilo Mehl und 30 Eiern in der Küche gelingt ohne Backpulver kein Kuchen. Ebenso stoppt auf der Baustelle ein fehlendes Verbindungsteil die Montage, obwohl die Gesamttonnage ausreichend aussieht.</p>
</aside>

- **Jedes andere Produkt bekommt einen eigenen Code.** Ein Teil mit anderer Länge, Dicke, Lochung oder Beschichtung ist ein anderes Produkt. Schrauben M16×40 und M16×50 stehen nicht in einer Zeile.
- **Menge je Modul aufschreiben.** Daraus folgt die Gesamtmenge: Zahl der Module × Menge je Modul, bei Verbindungsmitteln plus Reserve.
- **Revision in einer eigenen Spalte.** Ändert sich die Planung, ändert sich die Gesamtmenge. Teile der alten Revision stehen getrennt.
- **Zähleinheit festlegen.** Schrauben kommen im Karton und werden stückweise verbraucht. Die Liste hat eine Einheit, daneben die Menge je Karton.

| Gruppe | Typische Produkte | Wie verfolgt? |
|---|---|---|
| Haupttragteile | Stützen, Erdbebenstützen | Stück, Modul und Revision |
| Träger und Verbände | Palettenträger, Erdbebenstreben, Erdbebenträger | Stück, Länge und Anschlussart |
| Nebenteile | Sigma-Profile, Schienen, Anschlussbleche | Stück und Länge |
| Verbindungsmittel | Schrauben, Muttern, Scheiben, Anker | Karton und Stück, Güte, Länge und Chargennr. |

Bei tragenden Verbindungen arbeiten Schraube, Mutter und Scheibe zusammen. Mischen Sie keine Teile verschiedener Systeme und heben Sie das Kartonetikett bis zum letzten Stück auf.

## 3 Prüfpunkte

Eine Menge wechselt nur mit einem Beleg in die nächste Stufe. Ohne Beleg ändert sich die Zahl nicht.

| Schritt | Beleg | Prüfung | Wer unterschreibt? |
|---|---|---|---|
| Werk zur Baustelle | Packliste, Lieferschein | Kartons beim Abladen gezählt, Teile am selben Tag | Lagerist und Bestandsverantwortlicher |
| Lager an Nachunternehmer | Anforderung je Modul, Ausgabeschein | Ist mehr angefordert, als die nächsten Module brauchen? | Lagerist und Empfänger |
| Nachunternehmer in den Bau | Tagesfortschritt, Wochenzählung | Passt ausgegeben − montiert zur Zählung? | Beide Verantwortliche |

Menge laut Lieferschein und angenommene Menge stehen in getrennten Spalten. Beschädigte und falsch codierte Teile zählen nicht zur angekommenen Menge; sie bleiben auf einer eigenen Liste, bis sie erledigt sind. Mehr dazu unter [fehlende Teile und Regalmodule](/de/posts/missing-parts-and-rack-modules).

Zeigt sich einer dieser Fälle, korrigieren Sie die Aufzeichnung am selben Tag:

| Was die Aufzeichnung zeigt | Wahrscheinliche Ursache | Was tun |
|---|---|---|
| Angekommen über Gesamt | Überlieferung oder alte Revision | Mit der neuesten Revision vergleichen, Lieferung anhalten |
| Ausgegeben über angekommen | Nicht erfasster Eingang oder falscher Code | Lieferscheine Code für Code prüfen |
| Montiert über ausgegeben | Material ohne Schein oder zu hoher Fortschritt | Module vor Ort zählen |
| Nachunternehmer hält mehr als 2 Wochen Arbeit | Zu viel angefordert | Keine neue Ausgabe, Überschuss zurück ins Lager |

## Fertigung verfolgen

Mit „die Fertigung steht bei 70 %“ lässt sich keine Lieferung planen. Verlangen Sie vom Hersteller jede Woche 4 Zahlen je Code:

1. Geschnitten und gebohrt
2. Geschweißt
3. Lackiert oder verzinkt
4. Verpackt, etikettiert und versandbereit

Planen Sie nur mit der vierten Zahl. Ein Teil, das nicht von der Beschichtung zurück ist, ist nächste Woche vielleicht nicht da. Bei kritischen Produkten fahren Sie ins Werk, zählen die Bunde und vergleichen die Etiketten mit der Liste.

Rufen Sie Lieferungen **in der Reihenfolge der Module** ab, nicht nach Tonnage. Ein Lkw voll mit einem Produkt passt dem Hersteller; eine gemischte Ladung, die einen Bereich fertig macht, passt der Baustelle. Die Packliste muss zu jedem Karton Modul oder Bereich nennen.

## Wer führt den Bestand?

Der Nachunternehmervertrag sollte einen Bestandsverantwortlichen verlangen. Macht es der Polier nebenbei, reißt die Aufzeichnung in der ersten vollen Woche ab. Diese Person nimmt das Material an, zählt es und berichtet täglich direkt an den Hauptunternehmer.

**Täglich:**

- Zählt ankommende Lkw mit dem Lageristen und legt den Lieferschein mit der Zählung ab.
- Unterschreibt Ausgabescheine und lässt das Material nach Modulbereich stapeln.
- Holt beim Polier das je Modul verbaute Material ein und trägt es ein.
- Sendet vor Schichtende den täglichen Bestandsbericht: erhalten, ausgegeben, verbraucht, beschädigt, fehlend.

**Wöchentlich:** nimmt an der gemeinsamen Zählung teil und bereitet die Anforderung für die nächsten 2 Wochen vor.

Diese Person arbeitet für den Nachunternehmer und kann nicht die einzige Kontrolle sein. Der Hauptunternehmer führt den Lagerbestand selbst; beide Aufzeichnungen werden jede Woche verglichen. Lohn, Urlaub und Arbeitsanweisung bleiben beim Nachunternehmer. Der Hauptunternehmer verlangt Berichte und führt den Mitarbeiter nicht; schreiben Sie diese Grenze mit Ihrer Rechtsabteilung in den Vertrag. Wer die Kasse führt, sollte sie nicht allein zählen. Das ist kein Misstrauen, es schützt beide Seiten vor Verdacht.

## Vertragsklauseln

Füllen Sie Fristen und Prozentsätze (…) für Ihre Baustelle aus und lassen Sie den Text vor der Unterschrift anwaltlich prüfen.

> **Bestandsverantwortlicher:** Der Nachunternehmer hält von der ersten Materiallieferung bis zur Fertigstellung mindestens einen Bestandsverantwortlichen in Vollzeit auf der Baustelle. Dieser sendet den täglichen Bestandsbericht an jedem Arbeitstag bis … direkt an das Unternehmen. Ein Wechsel ist … Tage vorher schriftlich mitzuteilen; der Nachfolger übernimmt auf Grundlage einer Zählung.

> **Übergabe und Verantwortung:** Das Material geht mit unterschriebenem Ausgabeschein auf den Nachunternehmer über. Er haftet für Verlust und Schaden von der Unterschrift bis zur Abnahme der montierten Arbeit. Bei der Übergabe erkannte Fehlmengen und Schäden sind am selben Tag schriftlich zu melden.

> **Zählungen:** Die Parteien zählen jede Woche gemeinsam und unterschreiben das Protokoll. Wer nicht teilnimmt, gilt als einverstanden, wenn er nicht innerhalb von … Arbeitstagen widerspricht.

> **Verschnitt und Verlust:** Für Haupttragteile gibt es keine Verlustquote. Für Verbindungsmittel beträgt sie …% der ausgegebenen Menge. Fehlmengen darüber ohne belegte Ursache werden dem Nachunternehmer zu den Einheitspreisen der Anlage berechnet.

> **Rückgabe:** Nach Fertigstellung geht überschüssiges Material nach Code sortiert, gezählt und etikettiert ins Lager zurück. Die Schlussrechnung wird erst nach unterschriebenem Rückgabeprotokoll abgeschlossen.

Nach türkischem Recht hat die Rückgabe auch eine gesetzliche Grundlage: Stellt der Auftraggeber das Material, muss der Unternehmer es sorgfältig verwenden, darüber abrechnen und den Rest zurückgeben (türkisches Obligationengesetz, Art. 472). Wie und wann, regelt der Vertrag. Weitere Klauseln stehen im [Nachunternehmermanagement](/de/posts/construction-subcontractor-management-procedure).

## Aufbau in Excel

Für den Anfang genügt eine Excel-Datei mit 6 Blättern. Jede Bewegung ist eine Zeile, alte Zeilen werden nie gelöscht.

| Blatt | Spalten | Wer füllt aus? |
|---|---|---|
| Codes | Code, Beschreibung, Revision, Menge je Modul, Gesamt | Technisches Büro |
| Fertigung | Woche, Code, geschnitten, geschweißt, beschichtet, versandbereit | Hersteller |
| Lieferungen | Datum, Lieferscheinnr., Code, Menge laut Schein, gezählt, beschädigt, falscher Code, angenommen | Lagerist |
| Ausgaben | Datum, Scheinnr., Code, Modul, ausgegeben, zurück, erhalten von | Lagerist |
| Zählungen | Datum, Code, Ort, gezählt, laut Bestand, Differenz, Ursache | Beide Parteien |
| Übersicht | Alle Mengen und Differenzen nach Code | Formeln, nie von Hand |

Die Formeln der Übersicht sind einfach. Mit dem Code in Spalte A:

| Spalte | Formel |
|---|---|
| C, angekommen | `=SUMMEWENN(Lieferungen!C:C;A2;Lieferungen!H:H)` |
| D, ausgegeben | `=SUMMEWENN(Ausgaben!C:C;A2;Ausgaben!E:E)-SUMMEWENN(Ausgaben!C:C;A2;Ausgaben!F:F)` |
| Soll im Lager | `=C2-D2` |

Die Gesamtmenge steht in Spalte B, die montierte Menge in Spalte E. E ist die Zahl der Module im täglichen Fortschrittsbericht mal der Menge je Modul. Scannen Sie Lieferscheine und Ausgabescheine unter ihrer Nummer in einen Ordner, damit der Beleg hinter jeder Zahl zu finden ist.

## Wöchentliche Zählung

Sie müssen nicht jede Woche alles zählen. Zählen Sie Produkte, die die Montage anhalten können, wöchentlich und den Rest einmal im Monat. 2 Beispiele:

| Material beim Nachunternehmer | Träger KR-27 | Schraube CV-16 |
|---|---:|---:|
| Ausgegeben | 8.700 | 45.000 |
| Montiert | 7.200 | 36.000 |
| Beschädigt, erfasst | 10 | 0 |
| Soll vorhanden | 1.490 | 9.000 |
| Gezählt | 1.478 | 8.100 |
| **Fehlt** | **12** | **900** |

Die 900 Schrauben sind 2 % der ausgegebenen Menge. Beträgt die Quote im Vertrag 2 %, liegt die Fehlmenge im Rahmen. Für Träger gibt es keine Quote, also wird den 12 Stück in derselben Woche nachgegangen: in einem anderen Bereich, ein Schein fehlt, oder zugeschnitten und anderswo verwendet?

## Was die Arbeit anhält

Teilen Sie die noch nicht montierte Menge durch die Menge je Modul, und Sie wissen, für wie viele Module das Material vor Ort reicht. Material im Lager und beim Nachunternehmer zählt zusammen.

| Code | Vor Ort, nicht montiert | Je Modul | Module gedeckt |
|---|---:|---:|---:|
| AY-01 | 400 | 4 | 100 |
| KR-27 | 4.200 | 60 | 70 |
| DK-01 | 80 | 1 | 80 |
| DC-01 | 180 | 5 | **36** |
| SG-20 | 560 | 8 | 70 |
| CV-16 | 30.000 | 300 | 100 |
| SM-16 | 24.000 | 300 | 80 |

<div data-gorsel="envanter"></div>

Stützen und Schrauben reichen für 100 Module, fertig werden aber nur **36 Module**. Das knappste Produkt setzt die Grenze. Sprechen Sie in der Wochenbesprechung über diese Zahl statt über Tonnage.

<aside class="anlati" aria-label="Kurzes Beispiel">
<p>Gibt es an einer Tafel für 10 Personen 10 Teller und 10 Gläser, aber nur 4 Gabeln, können nur 4 gleichzeitig essen. Ebenso bestimmt das knappste Teil, für wie viele Module das Material auf der Baustelle reicht.</p>
</aside>

## Lieferungen abrufen

Die Kolonne montiert den Stahl für 4 Module am Tag. Teilen Sie die gedeckten Module durch 4, und Sie haben die Arbeitstage, die das Material reicht. Vergleichen Sie das mit der Lieferzeit samt Fertigung und Transport plus 2 Tagen Puffer:

| Code | Tage gedeckt | Lieferzeit + Puffer | Restzeit | Entscheidung |
|---|---:|---:|---:|---|
| DC-01 | 9 | 10 + 2 | −3 | Zu spät, heute abrufen |
| KR-27 | 17,5 | 12 + 2 | 3,5 | Diese Woche abrufen |
| DK-01 | 20 | 14 + 2 | 4 | Diese Woche abrufen |
| SG-20 | 17,5 | 10 + 2 | 5,5 | Auf die Liste der nächsten Woche |
| AY-01 | 25 | 14 + 2 | 9 | Beobachten |
| SM-16 | 20 | 5 + 2 | 13 | Beobachten |
| CV-16 | 25 | 5 + 2 | 18 | Beobachten |

Die Streben reichen 9 Tage, neue brauchen 10. Selbst bei Abruf heute wartet die Kolonne einen Tag. Für einen Tag sind 20 Streben nötig; eine kleine Lieferung dieser Größe vorzuziehen ist meist billiger, als Kran und Kolonne warten zu lassen. Die Kosten des Wartens rechnen Sie wie unter [Kranwartezeit und Kolonne](/de/posts/crane-waiting-time-and-crew).

Nehmen Sie als Tagesleistung den tatsächlichen Schnitt der letzten 2 Wochen. Steigt sie, rückt jeder Termin nach vorn.

## Allgemeiner Stahlbau

Dieselben 3 Mengen gelten für Fabriken, Hallen und Brücken, nur die Zähleinheit wechselt. Regalteile sind untereinander gleich; im allgemeinen Stahlbau sind die meisten Teile einmalig und werden nach ihrer Montagenummer verfolgt.

| Thema | AS/RS-Regale | Allgemeiner Stahlbau |
|---|---|---|
| Zähleinheit | Produktcode und Stück | Montagenummer |
| Fehlendes Teil | Ein anderes Stück mit gleichem Code passt | Kein Ersatz, genau dieses Teil muss kommen |
| Quelle der Gesamtmenge | Menge je Modul × Module | Stückliste der Werkstattzeichnungen |
| Maß des Fortschritts | Fertige Module | Fertige Achsbereiche mit Tonnage |
| Weitere Unterlagen | Beschichtungs- und Chargennachweise | Materialzeugnisse, Prüfung von Schweißnaht und Anstrich |

Angenommen, von 420 Teilen eines Stahltragwerks sind 260 angekommen:

| Bereich | Nötig | Angekommen | Ausgegeben | Stand |
|---|---:|---:|---:|---|
| Achse 1–3 | 96 | 96 | 96 | Material vollständig |
| Achse 3–5 | 88 | 81 | 60 | 7 Teile fehlen |
| Achse 5–7 | 110 | 68 | 0 | Wartet |
| Achse 7–9 | 126 | 15 | 0 | Zu früh gekommene Teile |
| **Summe** | **420** | **260** | **156** | **62 % angekommen** |

62 % der Teile sind da, vollständig ist nur Achse 1–3. Die 15 Teile für Achse 7–9 belegen Platz, während Achse 3–5 auf 7 wartet. Fragen Sie das Werk zuerst nach dem Versandtag dieser 7 Teile, Nummer für Nummer.

## Checkliste zum Start

Bevor der erste Lkw kommt:

<div data-gorsel="kontrol-ac"></div>

- Die Codeliste entspricht der neuesten Revision; Hersteller und Nachunternehmer nutzen dieselbe.
- Gesamtmenge und Menge je Modul sind für jeden Code notiert.
- Name, Aufgabe und Berichtszeit des Bestandsverantwortlichen stehen im Vertrag.
- Verlustquote, Einheitspreise und Rückgabe stehen in der Vertragsanlage.
- Die Packliste zeigt Modul oder Bereich.
- Die Lagerfläche ist in Zonen geteilt, Schrauben haben ein gedecktes, abschließbares Lager.
- Der Ausgabeschein ist nummeriert und hat 2 Unterschriften.
- Tag und Teilnehmer der Wochenzählung stehen fest.
- Der Hersteller hat die Lieferzeit jedes Produkts schriftlich bestätigt.

<div data-gorsel="kontrol-kapa"></div>

Tragen Sie die Liefertermine in die [3-Wochen-Vorschau](/de/templates/three-week-look-ahead) ein, dann kommt keine Arbeit ohne Material in den Plan.

## Häufige Fragen

**Wer bezahlt den Bestandsverantwortlichen?**
Der Nachunternehmer; er nimmt die Kosten in sein Angebot auf. Kommt die Anforderung später, entsteht eine Mehrforderung, nennen Sie sie also bei der Anfrage.

**Braucht man Barcodes oder QR-Codes?**
Nein. Etiketten zu scannen spart Zeit, wenn Codeliste und Ausgabescheine funktionieren. Ohne diese Ordnung werden falsche Daten nur schneller eingegeben.

**Sollte auch eine kleine Baustelle die 3 Mengen trennen?**
Ja, aber mit weniger Codes. Bei 20 Codes reicht es meist, dieselbe Datei einmal pro Woche zu pflegen.

**Sollte der Nachunternehmer ein eigenes Lager haben?**
Am besten ja. Bleibt ausgegebenes Material in den Stapeln des Hauptunternehmers, zeigt die Zählung nicht, wer es hat.
