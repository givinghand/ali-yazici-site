---
title: "Comment une palette circule dans un entrepôt automatisé"
seo: "Qu’est-ce qu’un AS/RS ? En clair"
description: "Suivez une palette de la réception à son emplacement et voyez ce que font WMS, WCS, convoyeurs et transstockeur."
answer: "Un AS/RS (ASRS) est un système automatisé de stockage et de déstockage : des transstockeurs ou des navettes sur rail, et non des chariots, rangent les charges à des emplacements attribués et les ressortent à la demande. Ses parties principales sont le rayonnage de grande hauteur, les machines, les convoyeurs et le logiciel. Les allées étroites logent plus de palettes sur le même terrain et réduisent la manutention ; pannes, maintenance et attentes jouent sur la disponibilité."
date: 2026-11-13
updated: 2026-12-26
category: Maliyet
tags: [AS/RS, entrepôt automatisé, transstockeur, entrepôt, bases]
---

La palette est identifiée à la réception. Le logiciel choisit une adresse. Un convoyeur l’amène au point de transfert et le transstockeur la pose à son emplacement. Cet article suit ces 4 étapes dans un système sur rail.

L’ensemble s’appelle **système automatisé de stockage et de déstockage (AS/RS)**, souvent cherché comme ASRS. Il range les charges à des emplacements attribués et les ressort à la demande.

## D’abord un entrepôt ordinaire

Un entrepôt classique a des rayonnages et des allées. Un cariste prend une palette, entre dans l’allée, lève les fourches et la pose. Quand on a besoin du produit, le chariot revient la chercher. L’épicerie du quartier marche pareil : ce n’est pas l’étagère qui sait où est votre article, c’est l’épicier. S’il est malade ce jour-là, vous attendez.

Cette organisation a 3 limites :

1. **Hauteur :** les chariots travaillent à l’aise jusqu’à environ 10–12 mètres.
2. **Largeur d’allée :** l’allée doit permettre au chariot de tourner, donc de la surface perdue.
3. **Les personnes :** nuits, week-ends, erreurs, fatigue.

## Ce que résout un AS/RS

Dans un AS/RS, le rayonnage peut monter à **30–40 mètres**. À la place des chariots, une longue machine sur rail circule dans chaque allée. Elle ne fait qu’avancer, reculer, monter et descendre ; comme elle ne tourne jamais, l’allée peut être très étroite. L’ordinateur sait où est chaque palette et dit à la machine « allée 3, colonne 47, niveau 18 ». Elle y va, prend et rapporte. En bref, vous donnez à l’entrepôt des coordonnées et un facteur qui ne se fatigue jamais.

On loge plus de palettes sur le même terrain, avec moins de manutention, et l’adresse de chaque palette est enregistrée. Pannes, maintenance et attentes jouent sur la disponibilité.

## Les parties d’un AS/RS

- **Rayonnage (structure en acier) :** les emplacements des palettes. Dans certains systèmes, il porte aussi le bâtiment, murs et toit y étant fixés. On parle d’**entrepôt autoportant**.
- **Transstockeur :** déplace la palette le long de l’allée et en hauteur en même temps. Il roule sur un rail au sol et se guide sur un rail haut. En général, un par allée.
- **Convoyeurs :** amènent la palette du quai au point de transfert.
- **Logiciels (WMS et WCS) :** le WMS tient le stock et les adresses. Le WCS coordonne les tâches de transport entre les machines. C’est une répartition d’exemple ; la limite réelle dépend de l’intégration du projet. Le chemin d’un enregistrement entre les deux est dans [l’exemple de trace de palette](/fr/posts/wms-wcs-plc-pallet-trace).

## Le trajet d’une palette

<div data-gorsel="palet"></div>

<figure class="rota"><svg viewBox="0 0 360 236" role="img" aria-label="Trajet d’une palette de la réception au rayonnage et du rayonnage à l’expédition"><g fill="none" stroke="currentColor" stroke-width="1.5"><path d="M150 26h200v52H150zM150 150h200v52H150z"/><path d="M175 26v52M200 26v52M225 26v52M250 26v52M275 26v52M300 26v52M325 26v52M175 150v52M200 150v52M225 150v52M250 150v52M275 150v52M300 150v52M325 150v52"/><path d="M150 114h200" stroke-width="3"/><path d="M8 88h112v16H8zM8 124h112v16H8z"/><path d="M120 84h20v60h-20z"/></g><path class="rin" d="M16 96H130V108H288V64"/><path class="rout" d="M262 64V120H130V132H16"/><path class="rin" d="M283 70l5-8 5 8"/><path class="rout" d="M22 127l-8 5 8 5"/><rect class="rcr" x="196" y="100" width="26" height="28"/><g class="rn"><g><circle cx="24" cy="74" r="10"/><text x="24" y="78">1</text></g><g><circle cx="72" cy="74" r="10"/><text x="72" y="78">2</text></g><g><circle cx="130" cy="70" r="10"/><text x="130" y="74">3</text></g><g><circle cx="209" cy="114" r="10"/><text x="209" y="118">4</text></g><g><circle cx="288" cy="50" r="10"/><text x="288" y="54">5</text></g><g><circle cx="130" cy="160" r="10"/><text x="130" y="164">6</text></g><g><circle cx="24" cy="156" r="10"/><text x="24" y="160">7</text></g></g><g class="rl"><text x="250" y="17">Rayonnage</text><text x="250" y="220">Rayonnage</text><text x="310" y="106">Allée</text><text x="64" y="55">Entrée</text><text x="64" y="184">Sortie</text></g></svg><figcaption>Vue en plan : la ligne bleue montre l’entrée, la ligne orange la sortie.</figcaption></figure>

1. **Réception :** un chariot pose la palette sur le convoyeur d’entrée et le code-barres est lu.
2. **Contrôle de gabarit :** dimensions et poids sont vérifiés ; une palette qui dépasse ou trop lourde repart.
3. **Station d’entrée :** la palette attend la machine en tête d’allée.
4. **Transstockeur :** il se déplace à l’horizontale et à la verticale en même temps vers l’adresse donnée.
5. **Emplacement :** la palette est rangée et l’adresse inscrite au stock.
6. **Station de sortie :** la machine ne revient pas à vide ; elle prend une palette proche à sortir et l’amène en tête d’allée. C’est un **cycle double**.
7. **Expédition :** la palette rejoint le quai par le convoyeur de sortie.

## Combien de machines ?

Le rayonnage décide combien de palettes on stocke ; le temps de cycle, combien on en déplace par heure. Exemple : 75 palettes entrent et 75 sortent par heure, soit 150 mouvements. Si une machine fait 25 cycles doubles par heure, elle déplace 50 palettes. En supposant 85 % de temps utile : 150 ÷ (50 × 0,85) = 3,5, donc au moins **4 machines**. Voyez l’entrepôt comme une bouteille et la machine comme son goulot. La bouteille peut être énorme, c’est le goulot qui fixe le débit.

Si le même entrepôt demande 6 allées pour 55 000 palettes, cette implantation veut 6 machines pour 6 allées. Vérifiez ensuite l’heure de pointe : 6 × 50 × 0,85 = 255 mouvements, au-dessus des 150 demandés. Dans le cas inverse, peu de palettes et beaucoup de mouvements, on ajoute des allées pour la vitesse. L’effet de chaque allée sur le budget est dans la [comparaison de 6 et 8 allées](/fr/posts/what-drives-asrs-warehouse-cost#6-ou-8-allées).

## Types d’AS/RS

| Type | Transporte | En bref |
|---|---|---|
| **AS/RS à palettes (transstockeur)** | Palettes | Rayonnage haut et allées étroites ; en général une machine par allée. |
| **Miniload** | Bacs, cartons, boîtes | Version légère et rapide pour petites pièces ; courante en e-commerce et pièces détachées. |
| **Système à navettes** | Palettes ou bacs | Petits véhicules (navettes) sur rails à chaque niveau, avec des élévateurs entre niveaux. Choisi quand les mouvements horaires sont nombreux. |
| **AS/RS frigorifique** | Palettes | À des températures comme −25 °C, il réduit le temps passé par les personnes dans les allées. |

## Pour quels entrepôts ?

Comparez un AS/RS à un entrepôt classique si vous répondez « oui » à plusieurs de ces questions :

- Le terrain est-il cher, ou l’extension impossible ?
- Y a-t-il beaucoup de mouvements de palettes par jour ?
- L’entrepôt doit-il tourner 24/7 ?
- Faut-il un milieu contrôlé (froid, pharmacie, aliments) ?
- Les erreurs d’expédition coûtent-elles cher ?

Pour un entrepôt qui déplace peu de palettes de temps en temps, le rayonnage classique et les chariots sont en général plus économiques. On n’installe pas un percolateur de bistrot chez quelqu’un qui boit 3 cafés par jour.

## Qu’est-ce qui fait le budget ?

Un AS/RS réunit 3 métiers : structure en acier (rayonnage et souvent bâtiment), machines (transstockeurs, convoyeurs) et logiciel. S’y ajoutent le sol, la fondation, l’incendie et le séisme d’un bâtiment haut. J’ai détaillé ces postes dans [ce que coûtent 2 allées de plus](/fr/posts/what-drives-asrs-warehouse-cost). Pour un budget approximatif de votre projet, utilisez l’[outil de budget d’entrepôt automatisé](/fr/tools/asrs-turnkey). Quand un budget dérape, ce sont souvent le sol, les fondations et l’incendie qu’on a oubliés : tout le monde parle du prix de la machine, personne ne demande le béton en dessous.

## 6 termes clés

- **Cycle :** la machine prend une palette, la range et revient. « 40 cycles par heure » décrit la capacité.
- **Simple / double profondeur :** 1 ou 2 palettes rangées l’une derrière l’autre.
- **Zone avant :** la zone de convoyeurs et de contrôles où l’on vérifie les palettes avant l’entrée.
- **Contrôle de gabarit :** une barrière lumineuse qui détecte une charge qui dépasse ; une palette refusée n’entre pas.
- **Disponibilité :** la part du temps prévu où le système peut travailler. Le contrat fixe la période de mesure et les arrêts comptés ; à ne pas confondre avec l’accès à une palette.
- **WMS / WCS :** logiciel de gestion d’entrepôt / logiciel de contrôle qui conduit les machines.

## Questions fréquentes

**Un AS/RS est-il la même chose qu’un entrepôt automatisé ?**
Dans l’usage courant, en général oui. AS/RS, AS-RS et ASRS s’écrivent pour la même abréviation. « Grande hauteur » décrit seulement un entrepôt aux rayonnages hauts ; il n’est pas forcément automatisé.

**Quelle différence entre un transstockeur et un chariot ?**
Un chariot est un véhicule libre conduit par une personne. Un transstockeur est lié au rail de son allée et exécute les tâches envoyées par le logiciel de contrôle.

**Quelles normes s’appliquent ?**
EN 15512 et EN 15620 pour le rayonnage, EN 528 pour la machine, FEM 9.851 pour le temps de cycle, entre autres. Je les ai réunies avec leurs sources dans le [guide des normes AS/RS](/fr/posts/asrs-standards-guide-fem-en-vdi).

Ensuite, [types de rayonnages d’entrepôt](/fr/posts/warehouse-racking-system-types) compare l’AS/RS aux autres rayonnages. Mon expérience de chantier est dans la [fiche projet ÜÇGE DRS](/fr/projects/ucge-drs).
