---
title: "Paletten-Shuttle in tiefen Kanälen"
seo: "Was ist ein Paletten-Shuttle-AS/RS?"
description: "Im Shuttle-AS/RS fährt auf jeder Ebene ein Fahrzeug, die Paletten stehen im Kanal hintereinander. Kanaltiefe, Lift und Annahmen in 3D, im Vergleich mit anderen Typen."
answer: "Ein Paletten-Shuttle-AS/RS kommt ohne Regalbediengerät aus. Auf jeder Ebene bringt ein Schienenfahrzeug die Palette zum Kanal, ein kleines Shuttle trägt sie hinein, und ein Lift verbindet die Ebenen. Weil die Paletten hintereinander stehen, braucht es weniger Gassen, und die Dichte steigt; dafür ist nicht jede Palette direkt erreichbar."
date: 2026-12-25
updated: 2026-12-26
category: Maliyet
tags: [AS/RS, Shuttle, Shuttle-Regal, Lager, Regal]
---

Im Lager mit Regalbediengerät arbeitet ein Gerät je Gasse; ist es belegt, wartet die nächste Palette. Das Shuttle-Lager verteilt diese Arbeit auf die Ebenen. Auf 5 Ebenen können 5 Fahrzeuge gleichzeitig fahren. Die Grenze setzt dann der Lift. Wie in einem Wohnhaus mit nur einem Aufzug: Auch wenn auf jeder Etage ein Helfer steht, warten alle vor derselben Tür.

## So arbeitet das System

<div data-gorsel="asrs-mekik-sistem"></div>

1. Die Palette kommt über die Fördertechnik zum Lift und fährt auf ihre Ebene.
2. Das **Trägerfahrzeug** in der Gasse dieser Ebene bringt sie zum Kanal.
3. Das **Shuttle** verlässt das Trägerfahrzeug, fährt mit der Palette in den Kanal und setzt sie auf dem freien Platz ab.
4. Beim Auslagern läuft es umgekehrt.

Manche Systeme haben kein Trägerfahrzeug; ein 4-Wege-Shuttle fährt in Gasse und Kanal. Im Vorentwurf zählt beides als Fahrzeug je Ebene plus Lift.

## Maße des Moduls

<div data-gorsel="asrs-mekik-modul"></div>

- **Kanaltiefe:** Zahl der Paletten hintereinander. Das ist die wichtigste Entscheidung bei diesem Typ, sie reicht von wenigen bis zu 20 Paletten.
- **Kanalbreite:** eine Palette plus Platz für die Schienen auf beiden Seiten. Anders als im Regal mit Regalbediengerät teilen sich nicht 3 Paletten ein Feld, jeder Kanal hat eigene Schienen.
- **Ebenenabstand:** Höhe von Palette und Ladung plus Höhe von Shuttle und Schiene. Bei gleicher Palette ist er deshalb etwas größer.
- **Gassenbreite:** richtet sich nach Trägerfahrzeug und Palette.

## Die richtige Kanaltiefe

In einen Kanal kommt ein Artikel. Hat ein Artikel 6 Paletten, bleiben in einem Kanal für 20 Paletten 14 Plätze leer. Die Regel ist einfach: **Der Kanal sollte nicht tiefer sein als die Zahl der Paletten eines Artikels in derselben Charge.** Denken Sie an den Fahrgast ganz hinten im vollen Kleinbus: Will er an der ersten Haltestelle raus, müssen alle vor ihm aufstehen.

| Paletten je Artikel | Kanal 5 tief | Kanal 10 tief | Kanal 20 tief |
|---:|---:|---:|---:|
| 5 | 100 % voll | 50 % voll | 25 % voll |
| 10 | 100 % voll | 100 % voll | 50 % voll |
| 20 | 100 % voll | 100 % voll | 100 % voll |

Wird der Kanal nur von einer Seite bedient, geht die letzte Palette zuerst hinaus. Soll die erste zuerst hinaus, braucht der Kanal an beiden Enden eine Gasse. Bei Ware mit Ablaufdatum gehört diese Entscheidung ganz an den Anfang. Stellen Sie den neuen Joghurt im Kühlschrank nach vorn, läuft der hintere ab. Hier passiert dasselbe, nur mit Paletten.

## Unsere Annahmen

<div data-gorsel="asrs-kabul-mekik"></div>

Die Kapazität leite ich bei diesem Typ nicht allein aus der Zahl der Gassen ab, weil die Kanaltiefe von Projekt zu Projekt stark schwankt. Die Palettenkapazität wird aus dem Projekt eingetragen, Fahrzeuge und Lifte ergeben sich aus den Bewegungen je Stunde. Wegen der Kanalschienen steckt je Palette mehr Stahl darin als im Regal mit Regalbediengerät in der Halle.

## Rechenbeispiel

<div data-gorsel="asrs-ornek-mekik"></div>

Fahrzeuge lassen sich leicht ergänzen, ein Lift später nur schwer. Wird der Umschlag wachsen, sehen Sie den Liftschacht schon im ersten Entwurf vor. Wer je versucht hat, in ein fertiges Haus nachträglich einen Aufzug einzubauen, weiß, was das heißt.

## Vergleich der Typen

<div data-gorsel="asrs-kiyas-mekik"></div>

<div data-gorsel="asrs-kiyas-tablo"></div>

Das [Lager mit Regalbediengerät](/de/posts/pallet-stacker-crane-asrs) ist bei vielen Artikeln im Vorteil, das Shuttle-Lager bei vielen Paletten desselben Artikels. Auch Störungen wirken anders: Steht ein Regalbediengerät, wartet die ganze Gasse; steht ein Shuttle, ist nur diese Ebene betroffen. Gibt es nur einen Lift, legt sein Ausfall alle Ebenen still.

## Wann passt dieser Typ?

- Wenige Artikel, viele Paletten: Getränke, Lebensmittel, Kühllager.
- Viele Bewegungen je Stunde.
- Ein niedriges, aber breites Gebäude.
- Ein Umschlag, der über die Jahre wächst und mit weiteren Fahrzeugen mitwächst.

Auch ein Shuttle-Regal kann Dach und Fassade tragen. Dann gelten zusätzlich die Regeln der [Silobauweise](/de/posts/rack-supported-asrs-warehouse).

## Häufige Fragen

**Ist ein Shuttle-Regal mit Stapler auch ein AS/RS?**
Setzt ein Stapler das Shuttle von Kanal zu Kanal um, ist das System halbautomatisch. Erledigen Trägerfahrzeug, Lift und Software diese Arbeit, zählt es als AS/RS. Die halbautomatische Variante steht im [Beitrag über Regalarten](/de/posts/warehouse-racking-system-types).

**Braucht jede Ebene ein eigenes Shuttle?**
Nein. In manchen Systemen wechselt das Fahrzeug mit dem Lift die Ebene. Man braucht weniger Fahrzeuge, aber der Ebenenwechsel kostet Bewegungen je Stunde.

**Was passiert, wenn der Akku leer ist?**
Das Shuttle lädt zwischen den Aufträgen, auf dem Trägerfahrzeug oder an einem Ladepunkt. Rechnen Sie die Ladezeit in die Leistung ein und planen Sie ein Reservefahrzeug, wenn es zwischen den Schichten keine Pause gibt.
