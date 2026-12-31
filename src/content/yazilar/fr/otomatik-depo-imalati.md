---
title: "Fabrication et contrôle qualité d'un entrepôt automatisé"
seo: "Fabrication des rayonnages AS/RS"
description: "Comment sont fabriqués rayonnages et équipements AS/RS : nomenclature, EN 10204 3.1, poinçonnage, soudage, galvanisation, plan de contrôle, FAT et expédition adressée."
answer: "L'ordre de fabrication est : nomenclature issue du modèle 3D, acier certifié, contrôle du premier article, poinçonnage et soudage, revêtement, montage à blanc ou FAT, colis adressé et bon d'expédition signé."
date: 2026-12-31
tags: [AS/RS, fabrication, qualité, galvanisation, FAT]
---

Un défaut trouvé en usine est une retouche ; trouvé sur site, c'est une grue qui attend. Un entrepôt grande hauteur assemble des dizaines de milliers de pièces : chaque étape se ferme par un enregistrement.

<aside class="anlati" aria-label="Exemple court">
<p>Une farine mal pesée se voit au pétrissage, pas à la sortie du four. Un trou de rayonnage se mesure à l'usine, pas à 30 m de haut.</p>
</aside>

## La nomenclature

Sur les grands projets, la liste des pièces sort du modèle 3D. Chaque pièce a son type, son épaisseur, son plan de perçage, sa révision et son adresse de montage (axe, module, colis). Une autre épaisseur reçoit un autre code.

À écrire au contrat : modèle sans interférence approuvé avant fabrication ; liste de montage par axe et niveau avec colis à code-barres, pas seulement des totaux. Aucun ordre de fabrication sans numéro de révision.

## Choix acier

Pour l'acier porteur, commandez un certificat EN 10204 3.1 donnant les essais du produit livré. Un document 2.2 ne prouve pas le lot. À la réception, le numéro de coulée est rapproché du marquage du profil.

À section égale, S355 n'est pas plus rigide que S235, seulement plus résistant : la flèche reste à vérifier. L'acier sans certificat n'entre pas en fabrication.

<div data-foto="otomatik-depo-roll-form-hatti" data-alt="Ligne de profilage des montants"></div>

## Perçage, soudage

Avant la série, la première pièce est mesurée : pas et diamètre des trous, forme, longueur, rectitude, bavures et ajustement. L'usure des outils et la dérive des trous sont suivies à intervalles fixes.

Le soudage exige un mode opératoire approuvé, un soudeur qualifié et un contrôle (ISO 3834, EN 1090). Les gabarits limitent la déformation et les cales sur site.

<div data-foto="raf-profili-cnc-delme" data-alt="Profilé acier percé sur ligne CNC"></div>

## Le revêtement

Sur tôle galvanisée en continu, Z275 signifie 275 g/m² de zinc, deux faces réunies, et non 275 µm. La classe de revêtement figure dans un champ distinct de la commande.

Les profils creux galvanisés après fabrication ont des trous d'écoulement d'au moins 13 mm ; les recouvrements sont soudés en continu ou espacés de plus de 2,5 mm, sinon l'acide piégé ressort en rouille des semaines plus tard. Le zinc neuf est dépoli avant peinture.

<div data-foto="galvaniz-kaplama-askida-profil" data-alt="Profilés suspendus sur la ligne de revêtement"></div>

## Points d’arrêt

Le plan de contrôle a 3 portes : H arrêt signé, W témoin invité, R revue des enregistrements.

- H : certificat matière, première pièce, soudage, bon d'expédition
- W : mesure d'entrée, contrôle en cours, revêtement
- Aucune étape suivante sans point H levé

Transstockeur et convoyeurs passent la réception en usine (FAT). Selon EN 528:2021+A1:2022, coefficient de charge d'essai statique 1,25, dynamique 1,10, maintien 5 minutes. Testez si possible avec la palette du client. Pas d'expédition sur essai incomplet.

## Colisage, expédition

Le chargement suit l'ordre de montage, non la commodité de l'usine. Pièces et kits de boulons (3 % de réserve) par sous-zone sont étiquetés à part ; des poutres de longueurs voisines ne partagent jamais un fardeau.

La fiche de non-conformité note pièce, lot, quantité, révision, photo et zone d'isolement, puis localise le lot en usine, en route et sur site. Un camion sans bon signé n'est pas déchargé sans contrôle.

<div data-foto="sevke-hazir-raf-paketleri" data-alt="Éléments de rayonnage colisés"></div>

Ensuite : [étapes du projet](/fr/posts/automated-warehouse-project-stages), [pièces du transstockeur](/fr/posts/stacker-crane-parts), [sigles](/fr/posts/automated-warehouse-abbreviations).

## Questions fréquentes

**FAT et SAT ?**
La FAT se fait en usine avant expédition, la SAT sur site après montage. L'une ne remplace pas l'autre.

**Pourquoi un certificat 3.1 ?**
Il donne les essais du lot livré et relie la pièce à sa coulée en cas de litige.
