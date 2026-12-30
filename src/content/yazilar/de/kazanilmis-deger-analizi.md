---
title: "Kosten- und Terminleistung aus dem Fertigstellungswert lesen"
seo: "Fertigstellungswertanalyse (Earned Value, EVM)"
description: "Kosten- und Terminleistung mit PV, EV und AC messen und CPI und SPI zum selben Stichtag deuten."
answer: "Der verbrauchte Anteil des Budgets zeigt nicht den tatsächlichen Fortschritt. Die Fertigstellungswertanalyse (EVM) vergleicht den Budgetwert der erledigten Arbeit (EV) mit den Istkosten (AC) und dem Planwert (PV) zum selben Stichtag: CPI = EV ÷ AC und SPI = EV ÷ PV. Auch bei verspäteter Arbeit treffen sich EV und PV am Ende, prüfen Sie den Endtermin also gesondert."
date: 2026-06-19
updated: 2026-12-26
tags: [Fertigstellungswert, EVM, Kostenkontrolle, Terminplanung, Berichtswesen]
---

Sie kochen einen großen Topf Eintopf, 60 % des Einkaufsgelds sind weg. Die Zwiebeln sind geschnitten, der Topf ist noch leer. Viel Geld ausgegeben heißt nicht viel gekocht.

Dass 60 % des Budgets ausgegeben sind, sagt wenig darüber, wie viel fertig ist. Ermitteln Sie zuerst den Budgetwert der erledigten Arbeit. Verglichen mit den Istkosten zum selben Stichtag ergibt er die Kostenleistung, verglichen mit dem Planwert den Fortschritt gegenüber dem Terminplan.

Das ist die **Fertigstellungswertmethode** (Earned Value Management, [EVM](https://www.energy.gov/sites/default/files/maprod/documents/EVMModule6.pdf)).

<aside class="anlati" aria-label="Kurzes Beispiel">
<p>Die Hälfte eines Buches bezahlt zu haben heißt nicht, die Hälfte gelesen zu haben. Auch das halbe Budget auszugeben heißt nicht, dass die halbe Arbeit fertig ist.</p>
</aside>

## 3 Grundgrößen

- **PV (Planwert):** Budgetwert der Arbeit, die nach Bauzeitenplan bis heute erledigt sein sollte. Er ist die Planlinie der [S-Kurve](/de/posts/cash-flow-and-s-curve).
- **EV (Fertigstellungswert):** Budgetwert der bis heute **tatsächlich erledigten** Arbeit. Ausgeführte Menge × Einheitspreis im Budget.
- **AC (Istkosten):** Der für die erledigte Arbeit tatsächlich ausgegebene Betrag.

<aside class="anlati" aria-label="Kurzes Beispiel">
<p>Sie fahren 200 Kilometer; nach zwei Stunden sollten es 100 sein, es sind 80, und der Tank ist leerer als erwartet. SPI sagt, wie weit Sie zurückliegen, CPI, wie teuer Sie den Sprit verbraucht haben.</p>
</aside>

## Abweichungen und Kennzahlen

- **Kostenabweichung** CV = EV − AC. Ist sie negativ, kostet die Arbeit mehr als im Budget.
- **Terminabweichung** SV = EV − PV. Ist sie negativ, liegen wir hinter dem Plan.
- **CPI** = EV ÷ AC. Unter 1 bringt jede ausgegebene Lira weniger als eine Lira Leistung.
- **SPI** = EV ÷ PV. Unter 1 geht es langsamer voran als geplant.

## Ein Beispiel

Kumulierte Werte eines Projekts mit einem Budget (BAC) von 10.000.000 TL; dieselben Zahlen stehen als Beispiel in der Vorlage:

| Monat | PV | EV | AC | CPI = EV ÷ AC | SPI = EV ÷ PV | EAC = BAC ÷ CPI |
|---|---:|---:|---:|---:|---:|---:|
| 1 | 500.000 | 450.000 | 480.000 | 0,94 | 0,90 | 10.666.667 |
| 2 | 1.300.000 | 1.200.000 | 1.320.000 | 0,91 | 0,92 | 11.000.000 |
| 3 | 2.600.000 | 2.300.000 | 2.550.000 | 0,90 | 0,88 | 11.086.957 |
| 4 | 4.200.000 | 3.700.000 | 4.100.000 | 0,90 | 0,88 | 11.081.081 |
| 5 | 5.800.000 | 5.100.000 | 5.650.000 | 0,90 | 0,88 | 11.078.431 |

Die 3 Werte und 2 Kennzahlen des Monats 1 mit vollem Namen:

| Kürzel | Name | Monat 1 |
|---|---|---:|
| PV | Planwert | 500.000 TL |
| EV | Fertigstellungswert | 450.000 TL |
| AC | Istkosten | 480.000 TL |
| **CPI** | Kostenkennzahl, EV ÷ AC | **0,94** |
| **SPI** | Terminkennzahl, EV ÷ PV | **0,90** |

**Monat 1:** CPI = 450.000 ÷ 480.000 = 0,9375. Jede ausgegebene 1 TL brachte 0,94 TL Leistung. SPI = 450.000 ÷ 500.000 = 0,90; die Arbeit liegt 10 % hinter dem Plan. Bleibt die Kostenleistung so, ergibt sich EAC = 10.000.000 ÷ 0,9375 = 10.666.666,67 TL.

**Monat 5:** Die Prognose liegt **1.078.431 TL** oder 10,8 % über dem Budget. Im Monat 1 waren es 666.667 TL; ab Monat 2 pendelte sich der CPI um 0,90 ein. Die Abweichung blieb nicht auf Monat 1 beschränkt, sie hielt sich 4 Monate auf demselben Niveau. Um die restlichen 4.900.000 TL Arbeit im Budget zu schaffen, müsste der CPI ab jetzt 4.900.000 ÷ 4.350.000 = 1,13 betragen. Bisher liegt er bei 0,90; schreiben Sie also Position für Position auf, was sich ändern soll. Können Sie das nicht, sprechen Sie noch diesen Monat über eine Budgetanpassung. Das ist der Unterschied zwischen einer schlechten Woche und einer Gewohnheit von 4 Monaten. Das eine holt man auf, für das andere muss man die Ernährung umstellen.

## In der Praxis

1. **Dieselbe Gliederung:** EVM funktioniert nur, wenn Bauzeitenplan, Budget und Kostenbuchung gleich gegliedert sind. Warum der Plan zu den Kostencodes passen muss, steht im [Beitrag zum Bauzeitenplan](/de/posts/construction-schedule-and-critical-path).
2. **Fortschritt messen:** Wie verlässlich EV ist, hängt von der Fortschrittsmessung ab. Nutzen Sie nach Möglichkeit aufgemessene Mengen statt geschätzter Prozente.
3. **Kosten rechtzeitig buchen:** Kommt AC einen Monat zu spät, sieht der CPI trügerisch gut aus. Erledigte, aber noch nicht berechnete Arbeit gehört als Abgrenzung hinein.
4. **Wirkung der Inflation:** Bei hoher Inflation wächst AC gegenüber den Budgetpreisen. Zeigen Sie beim Deuten des CPI Preissteigerung und Erlöse aus Preisgleitung getrennt.

## Was EVM nicht sagt

EVM zeigt, dass ein Problem besteht und wie groß es ist, aber nicht **warum**. Ist der CPI niedrig: Sank die Leistung, stieg der Verschnitt, wurden Einheitspreise teurer? Die Antwort liefert die Analyse der einzelnen Positionen. 39 °C Fieber sagen Ihnen, dass Sie krank sind, aber nicht warum. Das Thermometer hat seine Arbeit getan, der Rest ist Sache des Arztes.

## Checkliste zum Einrichten

- Ist das Budget auf die Vorgänge des Plans oder den Projektstrukturplan verteilt?
- Ist für jeden Vorgang festgelegt, wie Fortschritt gemessen wird (Menge, Meilenstein, Prozent)?
- Lassen sich die Istkosten mit denselben Codes aus der Buchhaltung abrufen?
- Werden PV, EV und AC zum selben Stichtag gemessen?
- Zeigt der Bericht CPI, SPI und die Prognose der Gesamtkosten (EAC) auf einer Seite?

## Häufige Fragen

**Was bedeutet ein CPI unter 1?**
Die bisher erledigte Arbeit hat mehr gekostet als ihr Budgetwert. Was bis zum Projektende geschieht, braucht eine eigene Annahme. Ein CPI von 0,90 heißt zum Beispiel, dass für 1 ausgegebene Einheit 0,90 Einheiten Arbeit geliefert wurden.

**Warum führt der SPI gegen Ende in die Irre?**
Auch bei verspäteter Arbeit können EV und PV am Ende zusammenfallen, dann zeigt der SPI 1. Er nennt keine Verzugstage; prüfen Sie kritischen Weg und Endtermin im Plan gesondert.

**Wie wird EAC berechnet?**
Bleibt die Kostenleistung gleich, gilt EAC = BAC ÷ CPI. BAC ist das Gesamtbudget. Ist noch nichts erledigt, sind EV und CPI null; für diesen Monat wird EAC nicht berechnet und die Zelle zeigt „noch nicht berechnet“. Ist AC null, ist der CPI nicht definiert.

**Lohnt sich EVM bei kleinen Projekten?**
Vereinfacht ja. PV, EV und AC monatlich für einige Hauptpositionen zu verfolgen, reicht, um Probleme früh zu sehen. Als Planwert kann die [S-Kurve](/de/posts/cash-flow-and-s-curve) dienen.

**[Vorlage für den Fertigstellungswert (EVM) herunterladen (.xlsx)](/sablonlar/earned-value-evm.xlsx)** · [Alle Vorlagen](/de/templates)
