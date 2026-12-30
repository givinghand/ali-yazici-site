---
title: "Un point validé en usine se rouvre-t-il sur site ?"
seo: "FAT et SAT : quels essais faut-il refaire ?"
description: "Numéro de série, version logicielle, charge et interface : décidez quand un résultat d’essai en usine reste valable sur site."
answer: "Un point validé à la réception en usine (FAT) reste clos si la condition essayée n’a pas changé sur site. Si le numéro de série, la version logicielle, la charge ou l’interface ont changé, seule la partie touchée est essayée de nouveau à la réception sur site (SAT). Les points impossibles à essayer en usine figurent dès le départ sur la liste SAT."
date: 2026-12-22
updated: 2026-12-26
tags: [AS/RS, FAT, SAT, essai de réception, entrepôt automatisé, transstockeur, version logicielle]
---

Un contrôle de gabarit de palette a été validé en usine. Puis le convoyeur d’entrée a été remplacé sur site. Quelle partie de l’essai reste valable ?

Pas tout, mais pas rien non plus. Avancez ligne par ligne : qu’a-t-on essayé en usine, et qu’est-ce qui a changé sur site ? Les équipements, versions et dimensions ci-dessous sont un exemple. Vous avez essayé la voiture chez le concessionnaire, puis changé les pneus. Inutile de retester le moteur, mais un coup de frein s’impose.

<aside class="anlati" aria-label="Bref exemple">
<p>La machine à café qui marchait en magasin peut ne pas convenir à votre prise. Un équipement réceptionné en usine travaille aussi pour la première fois avec le logiciel, les capteurs et les convoyeurs du site.</p>
</aside>

## Ce que mesurent FAT et SAT

| | Réception en usine (FAT) | Réception sur site (SAT) |
|---|---|---|
| Lieu | Usine du fabricant | Site, après montage |
| Objet de l’essai | L’équipement seul, fonctions de base | Équipement, interface du site et autres systèmes ensemble |
| Charge | Charge d’essai ou simulation | Les palettes réellement utilisées sur site |
| Logiciel | La version du jour | La version installée sur site |
| Résultat | Autorisation d’expédier | Preuve pour le dossier de réception |

Un procès-verbal FAT raccourcit le SAT ; il ne le remplace pas. Pour cela, il doit dire ce qui a été essayé et dans quelles conditions. Un formulaire qui porte seulement « conforme » ne sert à rien sur site.

## 4 questions de changement

Pour chaque point clos en usine, demandez sur site :

1. **Même numéro de série ?** Est-ce bien l’appareil essayé, et une pièce a-t-elle été remplacée ?
2. **Même version logicielle ?** Vérifiez le fichier de paramètres en plus de la version principale.
3. **Même charge ?** Le type de palette, la hauteur de charge et le poids correspondent-ils à l’essai en usine ?
4. **Même interface ?** L’équipement en amont ou en aval, le niveau, la vitesse ou la liste des signaux ont-ils changé ?

Si les 4 réponses sont « identique », le point reste clos. Si l’une est « changé », notez quelle mesure est touchée. Si un seul ingrédient change, on ne réinvente pas la recette : on goûte là où il est entré.

## Exemple : contrôle de gabarit

Le portique de contrôle a été essayé en usine avec une palette de 1 200 × 800 mm et une hauteur de charge de 1 800 mm. Sur site, le convoyeur d’entrée a été remplacé par un modèle plus rapide et le logiciel du portique a été mis à jour.

| Exigence | Preuve FAT | Différence sur site | Résultat SAT |
|---|---|---|---|
| Refuser les charges de plus de 1 800 mm | 20 sur 20 corrects, version 2.3 | Version 2.4, même réglage de hauteur | Confirmé par 5 essais, conforme |
| Refuser les charges qui débordent de 30 mm | 20 sur 20 corrects à 0,30 m/s | Convoyeur à 0,45 m/s | **20 essais refaits**, 2 erreurs ; conforme après réglage de la vitesse |
| Envoyer les palettes refusées sur une autre voie | Simulé | Vraie voie de rejet raccordée pour la première fois | Premier essai sur site, conforme |
| Lire le code-barres | 100 étiquettes sur 100 lues | Mêmes étiquettes, même lecteur | Non refait, le procès-verbal FAT vaut |
| Cadre du portique aux cotes du plan | Relevé dimensionnel, n° de série BK-07 | Même numéro de série, pas de dégât de transport | Contrôle visuel, le procès-verbal FAT vaut |

Sur 5 points d’un même portique, 2 sont restés tels quels, un a été refait en version courte, un en entier, et un a été essayé pour la première fois sur site. « Le contrôle de gabarit a été refait » efface cette distinction.

## Décider d’un nouvel essai

| Situation | Décision |
|---|---|
| Même condition, preuve détaillée | Le procès-verbal FAT vaut, contrôle visuel au SAT |
| Condition changée, effet limité | Seulement la mesure touchée, moins d’essais |
| Condition changée, effet direct sur le résultat | Reprise complète avec le nombre d’essais de l’usine |
| Non essayé en usine, ou simulé | Premier essai au SAT, avec l’équipement réel |
| Le procès-verbal FAT ne précise pas la condition | Considéré comme absence de preuve, essai refait |

Ne décidez pas seul de réduire le nombre d’essais. Écrivez la raison et faites-la approuver par le fabricant et le représentant du client ; si le contrat fixe un nombre, c’est ce nombre qui s’applique.

## Contenu du dossier SAT

- le rapport FAT, avec numéro de série et version logicielle,
- la liste des pièces et réglages changés après l’expédition,
- le tableau à 4 colonnes ci-dessus, une ligne par exigence,
- les résultats bruts des essais refaits, échecs compris,
- les points ouverts et leur numéro dans la [liste des réserves](/fr/templates/snag-list).

Ce dossier fait partie des preuves demandées pour la réception provisoire. Pour la commission, le procès-verbal et le décompte final, voyez [décompte final et réception](/fr/posts/final-account-and-acceptance). La façon de noter l’attente pendant un essai est montrée dans l’exemple du [relevé d’arrêts](/fr/posts/asrs-test-downtime-record).

## Questions fréquentes

**Une mise à jour logicielle oblige-t-elle à refaire tous les essais ?**
Non. Cherchez dans la note de version les fonctions modifiées et refaites les essais qui les utilisent. S’il n’y a pas de note, demandez-la au fabricant ; on ne peut pas réduire le périmètre d’une version dont on ignore les changements.

**Un SAT suffit-il sans FAT ?**
Cela peut suffire, mais c’est plus long et les défauts se corrigent sur site. Une pièce remplacée en un jour à l’usine peut devenir une attente de livraison. Prévoyez ce temps dans le plan SAT.

**Qui clôt un point refusé sur site ?**
L’entreprise qui a réparé le déclare « corrigé » ; la personne habilitée qui a assisté au nouvel essai le signe. Gardez les 2 étapes séparées dans la liste.
