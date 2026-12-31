---
title: "Fertigung und Qualitätskontrolle im Automatiklager"
seo: "Regalfertigung und Qualität im AS/RS"
description: "So entstehen Regal und Technik eines AS/RS: Stückliste, EN 10204 3.1, Stanzen, Schweißen, Verzinken, Prüfplan, FAT und adressierter Versand."
answer: "Die Reihenfolge lautet: Stückliste aus dem 3D-Modell, zertifizierter Stahl, Erstmusterprüfung, Stanzen und Schweißen, Beschichtung, Probemontage oder FAT, adressiertes Paket und unterschriebene Versandfreigabe."
date: 2026-12-31
tags: [AS/RS, Fertigung, Qualität, Verzinkung, FAT]
---

Ein im Werk gefundener Fehler ist eine Korrektur, ein auf der Baustelle gefundener ein wartender Kran. Im Hochregal passen Zehntausende Teile in ein System, deshalb wird jedes Fertigungstor protokolliert.

<aside class="anlati" aria-label="Kurzes Beispiel">
<p>Falsch abgemessenes Mehl merkt man beim Kneten, nicht nach dem Backen. Ein Regalloch wird im Werk gemessen, nicht in 30 m Höhe.</p>
</aside>

## Stückliste

Bei großen Projekten kommt die Stückliste aus dem 3D-Modell. Jedes Teil hat Typ, Wanddicke, Lochbild, Revision und Montageadresse (Achse, Modul, Paket). Andere Dicke bedeutet eigene Artikelnummer.

In den Vertrag gehört: kollisionsfreies Modell vor Fertigungsbeginn zur Freigabe; Montageliste je Achse und Ebene mit Barcode-Packlisten statt nur Gesamtmengen. Ohne Revisionsnummer kein Fertigungsauftrag.

## Stahlwahl

Für tragenden Stahl wird ein Abnahmeprüfzeugnis EN 10204 3.1 mit Prüfwerten der Lieferung bestellt. Ein 2.2-Zeugnis belegt die Charge nicht. Im Wareneingang wird die Schmelzennummer mit der Profilmarkierung abgeglichen.

S355 ist im gleichen Querschnitt nicht steifer als S235, nur fester; die Durchbiegung wird trotzdem nachgewiesen. Stahl ohne Zeugnis geht nicht in die Fertigung.

<div data-foto="otomatik-depo-roll-form-hatti" data-alt="Rollformanlage für Regalprofile"></div>

## Stanzen, Schweißen

Vor der Serie wird das Erstteil gemessen: Lochraster und Durchmesser, Profilform, Länge, Geradheit, Grat und Anschlussmaß. Werkzeugverschleiß und Lochversatz werden in festen Abständen geprüft.

Schweißen braucht Schweißanweisung, geprüften Schweißer und Prüfverfahren (ISO 3834, EN 1090). Vorrichtungen verringern Verzug und Unterlegen auf der Baustelle.

<div data-foto="raf-profili-cnc-delme" data-alt="Stahlprofil auf der CNC-Bohranlage"></div>

## Beschichtung

Bei bandverzinktem Blech heißt Z275: 275 g/m² Zink auf beiden Seiten zusammen, nicht 275 µm. Die Auflageklasse steht als eigenes Feld in der Bestellung.

Stückverzinkte Hohlprofile brauchen Ablauflöcher von mindestens 13 mm; Überlappungen werden rundum verschweißt oder mit mehr als 2,5 mm Spalt ausgeführt, sonst tritt Wochen später Säure als Rost aus. Frisches Zink wird vor dem Lackieren angeraut.

<div data-foto="galvaniz-kaplama-askida-profil" data-alt="Regalprofile in der Beschichtungsanlage"></div>

## Prüftore

Der Prüfplan kennt 3 Tore: H Haltepunkt mit Unterschrift, W eingeladener Zeuge, R Aktenprüfung.

- H: Materialzeugnis, Erstteil, Schweißen, Versandfreigabe
- W: Eingangsmessung, Prozessprüfung, Beschichtung
- Ohne geschlossenen H-Punkt kein nächster Schritt

Regalbediengerät und Fördertechnik durchlaufen die Werksabnahme (FAT). Nach EN 528:2021+A1:2022 gelten statisch 1,25, dynamisch 1,10 als Prüflastfaktor und 5 Minuten Haltezeit. Möglichst mit der Palette des Kunden testen. Unvollständige Prüfung bedeutet keine Freigabe.

## Verpacken, Versand

Geladen wird in Montagereihenfolge, nicht nach Fertigungsbequemlichkeit. Teile und Schraubensätze (3 % Reserve) je Montagezone werden getrennt etikettiert; ähnlich lange Träger kommen nie ins selbe Bund.

Der Abweichungsbericht nennt Teil, Charge, Menge, Zeichnungsstand, Foto und Sperrplatz und verfolgt die Charge in Werk, Transport und Baustelle. Ein Lkw ohne unterschriebene Freigabe wird nicht ungeprüft entladen.

<div data-foto="sevke-hazir-raf-paketleri" data-alt="Versandfertig verpackte Regalteile"></div>

Weiter: [Projektphasen](/de/posts/automated-warehouse-project-stages), [Teile des Regalbediengeräts](/de/posts/stacker-crane-parts), [Abkürzungen](/de/posts/automated-warehouse-abbreviations).

## Häufige Fragen

**FAT und SAT?**
FAT findet vor dem Versand im Werk statt, SAT nach der Montage auf der Baustelle. Keines ersetzt das andere.

**Warum ein 3.1-Zeugnis?**
Es liefert die Prüfwerte der gelieferten Charge und verbindet bei Streit das Teil mit der Schmelze.
