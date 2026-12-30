---
title: "Wie Puffer einen Geschosstakt von 15 Tagen beeinflusst"
seo: "Der kritische Weg im Bauzeitenplan"
description: "Berechnen Sie den Puffer in einem Geschossplan von 15 Tagen und sehen Sie, wie Verzug bei Schalung und Technik den Endtermin verschiebt."
answer: "Ein Verzug, der kürzer ist als der Puffer eines Vorgangs, verschiebt den Endtermin nicht, solange alles andere gleich bleibt. Im Beispiel hat das Vorbereiten der Durchführungen 4 Tage Puffer; 2 Tage Verzug lassen das Ende bei Tag 15. Die Schalung liegt auf dem kritischen Weg, derselbe Verzug schiebt das Ende auf Tag 17. Der kritische Weg ist die Kette der Vorgänge mit Gesamtpuffer null."
date: 2026-05-15
updated: 2026-12-26
tags: [Bauzeitenplan, kritischer Weg, CPM, Primavera, Terminplanung]
---

In unserem Beispiel ist der Rohbau eines Geschosses in 6 Vorgänge geteilt und dauert 15 Tage. Die Durchführungen der Haustechnik haben 4 Tage Puffer: Sie können sich 4 Tage verschieben, ohne den Endtermin zu ändern. Bleibt alles andere gleich, ändern 2 Tage Verzug dort nichts am Endtermin. Trifft derselbe Verzug einen kritischen Vorgang, sieht es anders aus: Ist die Schalung 2 Tage zu spät, endet das Geschoss an Tag 17. Dieselbe Rechnung machen Sie jeden Morgen: Dauert der Kaffee 5 Minuten länger, trinken Sie ihn unterwegs. Verpassen Sie den Bus um 5 Minuten, verschiebt sich der Tag.

Der Plan zeigt, welche Vorgänge sich verschieben dürfen, ohne die Fertigstellung zu verzögern, sofern [Logik und Kalender aktuell sind](https://www.gao.gov/assets/d1689G.pdf).

<aside class="anlati" aria-label="Kurzes Beispiel">
<p>Vor der Abfahrt brauchen Sie den Autoschlüssel; den zweiten Koffer schneller zu laden bringt ohne ihn nichts. Auch nicht jede Verzögerung verschiebt das Bauende gleich.</p>
</aside>

## 1. Projektstrukturplan (PSP)

Zuerst wird die Arbeit in handhabbare Teile gegliedert: Block → Geschoss → Gewerk. Die Gliederung soll weder zu grob noch zu fein sein. Als Faustregel hat ein Vorgang die Größe, die eine Kolonne **in einigen Tagen bis wenigen Wochen** schafft. Passt dieselbe Gliederung zu den Kostenstellen, lassen sich Fortschritt und Kosten später leichter verbinden.

## 2. Abhängigkeiten

Für jeden Vorgang werden Vorgänger und Nachfolger festgelegt. Die meisten Beziehungen sind „Ende-Anfang“ (kein Beton vor fertiger Schalung), aber für einen realistischen Plan braucht es auch „Anfang-Anfang“ und Zeitabstände: Während der Rohbau oben wächst, können darunter die Wände beginnen. Ein Vorgang ohne Vorgänger oder Nachfolger (außer Anfang und Ende des Plans) ist ein Warnzeichen.

## 3. Dauer schätzen

Dauer = Menge ÷ (Zahl der Kolonnen × Leistung der Kolonne). Hier kommen die Leistungen aus Aufmaß und [Einheitspreisanalyse](/de/posts/how-to-do-unit-rate-analysis) wieder zum Einsatz. Zeiten, in denen „nicht gearbeitet wird, die aber vergehen“, wie Wetter, Aushärtung, Freigaben und Abnahmetermine, gehören als eigene Vorgänge in den Plan.

## 4. Der kritische Weg

Der kritische Weg ist die Kette der Vorgänge vom Anfang bis zum Ende **mit Gesamtpuffer null**. Ohne feste Termine oder abweichende Kalender schiebt jeder Tag Verzug auf dieser Kette das Ende um einen Tag. In der Praxis beobachtet man auch „fast kritische“ Vorgänge mit wenigen Tagen Puffer; eine kleine Störung macht sie kritisch. Beim Abendessen warten alle auf den Braten, auf den Salat wartet niemand. Der kritische Weg ist der Braten.

### Beispiel mit 6 Vorgängen

Teilen Sie den Rohbau eines Geschosses in 6 Vorgänge. Die Dauern sind Arbeitstage, der erste Vorgang beginnt am Ende von Tag 0. FAZ und FEZ sind frühester Anfang und frühestes Ende, SAZ und SEZ spätester Anfang und spätestes Ende.

| Vorgang | Vorgänger | Dauer | FAZ | FEZ | SAZ | SEZ | Puffer |
|---|---|---:|---:|---:|---:|---:|---:|
| A Bewehrung Stützen und Wände | – | 3 | 0 | 3 | 0 | 3 | **0** |
| B Beton Stützen und Wände | A | 2 | 3 | 5 | 3 | 5 | **0** |
| C Deckenschalung | B | 5 | 5 | 10 | 5 | 10 | **0** |
| D Durchführungen vorbereiten | A | 3 | 3 | 6 | 7 | 10 | 4 |
| E Deckenbewehrung und Einbau der Durchführungen | C, D | 4 | 10 | 14 | 10 | 14 | **0** |
| F Deckenbeton | E | 1 | 14 | 15 | 14 | 15 | **0** |

<div data-gorsel="ag"></div>

**Vorwärtsrechnung:** FAZ ist das größte FEZ der Vorgänger; FEZ = FAZ + Dauer. E wartet auf C (10) und D (6) und beginnt deshalb an Tag 10. **Rückwärtsrechnung:** SEZ ist das kleinste SAZ der Nachfolger; SAZ = SEZ − Dauer. **Gesamtpuffer** = spätester Anfang (SAZ) − frühester Anfang (FAZ); so viel Zeit ist verfügbar, ohne das Ende zu verschieben. **Freier Puffer** ist der Verzug, der den frühesten Anfang des nächsten Vorgangs nicht berührt: bei D sind das 10 − 6 = 4 Tage. Das [Beispiel zum Warten auf den Kran](/de/posts/crane-waiting-time-and-crew) zeigt 3 Folgen eines 2-stündigen Stillstands, je nach Puffer.

Der kritische Weg ist **A–B–C–E–F**, das Geschoss dauert 15 Tage. Kommen die Durchführungen 4 Tage später, verzögert sich das Geschoss nicht; am fünften Tag läuft der kritische Weg über D. 2 Tage Verzug bei der Schalung schieben das Ende auf Tag 17.

Tragen Sie die Vorgänge auf A–B–C–E–F mit Personalzahlen in die **[Vorlage der 3-Wochen-Vorschau](/sablonlar/three-week-look-ahead.xlsx)** ein, halten Sie den Tag stundenweise im [Bautagesbericht](/de/posts/daily-site-report-guide) fest und lesen Sie den Wert am Monatsende mit dem [Fertigstellungswert](/de/posts/earned-value-analysis-evm).

<aside class="anlati" aria-label="Kurzes Beispiel">
<p>Schneiden Sie den Salat fünf Minuten später, merkt es niemand; setzen Sie den Reis fünf Minuten später auf, verschiebt sich das Essen. Der Reis liegt auf dem kritischen Weg, der Salat hat Puffer.</p>
</aside>

## 5. Ressourcenausgleich

Ein Plan, der nach seinen Abhängigkeiten stimmt, lässt sich nicht ausführen, wenn er in derselben Woche 3 Schalungskolonnen verlangt. Erst mit begrenzten Ressourcen wie Kolonnen und Kranen zeigt sich die realistische Dauer. Bei Hochhäusern ist der Turmdrehkran oft der eigentliche Engpass.

2 Beispiele mit denselben 6 Vorgängen. Im ersten ist die Technikkolonne bis Tag 5 in einem anderen Geschoss, im zweiten kommt die Schalungskolonne 2 Tage später:

| Ausgleich | Vorher | Nachher | Ende des Geschosses |
|---|---|---|---|
| D wandert 2 Tage | Tage 3–6 | Tage 5–8 | Bleibt Tag 15, Puffer sinkt von 4 Tagen auf 2 |
| C wandert 2 Tage | Tage 5–10 | Tage 7–12 | Wandert von Tag 15 auf **Tag 17** |

## 6. Basisplan und Fortschreibung

Der freigegebene Plan wird als **Basisplan** eingefroren. Danach trägt man jede Woche oder jeden Monat tatsächliche Anfangs- und Endtermine und Restdauern ein. Der Vergleich von Basisplan und aktuellem Plan zeigt, wo der Verzug begann, und wird Anträgen auf Bauzeitverlängerung beigelegt. Wer sein Gewicht am ersten Diättag nicht notiert, weiß nach 2 Monaten nicht, wie viel er abgenommen hat.

## Häufige Fehler

- Einen festen Endtermin setzen und so den kritischen Weg verdecken.
- Planfreigaben und Materialbeschaffung im Plan weglassen.
- Den Plan nur für den Bericht fortschreiben, ohne mit der Baustelle zu sprechen.

## Checkliste zum Plan

- Hat jeder Vorgang mindestens einen Vorgänger und einen Nachfolger (keine offenen Enden)?
- Sind die Dauern so bemessen, dass eine Kolonne sie in einigen Tagen bis wenigen Wochen schafft?
- Stehen Lieferungen, Freigabefristen und Prüftermine als Vorgänge im Plan?
- Ist der kritische Weg logisch, oder entsteht er künstlich durch feste Termine?
- Ist ein Basisplan gespeichert und der Rhythmus der Fortschreibung vereinbart?
- Hält das Ressourcendiagramm die Personalzahl auf einem Niveau, das die Baustelle trägt?

## Häufige Fragen

**Wie findet man den kritischen Weg?**
Die Vorwärtsrechnung liefert frühesten Anfang und Ende jedes Vorgangs, die Rückwärtsrechnung den spätesten. Vorgänge, deren früheste und späteste Termine gleich sind, also mit Puffer null, bilden den kritischen Weg. Die Software rechnet das selbst; wichtig ist, die Abhängigkeiten richtig einzugeben.

**Wem gehört der Puffer?**
Schweigt der Vertrag, ist es strittig. In der Praxis behandeln viele Verträge den Puffer als Eigentum des Projekts, sodass profitiert, wer ihn zuerst nutzt. Klären Sie diese Klausel vor der Unterschrift.

**Wie oft wird der Plan fortgeschrieben?**
Meist monatlich, zusammen mit der Abrechnung; bei schneller Arbeit alle 2 Wochen. Bei jeder Fortschreibung werden Ist-Termine eingetragen, Restdauern neu geschätzt und mit dem Basisplan verglichen.

**Primavera oder MS Project?**
Primavera P6 ist bei großen Projekten mit vielen Beteiligten verbreitet, MS Project bei mittleren. In beiden hängt das Ergebnis von Gliederung, Abhängigkeiten und Fortschreibung ab.

Den Schritt vom Plan zu den Monatsausgaben zeigt der [Beitrag zu Cashflow und S-Kurve](/de/posts/cash-flow-and-s-curve).
