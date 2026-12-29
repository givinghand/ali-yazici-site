---
title: "Comment un mois de retard d’encaissement change le besoin"
seo: "Trésorerie de chantier et courbe en S"
description: "De combien grandit le trou de trésorerie si l’argent arrive un mois plus tard ? 2 scénarios de paiement avec les mêmes dépenses."
answer: "Pour un chantier de 9 350 000 TL de dépenses, le plus grand découvert cumulé, à la fin du mois 6, est de 1 915 000 TL ; si l’argent arrive un mois plus tard, il monte à 3 265 000 TL. Un tableau de trésorerie sépare dépenses et encaissements pour chaque mois, et le mois au plus grand découvert cumulé montre le fonds de roulement nécessaire. La courbe des dépenses cumulées s’appelle la courbe en S."
date: 2026-06-05
updated: 2026-12-26
tags: [trésorerie, courbe en S, financement, planning de chantier, situation de travaux]
---

Prenons un chantier qui dépensera 9 350 000 TL au total. Si les situations sont encaissées 1 mois plus tard, le découvert à la fin du mois 6 est de 1 915 000 TL. Si l’encaissement prend 2 mois, le même chantier a besoin de 3 265 000 TL. Les **1 350 000 TL** entre les 2 scénarios ont leur place dans toute discussion sur les délais de paiement.

Reliez chaque tâche à sa date de paiement, puis comparez les sorties d’argent aux encaissements attendus. Le résultat est le **tableau de trésorerie**, et sa courbe cumulée la **courbe en S**. Un chantier rentable sur le papier peut s’arrêter faute de liquidités, comme quelqu’un qui possède une maison mais n’a pas de monnaie pour le bus.

## 1. Charger le planning en coûts

Chaque tâche reçoit son montant du budget. On fixe aussi la répartition de la dépense sur sa durée (régulière, au début, à la fin). On obtient la **dépense** prévue de chaque mois. La même chose avec les prix du contrat donne les **encaissements** prévus.

## 2. Pourquoi un « S » ?

Au début, la dépense monte lentement à cause de la préparation et de l’installation ; au milieu, elle accélère car les travaux se font en parallèle ; à la fin, elle ralentit avec les finitions et la livraison. La courbe de dépense cumulée a donc la forme d’un « S ». Une forme inattendue (par exemple très raide au début) peut signaler un problème dans le planning ou dans la répartition du budget. C’est comme un retour en voiture : la première en sortant du parking, puis l’autoroute, puis de nouveau les petites rues près de la maison.

## 3. Quand l’argent arrive-t-il ?

Quel mois le paiement est-il encaissé ? La dépense sort le mois où elle est faite ; une situation de travaux est en général approuvée le mois suivant et payée plus tard encore. À ce décalage s’ajoutent :

- **La retenue et les déductions**, qui réduisent le montant payé.
- **L’avance**, qui apporte de l’argent au départ puis se reprend sur les paiements.
- **La révision de prix** (marchés publics), qui s’ajoute aux recettes ; l’hypothèse d’indice compte ici. Détails dans l’[article sur la révision de prix](/fr/posts/price-escalation-calculation-turkish-public-works).

## 4. Besoin de financement

L’écart entre recettes cumulées et coûts cumulés montre le **besoin de financement** du projet. Le mois où cet écart est le plus grand sert de base au fonds de roulement ou à la ligne de crédit. Les délais de paiement des sous-traitants et les conditions de fourniture agissent directement dessus. Imaginez une baignoire, robinet et bonde ouverts. Le niveau le plus bas vous dit combien d’eau il fallait au départ.

### Un mois ou 2 ?

Dans l’exemple, la dépense totale est de 9 350 000 TL. Les encaissements sont pris à 90 % de la dépense du mois précédent ; si vous avez les vrais montants, prenez-les. La dépense reste la même, seul le délai passe d’un mois à 2. Le tableau compte en mois, pas en jours calendaires :

| Mois | Dépense cumulée | Découvert, encaissé après 1 mois | Découvert, encaissé après 2 mois |
|---|---:|---:|---:|
| 3 | 1 450 000 | 865 000 | 1 270 000 |
| 4 | 2 650 000 | 1 345 000 | 2 065 000 |
| 5 | 4 150 000 | 1 765 000 | 2 845 000 |
| **6** | **5 650 000** | **1 915 000** | **3 265 000** |
| 7 | 6 950 000 | 1 865 000 | 3 215 000 |
| 8 | 7 950 000 | 1 695 000 | 2 865 000 |

<div data-gorsel="segri"></div>

Le plus grand découvert tombe au **mois 6** dans les 2 cas. Avec 2 mois de délai, l’argent à trouver passe de 1 915 000 TL à 3 265 000 TL : **1 350 000 TL**, soit 70 % de fonds de roulement en plus pour le même chantier. Avant de négocier les délais, calculez le coût de financement de cette somme et inscrivez-le sur une ligne à part de l’offre. Sur la même feuille, vous pouvez changer le délai et la part encaissée et voir votre propre chiffre. Quand on vous dit « on paiera un mois plus tard, ce n’est pas grave », vous prêtez 1 350 000 TL, et sans intérêts.

## 5. Prévu et réel

Au fil du projet, dépenses et paiements réels se tracent sur le même graphique. Un réel sous la courbe prévue est la valeur en argent du retard. L’[analyse de la valeur acquise](/fr/posts/earned-value-analysis-evm) va un pas plus loin dans cette comparaison.

## Conseils pratiques

- Tenez la trésorerie dans le même découpage que le planning, pas dans un fichier Excel à part.
- En forte inflation, bâtissez le tableau avec une hypothèse d’indice plutôt qu’avec des prix fixes.
- Mettez-le à jour chaque mois avec les dépenses et encaissements réels. Gardez les [6 dates de paiement](/fr/posts/approved-payment-to-cash) sur une ligne pour ne pas confondre approbation et encaissement.

## Liste de contrôle

- Chaque tâche du planning porte-t-elle un coût et une valeur contractuelle ?
- Le profil de dépense (régulier, au début, à la fin) convient-il à la nature de la tâche ?
- Les délais d’approbation et de paiement sont-ils intégrés comme décalage côté recettes ?
- Avance, reprise d’avance, retenue et libération de la retenue sont-elles sur des lignes séparées ?
- Les délais de paiement des sous-traitants et fournisseurs figurent-ils côté coûts ?
- Une prévision de révision de prix est-elle incluse côté recettes ?

## Questions fréquentes

**Pourquoi la courbe en S a-t-elle cette forme ?**
Au début, la dépense monte lentement avec l’installation et la préparation, accélère au milieu quand beaucoup d’équipes travaillent en même temps, puis ralentit avec les finitions et la clôture. La courbe cumulée ressemble donc à un S.

**Comment trouve-t-on le besoin de financement ?**
Pour chaque mois, retirez les encaissements cumulés des dépenses cumulées. Le mois au plus grand écart montre le fonds de roulement maximal dont le projet a besoin.

**Que faire si les courbes prévue et réelle s’écartent ?**
Cherchez d’abord la cause : le travail est-il en retard, ou le coût a-t-il augmenté ? L’[analyse de la valeur acquise](/fr/posts/earned-value-analysis-evm) sépare les deux sur une feuille.

**À quel rythme mettre la trésorerie à jour ?**
Chaque mois, avec le planning et les paiements. En période de forte inflation, la prévision de révision de prix doit aussi être refaite chaque mois.

**[Télécharger le modèle de trésorerie et courbe en S (.xlsx)](/sablonlar/cash-flow-s-curve.xlsx)** · [Tous les modèles](/fr/templates)
