---
title: "Vérifier les quantités de la maquette avant de payer dessus"
seo: "Métré BIM et coût 5D"
description: "Comparez le volume de béton de la maquette au plan et à la règle de métré du contrat. Reliez les codes de poste au coût 5D."
answer: "Les quantités de la maquette demandent en général un ajustement avant d’entrer dans une situation de travaux. La règle de métré définie dans la maquette peut différer du contrat ; croisements poutre-dalle, déductions d’ouvertures et chutes se vérifient à part. Relier le planning à la maquette donne la 4D, relier le coût donne la 5D. Comparez d’abord maquette et plan sur un étage ; avancez une fois l’écart expliqué."
date: 2026-09-25
updated: 2026-12-26
tags: [BIM, 5D, métré, coût, construction numérique]
---

Le BIM (Building Information Modelling) réunit une maquette en 3 dimensions et des données de quantité, de matériau et d’emplacement. Relier le planning donne la **4D** ; relier le coût donne la **5D**.

Avant de payer sur des quantités de maquette, vérifiez les règles de métré du contrat. Là où une poutre rencontre une dalle, le même béton peut être compté 2 fois. Prenez d’abord un étage et comparez le volume de la maquette au plan. Quand vous savez expliquer l’écart, appliquez le calcul aux autres étages. Pensez à l’invité de mariage inscrit sur la liste de la mariée et sur celle du marié : une personne vient, vous avez payé 2 assiettes.

<aside class="anlati" aria-label="Bref exemple">
<p>La recette dit un kilo de tomates ; au marché, vous comptez aussi les parties abîmées et épluchées. Le volume de béton du modèle est comme la recette ; les quantités commandées et payées se fixent au métré sur site.</p>
</aside>

## Métré tiré de la maquette

- **Rapide :** béton, coffrage, murs et finitions sortent de la maquette en une seule liste.
- **Cohérent :** à chaque révision, les quantités sont recalculées ; on peut comparer celles qui ont changé.
- **Visible :** on montre l’origine d’une quantité en la sélectionnant dans la maquette ; personne ne cherche la mesure pendant la vérification du paiement.

## Les pièges

1. **La règle de métré peut différer.** Celle de la maquette ne correspond pas forcément au contrat. Croisements poutre-dalle, déductions d’ouvertures et chutes s’appliquent à part. J’explique ces règles dans l’[article sur le métré](/fr/posts/quantity-takeoff-accuracy).
2. **Le niveau de détail peut être insuffisant.** La maquette de projet ne contient pas toujours armatures, ancrages ou petits détails. Décidez au départ quel poste se mesure dans la maquette et lequel de façon classique.
3. **Les erreurs de modélisation passent dans les quantités.** Éléments superposés, mauvais matériaux ou murs modélisés 2 fois changent le total. La détection de conflits fait aussi partie du contrôle des quantités.

La maquette est un stagiaire obéissant qui ne pose jamais de questions. Dessinez une erreur, elle la mesurera avec le même sérieux.

## Une dalle, 2 révisions

La dalle de l’exemple mesure 12,00 × 8,00 m. En révision A, elle fait 15 cm d’épaisseur. En révision B, elle passe à 18 cm et une trémie de 2,00 × 1,50 m est ouverte. La trémie figure dans la maquette d’architecture mais n’a pas été découpée dans la dalle de la maquette structure.

<div data-gorsel="doseme"></div>

| Poste | A : maquette | A : à la main | B : maquette | B : à la main | Écart B |
|---|---:|---:|---:|---:|---:|
| Surface de dalle (m²) | 96,00 | 96,00 | 96,00 | 93,00 | +3,00 |
| Béton (m³) | 14,40 | 14,40 | 17,28 | 16,74 | +0,54 |
| Coffrage sous-face (m²) | 96,00 | 96,00 | 96,00 | 93,00 | +3,00 |
| Coffrage des bords de trémie (m²) | 0,00 | 0,00 | 0,00 | 1,26 | −1,26 |

En révision A, maquette et mesure manuelle concordent ; l’erreur n’apparaît qu’en B. Le béton est surévalué de 3 % et le coffrage des bords manque entièrement. Si l’étage se répète 12 fois, l’écart est de 6,48 m³ de béton. La comparaison se fait donc **poste par poste et à chaque révision**, pas sur le total. Utilisez la [feuille de métré](/sablonlar/quantity-take-off-sheet.xlsx) pour la mesure manuelle et l’[outil de gros œuvre](/fr/tools/structural-frame-cost) pour voir si les ratios béton et coffrage sont raisonnables. Dans un total, les erreurs se cachent l’une derrière l’autre : une en trop, une en moins, et la somme a l’air innocente.

## Classification

Pour relier les éléments de la maquette à la liste des postes, il faut une **classification** commune. Si chaque élément porte un code de poste ou de coût, la quantité de la maquette se multiplie par le [prix unitaire](/fr/posts/how-to-do-unit-rate-analysis) du poste. Comparez d’abord les unités : si le poste est au m² et que la maquette compte en m³, le résultat n’a pas de sens.

## 4D et 5D

Quand les éléments sont reliés aux tâches du [planning](/fr/posts/construction-schedule-and-critical-path), on peut simuler l’ordre de construction. Si le coût s’ajoute au même lien, la dépense prévue de chaque mois vient directement de la maquette, et la [courbe en S](/fr/posts/cash-flow-and-s-curve) se met à jour avec elle.

## Par où commencer ?

- Mesurez d’abord le volume de béton d’une dalle de 2 façons : dans la maquette et sur le plan.
- Écrivez la raison de l’écart et la version de la maquette sur la feuille de métré.
- Mettez par écrit les règles de modélisation et de classification.
- Installez un environnement de données commun pour les documents ; je décris la marche à suivre dans l’[article sur le contrôle documentaire](/fr/posts/construction-document-control-and-revisions).

## Liste de contrôle du métré BIM

- Le niveau de détail (LOD) suffit-il pour l’usage (offre, budget, paiement) ?
- Les éléments sont-ils dans la bonne catégorie avec le bon code ?
- Les quantités ont-elles été ajustées à la règle de métré du contrat ?
- Les postes absents de la maquette (échafaudage, chutes, ouvrages provisoires) sont-ils sur une liste à part ?
- Compare-t-on les quantités entre révisions ?
- Au moins un poste a-t-il été vérifié par un métré manuel ?

## Questions fréquentes

**Que sont la 4D et la 5D ?**
Relier le planning à la maquette 3D donne la 4D (temps), relier le coût donne la 5D. On suit alors dans la même maquette quand chaque élément sera construit et combien il coûtera.

**Peut-on payer sur les quantités de la maquette ?**
Oui, si le contrat le permet et si la maquette reflète l’ouvrage construit. Mais la règle de métré du contrat peut différer du calcul de la maquette ; ajustement et contrôle sont indispensables.

**Quel logiciel utilise-t-on pour le métré BIM ?**
Outre Revit, Tekla ou Archicad, on emploie Navisworks, Solibri ou des logiciels de coût. Quel que soit l’outil, écrivez d’abord la classification et les règles de modélisation.

**Par où le bureau technique doit-il commencer ?**
Par le volume de béton d’une seule dalle. Comparez maquette et plan, faites une règle de l’écart, puis ajoutez étages et blocs. Les règles du métré manuel sont dans [un métré juste](/fr/posts/quantity-takeoff-accuracy).

**[Télécharger la feuille de métré (.xlsx)](/sablonlar/quantity-take-off-sheet.xlsx)** : saisissez la quantité de la maquette en première mesure et la mesure manuelle en seconde ; le fichier calcule l’écart.
