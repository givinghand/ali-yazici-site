---
title: "Quand le rayonnage porte le bâtiment"
seo: "Entrepôt autoportant (rack-clad) AS/RS : définition"
description: "Dans un entrepôt autoportant, le toit et la façade reposent sur le rayonnage. Lignes sismiques, contreventements, traverses et ancrages en 3D, comparés aux autres AS/RS."
answer: "Dans un entrepôt autoportant (rack-clad), le rayonnage porte à la fois les palettes et le bâtiment : les fermes du toit et le bardage sont fixés directement aux montants. Il n’y a plus de charpente séparée, mais le rayonnage reprend aussi la neige, le vent et le séisme. Le tonnage d’acier, les liaisons sismiques et les ancrages deviennent les données principales du budget."
date: 2026-12-25
updated: 2026-12-26
category: Maliyet
tags: [AS/RS, entrepôt autoportant, charpente métallique, séisme, entrepôt]
---

D’habitude, on construit le bâtiment puis on pose le rayonnage. Ici, l’ordre s’inverse : le rayonnage monte, puis on y fixe le toit et la façade. Une seule structure en remplace 2. Cet article montre ce qu’elle porte et comment on la compte en avant-projet. Comme si, au lieu de poser la bibliothèque dans la pièce, on construisait la pièce autour de la bibliothèque.

## Que porte le rayonnage ?

<div data-gorsel="asrs-kabuk-sistem"></div>

Le montant descend le poids des palettes jusqu’au sol. Dans ce type, 3 charges s’ajoutent sur le même montant :

- **du toit :** fermes, couverture et neige,
- **de la façade :** poids du bardage et vent,
- **du séisme :** l’effort horizontal des palettes, de l’acier et de l’enveloppe réunis.

La disposition des palettes est la même que dans l’[entrepôt à transstockeurs](/fr/posts/pallet-stacker-crane-asrs). La largeur d’allée, la longueur de travée et le pas vertical suivent les mêmes règles. Ce qui change, c’est le rôle de l’acier et l’ordre des travaux.

## Ordre de montage

1. On coule la fondation et on implante les ancrages.
2. On monte les modules de rayonnage, puis on contrôle l’aplomb et l’alignement.
3. On pose les rails et les transstockeurs. Une fois le toit fermé, il est difficile de faire entrer une machine.
4. On fixe les lisses de façade et les fermes au rayonnage.
5. On pose le bardage de façade, puis la couverture.

Jusqu’à la fin du bardage, le rayonnage reste à l’air libre. Le vent n’agit pas comme sur le bâtiment fini ; l’étude de structure doit donc fixer les contreventements provisoires. C’est comme un parapluie à moitié ouvert dans le vent : fermé ou bien ouvert, on sait à quoi s’attendre ; le plus délicat est entre les deux.

## Lignes sismiques

<div data-gorsel="asrs-deprem"></div>

La machine prend des 2 côtés de l’allée : N allées donnent donc 2N rangées. Les 2 rangées de rive sont seules, chacune reliée à sa propre ligne côté mur. Les rangées du milieu forment des paires dos à dos, et chaque paire partage une ligne. On obtient 2 + (N − 1), soit **N + 1** lignes.

L’étude de structure fixe la fréquence des liaisons : à chaque poteau, ou tous les 2, 3 ou 5 poteaux. Plus l’espacement est grand, moins il y a de liaisons et de main-d’œuvre. Dans une chaîne humaine, se tenir tous par la main ou seulement 1 sur 3, ce n’est ni le même effort ni la même tenue. Cet équilibre se calcule, il ne s’estime pas à l’œil.

## Traverses et diagonales

L’avant-projet pose 2 questions : y a-t-il des traverses sismiques, y a-t-il des diagonales sismiques ?

- **S’il n’y a ni l’une ni l’autre,** seuls les montants sont reliés entre eux, et la main-d’œuvre reste faible.
- **S’il y a les deux,** on divise la hauteur du bâtiment en tranches de 5 m. Chaque tranche compte **2 diagonales** et **une traverse**.

À 30 m, 30 ÷ 5 = 6 tranches : 12 diagonales et 6 traverses par module. Mettre ces pièces en place et les fixer est bien plus difficile que de poser les montants. Compter chaque pièce comme 3 montants dans la main-d’œuvre donne un résultat plus réaliste.

## Sous le pied

<div data-gorsel="asrs-ankraj"></div>

On compte **4 ancrages** par pied. Le perçage, le scellement chimique, le contrôle du couple et le mortier sous la platine sont des travaux distincts, mais chaque quantité part du nombre de pieds. Un entrepôt de 2 448 pieds demande 9 792 ancrages. Ce qui a l’air de rien sur 1 pied devient des semaines une fois multiplié par 2 448.

## Nos hypothèses

<div data-gorsel="asrs-kabul-kabuk"></div>

Ces valeurs servent en avant-projet, quand les données manquent. Dès que l’étude de structure donne le tonnage, le nombre de pieds et l’espacement sismique, elles remplacent les hypothèses de l’[outil de budget](/fr/tools/asrs-turnkey).

## Face aux autres types

<div data-gorsel="asrs-kiyas-kabuk"></div>

<div data-gorsel="asrs-kiyas-tablo"></div>

Ramenez les 2 budgets au même périmètre. Si vous oubliez la charpente du bâtiment séparé à côté du rayonnage intérieur, l’autoportant paraît plus cher qu’il ne l’est. La couverture et le bardage existent dans les 2 cas. Ce serait comparer le loyer d’un meublé avec celui d’un appartement vide.

## Quand le choisir ?

- Pour un bâtiment neuf, haut et réservé au stockage.
- Quand la hauteur augmente : la charpente séparée coûte plus cher et l’avantage de cette solution grandit.
- Si la disposition reste la même longtemps. Le rayonnage est le bâtiment : on ne peut pas le démonter pour changer de plan.

Il ne convient pas à un bâtiment existant. Pour un entrepôt bas, chiffrez les 2 solutions côte à côte.

## Questions fréquentes

**Faut-il un permis de construire ?**
Oui. Le rayonnage est la structure porteuse, il est donc traité comme un bâtiment. Réglez la liste des pièces avec l’administration avant de lancer l’étude.

**Les palettes restent-elles en place en cas de séisme ?**
C’est une question de conception. Le calcul sismique du rayonnage suit l’EN 16681 et le règlement parasismique local ; le glissement des palettes sur les lisses est aussi vérifié. Les normes sont réunies dans le [guide des normes AS/RS](/fr/posts/asrs-standards-guide-fem-en-vdi).

**Le nombre de lignes est-il vraiment égal aux allées plus une ?**
Oui. 6 allées donnent 12 rangées : 2 rangées de rive et 5 paires dos à dos. 2 lignes de rive et 5 lignes communes font 7.
