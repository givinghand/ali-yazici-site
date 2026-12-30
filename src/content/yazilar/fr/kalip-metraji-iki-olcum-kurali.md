---
title: "Pourquoi 2 équipes mesurent-elles le même coffrage autrement ?"
seo: "Métré de coffrage : ouvertures de porte et tableaux"
description: "Mesurez un voile selon 2 règles de métré : ouverture et tableaux sans double compte, et pourquoi on obtient 27,22 ou 30,00 m²."
answer: "L’écart vient en général de la règle de métré, pas d’une erreur de mesure. Une règle déduit l’ouverture de la porte et ajoute les tableaux ; une autre garde les petites ouvertures et ne paie pas les tableaux à part. Le voile de l’exemple donne 27,22 m² avec la première et 30,00 m² avec la seconde. Les mélanger, garder l’ouverture et ajouter quand même les tableaux, donne un excès : 31,62 m²."
date: 2026-12-22
updated: 2026-12-26
tags: [métré, coffrage, ouvertures, tableaux, règle de métré, situation de travaux]
---

2 équipes ont mesuré le même voile. L’une a déduit l’ouverture de la porte. L’autre l’a gardée et a inscrit les tableaux à part.

Avant de ressortir le mètre, lisez la clause de métré du contrat. Les 2 équipes ont peut-être relevé les mêmes cotes et appliqué des règles différentes. Le voile et les 2 règles ci-dessous sont des exemples ; sur votre chantier, suivez le descriptif des prix ou le contrat. Demandez la surface d’un appartement : l’agent répond en brut, vous en net. Vous avez raison tous les deux, et il faut un moment pour voir qu’il s’agit du même.

<aside class="anlati" aria-label="Bref exemple">
<p>Pour une nappe, vous mesurez le plateau ; le vernisseur peut aussi compter les chants. Deux calculs de surface, deux périmètres différents.</p>
</aside>

## Un seul dessin

Le voile mesure 5,00 m de long, 3,00 m de haut et 0,30 m d’épaisseur, avec une ouverture de porte de 1,00 × 2,20 m. Les 2 extrémités touchent des poteaux, il n’y a donc pas de coffrage en bout.

![Voile avec ouverture de porte : élévation, coupe et faces des tableaux](/yazilar/saha/perde-kalip-fr.svg)

On mesure 3 surfaces :

- **Faces brutes :** 2 faces × 5,00 × 3,00 = 30,00 m²
- **Ouverture :** 2 faces × 1,00 × 2,20 = 4,40 m²
- **Tableaux :** (2,20 + 2,20 + 1,00) × 0,30 = 1,62 m². 2 côtés et le linteau ; la dalle est en bas, donc pas de face inférieure.

## Règle 1 : déduire l’ouverture

La règle dit que toutes les ouvertures sont déduites et que les retours coffrés sont mesurés à part.

| Ligne | Nombre | Longueur / largeur | Hauteur / épaisseur | Quantité |
|---|---:|---:|---:|---:|
| Face du voile | 2 | 5,00 | 3,00 | 30,00 m² |
| Ouverture de porte | −2 | 1,00 | 2,20 | −4,40 m² |
| Tableau, côtés | 2 | 2,20 | 0,30 | 1,32 m² |
| Tableau, linteau | 1 | 1,00 | 0,30 | 0,30 m² |
| **Total** | | | | **27,22 m²** |

## Règle 2 : garder les petites ouvertures

La règle dit que les ouvertures jusqu’à 4,00 m² par face ne sont pas déduites et que ce surplus couvre les tableaux. La porte fait 2,20 m², elle reste donc comptée.

| Ligne | Nombre | Longueur / largeur | Hauteur / épaisseur | Quantité |
|---|---:|---:|---:|---:|
| Face du voile | 2 | 5,00 | 3,00 | 30,00 m² |
| Ouverture de porte | – | 1,00 | 2,20 | non déduite, 2,20 < 4,00 |
| Tableaux | – | | | non mesurés à part |
| **Total** | | | | **30,00 m²** |

## Quand les règles se mélangent

La feuille de la seconde équipe garde l’ouverture et inscrit les tableaux : 30,00 + 1,62 = **31,62 m²**. Ce résultat ne correspond à aucune règle. Si l’ouverture n’est pas déduite, c’est justement pour couvrir le travail des tableaux ; les ajouter encore paie 2 fois le même travail.

L’inverse arrive aussi. Une équipe qui déduit l’ouverture et oublie les tableaux trouve 25,60 m² et ne mesure jamais 1,62 m² de coffrage qu’elle a pourtant posé.

| Feuille | Quantité | Écart avec la règle 1 |
|---|---:|---:|
| Ouverture déduite, tableaux oubliés | 25,60 m² | −1,62 m² |
| Règle 1 | 27,22 m² | 0 |
| Règle 2 | 30,00 m² | +2,78 m² |
| Ouverture gardée, tableaux ajoutés aussi | 31,62 m² | +4,40 m² |

## Jusqu’où va l’écart ?

Prenons 4 de ces voiles à chacun des 12 étages. Les 2,78 m² entre les 2 règles deviennent 133,44 m² sur 48 voiles. À 780 TL/m² de coffrage, le montant change de **104 083 TL**. Personne n’a mal mesuré ; une phrase du contrat n’a pas été lue.

## Quelle ligne la clause change-t-elle ?

Avant de mesurer, cherchez ces 4 réponses dans le contrat et écrivez-les en tête de la feuille :

1. Les ouvertures sont-elles déduites, et à partir de quelle surface ?
2. Le seuil vaut-il pour une face ou pour les 2 réunies ? Ici, 2,20 et 4,40 m² tombent de part et d’autre.
3. Les retours comme les tableaux, relevés et rives sont-ils mesurés à part ?
4. La même règle vaut-elle dans le marché principal et dans le contrat de sous-traitance ?

La quatrième question est celle qui coûte cher. Si le client vous paie 27,22 m² et que vous payez 30,00 m² au sous-traitant, l’écart sort de votre poche à chaque étage. Qui achète les mandarines au kilo et les vend à la pièce ne peut pas parler de bénéfice sans regarder leur taille.

## Saisie dans le modèle

La feuille « Measurement rule » (règle de métré) du [modèle de métré](/fr/templates/quantity-take-off-sheet) mesure ce voile selon les 2 règles, côte à côte. Saisissez les cotes du voile et de la porte et la plus grande ouverture non déduite ; les 2 résultats et l’écart s’affichent. Pour vos propres ouvrages, utilisez la feuille « Take-off » : l’ouverture sur sa propre ligne avec le signe moins en colonne F, les tableaux sur une autre avec un plus. Si l’ouverture n’est pas déduite, mettez son nombre à 0 au lieu de supprimer la ligne ; la personne qui vérifie voit ainsi qu’elle a été gardée exprès et non oubliée.

Pour une seconde vérification des quantités, suivez l’ordre donné dans [un métré juste](/fr/posts/quantity-takeoff-accuracy).

## Questions fréquentes

**Quelle règle s’applique aux marchés publics turcs ?**
La clause de métré du descriptif des prix joint au contrat. Les descriptifs changent d’un article à l’autre ; n’appliquez pas la règle du béton au coffrage, ni celle du coffrage à l’enduit.

**Un métré tiré de la maquette règle-t-il le problème ?**
La maquette donne correctement la surface nette mais ne connaît pas la règle du contrat. Le seuil et la règle des tableaux s’appliquent dans les réglages de quantités de la maquette ou dans le tableau qui suit.

**Et si le sous-traitant a mesuré avec une autre règle ?**
Convertissez les 2 feuilles à la même règle et comparez ligne par ligne. Si le contrat ne dit rien, mettez-vous d’accord sur un voile, consignez-le dans un procès-verbal signé, puis appliquez-le à chaque étage.
