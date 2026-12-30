---
title: "Comment mettre en place un suivi de stock sur chantier ?"
seo: "Suivi de stock sur chantier : charpente métallique et AS/RS"
description: "Suivre dans une seule liste de codes la quantité à faire, reçue et remise au sous-traitant, avec contrôles, clauses et dates de livraison."
answer: "Pour chaque code produit, on suit 3 quantités : le total à faire, la quantité reçue sur le chantier et celle remise à l’équipe de montage acier. Les écarts montrent si le matériel est à l’usine, au magasin ou chez le sous-traitant. Le responsable de stock du sous-traitant rend compte chaque jour à l’entreprise générale, et un comptage commun vérifie le relevé chaque semaine. La prochaine livraison se calcule d’après le nombre de jours que tiendra le matériel sur place."
date: 2026-12-24
updated: 2026-12-26
tags: [stock, suivi des matériaux, livraisons, sous-traitant, montage acier, entrepôt automatisé]
---

Il y a 11 400 lisses sur le chantier et l’équipe est quand même à l’arrêt. Elle n’attend pas une lisse mais un contreventement sismique.

La charpente métallique comprend beaucoup de produits : 15 types de boulons, écrous, lisses, montants, poteaux sismiques, contreventements, profils sigma. Le tonnage total ne dit pas lequel manquera d’abord. Le système ci-dessous suit chaque produit par code, de l’usine jusqu’au lieu de pose. Codes et quantités de l’exemple sont fictifs.

<aside class="anlati" aria-label="Bref exemple">
<p>Si vous ne notez pas que le voisin a votre seule perceuse, le lendemain vous fouillez toute la maison. Sur chantier, le matériel commun passe par bien plus de mains.</p>
</aside>

## 3 quantités

Gardez 3 quantités pour chaque code :

1. **Total à faire :** combien de pièces demande la conception approuvée ?
2. **Reçu sur le chantier :** combien sont arrivées, comptées et acceptées en bon état ?
3. **Remis au sous-traitant :** combien ont été données contre signature à l’équipe de montage ? Les retours se déduisent.

Un quatrième chiffre vient du rapport d’avancement : **la quantité posée.** Les écarts disent où est le matériel.

![4 quantités, les 3 contrôles entre elles et où se trouve le matériel](/yazilar/saha/envanter-akisi-fr.svg)

| Écart | Que montre-t-il ? | À qui demander ? |
|---|---|---|
| Total − reçu | À l’usine ou en route | Fabricant |
| Reçu − remis | Doit être au magasin de l’entreprise générale | Magasinier |
| Remis − posé | Doit être chez le sous-traitant | Son responsable de stock |

## Exemple : 310 modules

Un entrepôt AS/RS demande 310 modules de rayonnage. Le montage acier de 120 modules est terminé. Boulons et écrous comprennent 3 % de réserve.

| Code | Produit | Total | Reçu | Remis | Posé |
|---|---|---:|---:|---:|---:|
| AY-01 | Montant | 1 240 | 880 | 640 | 480 |
| KR-27 | Lisse à palettes | 18 600 | 11 400 | 8 700 | 7 200 |
| DK-01 | Poteau sismique | 310 | 200 | 160 | 120 |
| DC-01 | Contreventement sismique | 1 550 | 780 | 690 | 600 |
| SG-20 | Profil sigma | 2 480 | 1 520 | 1 200 | 960 |
| CV-16 | Boulon M16 | 95 790 | 66 000 | 45 000 | 36 000 |
| SM-16 | Écrou M16 | 95 790 | 60 000 | 45 000 | 36 000 |

Les écarts du même tableau montrent où est le matériel :

| Code | Usine ou en route | Au magasin | Chez le sous-traitant |
|---|---:|---:|---:|
| AY-01 | 360 | 240 | 160 |
| KR-27 | 7 200 | 2 700 | 1 500 |
| DK-01 | 110 | 40 | 40 |
| DC-01 | 770 | 90 | 90 |
| SG-20 | 960 | 320 | 240 |
| CV-16 | 29 790 | 21 000 | 9 000 |
| SM-16 | 35 790 | 15 000 | 9 000 |

Ces chiffres viennent du relevé. Seul un comptage dit s’il y a vraiment 2 700 lisses au magasin.

## Liste des codes

Le suivi commence quand tout le monde regarde le même code. Si fabricant, magasin et sous-traitant nomment un produit différemment, les 3 listes ne concorderont jamais.

<aside class="anlati" aria-label="Bref exemple">
<p>Avec 5 kilos de farine et 30 œufs, pas de gâteau sans levure. Sur un chantier aussi, une seule pièce de liaison manquante arrête le montage alors que le tonnage total paraît suffisant.</p>
</aside>

- **Un code pour chaque produit différent.** Une pièce d’une autre longueur, épaisseur, perforation ou finition est un autre produit. Les boulons M16×40 et M16×50 ne partagent pas une ligne.
- **Écrire la quantité par module.** Le total en découle : nombre de modules × quantité par module, plus la réserve pour la boulonnerie.
- **La révision dans sa propre colonne.** Si la conception change, le total change. Les pièces de l’ancienne révision se montrent à part.
- **Fixer l’unité de comptage.** Les boulons arrivent en cartons et s’utilisent à la pièce. La liste a une unité, avec la quantité par carton à côté.

| Groupe | Produits types | Comment suivre ? |
|---|---|---|
| Éléments principaux | Montants, poteaux sismiques | Pièces, module et révision |
| Lisses et contreventements | Lisses à palettes, contreventements et lisses sismiques | Pièces, longueur et type d’assemblage |
| Éléments secondaires | Profils sigma, rails, goussets | Pièces et longueur |
| Boulonnerie | Boulons, écrous, rondelles, chevilles | Cartons et pièces, classe, longueur et n° de lot |

Dans un assemblage porteur, boulon, écrou et rondelle travaillent ensemble. Ne mélangez pas des systèmes différents et gardez l’étiquette du carton jusqu’à la dernière pièce.

## 3 points de contrôle

Une quantité ne passe à l’étape suivante qu’avec un document. Sans document, le chiffre ne change pas.

| Étape | Document | Contrôle | Qui signe ? |
|---|---|---|---|
| Usine au chantier | Liste de colisage, bon de livraison | Cartons comptés au déchargement, pièces le jour même | Magasinier et responsable de stock du sous-traitant |
| Magasin au sous-traitant | Demande par module, bon de sortie | La demande dépasse-t-elle le besoin des prochains modules ? | Magasinier et receveur |
| Sous-traitant à l’ouvrage | Avancement du jour, comptage de la semaine | Remis − posé correspond-il au comptage ? | Les 2 responsables |

La quantité du bon et la quantité acceptée vont dans 2 colonnes. Pièces abîmées ou mal codées ne s’ajoutent pas au reçu ; elles restent sur leur liste jusqu’à clôture. Détails dans [pièces manquantes et modules de rayonnage](/fr/posts/missing-parts-and-rack-modules).

Si l’un de ces cas apparaît, corrigez le relevé le jour même :

| Ce que montre le relevé | Cause probable | Que faire |
|---|---|---|
| Reçu au-dessus du total | Trop livré ou ancienne révision | Comparer à la dernière révision, arrêter les livraisons |
| Remis au-dessus du reçu | Réception non notée ou mauvais code | Vérifier les bons code par code |
| Posé au-dessus du remis | Matériel sans bon ou avancement gonflé | Compter les modules sur place |
| Le sous-traitant a plus de 2 semaines de travail | Demandes excessives | Bloquer les sorties, reprendre l’excédent au magasin |

## Suivre la fabrication

« La fabrication en est à 70 % » ne permet pas de planifier une livraison. Demandez chaque semaine au fabricant 4 chiffres par code :

1. Coupé et percé
2. Soudé
3. Peint ou galvanisé
4. Emballé, étiqueté et prêt à partir

N’utilisez que le quatrième dans le planning. Une pièce qui n’est pas revenue du traitement ne sera peut-être pas là la semaine prochaine. Pour les produits critiques, allez à l’usine, comptez les paquets et comparez les étiquettes à la liste.

Appelez les livraisons **dans l’ordre des modules**, pas au tonnage. Un camion plein d’un seul produit arrange le fabricant ; un chargement mixte qui complète une zone arrange le chantier. La liste de colisage doit indiquer module ou zone pour chaque carton.

## Responsable de stock

Le sous-traité doit exiger un responsable de stock. Si le chef d’équipe le fait en plus, le relevé s’arrête à la première semaine chargée. Cette personne reçoit le matériel, le compte et rend compte chaque jour directement à l’entreprise générale.

**Chaque jour :**

- Compte les camions avec le magasinier et classe le bon avec le comptage.
- Signe les bons de sortie et fait ranger le matériel par zone de module.
- Demande au chef d’équipe le matériel posé dans chaque module et le note.
- Envoie avant la fin du poste le rapport de stock : reçu, remis, utilisé, abîmé, manquant.

**Chaque semaine :** participe au comptage commun et prépare la demande des 2 semaines à venir.

Cette personne travaille pour le sous-traitant et ne peut pas être le seul contrôle. L’entreprise générale tient elle-même le stock du magasin et les 2 relevés se comparent chaque semaine. Paie, congés et consignes restent chez le sous-traitant. L’entreprise générale demande des rapports et ne dirige pas l’employé ; écrivez cette limite au contrat avec votre service juridique. Celui qui tient la caisse ne devrait pas être le seul à la compter. Ce n’est pas de la méfiance : cela met les 2 parties à l’abri du soupçon.

## Clauses du contrat

Complétez délais et pourcentages (…) pour votre chantier et faites relire le texte par un avocat avant de signer.

> **Responsable de stock :** Le Sous-traitant maintient sur le chantier au moins un responsable de stock à plein temps, de la première livraison à l’achèvement. Il envoie le rapport de stock directement à l’Entreprise avant … chaque jour ouvré. Tout remplacement est annoncé par écrit … jours à l’avance et le successeur prend la suite sur la base d’un comptage.

> **Remise et responsabilité :** Le matériel passe au Sous-traitant par bon de sortie signé. Il répond des pertes et dommages de la signature jusqu’à l’acceptation de l’ouvrage posé. Manques et dommages vus à la remise se signalent par écrit le jour même.

> **Comptages :** Les parties comptent ensemble chaque semaine et signent le relevé. La partie absente est réputée accepter le résultat si elle ne s’y oppose pas dans les … jours ouvrés.

> **Chutes et pertes :** Aucune perte n’est admise pour les éléments principaux. Pour la boulonnerie, elle est de …% de la quantité remise. Les manques au-delà sans cause documentée sont facturés au Sous-traitant aux prix unitaires de l’annexe.

> **Retours :** À l’achèvement, le matériel en trop revient au magasin trié par code, compté et étiqueté. Le décompte final n’est pas clos avant la signature du relevé de retour.

En droit turc, le retour a aussi une base légale : quand le client fournit le matériel, l’entrepreneur doit l’utiliser avec soin, en rendre compte et restituer le reste (Code turc des obligations, art. 472). Le contrat dit comment et quand. Les autres clauses sont dans [la gestion des sous-traitants](/fr/posts/construction-subcontractor-management-procedure).

## Tableau Excel

Un fichier Excel à 6 feuilles suffit pour commencer. Chaque mouvement est une ligne et les anciennes lignes ne s’effacent jamais.

| Feuille | Colonnes | Qui remplit ? |
|---|---|---|
| Codes | Code, description, révision, quantité par module, total | Bureau technique |
| Fabrication | Semaine, code, coupé, soudé, traité, prêt à partir | Fabricant |
| Livraisons | Date, n° de bon, code, quantité du bon, compté, abîmé, mauvais code, accepté | Magasinier |
| Sorties | Date, n° de bon, code, module, remis, rendu, reçu par | Magasinier |
| Comptages | Date, code, lieu, compté, au relevé, écart, cause | Les 2 parties |
| Synthèse | Toutes les quantités et écarts par code | Formules, jamais à la main |

Les formules de la synthèse sont simples. Avec le code en colonne A :

| Colonne | Formule |
|---|---|
| C, reçu | `=SOMME.SI(Livraisons!C:C;A2;Livraisons!H:H)` |
| D, remis | `=SOMME.SI(Sorties!C:C;A2;Sorties!E:E)-SOMME.SI(Sorties!C:C;A2;Sorties!F:F)` |
| Doit être au magasin | `=C2-D2` |

Le total est en colonne B et la quantité posée en colonne E. E est le nombre de modules du rapport journalier fois la quantité par module. Numérisez bons de livraison et de sortie sous leur numéro dans un dossier, pour retrouver le document derrière chaque chiffre.

## Comptage de la semaine

Il n’est pas nécessaire de tout compter chaque semaine. Comptez chaque semaine les produits qui peuvent arrêter le montage et le reste une fois par mois. 2 exemples :

| Matériel chez le sous-traitant | Lisse KR-27 | Boulon CV-16 |
|---|---:|---:|
| Remis | 8 700 | 45 000 |
| Posé | 7 200 | 36 000 |
| Abîmé, noté | 10 | 0 |
| Doit rester | 1 490 | 9 000 |
| Compté | 1 478 | 8 100 |
| **Manquant** | **12** | **900** |

Les 900 boulons font 2 % de la quantité remise. Si le contrat admet 2 %, le manque est dans la limite. Les lisses n’ont pas de tolérance, donc on cherche les 12 pièces la même semaine : parties dans une autre zone, bon manquant, ou coupées et utilisées ailleurs ?

## Ce qui arrête le travail

Pour savoir combien de modules couvre le matériel sur place, divisez la quantité non posée par la quantité par module. Le matériel au magasin et celui du sous-traitant comptent ensemble.

| Code | Sur place, non posé | Par module | Modules couverts |
|---|---:|---:|---:|
| AY-01 | 400 | 4 | 100 |
| KR-27 | 4 200 | 60 | 70 |
| DK-01 | 80 | 1 | 80 |
| DC-01 | 180 | 5 | **36** |
| SG-20 | 560 | 8 | 70 |
| CV-16 | 30 000 | 300 | 100 |
| SM-16 | 24 000 | 300 | 80 |

<div data-gorsel="envanter"></div>

Il y a des montants et des boulons pour 100 modules, mais on ne peut en finir que **36 modules**. Le produit le plus rare fixe la limite. En réunion hebdomadaire, parlez de ce chiffre plutôt que du tonnage.

<aside class="anlati" aria-label="Bref exemple">
<p>Si une table de 10 a 10 assiettes et 10 verres mais seulement 4 fourchettes, 4 personnes mangent à la fois. De même, la pièce la plus rare fixe le nombre de modules que permet le stock sur site.</p>
</aside>

## Appeler les livraisons

L’équipe monte l’acier de 4 modules par jour. Divisez les modules couverts par 4 pour avoir les jours ouvrés que tiendra le matériel. Comparez au délai, fabrication et transport compris, plus 2 jours de marge :

| Code | Jours couverts | Délai + marge | Temps restant | Décision |
|---|---:|---:|---:|---|
| DC-01 | 9 | 10 + 2 | −3 | En retard, appeler aujourd’hui |
| KR-27 | 17,5 | 12 + 2 | 3,5 | Appeler cette semaine |
| DK-01 | 20 | 14 + 2 | 4 | Appeler cette semaine |
| SG-20 | 17,5 | 10 + 2 | 5,5 | Liste de la semaine prochaine |
| AY-01 | 25 | 14 + 2 | 9 | Surveiller |
| SM-16 | 20 | 5 + 2 | 13 | Surveiller |
| CV-16 | 25 | 5 + 2 | 18 | Surveiller |

Les contreventements tiendront 9 jours et les nouveaux en demandent 10. Même appelés aujourd’hui, l’équipe attend un jour. Un jour de travail demande 20 contreventements ; avancer un petit lot de cette taille coûte en général moins que de laisser grue et équipe attendre. Le coût de l’attente se calcule comme dans [attente de grue et équipe](/fr/posts/crane-waiting-time-and-crew).

Prenez pour cadence la moyenne réelle des 2 dernières semaines. Si elle monte, toutes les dates s’avancent.

## Charpente générale

Les 3 mêmes quantités valent pour usines, halls et ponts, mais l’unité de suivi change. Les produits de rayonnage sont identiques entre eux ; en charpente, la plupart des pièces sont uniques et se suivent par leur repère de montage.

| Sujet | Rayonnage AS/RS | Charpente générale |
|---|---|---|
| Unité de suivi | Code produit et pièces | Repère de montage |
| Pièce manquante | Une autre pièce du même code convient | Pas de remplacement, c’est cette pièce qui doit arriver |
| Source du total | Quantité par module × modules | Nomenclature des plans d’atelier |
| Mesure de l’avancement | Modules terminés | Zones de trame terminées, avec tonnage |
| Pièces en plus | Relevés de traitement et de lot | Certificats matière, contrôle des soudures et peinture |

Supposons que 260 pièces sur 420 d’une charpente sont arrivées :

| Zone | Besoin | Reçu | Remis | État |
|---|---:|---:|---:|---|
| Trame 1–3 | 96 | 96 | 96 | Matériel complet |
| Trame 3–5 | 88 | 81 | 60 | 7 pièces manquent |
| Trame 5–7 | 110 | 68 | 0 | En attente |
| Trame 7–9 | 126 | 15 | 0 | Pièces venues trop tôt |
| **Total** | **420** | **260** | **156** | **62 % reçu** |

62 % des pièces sont là, mais seule la trame 1–3 a tout son matériel. Les 15 pièces de la trame 7–9 prennent de la place pendant que la trame 3–5 en attend 7. Demandez d’abord à l’usine la date de départ de ces 7 pièces, repère par repère.

## Liste de démarrage

Avant l’arrivée du premier camion :

<div data-gorsel="kontrol-ac"></div>

- La liste des codes suit la dernière révision ; fabricant et sous-traitant utilisent la même.
- Total et quantité par module sont écrits pour chaque code.
- Nom, rôle et heure de rapport du responsable de stock sont au contrat.
- Perte admise, prix unitaires et retour sont dans l’annexe.
- La liste de colisage indique module ou zone.
- L’aire de stockage est divisée en zones, avec un local couvert et fermé pour les boulons.
- Le bon de sortie est numéroté et porte 2 signatures.
- Le jour du comptage et les participants sont fixés.
- Le fabricant a confirmé par écrit le délai de chaque produit.

<div data-gorsel="kontrol-kapa"></div>

Si vous inscrivez les dates de livraison dans le [planning à 3 semaines](/fr/templates/three-week-look-ahead), aucun travail sans matériel n’entre au planning.

## Questions fréquentes

**Qui paie le responsable de stock ?**
Le sous-traitant, qui l’inclut dans son prix. Ajoutée plus tard, l’exigence amène une demande de supplément ; annoncez-la donc à la consultation.

**Faut-il des codes-barres ou QR ?**
Non. Scanner fait gagner du temps quand la liste des codes et les bons de sortie fonctionnent. Sans cette discipline, on saisit seulement plus vite des données fausses.

**Un petit chantier doit-il séparer les 3 quantités ?**
Oui, avec moins de codes. Avec 20 codes, mettre à jour un même fichier une fois par semaine suffit en général.

**Le sous-traitant doit-il avoir son propre magasin ?**
De préférence, oui. Si le matériel remis reste dans les piles de l’entreprise générale, le comptage ne dit pas qui le détient.
