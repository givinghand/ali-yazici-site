---
title: "Un modèle de coût préliminaire pour les entrepôts automatisés autoportants"
description: "Coût estimé d’un entrepôt automatisé à 4 allées en 17 postes. Examinez les hypothèses du modèle et les travaux laissés hors périmètre."
type: Makale
venue: "Document de travail, AKY Technical Report Series"
series: "AKY-TR-2026-01"
version: "0.4"
date: 2026-12-18
updated: 2026-12-21
finding: "Dans l’exemple à 4 allées et 3 000 tonnes d’acier, 61 % du coût vient de la structure en acier. Dans ce scénario, le coût a surtout réagi au nombre d’allées et au tonnage d’acier."
scope: "Estimation avant appel d’offres. Hors terrain, radier, bâtiment de bureaux, bardage et couverture, études, bénéfice et TVA."
next: "La version 0.5 suivra une fois les coefficients comparés aux coûts réels d’au moins 3 projets terminés."
changelog:
  - "0.4 · 21/12/2026 · Le scénario a été refait dans la version v11 de l’outil et les 2 résultats comparés ; date des prix et exclusions fixées ; texte sur la retenue de TVA corrigé. Le 22/12/2026, titre, résumé et termes ont été revus ; le calcul et les résultats n’ont pas changé."
  - "0.3 · 18/12/2026 · Premier texte publié."
authors: ["Ali K. Yazıcı"]
abstract: "Ce document présente un modèle de coût préliminaire, avant appel d’offres, pour les systèmes de stockage automatisé autoportants (AS/RS). Avec 3 000 tonnes d’acier et 4 allées, le modèle donne environ 10,3 millions d’euros pour 17 postes : 1 839 € par m² d’emprise et 468 € par emplacement de palette, dont 61 % pour la structure en acier. Le bénéfice, la TVA et les travaux hors périmètre ne sont pas compris. Le calcul v11, au périmètre plus large, donne environ 11,88 millions d’euros avec les mêmes données. Les postes en livres turques sont actualisés avec l’indice des prix à la consommation, l’indice turc des prix à la production (Yİ-ÜFE) et le cours de l’euro de la banque centrale. Dans ce scénario, le coût a surtout réagi au nombre d’allées et au tonnage : +12,8 % en passant de 4 à 6 allées et +10,4 % de 3 000 à 3 500 t, les autres données restant constantes. La comparaison avec des coûts réels n’est pas terminée."
keywords: ["AS/RS", "entrepôt automatisé", "bâtiment autoportant", "estimation des coûts", "modèle de coût préliminaire", "bordereau quantitatif", "transstockeur", "actualisation des prix"]
tags: [ASRS, coût, entrepôt]
lang: fr
wip: true
draft: false
---

## Introduction

Les systèmes de stockage automatisé (AS/RS) peuvent offrir plus d’emplacements de palettes qu’un entrepôt classique sur le même terrain. On les trouve dans la logistique, l’alimentaire, la pharmacie et la distribution. En grande hauteur, le rayonnage sert souvent aussi de structure au bâtiment : la couverture et le bardage se fixent directement sur les échelles. Le métier parle d’entrepôt *autoportant* (en anglais *rack-supported* ou *rack-clad*).

Au début d’une décision d’investissement, le client et l’entreprise n’ont en général qu’une capacité visée, une implantation sommaire et un tonnage d’acier estimé. Recueillir les offres des fournisseurs prend des semaines, or l’accord sur le budget demande un chiffre défendable, détaillé par poste. Ce document présente un modèle de coût à peu de données, au détail visible et aux coefficients que l’on peut suivre un à un.

Le modèle est la méthode de la première version de l’[outil de budget pour entrepôt automatisé](/fr/tools/asrs-turnkey) publié sur le site de l’auteur. Ce document en consigne les raisons, les hypothèses et les limites. Depuis, l’outil est passé de 17 à plus de 100 postes ; l’écart entre les 2 versions pour le même scénario figure dans [Comparaison avec v11](#comparaison-avec-v11).

<aside class="anlati" aria-label="Bref exemple">
<p>Vous refaites la cuisine, mais le menuisier, le poseur de plan de travail et le plombier n’ont pas encore chiffré. Vous inscrivez pourtant chaque travail sur sa ligne et établissez un premier total à partir des cotes connues et des prix actuels.</p>
</aside>

## Périmètre et définitions

**Périmètre du coût.** Le résultat est un coût d’investissement pour un périmètre défini. Le modèle couvre la fabrication et le montage de la structure en acier du rayonnage, les transstockeurs et convoyeurs, le rail au sol et l’infrastructure électrique, l’ancrage et le calage au mortier, la détection et l’extinction incendie, les logiciels, les études, la gestion de projet, le transport et la mise en service. Le terrain, l’amélioration du sol, le radier et les bureaux sont exclus ; dans le scénario, la couverture, le bardage et les études sont aussi désactivés.

**Classe d’estimation.** Il s’agit d’une estimation avant appel d’offres : hors capacité visée, implantation sommaire et tonnage, le projet n’est pas défini. La pratique recommandée 18R-97 de l’AACE a été écrite pour les industries de procédés [1] ; je n’ai donc attribué à ce modèle aucune de ses classes ni de ses plages de précision. La marge d’erreur propre au modèle sera donnée après comparaison avec des projets terminés.

**Monnaie.** Les équipements d’automatisation et l’acier se vendent en euros sur le marché européen, l’euro est donc la monnaie de base. La main-d’œuvre et les services locaux sont calculés en livres turques puis convertis au cours de la période.

## Méthode

### Données d’entrée

Le modèle prend 3 groupes de données :

1. **Géométrie et capacité :** nombre d’allées *n*, tonnage total d’acier *T*, longueur et largeur de l’emprise (*L*, *W*), hauteur *H*, nombre d’emplacements, nombre de montants et de chevilles par montant, longueur de rail au sol.
2. **Options techniques :** type d’entrepôt, forme de l’emprise, nuance d’acier (S235–S460), protection contre la corrosion, classe des boulons, fréquence du contreventement sismique, type de transstockeur, type de convoyeur et densité des transferts, périmètre des logiciels, type de sol et de mortier, système incendie, régime d’équipes.
3. **Données économiques :** IPC, Yİ-ÜFE et cours de l’euro (actuels ou hypothèse), taux de bénéfice, taux de TVA et de retenue.

Quand une donnée manque, le modèle marque le poste « DONNÉE MANQUANTE » au lieu d’écrire zéro ; un oubli ne peut donc pas baisser le total en silence.

### Structure des coûts

Le coût total se répartit en 17 postes et 4 groupes (tableau 1). Le prix unitaire de chaque poste vient d’une table de coefficients, sa quantité se déduit des données. Chaque poste porte aussi une *source* : offre de fournisseur, valeur réelle d’un projet passé, estimation non vérifiée ou non renseigné. On en tire la part du coût total appuyée sur des données vérifiées.

<div class="tbl-cap">Tableau 1. Structure du bordereau quantitatif (BOQ)</div>

| Groupe | Poste | Description | Unité |
|---|---|---|---|
| 1. Structure en acier | 1.01 | Acier (fabrication, revêtement, boulons) | t |
| | 1.02 | Main-d’œuvre de montage (équipes, grues, consommables) | jour-personne |
| 2. Automatisation | 2.01 | Transstockeur | u |
| | 2.02 | Convoyeurs | m |
| | 2.03 | Rail au sol et rail d’alimentation | m |
| | 2.04 | Électricité, armoires et câblage | allée |
| 3. Génie civil, enveloppe, incendie | 3.01–3.02 | Chevilles chimiques (fourniture, pose) | u |
| | 3.03–3.04 | Calage des montants au mortier (fourniture, pose) | montant |
| | 3.05 | Détection incendie et sprinklers (ESFR, en rayonnage) | m² |
| | 3.06 | Couverture et bardage (enveloppe sur rayonnage) | m² |
| 4. Logiciels, gestion, risque | 4.01 | Logiciels WMS / WCS / automate | allée |
| | 4.02 | Études et calcul de structure | forfait |
| | 4.03 | Gestion de projet et suivi | mois |
| | 4.04 | Transport, FAT/SAT et mise en service | t |
| | 4.05 | Frais généraux, assurance et risque | forfait |

### Prix unitaire de l’acier

Le prix de la tonne est le prix de base du S235 multiplié par un facteur de nuance, plus les suppléments de revêtement et de boulons :

<div class="eq"><span><i>c</i><sub>s</sub> = <i>p</i><sub>0</sub> · <i>k</i><sub>nuance</sub> + Δ<sub>revêtement</sub> + Δ<sub>boulons</sub></span><span class="eqn">(1)</span></div>

avec *p*<sub>0</sub> = 1 350 €/t. Le facteur de nuance vaut 1,00 pour S235, 1,09 pour S355 et 1,16 pour S420/S460. Le revêtement ajoute 140 €/t pour l’acier prégalvanisé et 340 €/t pour la galvanisation à chaud ; les boulons ajoutent 65 €/t en classe 8.8 électrozinguée. Les éléments de rayonnage se calculent selon EN 15512 [2] et, en zone sismique, selon EN 16681 [3] et FEM 10.2.08 [4]. La fréquence du contreventement agit donc sur la main-d’œuvre et le tonnage, pas sur le prix de l’acier.

### Main-d’œuvre de montage

La main-d’œuvre se calcule en jours-personne (*N*) : tonnage d’acier par rendement de montage, corrigé par un facteur d’échelle :

<div class="eq"><span><i>β</i> = <i>k</i><sub>type</sub> · <i>k</i><sub>forme</sub> · ( 0,7 + 0,3 · <i>n</i> · <i>t</i><sub>0</sub> / <i>T</i> )</span><span class="eqn">(2)</span></div>

<div class="eq"><span><i>N</i> = <i>T</i> · <i>e</i> · <i>β</i></span><span class="eqn">(3)</span></div>

où *e* = 3,15 jours-personne/t et *t*<sub>0</sub> = 900 t par allée. Quand le tonnage par allée augmente (grands projets), *β* baisse et la main-d’œuvre par tonne aussi. Les jours-personne se répartissent entre 5 équipes (tableau 2). Pour chacune, le modèle calcule aussi l’effectif de pointe, un facteur de rotation, l’outillage de serrage et les nacelles ; la fréquence du contreventement ne multiplie que l’équipe 2, qui pose les contreventements entre modules.

<div class="tbl-cap">Tableau 2. Équipes de montage et part des jours-personne</div>

| N° | Équipe | Part |
|---|---|---|
| 1 | Assemblage au sol et serrage des modules | 0,28 |
| 2 | Contreventement entre modules (sismique, accès) | 0,30 |
| 3 | Boulonnage restant et serrage au couple | 0,20 |
| 4 | Implantation et préparation des montants | 0,10 |
| 5 | Assemblage au sol des montants | 0,12 |

S’y ajoutent les grutiers, les aides pour la topographie et les chariots, la location de grue à tour ou mobile et le petit outillage. La durée est le total des jours-personne divisé par une capacité mensuelle type de 1 440, avec un minimum de 3 mois. On compte une grue pour 2 allées.

### Postes d’automatisation

Le prix du transstockeur part de 380 000 € pour une machine à palettes simple profondeur, multiplié par le type de machine (double profondeur ×1,18, bi-mât rapide ×1,32) et par le facteur du type d’entrepôt. Le modèle compte un transstockeur par allée. Les temps de cycle et les règles de calcul figurent dans FEM 9.851 [5] et FEM 9.831 [6] ; cette version ne demande pas le temps de cycle et suppose que le nombre d’allées suffit à la capacité visée. Le convoyeur part de 1 650 €/m, multiplié par le type de convoyeur et la densité des transferts.

### Actualisation par indice et cours

Les prix de main-d’œuvre et de services en livres turques sont actualisés du mois de base du modèle au dernier mois publié. La main-d’œuvre suit la moyenne simple de l’IPC et de la hausse du salaire minimum ; l’hébergement ou les consommables suivent l’indice turc des prix à la production (Yİ-ÜFE) :

<div class="eq"><span><i>ε</i><sub>main-d’œuvre</sub> = 0,5 · ( IPC<sub>t</sub> / IPC<sub>0</sub> ) + 0,5 · ( SM<sub>t</sub> / SM<sub>0</sub> )</span><span class="eqn">(4)</span></div>

où SM est le salaire minimum, l’indice 0 le mois de base et *t* le dernier mois publié. Les montants actualisés sont convertis au cours vendeur de l’euro de la banque centrale de Turquie ; si le cours du jour manque, on prend le dernier publié. Après signature, la révision des prix des marchés publics de travaux en Turquie suit ses propres règles [7] ; le modèle ne les applique pas et ne reflète que l’évolution jusqu’à l’appel d’offres.

### Frais généraux, bénéfice et taxe

On ajoute 5 % à la somme des postes pour les frais généraux, l’assurance (CAR/EAR) et les imprévus. L’utilisateur choisit le taux de bénéfice. La TVA se calcule sur la base complète. La retenue ne réduit ni ce montant ni le coût des travaux ; elle décide seulement qui paie la taxe : pour des travaux avec retenue de 4/10, l’acheteur verse 8 points des 20 % de TVA directement au fisc et l’entreprise reçoit 12 points. Ce partage relève de l’encaissement et de la trésorerie, pas du coût total.

## Exemple d’application

Le modèle a été lancé avec le scénario du tableau 3. Ce scénario est fictif et ne représente aucun projet précis. Les prix sont arrêtés au 18/12/2026 : indices à la base (×1,00) et cours de 55,00 TL/€. La couverture, le bardage et les études sont hors périmètre, tout comme le terrain, l’amélioration du sol, le radier, les bureaux, le bénéfice et la TVA.

<div class="tbl-cap">Tableau 3. Données du scénario</div>

| Donnée | Valeur |
|---|---|
| Type d’entrepôt / allées | AS/RS à palettes / 4 |
| Tonnage, nuance, revêtement | 3 000 t, S355, prégalvanisé |
| Emprise, hauteur | 140 m × 40 m, 32 m |
| Emplacements / montants | 22 000 / 1 400 (4 chevilles par montant) |
| Convoyeur / rail au sol | 350 m de convoyeur à palettes / 560 m |
| Transstockeur / logiciel / incendie | Simple profondeur / WCS + ERP / plafond + rayonnage |
| Équipes | 2 postes avec dimanche et heures supplémentaires |
| Date des prix / cours | 18/12/2026 / 55,00 TL/€ |
| Exclusions | Couverture et bardage, études, radier, terrain, bureaux, bénéfice, TVA |

Le tableau 4 résume les résultats par groupe. Le coût total hors bénéfice et TVA est de 10 298 226 € (environ 566,4 millions de TL à 55,00 TL/€). Le montage demande 10 017 jours-personne sur environ 7 mois.

<div class="tbl-cap">Tableau 4. Résultats du scénario (hors bénéfice et TVA)</div>

| Groupe | Montant (€) | Part |
|---|---:|---:|
| 1. Structure en acier | 6 288 570 | 61,1 % |
| 2. Automatisation et convoyeurs | 2 351 100 | 22,8 % |
| 3. Génie civil, enveloppe et incendie | 625 164 | 6,1 % |
| 4. Logiciels, gestion et risque | 1 033 392 | 10,0 % |
| **Total** | **10 298 226** | **100 %** |
| Coût par m² d’emprise | 1 839 €/m² | |
| Coût par emplacement | 468 €/palette | |

La part de 61 % de la structure en acier montre que, dans ce scénario, le coût dépend surtout du tonnage. Avec le bardage et les études, cette part baisserait un peu.

## Comparaison avec v11

Le même scénario a aussi été calculé dans la version v11 de l’outil. Tonnage, allées, emprise, palettes, montants, rail, convoyeur et cours de 55,00 TL/€ sont identiques ; l’enveloppe et les études sont désactivées. Avec ces données, l’outil donne 11 878 847 €, soit 1 580 621 € (15,3 %) de plus que ce document.

<div class="tbl-cap">Tableau 5. 2 versions, même scénario (hors bénéfice et TVA)</div>

| Indicateur | Ce document (17 postes) | Outil v11 (109 postes) |
|---|---:|---:|
| Coût total | 10 298 226 € | 11 878 847 € |
| Main-d’œuvre de montage | 10 017 jours-personne | 10 017 jours-personne |
| Durée de montage | environ 7 mois | 10 mois |
| Part de l’acier et du montage | 61,1 % | 43,2 % |
| Postes financiers | 5 % de frais généraux et risque | 1 122 276 € (assurance, garanties, financement, risque de change, imprévus) |
| Installation et frais de chantier | inclus dans d’autres postes | 1 007 983 € en postes séparés |

L’écart ne vient ni du tonnage ni du rendement ; les jours-personne sont les mêmes. L’outil chiffre à part les frais généraux et le risque, l’installation de chantier, les frais de chantier et les essais, là où ce document prend un seul pourcentage. Il déduit aussi la durée du nombre de grues et de leur capacité mensuelle, d’où un planning plus long. La part de l’acier tombe à 43 % pour la même raison : l’acier n’a pas baissé, les postes voisins sont devenus visibles. Les postes en livres de l’outil suivent les indices en cours, le résultat change donc avec le temps ; le chiffre donné ici date du 21/12/2026. La version v13 (22/12/2026) reprend les postes transstockeur et bâtiment à partir des fiches de prix d’un audit technique indépendant et lie portes, quais et transport des équipements à la taille du projet. Depuis le 24/12/2026, elle place le radier, la protection incendie, l’infrastructure électrique et l’enveloppe hors du périmètre AS/RS. Les mêmes données (simple profondeur, 14 niveaux) ont donc donné 10 300 867 € le 24/12/2026 (projet de référence calé sur 30 m à l’égout) ; le tableau 5 garde les valeurs de v11. Avec ces données, l’outil signale aussi que la capacité et le tonnage saisis ne correspondent pas à la géométrie : c’est, en chiffres, la deuxième limite ci-dessous.

## Analyse de sensibilité

Chaque donnée a été modifiée seule et la variation du coût total relevée (tableau 6), les autres restant aux valeurs du scénario. L’analyse utilise le modèle à 17 postes.

<div class="tbl-cap">Tableau 6. Sensibilité, une donnée à la fois (coût total, €)</div>

| Changement | Total (€) | Écart |
|---|---:|---:|
| Allées 4 → 6 | 11 613 472 | +12,8 % |
| Tonnage d’acier 3 000 → 3 500 t | 11 374 057 | +10,4 % |
| Tonnage d’acier 3 000 → 2 500 t | 9 228 137 | −10,4 % |
| Revêtement : galvanisation à chaud | 10 928 226 | +6,1 % |
| IPC +25 % | 10 618 998 | +3,1 % |
| Transstockeur : double profondeur | 10 585 506 | +2,8 % |
| Contreventement sismique à chaque travée | 10 452 857 | +1,5 % |
| Cours 55 → 50 TL/€ | 10 427 741 | +1,3 % |
| Équipes : jour seulement | 10 159 139 | −1,3 % |
| Cours 55 → 70 TL/€ | 10 020 692 | −2,7 % |
| Nuance d’acier : S235 | 9 915 501 | −3,7 % |

Dans ce scénario, le coût a surtout réagi au nombre d’allées et au tonnage. Les allées sont passées de 4 à 6 et le tonnage de 3 000 t à 2 500 puis 3 500 t, les autres données restant aux valeurs du tableau 3. Les plages diffèrent, les pourcentages ne sont donc pas un classement direct. Le cours agit à l’inverse : le total en euros *baisse* quand la livre s’affaiblit, car la main-d’œuvre et les services locaux suivent des indices qui montent moins vite que le cours. Cela ne vaut qu’à court terme, tant que les indices sont en retard ; sur un vrai projet, il faut tester l’indice et le cours ensemble.

## Discussion et limites

La principale limite est l’origine des coefficients. Toutes les valeurs de la table sont pour l’instant marquées « estimation non vérifiée » ; la part du coût appuyée sur des données vérifiées est donc de 0 % dans ce scénario. Les résultats servent à comparer et à tester des cas, pas directement de budget.

Deuxièmement, le modèle ne relie pas capacité et géométrie. Tonnage, allées et palettes sont des données indépendantes alors qu’en réalité elles dépendent de la hauteur, de la taille des palettes et de la classe de charge. Troisièmement, le nombre de transstockeurs ne vient que du nombre d’allées ; les débits horaires et les temps de cycle ne sont pas encore pris en compte.

Enfin, les tolérances de planéité du sol (EN 15620 [8]) et leur effet sur le coût du béton sont hors du modèle. Pour un bâtiment autoportant, cela relève d’un budget de génie civil séparé.

## Prochaines étapes

Travaux prévus pour les versions suivantes :

1. Caler les coefficients sur les coûts réels d’au moins 3 projets terminés et indiquer la part de données vérifiées.
2. Ajouter un sous-modèle qui estime le tonnage d’après la taille des palettes, la classe de charge et la hauteur.
3. Déduire le nombre de machines du débit horaire selon les règles de temps de cycle de FEM 9.851.
4. Remplacer l’estimation unique par une plage issue d’une simulation de Monte-Carlo.
5. Refaire l’analyse de sensibilité avec la structure de postes de v11.

## Références

1. AACE International. *Recommended Practice No. 18R-97: Cost Estimate Classification System — As Applied in Engineering, Procurement, and Construction for the Process Industries.* Morgantown, WV: AACE International.
2. CEN. *EN 15512: Steel static storage systems — Adjustable pallet racking systems — Principles for structural design.* Brussels: European Committee for Standardization.
3. CEN. *EN 16681: Steel static storage systems — Adjustable pallet racking systems — Principles for seismic design.* Brussels: European Committee for Standardization.
4. FEM. *FEM 10.2.08: Recommendations for the design of static steel pallet racking in seismic conditions.* Brussels: Fédération Européenne de la Manutention.
5. FEM. *FEM 9.851: Performance data of S/R machines — Cycle times.* Brussels: Fédération Européenne de la Manutention.
6. FEM. *FEM 9.831: Calculation principles of storage and retrieval machines.* Brussels: Fédération Européenne de la Manutention.
7. Conseil des ministres de la République de Turquie. *Yapım İşleri Fiyat Farkı Esasları* (principes de révision des prix des travaux). Journal officiel, 2013.
8. CEN. *EN 15620: Steel static storage systems — Adjustable pallet racking — Tolerances, deformations and clearances.* Brussels: European Committee for Standardization.
