---
title: "Comment le rendement de l’équipe change le prix unitaire"
seo: "Faire une analyse de prix unitaire"
description: "Que deviennent la main-d’œuvre et le prix unitaire quand le rendement passe de 16 m² à 12 m² par jour ? Le calcul pas à pas dans Excel."
answer: "Une analyse de prix unitaire montre sur des lignes séparées la part des matériaux, de la main-d’œuvre et du matériel, puis ajoute frais généraux et marge. Dans l’exemple du carrelage, quand le rendement passe de 16 m² à 12 m² par jour, la main-d’œuvre passe de 356,25 TL à 475 TL et le prix unitaire de 1 159,92 TL à 1 312,81 TL."
date: 2026-03-20
updated: 2026-12-26
tags: [prix unitaire, analyse, appel d’offres, coût, bureau technique]
---

Un prix unitaire dit ce que coûte une unité de travail mesurée. Le détail explique la part des matériaux, de la main-d’œuvre et du matériel. Si la même équipe fait moins de surface, la main-d’œuvre par unité augmente : prenons une équipe de carreleurs qui pose 12 m² par jour au lieu de 16 m². Le rendement baisse d’un quart et, à prix de matériaux égaux, le prix unitaire passe de 1 159,92 TL à **1 312,81 TL**.

Dans les offres, les travaux supplémentaires et les négociations avec les sous-traitants, c’est cette **analyse de prix unitaire** qui soutient le prix.

<aside class="anlati" aria-label="Bref exemple">
<p>De deux cuisiniers suivant la même recette, l’un trouve les ingrédients à sa porte, l’autre va les chercher au marché. Même plat, travail et temps différents.</p>
</aside>

## Structure de l’analyse

Une analyse de prix unitaire comprend 3 groupes :

- **Matériaux :** quantité nécessaire pour une unité × prix. Les pertes et chutes s’écrivent ici clairement.
- **Main-d’œuvre :** composition de l’équipe (chef d’équipe, ouvrier qualifié, aide) et rendement journalier. Main-d’œuvre par unité = coût journalier de l’équipe ÷ rendement.
- **Matériel :** coût horaire ÷ production horaire ; préciser à part si carburant et conducteur sont compris.

À la somme des 3 s’ajoutent **frais généraux et marge**. Dans les travaux publics, la logique des bordereaux officiels guide la structure ; dans le privé, il faut partir des données réelles de l’entreprise.

## Rendement et prix

Comment le rendement d’une équipe agit-il sur le prix ? Les quantités de matériaux se mesurent sur les plans ; la main-d’œuvre repose sur un **rendement** supposé. Le nombre de mètres carrés de coffrage posés par jour change avec la hauteur d’étage, les répétitions, la météo et le matériel. Ajustez l’hypothèse avec les relevés journaliers du chantier. C’est aussi le chiffre le plus facile à arranger dans une offre. Le matériau, tout le monde l’achète au même endroit ; « mon équipe en fait 20 par jour » ne se vérifie que sur place, montre en main.

## Pertes et chutes

Les pertes ont une cause différente pour chaque poste : pompe et coffrage pour le béton prêt à l’emploi, chutes et recouvrements pour l’acier, coupe et casse pour le carrelage. Au lieu d’un pourcentage général, écrivez pour chaque poste un taux et sa raison.

<aside class="anlati" aria-label="Bref exemple">
<p>Éplucher des pommes de terre laisse des pelures, coudre une chemise laisse des chutes : ce sont deux pertes, mais pas dans la même proportion. Pour l’acier, le carrelage et le coffrage aussi, le taux de chutes se fixe poste par poste.</p>
</aside>

## Frais généraux et marge

Les frais de chantier (personnel, bureaux, énergie, assurance, cautions) et les frais de siège se répartissent sur les prix unitaires. Le marché et le risque fixent la marge. Dans les outils de ce site, elle se règle de 0 % à 35 %, car c’est **une décision commerciale** et non un résultat de l’analyse.

## Actualiser l’analyse

Quand les prix des matériaux et les salaires changent, l’analyse doit suivre. Une façon de faire est de lier les éléments à des groupes d’indices (ciment et béton, fer et acier, main-d’œuvre). L’[outil de coût du gros œuvre](/fr/tools/structural-frame-cost) actualise ses prix ainsi, avec les indices turcs Yİ-ÜFE et TÜFE.

## Exemple : carrelage mural

Les chiffres sont des valeurs d’exemple pour montrer la méthode ; remplacez-les par vos prix.

| Élément | Calcul | Montant (TL/m²) |
| --- | --- | --- |
| Carreaux de céramique | 1,08 m² (pertes comprises) × 450 TL | 486,00 |
| Colle | 5 kg × 12 TL | 60,00 |
| Mortier de joint | 0,5 kg × 30 TL | 15,00 |
| **Total matériaux** | | **561,00** |
| Main-d’œuvre | (carreleur 3 500 + aide 2 200 TL/jour) ÷ 16 m²/jour | 356,25 |
| Petit outillage | 3 % de la main-d’œuvre | 10,69 |
| **Coût direct** | | **927,94** |
| Frais généraux et marge | 25 % | 231,98 |
| **Prix unitaire (hors TVA)** | | **1 159,92** |

Changez maintenant une hypothèse : si l’équipe pose **12 m²** par jour au lieu de 16, la main-d’œuvre monte à 475 TL et le prix unitaire à **1 312,81 TL**, soit environ **13 %** de plus. Dans la feuille « Analysis 1 » du modèle, ces 2 résultats sont en H41 (16 m²/jour) et G45 (12 m²/jour), et l’écart de **152,89 TL/m²** en H45.

La première question sur l’offre d’un sous-traitant devrait donc être : « Combien de m² par jour avez-vous comptés, et sur quel chantier l’avez-vous mesuré ? » Si la réponse est un chiffre et un nom de chantier, votre interlocuteur connaît son métier. Si c’est « ne vous inquiétez pas, on y arrivera », le prix a été fait de la même façon.

### Le prix étape par étape

| Étape | Ajout | Cumul |
|---|---:|---:|
| Carreaux sans pertes : 1,00 m² × 450 | 450,00 TL/m² | 450,00 TL/m² |
| **Pertes :** 0,08 m² × 450 | +36,00 TL/m² | 486,00 TL/m² |
| Colle et mortier de joint | +75,00 TL/m² | 561,00 TL/m² |
| Main-d’œuvre à 16 m² par jour | +356,25 TL/m² | 917,25 TL/m² |
| Petit outillage | +10,69 TL/m² | 927,94 TL/m² |
| **Frais généraux et marge :** 25 % | +231,98 TL/m² | 1 159,92 TL/m² |
| Le **rendement** tombe à 12 m² par jour | +152,89 TL/m² | **1 312,81 TL/m²** |

### Effet sur le planning

Pour 2 000 m² de carrelage, 152,89 × 2 000 représente **305 780 TL** de plus. La durée change aussi : 2 000 ÷ 16 = 125 jours-équipe à 16 m²/jour, et 2 000 ÷ 12 = 166,7, arrondi à 167 jours-équipe, à 12 m²/jour. Avec 5 équipes, cela fait 125 ÷ 5 = 25 jours contre 167 ÷ 5 = 33,4, donc 34 jours ouvrés. Si le [planning](/fr/posts/construction-schedule-and-critical-path) n’a pas de marge, les 9 jours repoussent la date de fin et les 305 780 TL s’ajoutent aux dépenses du mois dans la [trésorerie](/fr/posts/cash-flow-and-s-curve).

### Marge sur quelle base ?

Les 25 % du tableau sont une seule ligne appliquée au **coût direct** de 927,94 TL. Répartissons les mêmes 231,98 TL sur 2 lignes. On ajoute d’abord 15 % de frais généraux (139,19 TL), ce qui donne un sous-total de 1 067,13 TL. Pour que le prix unitaire reste à 1 159,92 TL, la marge doit être de 231,98 − 139,19 = 92,79 TL, soit environ 8,70 % du sous-total. Si vous arrondissez à 8,7 % et recalculez, vous obtenez 92,84 TL ; travaillez donc à partir du montant. On confond souvent ces 25 % avec une marge sur le prix de vente ; 231,98 TL représentent 20 % du prix de vente. Écrivez la base à côté du pourcentage dans votre offre. Ajouter 25 % au-dessus et prendre 25 % dans le prix, ce n’est pas pareil.

### Modèle prêt à l’emploi

J’ai monté cette analyse dans Excel avec 3 postes de plus, une liste de prix, les coûts de main-d’œuvre et de matériel et une comparaison des offres de fournisseurs. Les cellules orange sont à saisir ; changez le rendement, les prix ou les frais généraux et le prix unitaire et le tableau de sensibilité suivent :

**[Télécharger le modèle d’analyse de prix unitaire (.xlsx)](/sablonlar/unit-rate-analysis.xlsx)**

## Liste de contrôle

- L’unité et la quantité de chaque élément sont-elles écrites par unité de travail (1 m², 1 m³, 1 tonne) ?
- Les pertes sont-elles sur des lignes séparées avec leur raison ?
- Le rendement vient-il des relevés de chantier ou d’une source fiable ?
- Le coût du matériel comprend-il carburant, conducteur et temps mort ?
- Frais généraux et marge sont-ils cohérents avec la stratégie de l’offre ?
- La date et la source des prix figurent-elles dans l’analyse ?

## Questions fréquentes

**Prix unitaire et analyse de prix unitaire, est-ce pareil ?**
Non. Le prix unitaire est un seul chiffre. L’analyse est le calcul qui montre quels matériaux, main-d’œuvre et matériel le composent.

**Combien prévoir en frais généraux et marge ?**
Il n’y a pas de taux unique ; il dépend de la taille du projet, de la durée, des frais de chantier et de la concurrence. L’important est qu’il soit clair dans l’analyse et appliqué de la même façon dans toute l’offre.

**À quelle fréquence actualiser une analyse ?**
Au moins chaque mois quand les prix bougent vite. Pour une actualisation par indices, on peut utiliser la logique de la [révision de prix](/fr/posts/price-escalation-calculation-turkish-public-works) et les indices récents.

**Comment fixer un nouveau prix pour des travaux supplémentaires ?**
Partez d’abord de postes semblables du contrat ; s’il n’y en a pas, bâtissez une analyse sur le modèle de cet article et soumettez-la à l’accord du client. La démarche est dans [travaux supplémentaires et nouveaux prix](/fr/posts/variations-and-new-unit-rates).
