---
title: "Stockage de palettes par transstockeur"
seo: "AS/RS palettes : concevoir un entrepôt à transstockeurs"
description: "Largeur d’allée, longueur de travée, pas vertical et type de palette fixent la capacité d’un entrepôt à transstockeurs. Dessins 3D, hypothèses et comparaison des types d’AS/RS."
answer: "Dans un AS/RS à transstockeurs, une machine guidée sur rail travaille dans chaque allée et dessert les rayonnages des 2 côtés. En avant-projet, on prend une allée de 1,5–1,8 m pour la palette Europe et de 1,7–2,0 m pour la palette 1000 × 1200 mm. La capacité est le produit des allées, de la profondeur, des niveaux et des palettes par travée."
date: 2026-12-25
updated: 2026-12-26
category: Maliyet
tags: [AS/RS, transstockeur, entrepôt, rayonnage à palettes, rayonnage]
---

Combien de palettes tiennent dans le même bâtiment ? La réponse se cache dans les quelques centimètres entre 2 palettes. Si la longueur de travée, la largeur d’allée et le pas vertical sont mal choisis, ni la capacité ni le coût ne tiennent. Cet article présente les dimensions d’un stockage de palettes à transstockeurs et les hypothèses que j’utilise dans l’[outil de budget d’entrepôt automatisé](/fr/tools/asrs-turnkey). Comme sur un parking où les lignes se décalent de 10 cm : la dernière voiture de la rangée ne rentre plus.

## Comment ça marche ?

<div data-gorsel="asrs-palet-sistem"></div>

La machine repose sur un rail au sol et un guide la tient en haut. Pendant qu’elle avance dans l’allée, le chariot de levage monte en même temps : c’est donc le plus long des 2 mouvements qui fixe la durée. Devant la travée, les fourches sortent à gauche ou à droite : la machine prend et dépose des palettes des **2 côtés** de l’allée. Imaginez que vous avancez dans le couloir pendant que l’ascenseur monte encore : c’est exactement ce que fait la machine.

Dans ce type, le rayonnage est autoportant à l’intérieur d’un bâtiment. Une structure séparée, en acier ou en béton, porte le toit et la façade. Si le rayonnage porte aussi le bâtiment, le système devient un [entrepôt autoportant](/fr/posts/rack-supported-asrs-warehouse).

## 4 cotes du module

<div data-gorsel="asrs-palet-modul"></div>

- **Largeur d’allée :** largeur du mât, largeur de la palette et jeu de sécurité des 2 côtés. Elle va de 1 500 à 1 800 mm pour la palette Europe et de 1 700 à 2 000 mm pour la palette 1000 × 1200 mm.
- **Longueur de travée :** distance entre 2 montants, en général de 2 à 3 m. Elle ne se choisit pas sans le type de palette : sur le dessin, la même travée reçoit 2 palettes standard devant et 3 palettes Europe derrière.
- **Pas vertical :** hauteur de la palette et de sa charge, plus le jeu pour la lisse et la fourche. Dans un stockage de palettes, il va de 1 m à 2,5 m.
- **Profondeur d’emplacement :** la profondeur que prend une palette dans le rayonnage. En double profondeur, 2 palettes se suivent de chaque côté.

## Nos hypothèses

Le nombre de niveaux, la longueur de travée et le type de palette viennent du projet, car ils changent à chaque fois. S’ils sont inconnus, les valeurs ci-dessous donnent une estimation ; elles s’effacent dès que les données du projet sont saisies.

<div data-gorsel="asrs-kabul-palet"></div>

La largeur du bâtiment n’est pas une donnée à part, c’est un résultat : on additionne les profondeurs de rayonnage, les allées, les espaces entre rayonnages dos à dos et la marge latérale. Si vous avez déjà un terrain ou une largeur imposée, cette valeur sert seulement de contrôle. Si la largeur calculée est plus grande, il faut changer le nombre d’allées ou la profondeur.

Tant que le type de palette n’est pas fixé, un seul chiffre de capacité est trompeur. On donne alors 2 résultats côte à côte : tant de palettes standard, tant de palettes Europe. « Combien de personnes tiennent dans ce minibus ? » dépend aussi de qui monte.

## Exemple de calcul

<div data-gorsel="asrs-ornek-palet"></div>

Dans le même bâtiment, le seul type de palette change la capacité. Avant de consulter, écrivez à quelle palette la capacité se rapporte. 2 fournisseurs peuvent annoncer le même nombre alors que l’un compte des palettes Europe et l’autre des palettes standard. Si l’un compte en tasses à café et l’autre en grands verres, dire « 10 » tous les deux ne veut rien dire.

## Face aux autres types

<div data-gorsel="asrs-kiyas-palet"></div>

<div data-gorsel="asrs-kiyas-tablo"></div>

En simple profondeur, chaque palette est directement accessible. Un [entrepôt à navettes](/fr/posts/pallet-shuttle-asrs) loge plus de palettes sur la même surface, mais celles de devant bloquent celle du fond. Le [mini-load](/fr/posts/mini-load-asrs) et le [stockage sur plateaux](/fr/posts/tray-asrs-mixed-parts) portent des cartons et des pièces, pas des palettes ; ils se construisent à côté du stockage de palettes, pas à sa place.

## Quand le choisir ?

- Il y a beaucoup de produits et chaque palette doit être vite accessible.
- Un bâtiment existe déjà et sa hauteur suffit.
- Une machine par allée couvre les mouvements par heure.
- Les palettes sont en bon état et de même dimension.

Une machine travaille dans chaque allée. Quand les mouvements augmentent, il faut ajouter des allées ; la [comparaison de 6 et 8 allées](/fr/posts/what-drives-asrs-warehouse-cost#6-ou-8-allées) en montre l’effet sur le budget. Quand le trafic augmente, on ne met pas 2 voitures de front sur la même voie : on en ouvre une autre.

## Questions fréquentes

**La double profondeur double-t-elle la capacité ?**
Le nombre de palettes par allée double, mais le rayonnage devient aussi plus profond. La capacité du bâtiment augmente donc moins. Pour atteindre la palette du fond, il faut parfois déplacer celle de devant.

**Faut-il prendre la plus petite largeur d’allée ?**
Seulement si le fournisseur de la machine l’a confirmée par écrit. Elle dépend du débord de la palette, du mât et des tolérances du rayonnage. On ne peut plus l’élargir ensuite.

**Comment calculer la longueur de rail ?**
On multiplie le nombre d’allées par la longueur du rail. Le rail est plus court que le rayonnage d’un mètre à chaque bout. Le guide supérieur fait partie de la charpente et compte dans le tonnage, pas dans le rail.
