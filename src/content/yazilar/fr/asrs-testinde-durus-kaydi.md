---
title: "À qui revient un arrêt de 15 minutes dans un essai AS/RS ?"
seo: "Relevé des arrêts et disponibilité dans un essai AS/RS"
description: "Séparez une panne du transstockeur d’une attente de palettes dans un essai de réception d’une heure, et voyez pourquoi les mêmes arrêts donnent 90 % avec une règle et 75 % avec une autre."
answer: "La réponse se trouve dans la clause du contrat qui définit la limite de l’essai. Si la limite est le transstockeur seul, l’attente de palettes à l’entrée est externe et sort du temps mesuré ; si c’est tout l’entrepôt, la même attente compte comme arrêt du système. Convenez du début, de la fin, de la cause et du responsable de chaque arrêt avant de calculer un pourcentage."
date: 2026-12-22
updated: 2026-12-26
category: Kalite
tags: [AS/RS, essai de réception, disponibilité, entrepôt automatisé, transstockeur, relevés]
---

Pendant un essai d’une heure, le transstockeur s’est arrêté 5 minutes. Il a aussi attendu 10 minutes une palette à l’entrée. Quel chiffre faut-il écrire dans le rapport d’essai ?

Notez 2 choses avant de calculer un pourcentage : où commence et où finit l’essai, et à qui revient chaque arrêt. Les temps et les taux ci-dessous sont des exemples et ne viennent d’aucune installation précise.

## La limite de l’essai

Les mêmes 10 minutes deviennent une attente externe ou un arrêt du système, selon l’endroit où vous tracez la limite. Si le plat arrive en retard, est-ce la faute du cuisinier ou du serveur ? Si vous notez le cuisinier, le service ne le regarde pas ; si vous notez le restaurant, le client a eu faim quand même.

![Limite de mesure dans un essai AS/RS : le transstockeur seul et l’entrepôt entier](/yazilar/saha/test-siniri-fr.svg)

- **Transstockeur seul :** la limite commence au point de transfert vers l’allée et finit au point de transfert hors de l’allée. Le temps perdu parce qu’aucune palette n’est arrivée n’est pas une panne du transstockeur.
- **Entrepôt entier :** convoyeurs, contrôle de gabarit, logiciel d’entrepôt et transstockeur sont mesurés ensemble. Si l’attente tombe dans cette limite, c’est un arrêt.

## Le relevé des arrêts

L’essai va de 10:00 à 11:00. L’opérateur, l’équipe des convoyeurs et l’ingénieur logiciel tiennent chacun leur relevé :

| Code | Début–fin | Durée | Ce qui s’est passé | Noté par |
|---|---|---:|---|---|
| D1 | 10:05–10:10 | 5 min | Erreur de position des fourches, transstockeur arrêté | Opérateur |
| D2 | 10:20–10:30 | 10 min | Pas de palette à l’entrée, transstockeur prêt et en attente | Opérateur |
| D3 | 10:22–10:26 | 4 min | Aucune nouvelle tâche reçue | Logiciel |

En additionnant les 3 lignes, on obtient 19 minutes. Mais D3 se trouve à l’intérieur de D2 : sans palette, le logiciel n’avait pas de tâche à donner. Les mêmes minutes ne se comptent pas 2 fois, l’arrêt total est donc de **15 minutes**. Gardez la ligne D3 et notez à côté : « recouvre D2, non ajouté ». Si le téléphone et la porte sonnent en même temps, vous n’avez pas perdu 2 fois 5 minutes, mais une seule.

## Un relevé, 2 résultats

| | Règle A : transstockeur seul | Règle B : entrepôt entier |
|---|---|---|
| Temps d’observation | 60 min | 60 min |
| Attente externe exclue | 10 min (D2) | Aucune |
| Temps au dénominateur | 50 min | 60 min |
| Arrêts comptés | 5 min (D1) | 15 min (D1 + D2) |
| Temps de marche | 45 min | 45 min |
| **Disponibilité** | **45 ÷ 50 = 90 %** | **45 ÷ 60 = 75 %** |

Les 2 résultats sont justes, mais ils répondent à des questions différentes. Si le rapport indique seulement « 90 % », personne ne saura dans 6 mois quelle limite a été utilisée.

## Vérifier le dénominateur

L’erreur la plus fréquente prend le numérateur d’une règle et le dénominateur de l’autre. Si vous retirez seulement D1 et divisez par 60 minutes, vous obtenez (60 − 5) ÷ 60 = 91,7 %. Ce chiffre ne correspond à aucune règle : l’attente de palette n’a été ni comptée comme arrêt ni retirée du temps de base. C’est noter un élève absent et lui compter en plus un zéro dans la moyenne ; il faut choisir.

Faites ce contrôle : **temps de marche + arrêts comptés + temps exclu = temps d’observation.** La règle A donne 45 + 5 + 10 = 60 et la règle B 45 + 15 + 0 = 60. Si la somme ne tombe pas juste, arrêtez-vous avant le pourcentage.

## Qui signe les temps ?

À la fin de l’essai, faites signer d’abord les temps, ensuite le taux :

1. Mettez côte à côte les relevés bruts (transstockeur, logiciel, notes manuscrites) sur la même horloge.
2. Repérez les lignes qui se recouvrent et ramenez-les à une seule durée.
3. Faites valider par les représentants des 2 parties la cause et le responsable de chaque arrêt. Une ligne contestée reste marquée « contestée ».
4. Si une ligne est contestée, calculez le taux des 2 façons et mettez les deux dans le rapport.
5. Citez la clause du contrat qui fixe la durée de l’essai, le nombre d’échantillons et le taux visé.

Ceux qui ne se sont pas mis d’accord sur qui tient le chrono ne le seront pas non plus sur le score.

Un essai d’une heure sert à éprouver le relevé lui-même. Pour le taux de réception, prenez la durée prévue au contrat ou par la méthode choisie. L’article sur les [normes AS/RS](/fr/posts/asrs-standards-guide-fem-en-vdi) explique la différence entre FEM 9.222 et VDI 4486. Chercher pourquoi la palette était en retard est un autre travail ; voyez l’[exemple de suivi d’une palette](/fr/posts/wms-wcs-plc-pallet-trace).

## Questions fréquentes

**L’entretien programmé compte-t-il comme un arrêt ?**
Cela dépend du contrat. La plupart des méthodes laissent l’entretien programmé hors du temps d’observation, mais notez quand même les heures en cas de litige ultérieur.

**Que noter si la cause est inconnue sur le moment ?**
Écrivez « cause à l’étude » et ajoutez le code de défaut de la machine. N’inscrivez pas une supposition ; fermez la ligne avant la signature du rapport d’essai.

**La disponibilité est-elle la même chose que le débit ?**
Non. La disponibilité mesure combien de temps le système est prêt à travailler, le débit combien de palettes il déplace par heure. Un transstockeur peut tourner sans un seul arrêt et manquer l’objectif de palettes.

## Sources

- [FEM 9.222 (texte anglais)](https://www.fem-eur.com/wp-content/uploads/2016/03/FEM-9_222_Englisch.pdf)
- [VDI 4486 : fiabilité en intralogistique](https://www.vdi.de/mitgliedschaft/vdi-richtlinien/details/vdi-4486-zuverlaessigkeit-in-der-intralogistik-leistungsverfuegbarkeit)
