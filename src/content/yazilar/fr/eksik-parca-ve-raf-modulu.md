---
title: "Quels modules de rayonnage une seule pièce manquante arrête-t-elle ?"
seo: "Suivi des pièces manquantes par module de rayonnage"
description: "Rapprochez la liste de livraison du comptage sur chantier et du code de module. Trouvez quels modules sont vraiment arrêtés par 8 pièces manquantes, abîmées ou mal codées."
answer: "Le nombre total de pièces manquantes ne le dit pas ; il faut rattacher les pièces aux codes de module. Pour chaque module, retirez les pièces utilisables de la quantité nécessaire. Dans l’exemple, 8 pièces ouvertes se répartissent sur 3 modules : 3 dans M-08, 2 dans M-09 et 3 dans M-10. M-07 est complet, le montage y continue."
date: 2026-12-22
updated: 2026-12-26
tags: [montage de rayonnages, livraison, pièces manquantes, entrepôt automatisé, ordre de montage, relevés de chantier]
---

Il semble manquer 8 pièces au camion, mais on ne peut pas en mesurer l’effet tant qu’on ne sait pas à quels modules elles appartiennent.

« Il manque 8 pièces » ne dit pas au chef d’équipe vers quel axe aller. Il lui faut une liste qui montre, module par module, ce qui est complet. La liste de livraison ci-dessous est un exemple ; aucun code ni aucune quantité ne vient d’un projet réel. Pensez à un meuble en kit auquel il manque une vis. Peu importe le nombre de vis dans le sachet : quelle porte ne peut pas être montée ?

<aside class="anlati" aria-label="Bref exemple">
<p>En montant la nouvelle armoire, il manque une charnière : les cent autres pièces sont là, mais la porte ne tient pas. Un petit connecteur absent peut de même bloquer la réception de toute une travée.</p>
</aside>

## 3 sortes de manques

Une pièce ouverte n’a pas toujours été oubliée au chargement :

- **Manquante :** sur la liste de livraison, mais absente du chantier. Demandez au fournisseur ou au transporteur.
- **Abîmée :** arrivée mais impossible à monter. Photographiez-la ; une personne habilitée décide si elle est réparable.
- **Mal codée :** arrivée mais destinée à un autre module ou à une autre révision. La bonne pièce est souvent dans un autre colis.

Chacune a un responsable et un délai d’attente différents. Si tout va dans la colonne « manquante », vous finirez par attendre la refabrication de 2 pièces qui sont seulement mal étiquetées. Jamais parti, arrivé cassé ou laissé chez le voisin : dans les 3 cas vous n’avez pas votre colis, mais vous n’appelez pas la même personne.

## Liste de livraison et comptage

Chacun des 4 modules demande 40 plaques de liaison de type BL-12. Les caisses sont ouvertes et comptées à la livraison :

| Module | Liste de livraison | Compté | Abîmé | Mauvais code | Utilisable |
|---|---:|---:|---:|---:|---:|
| M-07 | 40 | 40 | 0 | 0 | 40 |
| M-08 | 40 | 38 | 1 | 0 | 37 |
| M-09 | 40 | 40 | 0 | 2 | 38 |
| M-10 | 40 | 37 | 0 | 0 | 37 |
| **Total** | **160** | **155** | **1** | **2** | **152** |

Utilisable = compté − abîmé − mauvais code. Par rapport à la liste de livraison, il manque 160 − 155 = 5 pièces. Pour le montage, 160 − 152 = **8 pièces** sont ouvertes. Le fournisseur reçoit le chiffre 5, le planning le chiffre 8.

## Matériel ouvert par module

| Module | Nécessaire | Utilisable | Ouvert | Cause | État |
|---|---:|---:|---:|---|---|
| M-07 | 40 | 40 | 0 | – | Prêt à monter |
| M-08 | 40 | 37 | 3 | 2 manquantes, 1 abîmée | Arrêté |
| M-09 | 40 | 38 | 2 | 2 mal codées | Codes en vérification |
| M-10 | 40 | 37 | 3 | 3 manquantes | Arrêté |

Les 8 pièces touchent 3 modules ; le quatrième n’attend pas. L’équipe commence par M-07. Si les 2 plaques de M-09 réapparaissent entre-temps, ce module s’ouvre sans attendre une nouvelle fabrication.

## Peut-on déplacer des pièces ?

Il paraît possible de donner 3 des 37 plaques de M-10 à M-08. M-08 serait complet et le manque de M-10 passerait de 3 à 6. Le total ne change pas, seul l’endroit change. Vérifiez avant de décider :

1. Le code et la révision de la pièce sont-ils les mêmes dans les 2 modules ?
2. L’ordre de montage approuvé permet-il de finir M-08 en premier ?
3. Le nouveau lot sera-t-il sur chantier avant le tour de M-10 ?
4. Le déplacement est-il noté avec la date et le nom de la personne qui l’a approuvé ?

Si l’une des 4 réponses est non, laissez les pièces où elles sont. Un déplacement non noté revient 2 semaines plus tard sous la forme de 6 plaques manquantes dans M-10 que personne ne sait expliquer. C’est la couverture trop courte : on la tire sur les épaules, et les pieds dépassent.

## Le montage peut-il continuer ?

Monter d’un niveau avec une plaque en moins ne relève pas du chef d’équipe. Le calcul de structure et le plan de montage approuvé disent si l’assemblage porte une charge en phase provisoire. Sans accord écrit, arrêtez le module à ce niveau, envoyez l’équipe sur un module prêt et notez l’attente [en heures de travail](/fr/posts/crane-waiting-time-and-crew).

## Ce que doit contenir le relevé

| Champ | Exemple |
|---|---|
| Bon de livraison et n° de caisse | SVK-031, caisse 4 |
| Code et révision de la pièce | BL-12, rév. C |
| Module | M-08 |
| Quantité ouverte et cause | 3 ; 2 manquantes, 1 abîmée |
| Photo | Pièce abîmée et étiquette de la caisse |
| Avis au fournisseur | Date, n° de courrier, livraison prévue |
| Travail touché | M-08, liaisons du niveau 3 |
| Clôture | Quantité reçue, date de pose, contrôlé par |

Reportez la date de livraison prévue dans la colonne des contraintes du [planning à 3 semaines](/fr/templates/three-week-look-ahead). Pour suivre chaque produit de l’usine au montage, voyez le [suivi des stocks de chantier](/fr/posts/construction-site-inventory-tracking). Pour les types de rayonnages, voyez les [systèmes de rayonnage](/fr/posts/warehouse-racking-system-types).

## Questions fréquentes

**Quand faut-il compter ?**
Les caisses pendant le déchargement du camion, les pièces dans la journée. Si le bon de livraison est signé sans la mention « reçu sans comptage », un manque est difficile à prouver ensuite.

**Faut-il compter toutes les pièces ?**
Celles qui peuvent arrêter un module, oui : plaques de liaison, boulons spéciaux, ancrages. Pour les boulons courants livrés en vrac, le nombre de caisses et un échantillon suffisent en général.

**Peut-on fabriquer une pièce manquante sur chantier ?**
Seulement avec l’accord écrit du concepteur et du fabricant. Une plaque sans certificat matière ni revêtement connu comble le manque mais ouvre un nouveau point à la réception.
