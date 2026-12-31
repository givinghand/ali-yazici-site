---
title: "Montage et mise en service d'un entrepôt automatisé"
seo: "Montage et mise en service AS/RS"
description: "La séquence de chantier d'un grande hauteur : parc de stockage, ancrages et mortier, levage des racks, bardage, rail, transstockeur, électricité, sprinklers et réceptions."
answer: "Ordre de montage : réception et stockage, contrôle des fondations et ancrages, rayonnage, bardage et toiture, rail et machine, câbles et sprinklers, puis test des signaux, validation sécurité, essais de performance et de disponibilité."
date: 2026-12-31
tags: [AS/RS, montage, mise en service, ancrage, réception]
---

En grande hauteur les écarts s'additionnent : 2 mm de niveau au pied peuvent devenir 20–30 mm en tête. On ne construit donc rien sur une étape non mesurée et enregistrée.

<aside class="anlati" aria-label="Exemple court">
<p>Un premier bouton mal fermé ne se voit qu'au dernier. La première cote d'ancrage d'un rack agit pareil.</p>
</aside>

## La réception

Les pièces sont stockées par sous-zone de montage avec adresse ; pas de prélèvement libre. Les colis sont contrôlés au poids et au bon de livraison ; l'équipe ne reçoit que la zone du lendemain. Pièce manquante ou abîmée : étiquette rouge.

<div data-foto="santiye-raf-malzeme-istif-sahasi" data-alt="Éléments de rack stockés par adresse"></div>

## Ancrages, mortier

Niveau et axes sont relevés avant de réceptionner le radier. L'ancienne édition FEM 9.831 donne ±10, ±15, ±20 mm selon la longueur ; précisez l'édition applicable.

<div data-foto="zemin-lazer-olcumu" data-alt="Relevé laser et station totale sur le radier"></div>

Détectez les armatures avant perçage, sans couper les principales. Nettoyez et serrez les ancrages chimiques selon la fiche. Remplissez sous les platines au mortier sans retrait, dans l'épaisseur admise, sans charger avant la résistance requise.

<div data-foto="temel-ankraj-civatalari" data-alt="Rangées de tiges d'ancrage"></div>

## Montage racks

Les racks sont souvent assemblés au sol en modules et levés au palonnier ; angle d'élingue et chaînes figurent au plan de levage. À 30–45 m, l'aplomb total ne dépasse pas 15 mm et l'axe des montants ±3 mm, module par module.

<div data-foto="kaldirma-travers-halati" data-alt="Élingues sur un palonnier"></div>

Boulons serrés selon la méthode approuvée et marqués. Aucune découpe sans accord du calcul.

<div data-foto="vincle-raf-modulu-kaldirma" data-alt="Module de rack levé à la grue"></div>

## Bardage, toiture

Dans un bâtiment autoporté, bardage et toiture se fixent au rack : pas de panneaux avant contreventement complet. La vitesse de vent d'arrêt est au plan de levage. En froid, pare-vapeur, angles et ponts thermiques sont contrôlés par écrit.

<div data-foto="giydirme-depo-cephe-montaji" data-alt="Bardage d'un entrepôt autoporté"></div>

## Alignement rail

Le rail est mesuré à la station totale. L'ancienne FEM 9.831 donne ±3 mm en plan sur la longueur et ±0,5 mm en niveau local ; aucune marche aux joints. Une marche de 0,5 mm signifie vibrations et usure précoce. Pas de machine sans PV laser.

<div data-foto="ray-hizalama-total-station" data-alt="Station totale mesurant le rail"></div>

## Le transstockeur

La machine entre dans l'allée en pièces : châssis, mât, guidage haut, chariot. Masses et points de levage viennent des documents du constructeur. Premier mouvement manuel, lent, allée vide ; butoirs et parachute vérifiés.

<div data-foto="koridorda-istif-makinesi-montaji" data-alt="Montage du transstockeur dans l'allée"></div>

## Électricité, automatisme

Les chemins de câbles sont étudiés avec le rack, sans gêner capteurs ni gabarit. Énergie et données séparées, terre mesurée. Armoires contrôlées (repères, caméra thermique). Versions PLC, WCS, WMS et sauvegardes enregistrées.

<div data-foto="raf-kablo-tavalari" data-alt="Chemins de câbles le long du rack"></div>

## Protection incendie

Sprinklers en rack et supports sont vérifiés face à la course du mât et à l'accès maintenance. Pas de réception provisoire avant essai de pression, signal d'arrêt incendie et accord des pompiers.

<div data-foto="raf-ici-sprinkler-borulari" data-alt="Tuyaux sprinkler en rack"></div>

## Les essais

Ordre : achèvement mécanique, mise sous tension contrôlée, test E/S, validation des fonctions de sécurité, marche à vide, essais en charge. Un signal qui change à l'écran n'est pas une validation (ISO 13849-2).

<div data-foto="istif-makinesi-zemin-rayi" data-alt="Rail du transstockeur dans l’allée"></div>

FEM 9.222 distingue essais de fonction, de performance et de disponibilité. Débit horaire, mix, durée et imputation des arrêts vont au contrat. Aucune règle universelle de 98 % ni de durée. Testez les pannes avant la performance.

<div data-foto="palet-konveyoru-donus-hatti" data-alt="Convoyeur à palettes dans l'entrepôt"></div>

Ensuite : [fabrication et qualité](/fr/posts/automated-warehouse-manufacturing), [étapes du projet](/fr/posts/automated-warehouse-project-stages), [pièces du transstockeur](/fr/posts/stacker-crane-parts).

## Questions fréquentes

**Quelle mesure compte le plus ?**
Les axes d'ancrage et le niveau de pied : toutes les tolérances au-dessus en dépendent.

**Que faut-il pour la réception provisoire ?**
Rapports E/S et sécurité, essais de performance et disponibilité prévus, accord incendie, dossier d'exploitation et sauvegardes.
