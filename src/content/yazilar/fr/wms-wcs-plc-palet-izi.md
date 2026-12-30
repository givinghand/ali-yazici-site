---
title: "La grue a tourné, mais aucune palette. Par où commencer ?"
seo: "Suivre une palette dans le WMS, le WCS et l’automate"
description: "Commande ouverte, convoyeur vide, transstockeur prêt : suivez une palette dans ses enregistrements de commande, de tâche, de transfert et de stock."
answer: "Prenez un seul numéro de palette et suivez ses enregistrements dans l’ordre : commande (WMS), tâche de transport (WCS), ordre au transstockeur et signal du capteur (automate), confirmation du transfert et mise à jour du stock. Le premier enregistrement manquant dit où chercher. Dans l’exemple, le transstockeur a posé la palette, mais le capteur à l’entrée du convoyeur n’a jamais signalé le transfert."
date: 2026-12-22
updated: 2026-12-26
tags: [AS/RS, WMS, WCS, automate, transstockeur, entrepôt automatisé, mise en service]
---

La commande est ouverte dans le WMS, le convoyeur est vide et le transstockeur est prêt. Quel enregistrement manque, d’après ces 3 faits ?

Ensemble, ils ne prouvent pas que la palette a quitté le rayonnage. Ils montrent seulement que la commande n’est pas close. Limitez la recherche à un numéro de palette et lisez ses enregistrements dans l’ordre. La palette, les heures et l’architecture ci-dessous sont un exemple.

<aside class="anlati" aria-label="Bref exemple">
<p>Si l’application affiche « en préparation » quand le livreur sonne, l’écran est en retard sur la réalité. En entrepôt aussi, commande, ordre machine et signal capteur décrivent des étapes différentes.</p>
</aside>

## 3 systèmes, 3 rôles

![Parcours de l’enregistrement d’une palette entre WMS, WCS et automate](/yazilar/saha/palet-izi-fr.svg)

- **WMS (gestion d’entrepôt) :** sait quelle palette va à quelle commande et où le stock est affiché.
- **WCS (pilotage d’entrepôt) :** découpe la commande en tâches de transport et ordonne transstockeur et convoyeur.
- **PLC (automate programmable) :** commande le moteur, lit le capteur et renvoie « terminé » ou « défaut ».

Ce partage n’est pas le même partout. Dans certaines installations, le logiciel du fournisseur du transstockeur reprend une partie du WCS ; dans d’autres, le WMS écrit directement les tâches au transstockeur. Ouvrez la liste des messages de votre projet avant de décider des responsabilités avec ce schéma.

<aside class="anlati" aria-label="Bref exemple">
<p>Au restaurant, la caisse prend la commande, le chef répartit qui fait quoi et quand, et la main du cuisinier allume le feu. En entrepôt, ces trois rôles sont le WMS, le WCS et l’automate (PLC).</p>
</aside>

## Une palette sur une ligne de temps

Les enregistrements de la palette P-000418, côte à côte :

| Heure | Enregistré par | Enregistrement | État |
|---|---|---|---|
| 09:14:02 | WMS | Commande ouverte, palette affectée | Présent |
| 09:14:05 | WMS → WCS | Tâche de déstockage 7731 envoyée | Présent |
| 09:14:06 | WCS | Tâche acceptée, affectée à l’allée 2 | Présent |
| 09:14:09 | WCS → PLC | Ordre « prendre et poser » au transstockeur | Présent |
| 09:15:02 | PLC | Cycle terminé, palette au point de transfert K2 | Présent |
| 09:15:03 | PLC | Le capteur B12 à l’entrée du convoyeur a vu la palette | **Manquant** |
| 09:15:33 | WCS | 30 secondes écoulées, pas de confirmation du transfert | Présent |
| – | WMS | Stock mis à jour « en zone d’expédition » | **Manquant** |

La première ligne manquante est 09:15:03. Celle du WMS manque aussi, mais c’est une conséquence : le stock n’est mis à jour qu’après confirmation du transfert. La recherche commence au capteur B12.

## Ce qu’indique le premier trou

| Premier enregistrement manquant | Regarder d’abord ici | Demander à |
|---|---|---|
| Pas de tâche dans le WCS | Liaison WMS–WCS, messages rejetés | Équipe logicielle |
| Pas d’ordre au transstockeur | L’allée est-elle fermée ? Une tâche attend-elle devant ? | Responsable WCS |
| Cycle non terminé | Code défaut ; la palette est-elle encore sur les fourches ? | Équipe transstockeur |
| Pas de signal de transfert | Capteur, position de la palette, le convoyeur tourne-t-il ? | Convoyage et automatisme |
| Seule la mise à jour du stock manque | Retour WCS–WMS, doublons | Équipe logicielle |

Ne fermez pas l’enregistrement à la main avant d’être allé voir. La palette est peut-être au point K2 ; si quelqu’un tape « expédié » dans le WMS, le stock et la réalité s’écartent et la même palette réapparaît en excédent au prochain inventaire.

## Tableau des messages

Nommez un responsable pour chaque message avant le début des essais. En cas de défaut, ce tableau raccourcit le tour de table « rien d’anormal chez nous » :

| Enregistrement | Produit par | Attendu par | Délai | Qui vérifie ensuite ? |
|---|---|---|---:|---|
| Tâche de déstockage | WMS | WCS | 10 s | Responsable WMS |
| Ordre au transstockeur | WCS | PLC | 5 s | Responsable WCS |
| Signal de transfert | PLC | WCS | 30 s | Équipe automatisme |
| Confirmation du stock | WCS | WMS | 10 s | Responsable WCS |

Dans une cuisine partagée sans tour de vaisselle, tout le monde est innocent quand l’évier déborde.

Les délais sont des exemples ; prenez les vôtres dans la liste des interfaces. Inscrivez aussi l’entreprise de chaque ligne dans la [matrice de périmètre et de responsabilités](/fr/glossary/interface-matrix).

## Ce qu’il faut noter

- les numéros de palette, de commande et de tâche ensemble,
- l’heure et le système du premier enregistrement manquant,
- l’endroit où la palette a été trouvée, avec une photo,
- la solution provisoire et la correction définitive sur des lignes séparées,
- si un essai de réception est en cours, le code de l’attente dans le [relevé d’arrêts](/fr/posts/asrs-test-downtime-record).

Si vous découvrez les éléments du système, commencez par [Qu’est-ce qu’un AS/RS ?](/fr/posts/what-is-asrs-automated-warehouse).

## Questions fréquentes

**Et si les horloges des systèmes ne concordent pas ?**
Synchronisez-les d’abord et notez l’écart. 2 secondes de décalage entre 3 systèmes suffisent à inverser l’ordre des événements.

**Si le même défaut se répète, faut-il un relevé par palette ?**
Oui, même court. 3 palettes arrêtées au même capteur ont la même cause, mais le nombre de répétitions fixe la priorité de la réparation.

**L’ordre change-t-il dans un entrepôt sans WCS ?**
Oui. Mettez sur cette ligne le logiciel qui tient les tâches et les transferts. L’ordre de la recherche reste le même : commande, tâche, mouvement, transfert, stock.
