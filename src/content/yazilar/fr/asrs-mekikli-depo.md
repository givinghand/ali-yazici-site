---
title: "Navettes à palettes en canaux profonds"
seo: "Qu’est-ce qu’un AS/RS à navettes pour palettes ?"
description: "Dans un AS/RS à navettes, un véhicule roule à chaque niveau et les palettes se suivent dans le canal. Profondeur, élévateur et hypothèses en 3D, face aux autres types."
answer: "Un AS/RS à navettes pour palettes n’a pas de transstockeur. À chaque niveau, un véhicule sur rail amène la palette à l’entrée du canal, une petite navette la porte à l’intérieur et un élévateur relie les niveaux. Comme les palettes se suivent, il faut moins d’allées et la densité augmente ; en contrepartie, toutes les palettes ne sont pas directement accessibles."
date: 2026-12-25
updated: 2026-12-26
category: Maliyet
tags: [AS/RS, navette, rayonnage à navettes, entrepôt, rayonnage]
---

Dans un entrepôt à transstockeurs, une seule machine travaille par allée ; si elle est occupée, la palette suivante attend. L’entrepôt à navettes répartit ce travail entre les niveaux. 5 véhicules peuvent rouler en même temps sur 5 niveaux. C’est alors l’élévateur qui fixe la limite. Comme dans un immeuble avec un seul ascenseur : même avec un gardien à chaque étage, tout le monde attend devant la même porte.

## Comment ça marche ?

<div data-gorsel="asrs-mekik-sistem"></div>

1. La palette arrive à l’élévateur par convoyeur et monte à son niveau.
2. Le **chariot porteur** de ce niveau l’amène à l’entrée du canal.
3. La **navette** quitte le chariot, entre dans le canal sous la palette et la dépose à la place libre.
4. La sortie suit l’ordre inverse.

Certains systèmes n’ont pas de chariot porteur ; une navette 4 directions circule dans l’allée et dans le canal. En avant-projet, on compte dans les 2 cas des véhicules par niveau et des élévateurs.

## Dimensions du module

<div data-gorsel="asrs-mekik-modul"></div>

- **Profondeur du canal :** nombre de palettes à la suite. C’est la décision la plus importante de ce type ; elle va de quelques palettes à 20.
- **Largeur du canal :** une palette plus le jeu des rails des 2 côtés. 3 palettes ne partagent pas une travée comme avec un transstockeur ; chaque canal a ses propres rails.
- **Pas vertical :** hauteur de la palette et de sa charge, plus celle de la navette et du rail. Pour la même palette, il est donc un peu plus grand.
- **Largeur d’allée :** selon la largeur du chariot porteur et de la palette.

## Choisir la profondeur

Un canal reçoit un seul produit. Si un produit compte 6 palettes, 14 places restent vides dans un canal de 20. La règle est simple : **le canal ne doit pas être plus profond que le nombre de palettes d’un même produit dans le même lot.** Pensez au passager assis tout au fond d’un minibus plein : s’il descend au premier arrêt, tous ceux de devant doivent se lever.

| Palettes par produit | Canal de 5 | Canal de 10 | Canal de 20 |
|---:|---:|---:|---:|
| 5 | 100 % plein | 50 % plein | 25 % plein |
| 10 | 100 % plein | 100 % plein | 50 % plein |
| 20 | 100 % plein | 100 % plein | 100 % plein |

Dans un canal desservi d’un seul côté, la dernière palette entrée sort la première. Pour que la première entrée sorte la première, il faut une allée à chaque bout. Pour des produits à date de péremption, décidez-le dès le départ. Rangez le yaourt neuf devant dans le frigo, et celui du fond se périme. Ici c’est pareil, avec des palettes.

## Nos hypothèses

<div data-gorsel="asrs-kabul-mekik"></div>

Pour ce type, je ne tire pas la capacité du seul nombre d’allées, car la profondeur des canaux varie beaucoup d’un projet à l’autre. La capacité en palettes est saisie depuis le projet ; les véhicules et les élévateurs se calculent à partir des mouvements par heure. À cause des rails des canaux, il y a plus d’acier par palette que dans un rayonnage intérieur à transstockeurs.

## Exemple de calcul

<div data-gorsel="asrs-ornek-mekik"></div>

Ajouter un véhicule est facile, ajouter un élévateur plus tard est difficile. Si les mouvements doivent croître, prévoyez la gaine de l’élévateur dès le premier projet. Tous ceux qui ont voulu ajouter un ascenseur dans un immeuble terminé savent ce que cela veut dire.

## Face aux autres types

<div data-gorsel="asrs-kiyas-mekik"></div>

<div data-gorsel="asrs-kiyas-tablo"></div>

L’[entrepôt à transstockeurs](/fr/posts/pallet-stacker-crane-asrs) est plus fort avec beaucoup de produits, l’entrepôt à navettes avec beaucoup de palettes du même produit. Les pannes diffèrent aussi : si un transstockeur s’arrête, toute l’allée attend ; si une navette s’arrête, seul son niveau est touché. S’il n’y a qu’un élévateur, sa panne arrête tous les niveaux.

## Quand le choisir ?

- Peu de produits et beaucoup de palettes : boissons, alimentation, froid.
- Beaucoup de mouvements par heure.
- Un bâtiment bas mais large.
- Une activité qui grandira et que l’on suivra en ajoutant des véhicules.

Un rayonnage à navettes peut aussi porter le toit et la façade. Les règles de l’[entrepôt autoportant](/fr/posts/rack-supported-asrs-warehouse) s’ajoutent alors.

## Questions fréquentes

**Un rayonnage à navette servi par un chariot élévateur est-il un AS/RS ?**
Si un chariot élévateur déplace la navette de canal en canal, le système est semi-automatique. Si un chariot porteur, un élévateur et un logiciel font ce travail, c’est un AS/RS. La version semi-automatique est décrite dans l’[article sur les types de rayonnages](/fr/posts/warehouse-racking-system-types).

**Faut-il une navette par niveau ?**
Non. Dans certains systèmes, le véhicule change de niveau par l’élévateur. Il en faut moins, mais ce temps réduit les mouvements par heure.

**Que se passe-t-il quand la batterie est vide ?**
La navette se recharge entre 2 missions, sur le chariot porteur ou à une borne. Comptez ce temps dans la capacité et prévoyez un véhicule de réserve si l’entrepôt tourne sans pause entre les équipes.
