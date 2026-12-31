---
title: "Électricité, capteurs, sécurité et dialogue logiciel"
seo: "Pièces électriques et de sécurité AS/RS"
description: "Terre, gaine, collecteur, capteur, automate, fin de course, cliquet, butoir et armoire en photos."
answer: "La machine prend l'énergie sur la gaine, se déplace avec capteurs et automate, les sécurités stoppent tout mouvement incontrôlé. Les messages WCS–automate sont acquittés avec un numéro unique."
date: 2026-12-31
tags: [AS/RS, électricité, capteurs, sécurité, automate]
---

Certaines pannes naissent d'une borne lâche ou d'un message perdu plus que de la mécanique.

<aside class="anlati" aria-label="Exemple court">
<p>Au téléphone, l'adresse n'est donnée que quand l'autre confirme.</p>
</aside>

## L’énergie

**Câbles et terre:** Les lignes suivent des tresses d'équipotentialité ; la continuité se mesure.

<div data-foto="kablo-ve-topraklama-baglantisi" data-alt="Câbles et terre"></div>

**Gaine conductrice:** Alimente la machine mobile sans câble traînant.

<div data-foto="enerji-barasi-akim-alici" data-alt="Gaine conductrice"></div>

**Jonctions de gaine:** Jonctions et alimentations contrôlées à la caméra thermique.

<div data-foto="koridor-bakir-baralari" data-alt="Jonctions de gaine"></div>

**Collecteur:** Des balais en carbone frottent la gaine ; usés, ils créent arcs et arrêts.

<div data-foto="akim-toplayici-fircalar" data-alt="Collecteur"></div>

## Commande, sécurité

**Capteur:** Signale présence et position ; en froid, modèle chauffé.

<div data-foto="fotosel-sensor-konveyor" data-alt="Capteur"></div>

**Automate et E/S:** Recueille les signaux et commande les moteurs ; prévoyez de la réserve.

<div data-foto="plc-giris-cikis-modulu" data-alt="Automate et E/S"></div>

**Fin de course:** Coupe mécaniquement si le chariot sort de sa plage.

<div data-foto="sinir-anahtari-direk" data-alt="Fin de course"></div>

**Cliquet de sécurité:** Un ressort le ferme et retient le chariot si le câble se détend.

<div data-foto="yayli-emniyet-mandali" data-alt="Cliquet de sécurité"></div>

**Butoir de fin de rail:** Absorbe l'énergie d'un chariot qui ne s'arrête pas.

<div data-foto="ray-sonu-tamponu" data-alt="Butoir de fin de rail"></div>

## Les données

**Armoire et écran:** Les défauts se lisent à l'écran ; réseau OT isolé par pare-feu et ondulé.

<div data-foto="pano-ve-operator-ekrani" data-alt="Armoire et écran"></div>

Pas de nouvelle tâche sans acquittement ; un message reçu deux fois n'est pas exécuté deux fois ; une palette fantôme se corrige par comptage.

Ensuite : [sigles](/fr/posts/automated-warehouse-abbreviations), [maintenance](/fr/posts/automated-warehouse-maintenance).

## Questions fréquentes

**Une coupure ERP arrête-t-elle tout ?**
Le WMS doit tenir un temps sur sa file ; testez la restauration.

**Quel niveau de sécurité ?**
Selon l'analyse de risque ; PLd (EN ISO 13849) est courant.
