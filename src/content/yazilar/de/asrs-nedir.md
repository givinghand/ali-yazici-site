---
title: "Wie eine Palette durch ein Automatiklager läuft"
seo: "Was ist ein AS/RS? Einfach erklärt"
description: "Folgen Sie einer Palette vom Wareneingang bis zum Regalplatz und sehen Sie, was WMS, WCS, Förderer und Regalbediengerät tun."
answer: "Ein AS/RS ist ein automatisches Lager- und Bereitstellungssystem: Schienengeführte Regalbediengeräte oder Shuttles statt Stapler lagern Ladungen auf zugewiesene Plätze ein und holen sie auf Anforderung wieder. Die Hauptteile sind Hochregal, Geräte, Fördertechnik und Lagersoftware. Schmale Gassen bringen mehr Paletten auf dieselbe Fläche und sparen Handarbeit; Störungen, Wartung und Wartezeit beeinflussen die Verfügbarkeit."
date: 2026-11-13
updated: 2026-12-26
category: Maliyet
tags: [AS/RS, Automatiklager, Regalbediengerät, Lager, Grundlagen]
---

Die Palette wird am Wareneingang erkannt. Die Lagersoftware wählt einen passenden Platz. Ein Förderer bringt sie zum Übergabepunkt, das Regalbediengerät setzt sie auf ihren Regalplatz. Dieser Beitrag folgt den 4 Schritten in einem schienengeführten System.

Die Anlage heißt **automatisches Lager- und Bereitstellungssystem (AS/RS)**, oft auch als ASRS gesucht. Ein AS/RS lagert Ladungen auf zugewiesene Plätze ein und holt sie auf Anforderung wieder.

## Zuerst ein gewöhnliches Lager

In einem klassischen Lager stehen Regale mit Gassen dazwischen. Ein Staplerfahrer nimmt eine Palette auf, fährt in die Gasse, hebt die Gabeln und setzt sie ab. Wird die Ware gebraucht, holt der Stapler sie wieder. So läuft es auch im kleinen Laden um die Ecke: Nicht das Regal weiß, wo Ihre Ware liegt, sondern der Inhaber. Ist er krank, dauert es.

Das hat 3 Grenzen:

1. **Höhe:** Stapler arbeiten bequem bis etwa 10–12 Meter.
2. **Gassenbreite:** Gassen müssen breit genug zum Wenden sein, das kostet Fläche.
3. **Menschen:** Nachtschichten, Wochenenden, Fehler, Müdigkeit.

## Was ein AS/RS löst

In einem AS/RS kann das Regal **30–40 Meter** hoch werden. Statt Staplern fährt in jeder Gasse eine lange, schienengeführte Maschine. Sie fährt nur vor und zurück und hebt und senkt; weil sie nie wendet, kann die Gasse sehr schmal sein. Der Rechner weiß, wo jede Palette steht, und sagt dem Gerät „Gasse 3, Säule 47, Ebene 18“. Es fährt hin, nimmt auf und bringt sie zurück. Kurz gesagt: Das Lager bekommt Koordinaten und einen Postboten, der nie müde wird.

Auf dieselbe Fläche passen mehr Paletten, es gibt weniger Handarbeit, und der Platz jeder Palette ist erfasst. Störungen, Wartung und Wartezeit beeinflussen die Verfügbarkeit.

## Teile eines AS/RS

- **Regal (Stahlbau):** die Plätze, auf denen Paletten stehen. In manchen Anlagen trägt das Regal auch das Gebäude, Wände und Dach hängen direkt daran. Das heißt **Silobauweise**.
- **Regalbediengerät (RBG):** bewegt die Palette gleichzeitig längs der Gasse und in der Höhe. Es läuft auf einer Bodenschiene und wird oben geführt. Meist gibt es eines je Gasse.
- **Fördertechnik:** bringt die Palette vom Tor zum Übergabepunkt des Geräts.
- **Software (WMS und WCS):** Das WMS führt Bestand und Lagerplätze, das WCS koordiniert die Transportaufträge zwischen den Geräten. Das ist eine Beispielaufteilung; die tatsächliche Grenze hängt von der Integration ab. Den Weg eines Datensatzes dazwischen zeigt das [Beispiel zur Palettenspur](/de/posts/wms-wcs-plc-pallet-trace).

## Der Weg einer Palette

<div data-gorsel="palet"></div>

<figure class="rota"><svg viewBox="0 0 360 236" role="img" aria-label="Weg einer Palette vom Wareneingang ins Regal und vom Regal zum Versand"><g fill="none" stroke="currentColor" stroke-width="1.5"><path d="M150 26h200v52H150zM150 150h200v52H150z"/><path d="M175 26v52M200 26v52M225 26v52M250 26v52M275 26v52M300 26v52M325 26v52M175 150v52M200 150v52M225 150v52M250 150v52M275 150v52M300 150v52M325 150v52"/><path d="M150 114h200" stroke-width="3"/><path d="M8 88h112v16H8zM8 124h112v16H8z"/><path d="M120 84h20v60h-20z"/></g><path class="rin" d="M16 96H130V108H288V64"/><path class="rout" d="M262 64V120H130V132H16"/><path class="rin" d="M283 70l5-8 5 8"/><path class="rout" d="M22 127l-8 5 8 5"/><rect class="rcr" x="196" y="100" width="26" height="28"/><g class="rn"><g><circle cx="24" cy="74" r="10"/><text x="24" y="78">1</text></g><g><circle cx="72" cy="74" r="10"/><text x="72" y="78">2</text></g><g><circle cx="130" cy="70" r="10"/><text x="130" y="74">3</text></g><g><circle cx="209" cy="114" r="10"/><text x="209" y="118">4</text></g><g><circle cx="288" cy="50" r="10"/><text x="288" y="54">5</text></g><g><circle cx="130" cy="160" r="10"/><text x="130" y="164">6</text></g><g><circle cx="24" cy="156" r="10"/><text x="24" y="160">7</text></g></g><g class="rl"><text x="250" y="17">Regal</text><text x="250" y="220">Regal</text><text x="310" y="106">Gasse</text><text x="64" y="55">Eingang</text><text x="64" y="184">Ausgang</text></g></svg><figcaption>Grundriss: Die blaue Linie zeigt die Einlagerung, die orange die Auslagerung.</figcaption></figure>

1. **Wareneingang:** Ein Stapler setzt die Palette auf den Einlagerförderer, der Barcode wird gelesen.
2. **Konturenkontrolle:** Maße und Gewicht werden geprüft; überstehende oder zu schwere Paletten gehen zurück.
3. **Einlagerstation:** Die Palette wartet am Kopf der Gasse auf das Gerät.
4. **Regalbediengerät:** Es fährt waagerecht und senkrecht zugleich zum Platz, den die Software nennt.
5. **Regalplatz:** Die Palette wird abgesetzt, der Platz im Bestand eingetragen.
6. **Auslagerstation:** Das Gerät kehrt nicht leer zurück; es nimmt eine nahe Palette zum Auslagern mit an den Gassenkopf. Das heißt **Doppelspiel**.
7. **Versand:** Die Palette erreicht über den Auslagerförderer das Tor.

## Wie viele Geräte?

Das Regal bestimmt, wie viele Paletten Sie lagern; die Spielzeit, wie viele Sie je Stunde bewegen. Beispiel: Je Stunde kommen 75 Paletten und gehen 75, zusammen 150 Bewegungen. Macht ein Gerät 25 Doppelspiele je Stunde, bewegt es 50 Paletten. Angenommen, es arbeitet 85 % der Zeit produktiv: 150 ÷ (50 × 0,85) = 3,5, also mindestens **4 Geräte**. Stellen Sie sich das Lager als Flasche vor und die Maschine als Flaschenhals. Wie groß die Flasche auch ist, wie schnell das Wasser läuft, bestimmt der Hals.

Braucht dasselbe Lager für 55.000 Paletten 6 Gassen, sind es in dieser Anordnung 6 Geräte für 6 Gassen. Prüfen Sie dann die Spitzenstunde: 6 × 50 × 0,85 = 255 Bewegungen, mehr als die nötigen 150. Im umgekehrten Fall, wenige Paletten und viele Bewegungen, kommen Gassen für die Leistung hinzu. Was jede weitere Gasse kostet, zeigt der [Vergleich von 6 und 8 Gassen](/de/posts/what-drives-asrs-warehouse-cost#6-oder-8-gassen).

## Arten von AS/RS

| Art | Bewegt | Kurz |
|---|---|---|
| **Paletten-AS/RS (Regalbediengerät)** | Paletten | Hohe Regale, schmale Gassen; meist ein Gerät je Gasse. |
| **Miniload** | Behälter, Kartons, Kisten | Leichte, schnelle Form für Kleinteile; verbreitet im Onlinehandel und bei Ersatzteilen. |
| **Shuttle-System** | Paletten oder Behälter | Kleine Fahrzeuge (Shuttles) auf Schienen je Ebene, Heber bewegen Ladungen zwischen den Ebenen. Gewählt bei vielen Bewegungen je Stunde. |
| **Tiefkühl-AS/RS** | Paletten | Bei Temperaturen wie −25 °C verkürzt es die Zeit, die Menschen in den Gassen verbringen. |

## Für welche Lager?

Vergleichen Sie ein AS/RS mit einem konventionellen Lager, wenn mehrere Antworten „ja“ lauten:

- Ist das Grundstück teuer, oder fehlt Platz zum Erweitern?
- Gibt es viele Palettenbewegungen am Tag?
- Muss das Lager 24/7 laufen?
- Braucht es eine kontrollierte Umgebung (Tiefkühl, Pharma, Lebensmittel)?
- Sind Versandfehler teuer?

Für ein Lager, das selten wenige Paletten bewegt, sind konventionelle Regale und Stapler meist günstiger. Wer zu Hause 3 Tassen Kaffee am Tag kocht, stellt sich keine Gastronomiemaschine hin.

## Was bestimmt das Budget?

Ein AS/RS verbindet 3 Arbeiten: Stahlbau (Regal und oft Gebäude), Maschinenbau (Regalbediengeräte, Förderer) und Software. Dazu kommen Boden, Fundament, Brandschutz und Erdbebenanforderungen eines hohen Gebäudes. Diese Posten schlüsselt [was 2 Gassen mehr kosten](/de/posts/what-drives-asrs-warehouse-cost) auf. Für ein grobes Budget des eigenen Projekts nutzen Sie das [Budgetwerkzeug für Automatiklager](/de/tools/asrs-turnkey). Läuft ein Budget aus dem Ruder, wurden meist Boden, Gründung und Brandschutz vergessen: Alle reden über den Preis der Maschine, nach dem Beton darunter fragt keiner.

## 6 Begriffe

- **Spiel:** Das Gerät nimmt eine Palette auf, lagert sie ein und kehrt zurück. „40 Spiele je Stunde“ beschreibt die Leistung.
- **Einfachtief / doppelttief:** ob 1 oder 2 Paletten hintereinander stehen.
- **Vorzone:** der Bereich mit Förderern und Prüfstationen, in dem Paletten vor dem Einlagern kontrolliert werden.
- **Konturenkontrolle:** ein Lichtgitter, das überstehende Ladung erkennt; eine Palette, die durchfällt, kommt nicht ins Regal.
- **Verfügbarkeit:** der Anteil der geplanten Betriebszeit, in dem die Anlage arbeiten kann. Messzeitraum und zählende Stillstände stehen im Vertrag; nicht mit dem Zugriff auf einzelne Paletten verwechseln.
- **WMS / WCS:** Lagerverwaltungssoftware / Steuerungssoftware, die die Geräte führt.

## Häufige Fragen

**Ist ein AS/RS dasselbe wie ein Automatiklager?**
Im Alltag meist ja. AS/RS, AS-RS und ASRS sind Schreibweisen derselben Abkürzung. „Hochregallager“ beschreibt nur ein Lager mit hohen Regalen; es muss nicht automatisch sein.

**Was unterscheidet Regalbediengerät und Stapler?**
Ein Stapler ist ein frei fahrendes Fahrzeug mit Fahrer. Ein Regalbediengerät ist an die Schiene seiner Gasse gebunden und führt Aufträge der Steuerungssoftware aus.

**Welche Normen gelten?**
Unter anderem EN 15512 und EN 15620 für Regale, EN 528 für das Gerät und FEM 9.851 für die Spielzeit. Alle mit Quellen stehen im [Leitfaden zu AS/RS-Normen](/de/posts/asrs-standards-guide-fem-en-vdi).

Als nächster Schritt vergleicht [Arten von Lagerregalen](/de/posts/warehouse-racking-system-types) das AS/RS mit den übrigen Regalarten. Meine Erfahrung auf der Baustelle zeigt das [Projektblatt ÜÇGE DRS](/de/projects/ucge-drs).
