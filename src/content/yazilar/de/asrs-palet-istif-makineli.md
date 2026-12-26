---
title: "Palettenlager mit Regalbediengerät"
seo: "Paletten-AS/RS: So wird ein Lager mit RBG geplant"
description: "Wie Gassenbreite, Feldlänge, Ebenenabstand und Palettentyp die Kapazität eines Lagers mit Regalbediengerät bestimmen. 3D-Zeichnungen, Annahmen und Vergleich mit anderen AS/RS-Typen."
answer: "Im Paletten-AS/RS mit Regalbediengerät fährt in jeder Gasse eine Maschine auf einer Schiene und bedient die Regale auf beiden Seiten. Für den Vorentwurf rechnet man mit 1,5–1,8 m Gassenbreite für Europaletten und 1,7–2,0 m für Paletten von 1000 × 1200 mm. Die Kapazität ergibt sich aus Gassen, Regaltiefe, Ebenen und Paletten je Feld."
date: 2026-12-25
updated: 2026-12-26
category: Maliyet
tags: [AS/RS, Regalbediengerät, Lager, Palettenregal, Regal]
---

Wie viele Paletten passen in dasselbe Gebäude? Die Antwort steckt in den wenigen Zentimetern zwischen 2 Paletten. Stimmen Feldlänge, Gassenbreite und Ebenenabstand nicht, halten weder Kapazität noch Kosten. Dieser Beitrag beschreibt die Maße eines Palettenlagers mit Regalbediengerät und die Annahmen, mit denen ich im [Kostenrechner für Automatiklager](/de/tools/asrs-turnkey) arbeite. Wie auf einem Parkplatz, auf dem die Linien um 10 cm verrutschen: Das letzte Auto der Reihe passt nicht mehr hinein.

## So arbeitet das System

<div data-gorsel="asrs-palet-sistem"></div>

Das Gerät steht auf einer Bodenschiene und wird oben geführt. Während es durch die Gasse fährt, hebt sich gleichzeitig der Hubwagen. Deshalb bestimmt die längere der beiden Bewegungen die Zeit. Vor dem Feld fahren die Gabeln nach links oder rechts aus: Das Gerät holt und bringt Paletten auf **beiden Seiten** der Gasse. Stellen Sie sich vor, Sie könnten den Flur entlanglaufen, während der Aufzug noch hochfährt. Genau das macht die Maschine.

Bei diesem Typ steht das Regal frei im Gebäude. Dach und Fassade trägt ein eigenes Tragwerk aus Stahl oder Beton. Trägt das Regal auch das Gebäude, wird daraus ein [Lager in Silobauweise](/de/posts/rack-supported-asrs-warehouse).

## 4 Maße des Moduls

<div data-gorsel="asrs-palet-modul"></div>

- **Gassenbreite:** Mastbreite, Palettenbreite und Sicherheitsabstand auf beiden Seiten. Sie liegt bei Europaletten zwischen 1.500 und 1.800 mm, bei Paletten von 1000 × 1200 mm zwischen 1.700 und 2.000 mm.
- **Feldlänge:** der Abstand von 2 Stützen, meist 2 bis 3 m. Ohne den Palettentyp lässt sie sich nicht festlegen: In der Zeichnung fasst dasselbe Feld vorn 2 Standardpaletten und hinten 3 Europaletten.
- **Ebenenabstand:** Höhe von Palette und Ladung plus Platz für Traverse und Gabel. Im Palettenlager reicht er von 1 m bis 2,5 m.
- **Stellplatztiefe:** die Tiefe, die eine Palette im Regal braucht. Im doppelttiefen Regal stehen auf jeder Seite 2 Paletten hintereinander.

## Unsere Annahmen

Zahl der Ebenen, Feldlänge und Palettentyp kommen aus dem Projekt, denn sie sind jedes Mal anders. Sind sie unbekannt, liefern die folgenden Werte eine grobe Rechnung; sobald Projektdaten eingetragen sind, gelten diese.

<div data-gorsel="asrs-kabul-palet"></div>

Die Gebäudebreite ist keine eigene Eingabe, sondern ein Ergebnis: Regaltiefen, Gassen, die Abstände zwischen Regalen Rücken an Rücken und der Randzuschlag werden addiert. Ist ein Grundstück oder eine Gebäudebreite vorgegeben, dient dieser Wert nur zur Kontrolle. Ist die errechnete Breite größer, müssen Gassenzahl oder Regaltiefe geändert werden.

Steht der Palettentyp noch nicht fest, führt eine einzige Kapazitätszahl in die Irre. Dann stehen 2 Ergebnisse nebeneinander: so viele Standardpaletten, so viele Europaletten. Auch die Frage „Wie viele passen in den Kleinbus?“ hängt davon ab, wer einsteigt.

## Rechenbeispiel

<div data-gorsel="asrs-ornek-palet"></div>

Im selben Gebäude ändert allein der Palettentyp die Kapazität. Schreiben Sie vor der Anfrage auf, für welche Palette die Kapazität gilt. 2 Anbieter können dieselbe Zahl nennen, obwohl einer Europaletten und der andere Standardpaletten gezählt hat. Zählt der eine in Mokkatassen und der andere in Wassergläsern, sagt „10 Stück“ bei beiden gar nichts.

## Vergleich der Typen

<div data-gorsel="asrs-kiyas-palet"></div>

<div data-gorsel="asrs-kiyas-tablo"></div>

Bei einfachtiefer Lagerung ist jede Palette direkt erreichbar. Ein [Shuttle-Lager](/de/posts/pallet-shuttle-asrs) bringt auf derselben Fläche mehr Paletten unter, aber im Kanal versperren die vorderen Paletten die hintere. [Mini-Load](/de/posts/mini-load-asrs) und [Tablarlager](/de/posts/tray-asrs-mixed-parts) bewegen keine Paletten, sondern Kartons und Teile; sie entstehen neben dem Palettenlager, nicht an seiner Stelle.

## Wann passt dieser Typ?

- Viele Artikel, und jede Palette muss schnell erreichbar sein.
- Ein vorhandenes Gebäude mit ausreichender Höhe.
- Ein Gerät je Gasse deckt die Bewegungen je Stunde ab.
- Die Paletten sind unbeschädigt und haben ein einheitliches Maß.

In jeder Gasse arbeitet ein Gerät. Wächst der Umschlag, braucht es weitere Gassen; was das für das Budget bedeutet, zeigt der [Vergleich von 6 und 8 Gassen](/de/posts/what-drives-asrs-warehouse-cost#6-oder-8-gassen). Wächst der Verkehr, passt kein zweites Auto in dieselbe Spur. Sie brauchen eine weitere Spur.

## Häufige Fragen

**Verdoppelt ein doppelttiefes Regal die Kapazität?**
Die Zahl der Paletten je Gasse verdoppelt sich, aber das Regal wird auch tiefer. Die Kapazität des Gebäudes wächst deshalb weniger. Für die hintere Palette muss unter Umständen die vordere bewegt werden.

**Ist die kleinste Gassenbreite die richtige Wahl?**
Nur wenn der Gerätehersteller dieses Maß schriftlich bestätigt hat. Die Breite hängt vom Überstand der Palette, vom Mast und von den Regaltoleranzen ab. Später lässt sie sich nicht mehr vergrößern.

**Wie wird die Schienenlänge berechnet?**
Gassenzahl mal Schienenlänge. Die Schiene ist am Anfang und am Ende je einen Meter kürzer als das Regal. Die obere Führung gehört zum Stahlbau und zählt zur Tonnage, nicht zur Schiene.
