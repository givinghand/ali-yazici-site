---
title: "Warum 2 Methoden der Preisgleitung verschiedene Beträge liefern"
seo: "Wie wird die Preisgleitung berechnet?"
description: "Warum weichen allgemeiner und gewichteter Index bei 10 Millionen TL ab? Die Wirkung von Monat, Gewicht und Rundung."
answer: "Bei öffentlichen Bauaufträgen in der Türkei gilt für die Preisgleitung F = An × B × (Pn − 1). An ist der Betrag, für den sie gilt, B ein fester Beiwert (0,90) und Pn das Indexverhältnis. In der allgemeinen Methode kommt Pn aus einem Index, in der gewichteten aus 8 Gliedern mit den Gewichten der Vergabeunterlagen. Im Beispiel mit 10 Millionen TL unterscheiden sich die Ergebnisse um 582.976,35 TL. Welche Methode gilt, bestimmen Vertrag und Vergabeunterlagen."
date: 2026-04-24
updated: 2026-12-26
tags: [Preisgleitung, Abschlagsrechnung, Yİ-ÜFE, TÜFE, öffentliche Vergabe]
---

Die Preisgleitung lässt sich auf 2 Arten berechnen: mit dem allgemeinen Index oder mit einer gewichteten Formel. Im Beispiel mit 10 Millionen TL liegen die 2 Ergebnisse **582.976,35 TL** auseinander. Bei einem öffentlichen Bauauftrag in der Türkei hängt die geltende Methode von Vergabe- und Vertragsunterlagen ab. Um den Unterschied zu verstehen, vergleichen Sie Indexcodes und Monate.

Wird ein Index aus dem falschen Monat oder der falschen Reihe gewählt, stimmt die Formel, das Ergebnis trotzdem nicht. Der [Rechner für die Preisgleitung](/de/tools/price-escalation) lädt die Indizes der gewählten Monate; vergleichen Sie die Codes mit Ihren Vergabeunterlagen.

<aside class="anlati" aria-label="Kurzes Beispiel">
<p>Angenommen, ein Sesamkringel kostete am Tag der Einigung 10 Lira und am Tag der Ausführung 15; wer wie viel von den 5 Lira trägt, sollte vorher geklärt sein. Die Preisgleitformel regelt das mit amtlichen Indizes statt nach Schätzung.</p>
</aside>

## Die Formel

**F = An × B × (Pn − 1)**

- **An:** der Abrechnungsbetrag, für den die Gleitung gilt. Der Wert der Arbeit zu Vertragspreisen, die nach freigegebenem Plan in diesem Monat fällig ist.
- **B:** ein fester Beiwert, **0,90**. Die Gleitung wird für 90 % der Zahlung berechnet; die übrigen 10 % gelten als Gewinn des Auftragnehmers und erhalten keine.
- **Pn:** der Gleitbeiwert. Er zeigt als gewichteten Wert, wie viel teurer die Kosten vom Vergabemonat bis zum Ausführungsmonat geworden sind.

## Wie entsteht Pn?

Für Vergaben, die ab dem 28. März 2022 bekannt gemacht wurden, hat die Formel ein eigenes Dieselglied:

**Pn = a(İn/İo) + b1(Çn/Ço) + b2(Dn/Do) + b3(AYn/AYo) + b4(Yn/Yo) + b5(Kn/Ko) + b6(Gn/Go) + c(Mn/Mo)**

| Gewicht | Anteil | Quelle |
|---|---|---|
| a | Lohn | Verbraucherpreise (TÜFE), allgemein |
| b1 | Mineralische Erzeugnisse wie Zement, Beton, Ziegel | Erzeugerpreise 23 |
| b2 | Eisen und Stahl | Erzeugerpreise 24 |
| b3 | Diesel | EPDK-Verkaufspreis, TL/Liter |
| b4 | Sonstige feste und flüssige Brennstoffe | Erzeugerpreise 19 |
| b5 | Holz- und Korkwaren | Erzeugerpreise 16 |
| b6 | Übrige Materialien | Erzeugerpreise, allgemein |
| c | Maschinen und Geräte | Erzeugerpreise 28 |

Diesel nutzt einen Preis, keinen Index: AYo ist der Preis am Tag der Vergabe, AYn der Durchschnitt des Ausführungsmonats, beide ohne Mehrwertsteuer. Früher bekannt gemachte Arbeiten haben kein Dieselglied und eine andere Reihenfolge der Gewichte; prüfen Sie die Tabelle, die für Ihr Datum und Ihre Unterlagen gilt. Die Beiwerte legt **der Auftraggeber in den Vergabeunterlagen** fest; sie ergeben zusammen 1 und dürfen während der Ausführung nicht geändert werden.

- **Basisindex „o“:** der Index des Monats, in den der Vergabetag fällt.
- **Aktueller Index „n“:** der Index des Monats, in dem die Arbeit nach freigegebenem Bauzeitenplan fällig ist. Nicht der Monat, in dem die Rechnung entsteht.
- Für **Lohn** gilt der allgemeine Index TÜFE von TurkStat, für Material- und Maschinengruppen die Indizes Yİ-ÜFE (Erzeugerpreise im Inland).

Manche Verträge schreiben statt der gewichteten Formel den **allgemeinen Index** vor. Dann ist Pn einfach das Verhältnis aktuell/Basis des allgemeinen Index Yİ-ÜFE.

## Ein Beispiel

Die Vergabe fand im November 2025 statt, und der Plan sieht für November 2026 Arbeit im Wert von 10.000.000 TL vor. Dieselbe Rechnung ergibt mit den 2 Methoden 2 Ergebnisse:

| | Allgemeiner Index | Gewichtete Formel |
|---|---:|---:|
| Verwendeter Index | Yİ-ÜFE allgemein | TÜFE und Untergruppen von Yİ-ÜFE |
| Pn | 1,279969 | 1,344744 |
| Mit gerundetem Beiwert | 10.000.000 × 0,90 × 0,279969 ≈ 2.519.721 TL | 10.000.000 × 0,90 × 0,344744 ≈ 3.102.696 TL |
| **Gleitung in voller Genauigkeit** | **2.519.722,47 TL** | **3.102.698,82 TL** |
| Im Werkzeug öffnen | [Beispiel allgemeiner Index](/de/tools/price-escalation/#?ornek=genel) | [Beispiel gewichtet](/de/tools/price-escalation/#?ornek=1) |

| In der Formel | Im Beispiel (allgemeiner Index) |
|---|---|
| An, Abrechnungsbetrag | 10.000.000 TL |
| B, fester Beiwert | 0,90 |
| Pn − 1, Steigerung | 1,279969 − 1 = 0,279969 |
| **F = An × B × (Pn − 1)** | **10.000.000 × 0,90 × 0,279969 ≈ 2.519.721 TL** |

Pn ist in der Tabelle auf 6 Stellen gerundet, deshalb weicht die Rechnung von Hand um einige Lira ab; das Werkzeug nutzt den ungerundeten Beiwert. Prüfen Sie in den Vergabeunterlagen, wie viele Stellen die amtliche Rechnung verwendet.

Die gewichtete Spalte nutzt Beispielgewichte: a = 0,30, b1 = 0,20, b2 = 0,20, b3 (Diesel) = 0, b4 = 0,10, b5 = 0,05, b6 = 0,05, c = 0,10. Der Unterschied von 582.976,35 TL entsteht, weil der Korb aus diesen Gewichten schneller stieg als der allgemeine Index; andere Gewichte können das Ergebnis umkehren. Lesen Sie die geltende Methode im Vertrag, nicht aus der Höhe des Ergebnisses.

<aside class="anlati" aria-label="Kurzes Beispiel">
<p>Auch wenn die allgemeine Inflation niedrig wirkt, trifft teureres Fleisch Ihr Budget stärker, wenn bei Ihnen meist Fleisch auf den Tisch kommt. Überwiegt bei Ihrem Auftrag der Stahl, liefert die gewichtete Formel ebenso ein anderes Ergebnis als der Gesamtindex.</p>
</aside>

Berechnen Sie die Gleitung für jeden Monat und führen Sie die laufende Summe; dieselbe Zeile kommt in den Cashflow-Plan.

## Negative Preisgleitung

Fällt Pn unter 1 (der Index sinkt), ist die Gleitung **negativ** und wird von der Rechnung abgezogen. In diesem Fall wird die Vorauszahlung nicht von An abgezogen. Liegt Pn über 1, geht die in dieser Rechnung verrechnete Vorauszahlung zuerst von An ab. Zeiten sinkender Indizes sind selten, aber die gewichtete Formel kann negativ werden, vor allem bei schwankenden Posten wie Eisen und Stahl.

| Pn | Rechnung | Gleitung | Bedeutung |
|---|---|---:|---|
| 1,03 | 10.000.000 × 0,90 × 0,03 | **+270.000 TL** | Kommt zur Rechnung hinzu |
| 0,97 | 10.000.000 × 0,90 × (−0,03) | **−270.000 TL** | Wird von der Rechnung abgezogen |

Das Minuszeichen ist kein Fehler; es zeigt, dass der Index seit dem Vergabemonat um 3 % gefallen ist. Die Waage neigt sich in beide Richtungen: Fallen die Preise, geht die Differenz an den Auftraggeber.

## Häufige Fehler

1. **Den Index des Rechnungsmonats nehmen.** Es zählt der Monat im Bauzeitenplan. Liegt der Verzug beim Auftragnehmer, gilt der **niedrigere** Index von Planmonat und tatsächlichem Monat.
2. **Mit Beispielgewichten rechnen.** Die Beiwerte sind Teil des Vertrags; nur die Werte der Unterlagen zählen.
3. **Die falsche Indexzeile lesen.** Verrutschte Zeilencodes in den Untergruppen sind ein häufiger Fehler. 2 Personen sollten prüfen, dass jeden Monat dieselbe Tabelle und Zeile gelesen wird.
4. **Den Basismonat mit dem Vertragsmonat verwechseln.** Basismonat ist der Monat des Vergabetags (Angebotstags).
5. **Die Gleitung im Cashflow vergessen.** Bei hoher Teuerung erreicht sie einen spürbaren Teil der Zahlung; fehlt sie im Finanzplan, wird das Betriebskapital unerwartet knapp.

## Checkliste zur Rechnung

- Wurden Gleitklausel und Beiwerte (a, b1–b6, c) genau aus den Vertragsunterlagen übernommen?
- Ist der Basisindex der Monat des Angebotstags?
- Ist der aktuelle Index der des Monats, in dem die Arbeit nach Plan fällig war?
- Wurde bei Verzug des Auftragnehmers der niedrigere Index angesetzt?
- Wurden Vorauszahlungen und vertragsfremde Beträge aus An herausgenommen?
- Wurden die Indexzeilen jeden Monat aus derselben Tabelle gelesen und von einer zweiten Person geprüft?

## Häufige Fragen

**Gilt die Preisgleitung auch bei privaten Verträgen?**
Nur, wenn der Vertrag es sagt. In privaten Verträgen legen die Parteien Formel und Indizes frei fest; die Formel der öffentlichen Aufträge dient oft als Muster, ist aber nicht Pflicht.

**Welcher Monat ist der Basisindex?**
Der Monat, in den der Vergabetag (Angebotstag) fällt, nicht der Monat der Vertragsunterschrift.

**Bei welchen Arbeiten gibt es ein Dieselglied?**
Bei öffentlichen Vergaben, die ab dem 28. März 2022 bekannt gemacht wurden. In deren Gewichtstabelle steht b3 für Diesel. Prüfen Sie bei früheren Arbeiten anhand des Zeitraums und der Unterlagen, wofür b3 steht.

**Woher kommen die Indizes?**
Aus den Untergruppen der Erzeugerpreise und den Verbraucherpreisen von TurkStat. Der [Rechner für die Preisgleitung](/de/tools/price-escalation) dieser Seite lädt die Reihen automatisch.

**Fällt auf die Preisgleitung Mehrwertsteuer an?**
Da sie als Teil der Rechnung gestellt wird, meist ja. Klären Sie die steuerliche Behandlung Ihres Vertrags mit Ihrer Buchhaltung.

<p class="fine">Nur allgemeine Information; für die amtliche Berechnung gelten Ihr Vertrag, die Vergabeunterlagen und die von TurkStat veröffentlichten Tabellen.</p>

## Quellen

- [Grundsätze zu Preisdifferenzen bei Arbeiten nach dem Vergabegesetz 4734 (Amtsblatt 31.08.2013, Nr. 28751; Text des Ministeriums, auf Türkisch)](https://webdosya.csb.gov.tr/db/yfk/icerikler//8-yap-m--sler-nde-uygulanacak-f-yat-fark-na--l-sk-n-esaslar-29.11.2013-ve-sonrasi-20190924100020.doc): Formel und Gewichte stehen in Artikel 5.
- [Konsolidierter Text mit Änderungen (30.10.2023, auf Türkisch)](https://webdosya.csb.gov.tr/db/corum/icerikler/yap-m_-sler-nde_uygulanacak_f-yat_fark-na_-l-sk-n_esaslar_deg-s-kl-kler_-slenm-s-20231030134645.pdf)
- [Mitteilung der türkischen Vergabebehörde, 30.07.2025: Änderungen der Vorschriften (auf Türkisch)](https://ihale.gov.tr/Duyuru/759/kamu_ihale_mevzuatinda_degisiklik_duyurusu.html)
- Präsidialbeschluss 5202 (Amtsblatt 24.02.2022, Nr. 31760): die Änderung, die für nach dem 28.03.2022 bekannt gemachte Arbeiten das Dieselglied einführte.
- [Datenportal von TurkStat](https://data.tuik.gov.tr): Tabellen der Untergruppen der Erzeugerpreise und der Verbraucherpreise.
- [Türkische Vergabebehörde](https://www.kik.gov.tr): geltende Vorschriften und Entscheidungen (auf Türkisch).
