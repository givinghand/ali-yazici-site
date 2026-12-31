---
title: "Planung eines Automatiklagers: von den Daten zum Layout"
seo: "So wird ein AS/RS geplant"
description: "Planungsfolge im AS/RS: Lastdaten, Kapazität, Spielzeit, Simulation, Regalstatik, Erdbeben, Boden und Brandschutz."
answer: "Die Planung beginnt mit Ladeeinheit und Auftragsdaten. Kapazität und Stundendurchsatz werden getrennt berechnet, das Spiel nach einem definierten Verfahren wie FEM 9.851 geprüft, Regal, Erdbeben, Boden und Brandschutz gemeinsam gelöst."
date: 2026-12-31
tags: [AS/RS, Planung, FEM 9.851, Simulation, Erdbeben]
---

Die Gassenzahl folgt ebenso dem Durchsatz wie der Kapazität; beides wird getrennt gerechnet.

<aside class="anlati" aria-label="Kurzes Beispiel">
<p>Tische im Restaurant und Teller pro Stunde aus der Küche sind zwei Zahlen. Ein Lager kann genug Plätze und zu wenig Geräte haben.</p>
</aside>

## Die Lastdaten

Maß, Höchstgewicht, Durchbiegung und Verpackung der Ladeeinheit, Artikelzahl, Umschlag, Spitzenstunde und Wachstum erfassen. Mittelgewicht und Gleichverteilung anzunehmen ist der häufigste Fehler. Schnelldreher nah am Ausgang, Schweres unten.

<div data-foto="palet-ve-kasa-yuk-birimleri" data-alt="Paletten und Behälter als Ladeeinheiten"></div>

## Die Spielzeit

Im Einzelspiel wird nur ein- oder ausgelagert, im Doppelspiel beides. FEM 9.851 rechnet mit Referenzpunkten. Rechenfall und Toleranz gehören in den Vertrag; Gerätespiel und Anlagendurchsatz sind nicht dasselbe.

<div data-foto="dort-yonlu-palet-mekigi-raf-kanali" data-alt="Vier-Wege-Palettenshuttle im Regalkanal"></div>

## Die Simulation

Die ereignisdiskrete Simulation prüft Ein- und Ausgang, Puffer, Störungen und Wiederanlauf zusammen. Spitzenstunde, ausgefallene Gasse und geändertes Auftragsprofil immer mitrechnen.

<div data-foto="raf-ici-sprinkler-borulari" data-alt="Regalsprinklerleitung"></div>

## Die Regalstatik

Regale nach EN 15512, Toleranzen nach EN 15620 oder FEM 9.831. Erdbebenwerte nach nationaler Norm (Türkei: TBDY 2018), nie aus Spargründen gelockert. 3 Füllzustände prüfen. Die Radlasten des Geräts schriftlich an den Regalplaner geben.

## Boden, Brandschutz

Tragfähigkeit und Setzung des Bodens, Anker und Ebenheit zusammen mit dem Regal vorgeben. Sprinkler, Raucherkennung und sicherer Geräte-Halt früh schriftlich mit Feuerwehr und Versicherer festlegen.

Weiter: [Normen](/de/posts/asrs-standards-guide-fem-en-vdi), [Lagertypen](/de/posts/automated-warehouse-types), [Ausschreibung](/de/posts/automated-warehouse-tender).

## Häufige Fragen

**Warum Kapazität und Durchsatz trennen?**
Kapazität sagt, wie viel lagert, Durchsatz, wie viel je Stunde bewegt wird.

**Ist Simulation nötig?**
Bei großen Anlagen zeigt sie Engpässe vor dem Kauf.
