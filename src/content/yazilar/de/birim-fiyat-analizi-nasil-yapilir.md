---
title: "Wie die Leistung der Kolonne den Einheitspreis verändert"
seo: "Einheitspreisanalyse: so geht sie"
description: "Wie ändern sich Lohn und Einheitspreis, wenn die Tagesleistung von 16 m² auf 12 m² fällt? Die Rechnung Schritt für Schritt in Excel."
answer: "Eine Einheitspreisanalyse zeigt die Anteile von Material, Lohn und Gerät in eigenen Zeilen und schlägt dann Gemeinkosten und Gewinn auf. Im Fliesenbeispiel steigt der Lohn je Einheit von 356,25 TL auf 475 TL, wenn die Tagesleistung von 16 m² auf 12 m² fällt, und der Einheitspreis von 1.159,92 TL auf 1.312,81 TL."
date: 2026-03-20
updated: 2026-12-26
tags: [Einheitspreis, Analyse, Angebot, Kosten, technisches Büro]
---

Ein Einheitspreis sagt, was eine gemessene Einheit Arbeit kostet. Die Aufschlüsselung erklärt, was Material, Lohn und Gerät dazu beitragen. Schafft dieselbe Kolonne weniger Fläche, steigt der Lohn je Einheit: Ein Fliesentrupp, der am Tag 12 m² statt 16 m² verlegt, leistet zum Beispiel ein Viertel weniger, und bei gleichen Materialpreisen steigt der Einheitspreis von 1.159,92 TL auf **1.312,81 TL**.

Bei Angeboten, Nachträgen und Verhandlungen mit Nachunternehmern trägt diese **Einheitspreisanalyse** den Preis.

<aside class="anlati" aria-label="Kurzes Beispiel">
<p>Zwei Köche kochen nach demselben Rezept: Einem werden die Zutaten geliefert, der andere holt sie morgens vom Markt. Gleiches Gericht, anderer Aufwand und andere Zeit.</p>
</aside>

## Aufbau der Analyse

Eine Einheitspreisanalyse besteht aus 3 Gruppen:

- **Material:** Bedarf für eine Einheit Arbeit × Preis. Verschnitt und Verluste gehören hier offen hinein.
- **Lohn:** Zusammensetzung der Kolonne (Polier, Facharbeiter, Helfer) und ihre Tagesleistung. Lohn je Einheit = Tageskosten der Kolonne ÷ Tagesleistung.
- **Gerät:** Stundenkosten der Maschine ÷ Stundenleistung; ob Kraftstoff und Bediener enthalten sind, steht extra.

Auf die Summe dieser 3 kommen **Gemeinkosten und Gewinn**. Bei öffentlichen Arbeiten gibt die Logik der amtlichen Preisbücher den Aufbau vor, in der Privatwirtschaft sollten die eigenen Ist-Daten der Firma die Grundlage sein.

## Leistung und Preis

Wie wirkt sich die Tagesleistung einer Kolonne auf den Preis aus? Materialmengen misst man in den Zeichnungen; der Lohn beruht auf einer angenommenen **Leistung**. Wie viele Quadratmeter Schalung eine Kolonne am Tag stellt, hängt von Geschosshöhe, Zahl der Wiederholungen, Wetter und Ausrüstung ab. Passen Sie die Annahme mit den Tagesaufzeichnungen der Baustelle an. Es ist auch die Zahl, an der sich im Angebot am leichtesten drehen lässt. Das Material kaufen alle am selben Ort; „meine Leute schaffen 20 am Tag“ prüft man nur auf der Baustelle mit der Uhr.

## Verschnitt und Verluste

Verschnitt hat bei jeder Position eine andere Ursache: Pumpen- und Schalungsverluste beim Transportbeton, Reststücke und Übergreifungen bei der Bewehrung, Schnitt und Bruch bei Fliesen. Schreiben Sie statt eines pauschalen Prozentsatzes für jede Position einen Wert mit Grund.

<aside class="anlati" aria-label="Kurzes Beispiel">
<p>Beim Kartoffelschälen bleiben Schalen übrig, beim Hemdennähen Stoffreste; beides ist Verschnitt, aber der Anteil ist nicht gleich. Auch bei Bewehrungsstahl, Fliesen und Schalung muss der Verschnitt für jede Position einzeln angesetzt werden.</p>
</aside>

## Gemeinkosten und Gewinn

Baustellengemeinkosten (Personal, Büro, Energie, Versicherung, Bürgschaften) und Kosten der Zentrale werden auf die Einheitspreise verteilt. Den Gewinnsatz bestimmen Markt und Risiko. In den Werkzeugen dieser Seite lässt sich der Gewinn von 0 % bis 35 % einstellen, denn er ist **eine kaufmännische Entscheidung** und kein Ergebnis der Analyse.

## Analyse aktualisieren

Ändern sich Materialpreise und Löhne, muss die Analyse mitgehen. Ein Weg ist, die Ansätze an Indexgruppen zu knüpfen (Zement und Beton, Eisen und Stahl, Lohn). Das [Werkzeug für Rohbaukosten](/de/tools/structural-frame-cost) aktualisiert seine Preise so, mit den türkischen Indizes Yİ-ÜFE und TÜFE.

## Beispiel: Wandfliesen

Die Zahlen sind Beispielwerte, die den Rechenweg zeigen; setzen Sie Ihre eigenen Preise ein.

| Ansatz | Berechnung | Betrag (TL/m²) |
| --- | --- | --- |
| Keramikfliesen | 1,08 m² (mit Verschnitt) × 450 TL | 486,00 |
| Kleber | 5 kg × 12 TL | 60,00 |
| Fugenmörtel | 0,5 kg × 30 TL | 15,00 |
| **Material gesamt** | | **561,00** |
| Lohn | (Fliesenleger 3.500 + Helfer 2.200 TL/Tag) ÷ 16 m²/Tag | 356,25 |
| Werkzeugzuschlag | 3 % des Lohns | 10,69 |
| **Einzelkosten** | | **927,94** |
| Gemeinkosten und Gewinn | 25 % | 231,98 |
| **Einheitspreis (ohne MwSt.)** | | **1.159,92** |

Ändern Sie nun eine Annahme: Verlegt die Kolonne statt 16 nur **12 m²** am Tag, steigt der Lohn je Einheit auf 475 TL und der Einheitspreis auf **1.312,81 TL**. Das sind rund **13 %** mehr. Im Blatt „Analysis 1“ der Vorlage stehen die beiden Ergebnisse in den Zellen H41 (16 m²/Tag) und G45 (12 m²/Tag), die Differenz von **152,89 TL/m²** in H45.

Die erste Frage zum Angebot eines Nachunternehmers sollte also lauten: „Mit wie vielen m² am Tag haben Sie gerechnet, und auf welcher Baustelle haben Sie das gemessen?“ Kommt als Antwort eine Zahl und der Name einer Baustelle, kennt der andere sein Handwerk. Kommt „Das kriegen wir schon hin“, wurde auch der Preis so gemacht.

### Der Preis Schritt für Schritt

| Schritt | Zuschlag | Zwischensumme |
|---|---:|---:|
| Fliesen ohne Verschnitt: 1,00 m² × 450 | 450,00 TL/m² | 450,00 TL/m² |
| **Verschnitt:** 0,08 m² × 450 | +36,00 TL/m² | 486,00 TL/m² |
| Kleber und Fugenmörtel | +75,00 TL/m² | 561,00 TL/m² |
| Lohn bei 16 m² am Tag | +356,25 TL/m² | 917,25 TL/m² |
| Werkzeugzuschlag | +10,69 TL/m² | 927,94 TL/m² |
| **Gemeinkosten und Gewinn:** 25 % | +231,98 TL/m² | 1.159,92 TL/m² |
| **Leistung** fällt auf 12 m² am Tag | +152,89 TL/m² | **1.312,81 TL/m²** |

### Wirkung auf den Termin

Bei 2.000 m² Fliesen bedeutet 152,89 × 2.000 **305.780 TL** Mehrkosten. Auch die Dauer ändert sich: 2.000 ÷ 16 = 125 Kolonnentage bei 16 m²/Tag, und 2.000 ÷ 12 = 166,7, aufgerundet 167 Kolonnentage, bei 12 m²/Tag. Mit 5 Kolonnen sind das 125 ÷ 5 = 25 Tage gegenüber 167 ÷ 5 = 33,4, also 34 Arbeitstage. Fehlt im [Bauzeitenplan](/de/posts/construction-schedule-and-critical-path) der Puffer, schieben die 9 Tage den Endtermin, und die 305.780 TL kommen zu den Ausgaben dieses Monats im [Cashflow](/de/posts/cash-flow-and-s-curve).

### Gewinn auf welche Basis?

Die 25 % in der Tabelle sind eine einzige Zeile auf die **Einzelkosten** von 927,94 TL. Teilen wir dieselben 231,98 TL in 2 Zeilen auf. Zuerst kommen 15 % Gemeinkosten (139,19 TL), die Zwischensumme ist dann 1.067,13 TL. Damit der Einheitspreis bei 1.159,92 TL bleibt, bleiben für den Gewinn 231,98 − 139,19 = 92,79 TL, also etwa 8,70 % der Zwischensumme. Runden Sie den Satz auf 8,7 % und rechnen zurück, erhalten Sie 92,84 TL; arbeiten Sie deshalb mit dem Betrag. Oft werden dieselben 25 % mit einer Marge auf den Verkaufspreis verwechselt; 231,98 TL sind 20 % des Verkaufspreises. Schreiben Sie im Angebot die Basis neben den Prozentsatz. 25 % aufschlagen und 25 % aus dem Preis herausnehmen ist nicht dasselbe.

### Fertige Vorlage

Ich habe diese Analyse in Excel aufgebaut, mit 3 weiteren Positionen, Preisliste, Lohn- und Gerätekosten und Vergleich der Lieferantenangebote. Orange Zellen sind Eingaben; ändern Sie Leistung, Preise oder Gemeinkosten, und Einheitspreis und Empfindlichkeitstabelle rechnen neu:

**[Vorlage Einheitspreisanalyse herunterladen (.xlsx)](/sablonlar/unit-rate-analysis.xlsx)**

## Checkliste zur Analyse

- Sind Einheit und Menge jedes Ansatzes je Einheit Arbeit angegeben (1 m², 1 m³, 1 Tonne)?
- Stehen Verschnittzuschläge in eigenen Zeilen mit Grund?
- Beruht die Leistung auf Daten der Baustelle oder einer verlässlichen Quelle?
- Enthalten die Gerätekosten Kraftstoff, Bediener und Stillstand?
- Passen Gemeinkosten und Gewinn zur Angebotsstrategie?
- Stehen Datum und Quelle der Preise in der Analyse?

## Häufige Fragen

**Ist ein Einheitspreis dasselbe wie eine Einheitspreisanalyse?**
Nein. Der Einheitspreis ist eine einzelne Zahl. Die Analyse ist die Rechnung, die zeigt, aus welchem Material, Lohn und Gerät sie besteht.

**Wie hoch sollen Gemeinkosten und Gewinn sein?**
Einen einzigen richtigen Satz gibt es nicht; er hängt von Größe, Dauer, Baustellenkosten und Wettbewerb ab. Wichtig ist, dass er in der Analyse offen steht und im ganzen Angebot gleich angewendet wird.

**Wie oft sollte man eine Analyse aktualisieren?**
Mindestens monatlich, wenn sich die Preise schnell bewegen. Für indexbasierte Anpassungen eignen sich die Logik der [Preisgleitung](/de/posts/price-escalation-calculation-turkish-public-works) und aktuelle Indizes.

**Wie entsteht ein neuer Preis für einen Nachtrag?**
Zuerst aus ähnlichen Positionen des Vertrags; gibt es keine, erstellen Sie eine Analyse nach dem Aufbau dieses Beitrags und legen sie dem Auftraggeber zur Freigabe vor. Der Ablauf steht unter [Nachträge und neue Einheitspreise](/de/posts/variations-and-new-unit-rates).
