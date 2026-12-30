---
title: "Lire la performance des coûts et des délais avec la valeur acquise"
seo: "Analyse de la valeur acquise (EVM)"
description: "Mesurez la performance des coûts et des délais avec PV, EV et AC. Interprétez CPI et SPI à la même date."
answer: "La part du budget dépensée ne montre pas l’avancement réel. L’analyse de la valeur acquise (EVM) compare la valeur budgétée du travail fait (EV) au coût réel (AC) et à la valeur prévue (PV) à la même date : CPI = EV ÷ AC et SPI = EV ÷ PV. Même sur un chantier en retard, EV et PV se rejoignent à la fin ; vérifiez donc la date de fin à part."
date: 2026-06-19
updated: 2026-12-26
tags: [valeur acquise, EVM, contrôle des coûts, planification, reporting]
---

Vous préparez une grande marmite de ragoût et 60 % de l’argent des courses est parti. Les oignons sont coupés, la marmite est toujours vide. Avoir dépensé presque tout ne veut pas dire que le repas est presque prêt.

Avoir dépensé 60 % du budget dit peu de chose sur ce qui est fait. Trouvez d’abord la valeur budgétée du travail terminé. Comparée au coût réel à la même date, elle donne la performance des coûts ; comparée à la valeur prévue, l’avancement par rapport au planning.

C’est la **méthode de la valeur acquise** (Earned Value Management, [EVM](https://www.energy.gov/sites/default/files/maprod/documents/EVMModule6.pdf)).

<aside class="anlati" aria-label="Bref exemple">
<p>Avoir payé la moitié d’un livre ne veut pas dire en avoir lu la moitié. Dépenser la moitié du budget ne veut pas dire avoir fait la moitié du travail.</p>
</aside>

## 3 grandeurs de base

- **PV (valeur prévue) :** valeur budgétée du travail qui aurait dû être fait à ce jour selon le planning. C’est la ligne prévue de la [courbe en S](/fr/posts/cash-flow-and-s-curve).
- **EV (valeur acquise) :** valeur budgétée du travail **réellement fait** à ce jour. Quantité exécutée × prix unitaire du budget.
- **AC (coût réel) :** montant réellement dépensé pour le travail fait.

<aside class="anlati" aria-label="Bref exemple">
<p>Vous partez pour 200 kilomètres ; au bout de deux heures vous devriez en avoir fait 100, vous en êtes à 80 et le réservoir a plus baissé que prévu. Le SPI dit votre retard, le CPI combien cher vous avez brûlé le carburant.</p>
</aside>

## Écarts et indices

- **Écart de coût** CV = EV − AC. Négatif, le travail coûte plus que le budget.
- **Écart de délai** SV = EV − PV. Négatif, nous sommes en retard sur le planning.
- **CPI** = EV ÷ AC. Sous 1, chaque livre dépensée produit moins d’une livre de travail.
- **SPI** = EV ÷ PV. Sous 1, l’avancement est plus lent que prévu.

## Un exemple

Valeurs cumulées d’un chantier au budget (BAC) de 10 000 000 TL ; les mêmes chiffres sont chargés dans le modèle à titre d’exemple :

| Mois | PV | EV | AC | CPI = EV ÷ AC | SPI = EV ÷ PV | EAC = BAC ÷ CPI |
|---|---:|---:|---:|---:|---:|---:|
| 1 | 500 000 | 450 000 | 480 000 | 0,94 | 0,90 | 10 666 667 |
| 2 | 1 300 000 | 1 200 000 | 1 320 000 | 0,91 | 0,92 | 11 000 000 |
| 3 | 2 600 000 | 2 300 000 | 2 550 000 | 0,90 | 0,88 | 11 086 957 |
| 4 | 4 200 000 | 3 700 000 | 4 100 000 | 0,90 | 0,88 | 11 081 081 |
| 5 | 5 800 000 | 5 100 000 | 5 650 000 | 0,90 | 0,88 | 11 078 431 |

Les 3 valeurs et les 2 indices du mois 1, avec leur nom complet :

| Sigle | Nom | Mois 1 |
|---|---|---:|
| PV | Valeur prévue | 500 000 TL |
| EV | Valeur acquise | 450 000 TL |
| AC | Coût réel | 480 000 TL |
| **CPI** | Indice de coût, EV ÷ AC | **0,94** |
| **SPI** | Indice de délai, EV ÷ PV | **0,90** |

**Mois 1 :** CPI = 450 000 ÷ 480 000 = 0,9375. Chaque 1 TL dépensée a produit 0,94 TL de travail. SPI = 450 000 ÷ 500 000 = 0,90 ; le travail a 10 % de retard sur le plan. Si la performance des coûts reste la même, EAC = 10 000 000 ÷ 0,9375 = 10 666 666,67 TL.

**Mois 5 :** la prévision dépasse le budget de **1 078 431 TL**, soit 10,8 %. Au mois 1, l’écart était de 666 667 TL ; dès le mois 2, le CPI s’est stabilisé autour de 0,90. L’écart ne s’est pas limité au mois 1, il est resté au même niveau pendant 4 mois. Pour finir les 4 900 000 TL de travail restants dans le budget, le CPI devrait être désormais de 4 900 000 ÷ 4 350 000 = 1,13. Il est de 0,90 jusqu’ici ; écrivez donc poste par poste ce qui va changer. Si vous n’y arrivez pas, discutez de la révision du budget dès ce mois-ci. C’est la différence entre un écart d’une semaine et une habitude de 4 mois. Le premier se rattrape, la seconde demande de changer de régime.

## En pratique

1. **Le même découpage :** l’EVM ne marche que si planning, budget et suivi des coûts partagent le même découpage. L’[article sur le planning](/fr/posts/construction-schedule-and-critical-path) explique pourquoi le relier aux codes de coût.
2. **Mesurer l’avancement :** la fiabilité d’EV dépend de cette mesure. Utilisez si possible des quantités métrées plutôt que des pourcentages estimés.
3. **Saisir les coûts à temps :** si AC arrive un mois trop tard, le CPI paraît faussement bon. Le travail fait mais non facturé doit être saisi en charge à payer.
4. **Effet de l’inflation :** en forte inflation, AC gonfle par rapport aux prix du budget. Pour lire le CPI, montrez à part la hausse des prix et les recettes de révision.

## Ce que l’EVM ne dit pas

L’EVM montre qu’un problème existe et quelle est sa taille, pas **pourquoi**. Si le CPI est bas, est-ce la productivité, les chutes ou les prix unitaires ? La réponse est dans l’analyse poste par poste. 39 °C de fièvre vous disent que vous êtes malade, pas pourquoi. Le thermomètre a fait son travail, le reste est pour le médecin.

## Mise en place : liste de contrôle

- Le budget est-il réparti sur les tâches du planning ou sur l’organigramme des tâches ?
- La méthode de mesure (quantité, jalon, pourcentage) est-elle définie pour chaque tâche ?
- Peut-on tirer le coût réel de la comptabilité avec les mêmes codes ?
- PV, EV et AC sont-ils mesurés à la même date ?
- Le rapport montre-t-il CPI, SPI et l’estimation à la fin (EAC) sur une page ?

## Questions fréquentes

**Que signifie un CPI inférieur à 1 ?**
Le travail fait jusqu’ici a coûté plus que sa valeur budgétée. La suite jusqu’à la fin demande une autre hypothèse. Un CPI de 0,90 veut dire, par exemple, que 0,90 unité de travail a été livrée pour 1 unité dépensée.

**Pourquoi le SPI trompe-t-il vers la fin ?**
Même sur un chantier en retard, EV et PV peuvent se rejoindre à la fin et le SPI affiche 1. Il ne donne pas de jours de retard ; vérifiez à part le chemin critique et la date de fin.

**Comment calcule-t-on l’EAC ?**
Si la performance des coûts reste la même, EAC = BAC ÷ CPI. BAC est le budget total. Si rien n’est encore fait, EV et CPI sont nuls ; l’EAC n’est pas calculée ce mois-là et la cellule indique « pas encore calculé ». Si AC est nul, le CPI n’est pas défini.

**L’EVM sert-elle sur de petits projets ?**
Sous une forme simplifiée, oui. Suivre chaque mois PV, EV et AC de quelques postes principaux suffit pour voir tôt les problèmes. La [courbe en S](/fr/posts/cash-flow-and-s-curve) peut servir de valeur prévue.

**[Télécharger le modèle de valeur acquise (EVM) (.xlsx)](/sablonlar/earned-value-evm.xlsx)** · [Tous les modèles](/fr/templates)
