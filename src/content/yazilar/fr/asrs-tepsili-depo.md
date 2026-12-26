---
title: "Plateaux pour pièces variées"
seo: "AS/RS à plateaux : stocker des pièces variées"
description: "Des pièces de tailles différentes sur des plateaux de même dimension, et le plateau vient à l’opérateur. Cotes, hypothèses et différences d’un AS/RS à plateaux en 3D."
answer: "Dans un AS/RS à plateaux, l’unité de charge est un plateau métallique qui reçoit des pièces, des boîtes ou des moules de tailles différentes. Le transstockeur déplace le plateau entier et l’amène au poste de travail. Comme la dimension du plateau est fixe, le rayonnage et la machine restent standard, tandis que les produits posés dessus peuvent changer."
date: 2026-12-25
updated: 2026-12-26
category: Maliyet
tags: [AS/RS, stockage sur plateaux, entrepôt, pièces détachées, rayonnage]
---

Un profilé de 2 m, un petit moteur à côté, puis une boîte de vis ouverte. Rien de tout cela ne va bien sur une palette ni dans un bac. Le stockage sur plateaux règle le problème en standardisant la surface sous la charge, et non la charge. Le boulanger fait pareil : petits pains, croissants et biscuits ont chacun leur forme, mais ils entrent au four sur la même plaque.

## Comment ça marche ?

<div data-gorsel="asrs-tepsi-sistem"></div>

Le plateau repose sur ses bords. La machine le tire sur elle et le dépose au poste en bout d’allée. L’opérateur prend la pièce et le plateau repart. Avec 2 postes, la machine prépare le plateau suivant pendant que l’opérateur travaille à l’autre.

Le logiciel peut enregistrer le plateau où se trouve la pièce, mais aussi sa place sur le plateau. Quand un plateau porte plusieurs produits, cette information est indispensable. « Les ciseaux sont dans la cuisine » et « les ciseaux sont à gauche dans le tiroir du haut » : quand on est pressé, la différence se sent.

## Dimensions du module

<div data-gorsel="asrs-tepsi-modul"></div>

- **Longueur de travée :** longueur du plateau plus le montant et le jeu. Le dessin montre des plateaux de 2,4 m de long et 80 cm de profondeur.
- **Pas vertical :** il suit le produit le plus haut posé sur le plateau. Régler tous les niveaux sur le plus haut fait perdre de la place ; mieux vaut répartir les produits en 2 ou 3 groupes de hauteur et régler les niveaux en conséquence.
- **Largeur d’allée :** profondeur du plateau plus le jeu de la machine.
- **Charge admissible :** plateau, produits et répartition inégale compris. Une charge mal centrée fatigue la machine.

Régler tous les niveaux sur la pièce la plus haute, c’est faire une armoire où chaque case a la hauteur d’un manteau. Les pulls prennent alors autant de place que les manteaux.

## Nos hypothèses

La dimension du plateau varie beaucoup selon le fabricant et le produit. En avant-projet, je prends la même famille de rayonnage que pour le mini-load et je la change quand les cotes du projet arrivent :

<div data-gorsel="asrs-kabul-tepsi"></div>

La travée retenue vaut pour un petit plateau ou 2 boîtes côte à côte. Pour un grand plateau comme sur le dessin, saisissez la longueur de travée, le nombre d’emplacements par travée et le nombre de niveaux du projet ; sinon, la capacité sera surestimée.

## Exemple de calcul

<div data-gorsel="asrs-ornek-tepsi"></div>

Comparez la **surface utile de plateau** plutôt que le nombre d’emplacements. Un grand plateau à moitié vide stocke moins qu’un petit bac plein. C’est comme transporter une seule chemise au fond d’une énorme valise : on compte la valise, pas la chemise.

## Face aux autres types

<div data-gorsel="asrs-kiyas-tepsi"></div>

<div data-gorsel="asrs-kiyas-tablo"></div>

Avec un bac unique, le [mini-load](/fr/posts/mini-load-asrs) est plus rapide et permet des niveaux plus serrés. Le plateau laisse plus de liberté sur la taille des produits. Les charges longues et lourdes demandent un [stockage de palettes](/fr/posts/pallet-stacker-crane-asrs) ou un rayonnage cantilever. Ne le confondez pas non plus avec la tour de stockage verticale : là, un seul élévateur dessert 2 colonnes de plateaux, alors que dans un AS/RS la machine parcourt une longue allée.

## Quand le choisir ?

- Les produits ont des tailles très différentes.
- On stocke des moules, des pièces détachées, des profilés ou des pièces fragiles.
- Les produits s’abîment dans un bac ou n’y entrent pas.
- L’ordre et la traçabilité comptent plus que les mouvements par heure.

Si la plupart des produits entrent dans le même bac, le mini-load revient moins cher.

## Questions fréquentes

**Combien de produits différents sur un plateau ?**
La limite vient du logiciel et des erreurs de prélèvement. Si le plateau est divisé et que chaque case a son adresse, plusieurs produits peuvent le partager.

**Quelle hauteur pour un stockage sur plateaux ?**
La plupart restent sous 20 m. L’outil de budget avertit au-delà de 25 m, car la machine et le rayonnage demandent alors une étude propre.

**Peut-on changer le pas vertical plus tard ?**
Avec des montants perforés, on peut déplacer la lisse ou le support, mais il faut aussi reprendre les adresses du logiciel et les points d’arrêt de la machine. Si les groupes de produits doivent changer, écrivez-le dès le cahier des charges.
