---
title: "Concevoir un entrepôt automatisé : des données à l'implantation"
seo: "Conception d'un AS/RS"
description: "La séquence de conception : données de charge, capacité, temps de cycle, simulation, structure, sismique, dallage et incendie."
answer: "La conception part des unités de charge et des commandes. Capacité et flux horaire se calculent séparément, le cycle se vérifie avec une méthode définie comme FEM 9.851, racks, séisme, dallage et incendie se traitent ensemble."
date: 2026-12-31
tags: [AS/RS, conception, FEM 9.851, simulation, séisme]
---

Le nombre d'allées dépend du flux autant que de la capacité ; les deux se calculent à part.

<aside class="anlati" aria-label="Exemple court">
<p>Le nombre de tables d'un restaurant et les assiettes servies par heure sont deux chiffres. Un entrepôt peut avoir assez de places et trop peu de machines.</p>
</aside>

## Les données

Relevez dimensions, poids maximal, flèche et emballage, références, rotation, pointe et croissance. Supposer un poids moyen et une répartition égale est l'erreur la plus fréquente. Rapides près de la sortie, lourds en bas.

<div data-foto="palet-ve-kasa-yuk-birimleri" data-alt="Palettes et bacs comme unités de charge"></div>

## Temps cycle

Cycle simple : entrée ou sortie ; cycle combiné : les deux. FEM 9.851 calcule avec des points de référence. Écrivez le cas et la tolérance au contrat ; cycle machine et débit du système diffèrent.

<div data-foto="dort-yonlu-palet-mekigi-raf-kanali" data-alt="Navette palette quatre directions dans un canal"></div>

## La simulation

La simulation à événements discrets teste entrées, sorties, tampons, pannes et reprise. Jouez toujours la pointe, une allée arrêtée et un profil modifié.

<div data-foto="raf-ici-sprinkler-borulari" data-alt="Réseau sprinkler en rack"></div>

## La structure

Racks selon EN 15512, tolérances selon EN 15620 ou FEM 9.831. Paramètres sismiques selon le code national (Turquie : TBDY 2018), jamais allégés pour économiser. Vérifiez 3 états de remplissage. Les efforts de galets sont transmis par écrit.

## Dallage, incendie

Portance, tassement, ancrages et planéité du dallage sont définis avec les racks. Sprinklers, détection et arrêt sûr des machines sont convenus tôt avec pompiers et assureur.

Ensuite : [normes](/fr/posts/asrs-standards-guide-fem-en-vdi), [types](/fr/posts/automated-warehouse-types), [appel d'offres](/fr/posts/automated-warehouse-tender).

## Questions fréquentes

**Pourquoi séparer capacité et flux ?**
L'une dit combien on stocke, l'autre combien bouge par heure.

**La simulation est-elle nécessaire ?**
Sur les grands systèmes, elle montre les goulets avant l'achat.
