---
title: "Comment la marge joue sur un cycle d’étage de 15 jours"
seo: "Le chemin critique d’un planning"
description: "Calculez la marge d’un planning d’étage de 15 jours et voyez comment un retard de coffrage ou de réseaux agit sur la date de fin."
answer: "Un retard plus court que la marge d’une tâche ne déplace pas la date de fin si le reste ne change pas. Dans l’exemple, la préparation des réservations a 4 jours de marge : 2 jours de retard laissent la fin au jour 15. Le coffrage est sur le chemin critique ; le même retard pousse la fin au jour 17. Le chemin critique est la suite des tâches dont la marge totale est nulle."
date: 2026-05-15
updated: 2026-12-26
tags: [planning, chemin critique, CPM, Primavera, planification]
---

Dans notre exemple, le gros œuvre d’un étage est découpé en 6 tâches et prend 15 jours. Les réservations des réseaux ont 4 jours de marge : elles peuvent glisser de 4 jours sans déplacer la date de fin. Si rien d’autre ne change, 2 jours de retard sur ce point ne déplacent pas la date de fin. Appliquez le même retard à une tâche critique : si le coffrage a 2 jours de retard, l’étage finit au jour 17. Vous faites ce calcul chaque matin : si le café prend 5 minutes de plus, vous le buvez en route ; ratez le bus de 5 minutes, et toute la journée glisse.

Le planning montre quelles tâches peuvent glisser sans retarder la fin, à condition que [la logique et les calendriers soient à jour](https://www.gao.gov/assets/d1689G.pdf).

<aside class="anlati" aria-label="Bref exemple">
<p>Avant de partir, il faut la clé de la voiture ; charger la deuxième valise plus vite ne sert à rien sans elle. Tous les retards d’un planning ne pèsent pas pareil sur la fin.</p>
</aside>

## 1. Découpage du projet (WBS)

On découpe d’abord le travail en parties gérables : bloc → étage → corps de travaux. Le découpage ne doit être ni trop gros ni trop fin. En règle générale, une tâche a la taille de ce qu’une équipe termine **en quelques jours à quelques semaines**. Aligner ce découpage sur les codes de coût facilite plus tard le suivi conjoint de l’avancement et des coûts.

## 2. Liens entre tâches

On définit pour chaque tâche son prédécesseur et son successeur. La plupart des liens sont « fin-début » (pas de béton avant la fin du coffrage), mais un planning réaliste demande aussi des liens « début-début » et des décalages : pendant que la structure monte à un étage, les murs peuvent commencer en dessous. Une tâche sans prédécesseur ni successeur (sauf le début et la fin) est un signal d’alerte.

## 3. Estimer les durées

Durée = quantité ÷ (nombre d’équipes × rendement de l’équipe). Les rendements du métré et de l’[analyse de prix unitaire](/fr/posts/how-to-do-unit-rate-analysis) servent ici de nouveau. Ce qui « ne demande pas de travail mais prend du temps », comme la météo, la cure, les approbations et les rendez-vous de contrôle, entre aussi au planning comme tâches séparées.

## 4. Le chemin critique

Le chemin critique est la suite des tâches du début à la fin **dont la marge totale est nulle**. Sans date imposée ni calendriers différents, chaque jour de retard sur cette chaîne repousse la fin d’un jour. En pratique, il faut aussi surveiller les tâches « presque critiques » qui n’ont que quelques jours de marge ; une petite perturbation les rend critiques. Au dîner, tout le monde attend le rôti, personne n’attend la salade. Le chemin critique, c’est le rôti.

### Exemple à 6 tâches

Divisez le gros œuvre d’un étage en 6 tâches. Les durées sont en jours ouvrés et la première commence à la fin du jour 0. DT et FT sont le début et la fin au plus tôt, DP et FP le début et la fin au plus tard.

| Tâche | Prédécesseur | Durée | DT | FT | DP | FP | Marge |
|---|---|---:|---:|---:|---:|---:|---:|
| A Ferraillage poteaux et voiles | – | 3 | 0 | 3 | 0 | 3 | **0** |
| B Béton poteaux et voiles | A | 2 | 3 | 5 | 3 | 5 | **0** |
| C Coffrage du plancher | B | 5 | 5 | 10 | 5 | 10 | **0** |
| D Préparation des réservations | A | 3 | 3 | 6 | 7 | 10 | 4 |
| E Ferraillage du plancher et pose des réservations | C, D | 4 | 10 | 14 | 10 | 14 | **0** |
| F Béton du plancher | E | 1 | 14 | 15 | 14 | 15 | **0** |

<div data-gorsel="ag"></div>

**Calcul aller :** DT est la plus grande FT des prédécesseurs ; FT = DT + durée. E attend C (10) et D (6), il commence donc au jour 10. **Calcul retour :** FP est le plus petit DP des successeurs ; DP = FP − durée. **Marge totale** = début au plus tard (DP) − début au plus tôt (DT) ; c’est le temps utilisable sans déplacer la fin. **Marge libre** : le retard qui ne touche pas le début au plus tôt de la tâche suivante ; pour D, 10 − 6 = 4 jours. L’[exemple de l’attente de grue](/fr/posts/crane-waiting-time-and-crew) montre 3 issues d’un arrêt de 2 heures, selon la marge.

Le chemin critique est **A–B–C–E–F** et l’étage prend 15 jours. Si les réservations ont 4 jours de retard, l’étage n’est pas retardé ; le cinquième jour, le chemin critique passe par D. 2 jours de retard au coffrage poussent la fin au jour 17.

Inscrivez les tâches de A–B–C–E–F avec les effectifs dans le **[modèle de planning à 3 semaines](/sablonlar/three-week-look-ahead.xlsx)**, notez heure par heure ce qui s’est passé dans le [rapport journalier](/fr/posts/daily-site-report-guide) et lisez-en la valeur en fin de mois avec la [valeur acquise](/fr/posts/earned-value-analysis-evm).

<aside class="anlati" aria-label="Bref exemple">
<p>Coupez la salade cinq minutes plus tard, personne ne le remarque ; mettez le riz cinq minutes plus tard, le dîner a cinq minutes de retard. Le riz est sur le chemin critique, la salade a de la marge.</p>
</aside>

## 5. Lissage des ressources

Un planning juste par ses liens ne peut pas être exécuté s’il demande 3 équipes de coffrage la même semaine. Charger au planning les ressources limitées, équipes et grues, révèle la durée réaliste. Dans les immeubles de grande hauteur, la grue à tour est souvent la vraie contrainte.

2 exemples avec les mêmes 6 tâches. Dans le premier, l’équipe des réseaux est à un autre étage jusqu’au jour 5 ; dans le second, l’équipe de coffrage arrive 2 jours plus tard :

| Lissage | Avant | Après | Fin de l’étage |
|---|---|---|---|
| D glisse de 2 jours | Jours 3–6 | Jours 5–8 | Reste au jour 15, la marge passe de 4 jours à 2 |
| C glisse de 2 jours | Jours 5–10 | Jours 7–12 | Passe du jour 15 au **jour 17** |

## 6. Référence et mises à jour

Le planning approuvé est figé comme **planning de référence**. Ensuite, chaque semaine ou chaque mois, on saisit les dates réelles de début et de fin et les durées restantes. Comparer la référence et le planning actuel montre où le retard a commencé ; cette comparaison se joint aux demandes de prolongation. Si vous ne notez pas votre poids au premier jour du régime, vous ne saurez pas 2 mois plus tard combien vous avez perdu.

## Erreurs courantes

- Imposer une date de fin fixe et masquer le chemin critique.
- Oublier au planning les délais d’approbation des plans et d’achat des matériaux.
- Mettre à jour le planning seulement pour le rapport, sans parler avec le chantier.

## Liste de contrôle du planning

- Chaque tâche a-t-elle au moins un prédécesseur et un successeur (pas d’extrémité ouverte) ?
- Les durées permettent-elles à une équipe de finir en quelques jours à quelques semaines ?
- Livraisons, délais d’approbation et dates de contrôle sont-ils des tâches du planning ?
- Le chemin critique est-il logique, ou créé artificiellement par des dates fixes ?
- Une référence est-elle enregistrée et la fréquence de mise à jour convenue ?
- L’histogramme des ressources garde-t-il un effectif que le chantier peut accueillir ?

## Questions fréquentes

**Comment trouve-t-on le chemin critique ?**
Le calcul aller donne le début et la fin au plus tôt de chaque tâche, le calcul retour le début et la fin au plus tard. Les tâches dont les dates coïncident, donc à marge nulle, forment le chemin critique. Le logiciel le fait seul ; l’important est de bien saisir les liens.

**À qui appartient la marge ?**
Si le contrat n’en dit rien, c’est discuté. En pratique, beaucoup de contrats considèrent que la marge appartient au projet : le premier qui l’utilise en profite. Réglez cette clause avant de signer.

**À quelle fréquence mettre à jour ?**
En général chaque mois, avec la situation de travaux ; tous les 15 jours si le travail avance vite. À chaque mise à jour on saisit les dates réelles, on réestime les durées restantes et on compare à la référence.

**Primavera ou MS Project ?**
Primavera P6 est courant sur les grands projets à plusieurs acteurs, MS Project sur les projets moyens. Dans les deux, le résultat dépend du découpage, des liens et des mises à jour que vous saisissez.

Pour passer du planning à la dépense mensuelle, voir [l’article sur la trésorerie et la courbe en S](/fr/posts/cash-flow-and-s-curve).
