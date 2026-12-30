---
title: "Quand le surcoût de l’automatisation est-il amorti ?"
seo: "Délai de retour d’un entrepôt automatisé"
description: "Comment le surcoût d’un entrepôt automatisé par rapport à un entrepôt classique est récupéré en 5,2 ans, avec un exemple chiffré."
answer: "Le délai de retour simple d’un AS/RS est le surcoût par rapport à un entrepôt classique, divisé par l’économie nette annuelle. Cette économie est le gain en main-d’œuvre, en surface et en erreurs, moins la maintenance, l’énergie, le logiciel et l’assurance. Dans l’exemple, 8,5 millions d’euros de surcoût et 1 632 000 € d’économie nette donnent 5,2 ans. Si l’économie nette est nulle ou négative, l’investissement n’est pas amorti dans ces hypothèses."
date: 2026-12-21
updated: 2026-12-26
tags: [AS/RS, entrepôt automatisé, délai de retour, investissement, coût]
---

Combien de temps faut-il aux économies pour couvrir le surcoût de l’automatisation par rapport à un entrepôt classique ? Si la solution classique coûte 13 millions d’euros et l’automatisée 21,5 millions, c’est l’écart de **8,5 millions d’euros** qui compte. Avec une économie nette de 1 632 000 € par an, il est récupéré en environ **5,2 ans**.

Divisez le prix complet de l’entrepôt automatisé par la même économie et vous obtenez 13,2 ans. Les 2 chiffres répondent à 2 questions : l’un mesure l’écart payé pour l’automatisation, l’autre l’investissement total. Devant une offre ou une présentation, demandez lequel est utilisé. On raisonne pareil en achetant une hybride plutôt qu’une essence : on compare l’économie de carburant au surcoût, pas au prix de la voiture entière.

Tous les montants sont des **valeurs d’exemple** choisies pour montrer la méthode ; ils n’appartiennent à aucun projet précis.

<aside class="anlati" aria-label="Bref exemple">
<p>On ne jette pas son vieux réfrigérateur parce que le neuf consomme moins : on calcule ensemble prix, consommation et durée d’usage. Un entrepôt automatique ne se juge pas non plus au seul prix d’achat.</p>
</aside>

## La formule

**Délai de retour simple = surcoût d’investissement ÷ économie nette annuelle**

- **Surcoût** = prix de l’entrepôt automatisé − prix de l’entrepôt de comparaison. Les 2 offres doivent répondre à la même capacité et au même service, avec terrain, bâtiment et taxes traités de la même façon. Si l’écart est nul ou négatif, l’automatisation ne demande aucun surcoût ; on compare alors seulement les coûts d’exploitation.
- **Économie nette annuelle** = économies annuelles − nouveaux coûts annuels apportés par l’automatisation.

Le résultat est une durée en années. Ne la confondez pas avec le retour sur investissement (ROI), qui est un pourcentage.

## Données de l’exemple

2 solutions sont comparées pour un besoin de 55 000 palettes : un AS/RS autoportant et un entrepôt classique avec chariots.

| Investissement | Montant |
|---|---:|
| AS/RS, bâtiment compris | 21 500 000 € |
| Entrepôt classique de même capacité, rayonnages et chariots compris | 13 000 000 € |
| **Surcoût** | **8 500 000 €** |

Le chiffre de l’AS/RS est le scénario de référence de l’[outil de coût](/fr/tools/asrs-turnkey). Son contenu est dans [ce que coûtent 2 allées de plus](/fr/posts/what-drives-asrs-warehouse-cost) ; remplacez le chiffre classique par votre propre devis.

| Économie annuelle | Calcul | Montant |
|---|---|---:|
| Main-d’œuvre | 34 personnes × 24 000 € | 816 000 € |
| Moins de surface | 18 000 m² × 60 € | 1 080 000 € |
| Moins de casse et d’erreurs d’expédition | d’après l’année précédente | 120 000 € |
| **Économie totale** | | **2 016 000 €** |

| Nouveau coût annuel | Calcul | Montant |
|---|---|---:|
| Maintenance | 4 % du coût mécanique, électrique et logiciel | 176 000 € |
| Énergie supplémentaire | estimation par comptage | 90 000 € |
| Support logiciel | contrat annuel | 75 000 € |
| Assurance supplémentaire | devis | 43 000 € |
| **Coût total** | | **384 000 €** |

L’économie nette annuelle est 2 016 000 − 384 000 = **1 632 000 €**. Le délai est 8 500 000 ÷ 1 632 000 = **5,2 ans**. Sans déduire les nouveaux coûts, il serait de 4,2 ans ; si une présentation montre un délai court, cherchez d’abord cette ligne. Entrez le prix de l’entrepôt de comparaison dans l’[outil](/fr/tools/asrs-turnkey) et vous verrez le même résultat.

## Valeur de l’argent dans le temps

Le calcul simple traite un euro reçu en cinquième année comme un euro d’aujourd’hui. Avec un taux d’actualisation de 8 % par an, le même écart est récupéré en **7,0 ans**. Présentez les 2 délais sur des lignes distinctes et nommées. Demandez à quelqu’un s’il préfère 100 € aujourd’hui ou dans 5 ans : personne ne choisit plus tard. L’actualisation, c’est cette préférence mise en chiffres.

## Si la demande change

- **Si elle baisse :** l’économie de main-d’œuvre diminue avec les mouvements de palettes. À la moitié du volume prévu, l’économie passe de 34 à 17 personnes, alors que maintenance et logiciel bougent à peine.
- **Si la capacité est atteinte :** l’économie cesse de croître. Avec 6 machines, 50 mouvements par machine et par heure et 85 % d’utilisation, la limite est de 255 mouvements par heure. Même si la prévision de ventes montre le double, l’économie s’arrête à 255 ; au-delà, il faut une allée de plus ou une deuxième équipe.

Le calcul des cycles et du nombre de machines est expliqué dans [Qu’est-ce qu’un AS/RS ?](/fr/posts/what-is-asrs-automated-warehouse).

## 5 scénarios

| Scénario | Économie | Coût | Net | Retour |
|---|---:|---:|---:|---:|
| Cas de base | 2 016 000 € | 384 000 € | 1 632 000 € | **5,2 ans** |
| Moitié des mouvements | 1 548 000 € | 384 000 € | 1 164 000 € | **7,3 ans** |
| Surface bon marché (10 €/m²) | 1 116 000 € | 384 000 € | 732 000 € | **11,6 ans** |
| Les deux ensemble | 648 000 € | 384 000 € | 264 000 € | **32,2 ans** |
| Une équipe, surface bon marché, peu d’erreurs | 300 000 € | 384 000 € | −84 000 € | **Pas de retour** |

<div data-gorsel="senaryo"></div>

Sur la dernière ligne, l’économie nette est négative ; dans ces hypothèses le surcoût n’est pas amorti et aucun délai n’est écrit. Avec une durée de vie des équipements de 20–25 ans, la ligne des 32,2 ans mène à la même décision.

Dans cet exemple, c’est le **coût de la surface** qui change le plus le délai. L’AS/RS prend l’avantage là où le terrain est cher ou l’extension impossible.

## Ce que les chiffres laissent de côté

- **Effets hors stockage :** l’énergie d’un entrepôt frigorifique ou la traçabilité en pharmacie ne s’ajoutent que si l’on peut les mesurer.
- **Période de transition :** 2 entrepôts tournent en parallèle pendant la mise en service ; quelques mois de double loyer s’ajoutent au surcoût.
- **Risque d’arrêt :** si l’objectif de disponibilité est de 98 %, les 2 % restants demandent un plan manuel et un coût.
- **Fiscalité et aides :** une aide à l’investissement peut raccourcir le délai. Laissez-la hors du cas de base tant qu’elle n’est pas confirmée.

## Liste de contrôle

- Le surcoût est-il mesuré face à un entrepôt classique de même capacité ?
- Les économies viennent-elles des données de l’an dernier ou d’une prévision ?
- Maintenance, énergie, logiciel et assurance sont-ils déduits ?
- L’économie est-elle plafonnée à la capacité horaire du système ?
- Le scénario à demi-volume est-il écrit ?
- Si l’économie nette est négative, est-il écrit « pas de retour » au lieu d’un délai ?

## Questions fréquentes

**En combien d’années un AS/RS est-il rentabilisé ?**
Il n’y a pas de réponse unique. Dans cet article, le délai va de 5 à 32 ans selon les données, et dans un scénario le surcoût n’est jamais amorti. 3 données décident : le coût de la surface, le nombre d’équipes et les mouvements de palettes.

**Combien prévoir pour la maintenance ?**
Demandez au fournisseur un devis de maintenance annuelle. Partir d’un pourcentage du coût de l’automatisation est une hypothèse, à signaler comme telle.

**Le délai de retour suffit-il ?**
Non. Il ignore les années qui suivent. Pour un grand investissement, calculez aussi la valeur actuelle nette et le taux de rentabilité interne.

<p class="fine">Montants d’exemple au 21 décembre 2026, hors marge et TVA ; utilisez vos propres devis pour décider d’un investissement.</p>
