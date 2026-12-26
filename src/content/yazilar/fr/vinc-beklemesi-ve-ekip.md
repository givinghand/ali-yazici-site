---
title: "La grue a attendu 2 heures. Et l’équipe ?"
seo: "Attente de grue, heures de travail et effet sur le planning"
description: "Séparez heures de grue, heures de travail et effet sur le planning pour un arrêt de 2 heures. Dans l’exemple, l’équipe a attendu 11,5 heures de travail, pas 16."
answer: "L’attente de la grue, celle de l’équipe et le retard du projet sont 3 chiffres différents. Dans l’exemple, la grue est restée arrêtée 2 heures ; 3 des 8 ouvriers sont passés à un autre travail au bout d’une demi-heure, l’équipe a donc attendu 11,5 heures de travail et non 16. Savoir si le projet est en retard dépend de la marge du travail inachevé et ne se sait qu’en fin de poste."
date: 2026-12-22
updated: 2026-12-26
category: Planlama
tags: [temps d’attente, heures de travail, rapport journalier, chemin critique, grue, montage, prolongation de délai]
---

Le rapport journalier indique 120 minutes d’attente. Entre-temps, une partie de l’équipe est passée sur un autre axe. Que faut-il écrire dans la demande de délai ?

Les horaires, l’effectif et le planning de cet exemple sont fictifs. Aucun relevé d’un projet précis n’a été utilisé.

## Le travail s’arrête à 10:00

À 12:00, la grue repart. Il est facile d’écrire « 2 heures perdues » dans le rapport et de passer à la suite. Mais comment la personne qui contrôle les pointages en fin de mois saura-t-elle qui a fait quoi pendant ces 2 heures ? Si votre table est prête avec 1 heure de retard, la perte n’est pas seulement 1 heure : elle grandit avec le nombre de personnes qui attendent.

## 3 personnes sont parties ailleurs

Pendant la première demi-heure, les 8 ont attendu. À 10:30, 3 d’entre elles ont été affectées à un autre travail prévu pour le même poste. Les 5 autres ont attendu jusqu’à midi. Le grutier n’est pas compté dans cette équipe de 8.

| Heure | En attente | Durée | Attente totale |
|---|---:|---:|---:|
| 10:00–10:30 | 8 personnes | 0,5 h | 4 heures de travail |
| 10:30–12:00 | 5 personnes | 1,5 h | 7,5 heures de travail |
| **Total** | | **2 h** | **11,5 heures de travail** |

## Et si nous avions écrit 16 ?

Nous aurions ajouté les 4,5 heures de travail que 3 personnes ont passées à autre chose. C’est pourquoi « attente de la grue : 2 heures » et « attente de l’équipe : 11,5 heures de travail » vont sur des lignes séparées. Les autres arrêts de la même période ne doivent pas non plus être comptés une seconde fois.

## Des arrêts qui se recouvrent

Ce matin-là, entre 11:15 et 11:45, le vent a aussi dépassé la limite de levage. La grue était déjà en panne. Les 2 causes figurent au rapport ; le temps se compte une seule fois :

| Cause | Début–fin | Durée | Ajouté à l’attente de la grue | Ajouté à l’attente de l’équipe |
|---|---|---:|---:|---:|
| Panne de grue | 10:00–12:00 | 2 h | 2 h | 11,5 heures de travail |
| Limite de vent | 11:15–11:45 | 0,5 h | 0 (recouvre la panne) | 0 (recouvre la panne) |
| **Inscrit au rapport** | 10:00–12:00 | | **2 h** | **11,5 heures de travail** |

C’est comme un arbre qui tombe sur une route déjà fermée. Il y a 2 raisons, mais une seule durée de fermeture.

Gardez quand même la ligne du vent. Même avec une grue en état de marche, il n’y aurait eu aucun levage pendant une demi-heure, et celui qui examine la demande posera la question.

## La date de fin a-t-elle bougé ?

Pour le savoir, regardez combien de levages étaient faits en fin de poste et quand la tâche suivante a pu commencer. Ouvrez le planning en vigueur. Le travail avait-il de la marge ? Le reste a-t-il été fait au poste suivant ? Sans ces éléments, n’inscrivez pas 2 heures comme retard du projet. Celui qui part pour l’aéroport avec 2 heures d’avance ne sent pas un bouchon de 40 minutes ; celui qui part au dernier moment rate l’avion. Le bouchon est le même.

Les mêmes 2 heures peuvent avoir 3 suites. Disons que 24 levages étaient prévus et que 20 étaient faits en fin de poste :

| Situation | Que s’est-il passé le lendemain ? | Effet sur la date de fin |
|---|---|---|
| Les 4 levages restants ont été faits le soir même | La tâche suivante a commencé à l’heure | Aucun |
| 4 levages restaient pour le matin, la tâche a 1 jour de marge | Une partie de la marge a été consommée | Aucun ; il reste moins de marge |
| 4 levages restaient pour le matin, la tâche est critique | La tâche suivante a commencé avec une demi-journée de retard | Une demi-journée, sauf si la suite est raccourcie |

La prolongation de délai se discute dans le troisième cas. Dans le deuxième, la date de fin ne bouge pas, mais notez la marge consommée ; le prochain arrêt pourrait en avoir besoin. La façon de trouver la marge et le chemin critique est expliquée dans [planning de chantier et chemin critique](/fr/posts/construction-schedule-and-critical-path).

## Que noter dans le rapport

> Aucun levage entre 10:00 et 12:00. 3 personnes affectées à un autre travail à 10:30. Grue en marche à partir de 12:00. Attente de l’équipe : 11,5 heures de travail. Effet sur le planning à évaluer en fin de poste.

À côté de cette ligne, ajoutez :

- le mode de location de la grue (à l’heure ou au mois) et le numéro de la fiche de panne,
- le nom des 3 personnes déplacées et l’axe où elles ont travaillé,
- les levages prévus et réalisés en fin de poste,
- qui évaluera l’effet sur le planning, et quel jour.

Utilisez le [modèle de rapport journalier](/fr/templates/daily-site-report) pour le relevé et le [planning à 3 semaines](/fr/templates/three-week-look-ahead) pour reprogrammer les 4 levages restants.

## Questions fréquentes

**L’attente de l’équipe entre-t-elle directement dans une réclamation financière ?**
Les heures de travail sont une quantité, pas un coût. La cause de l’arrêt et la clause d’attente du contrat décident si elles sont payées. Notez la quantité et prenez le tarif dans le contrat.

**Pourquoi le grutier est-il à part ?**
Dans cet exemple, il est compris dans la location de la grue. Si le vôtre est payé séparément, mettez-le sur sa propre ligne ; l’ajouter au total de l’équipe pourrait revenir à payer 2 fois.

**Faut-il aussi noter les arrêts courts ?**
Oui. 5 arrêts de 10 minutes semblent anodins un par un, mais ensemble ils font environ un dixième d’un poste de 8 heures. Convenez d’un minimum avec votre équipe et appliquez le même chaque jour.

## Sources

- [GAO Schedule Assessment Guide : marge et chemin critique](https://www.gao.gov/assets/d1689G.pdf)
