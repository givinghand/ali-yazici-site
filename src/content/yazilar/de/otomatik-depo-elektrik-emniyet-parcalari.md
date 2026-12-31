---
title: "Elektrik, Sensorik, Sicherheit und der Software-Handshake"
seo: "AS/RS-Elektrik und Sicherheit"
description: "Erdung, Stromschiene, Abnehmer, Sensor, SPS, Endschalter, Fangklinke, Puffer und Schrank in Bildern."
answer: "Das Gerät bezieht Strom aus der Schiene, fährt mit Sensoren und SPS, Sicherheitselemente stoppen unkontrollierte Bewegung. Meldungen zwischen WCS und SPS werden mit eindeutiger Auftragsnummer quittiert."
date: 2026-12-31
tags: [AS/RS, Elektrik, Sensorik, Sicherheit, SPS]
---

Manche Störung beginnt nicht in der Mechanik, sondern an einer losen Klemme oder verlorenen Nachricht.

<aside class="anlati" aria-label="Kurzes Beispiel">
<p>Am Telefon gilt die Adresse erst, wenn das Gegenüber bestätigt.</p>
</aside>

## Die Energie

**Kabel und Erdung:** Leitungen mit Potenzialausgleichsband; Durchgang wird gemessen.

<div data-foto="kablo-ve-topraklama-baglantisi" data-alt="Kabel und Erdung"></div>

**Stromschiene:** Versorgt die fahrende Maschine ohne Schleppkabel.

<div data-foto="enerji-barasi-akim-alici" data-alt="Stromschiene"></div>

**Schienenstöße:** Stöße und Einspeisungen bei der Wartung thermisch prüfen.

<div data-foto="koridor-bakir-baralari" data-alt="Schienenstöße"></div>

**Stromabnehmer:** Kohlebürsten liegen an; verschlissene verursachen Lichtbögen und Stopps.

<div data-foto="akim-toplayici-fircalar" data-alt="Stromabnehmer"></div>

## Steuerung, Sicherheit

**Sensor:** Meldet Ankunft und Lage; im Kühlhaus beheizte Ausführung.

<div data-foto="fotosel-sensor-konveyor" data-alt="Sensor"></div>

**SPS und E/A:** Sammelt Signale und steuert Motoren; Platzreserve im Schrank.

<div data-foto="plc-giris-cikis-modulu" data-alt="SPS und E/A"></div>

**Endschalter:** Unterbricht mechanisch, wenn der Wagen den Bereich verlässt.

<div data-foto="sinir-anahtari-direk" data-alt="Endschalter"></div>

**Fangklinke:** Schließt federnd und hält den Wagen bei Schlaffseil oder -kette.

<div data-foto="yayli-emniyet-mandali" data-alt="Fangklinke"></div>

**Schienenendpuffer:** Nimmt die Aufprallenergie auf.

<div data-foto="ray-sonu-tamponu" data-alt="Schienenendpuffer"></div>

## Die Daten

**Schrank und Bildschirm:** Störungen werden am Panel gelesen; OT-Netz mit Firewall und USV.

<div data-foto="pano-ve-operator-ekrani" data-alt="Schrank und Bildschirm"></div>

Ohne Quittung kein neuer Auftrag; doppelte Nachrichten werden nicht doppelt ausgeführt; Geisterpaletten werden durch Zählung bereinigt.

Weiter: [Abkürzungen](/de/posts/automated-warehouse-abbreviations), [Wartung](/de/posts/automated-warehouse-maintenance).

## Häufige Fragen

**Stoppt ein ERP-Ausfall das Lager?**
Das WMS sollte eine Zeit lang aus eigener Warteschlange arbeiten; Sicherung testen.

**Welches Sicherheitsniveau?**
Nach Risikobeurteilung; EN ISO 13849 PLd ist üblich.
