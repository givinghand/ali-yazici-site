---
title: "Pourquoi 2 méthodes de révision donnent 2 montants"
seo: "Comment se calcule la révision de prix ?"
description: "Pourquoi l’indice général et l’indice pondéré diffèrent-ils sur un paiement de 10 millions de TL ? L’effet des mois, des poids et des arrondis."
answer: "Dans les travaux publics turcs, la révision de prix est F = An × B × (Pn − 1). An est le montant révisable, B un coefficient fixe (0,90) et Pn le rapport d’indices. Dans la méthode générale, Pn vient d’un seul indice ; dans la méthode pondérée, de 8 termes avec les poids du dossier d’appel d’offres. Dans l’exemple de 10 millions de TL, l’écart est de 582 976,35 TL. Le contrat et le dossier disent quelle méthode s’applique."
date: 2026-04-24
updated: 2026-12-26
tags: [révision de prix, situation de travaux, Yİ-ÜFE, TÜFE, marché public]
---

La révision des prix peut se calculer de 2 façons : avec l’indice général ou avec une formule pondérée. Dans l’exemple de 10 millions de TL, les 2 résultats s’écartent de **582 976,35 TL**. Pour un marché public de travaux turc, la méthode dépend du dossier d’appel d’offres et du contrat. Pour comprendre l’écart, comparez les codes d’indices et les mois.

Si l’on choisit un indice du mauvais mois ou de la mauvaise série, la formule est juste et le résultat reste faux. Le [calculateur de révision](/fr/tools/price-escalation) charge les indices des mois choisis ; comparez les codes avec votre dossier.

<aside class="anlati" aria-label="Bref exemple">
<p>Supposons qu’un simit coûte 10 livres le jour de l’accord et 15 le jour des travaux : la répartition de ces 5 livres doit être décidée au départ. La formule de révision le règle avec des indices officiels plutôt qu’au jugé.</p>
</aside>

## La formule

**F = An × B × (Pn − 1)**

- **An :** le montant révisable. La valeur, aux prix du contrat, du travail prévu ce mois-là au planning approuvé.
- **B :** un coefficient fixe, **0,90**. La révision se calcule sur 90 % du paiement ; les 10 % restants sont considérés comme le bénéfice de l’entreprise et n’en reçoivent pas.
- **Pn :** le coefficient de révision. Il montre, en valeur pondérée, de combien les éléments ont augmenté du mois de l’appel d’offres au mois d’exécution.

## Comment se construit Pn ?

Pour les appels d’offres publiés à partir du 28 mars 2022, la formule a un terme propre au gazole :

**Pn = a(İn/İo) + b1(Çn/Ço) + b2(Dn/Do) + b3(AYn/AYo) + b4(Yn/Yo) + b5(Kn/Ko) + b6(Gn/Go) + c(Mn/Mo)**

| Poids | Élément | Source |
|---|---|---|
| a | Main-d’œuvre | Prix à la consommation (TÜFE), général |
| b1 | Produits minéraux : ciment, béton, brique | Prix à la production 23 |
| b2 | Fer et acier | Prix à la production 24 |
| b3 | Gazole | Prix de vente EPDK, TL/litre |
| b4 | Autres combustibles solides et liquides | Prix à la production 19 |
| b5 | Produits en bois et liège | Prix à la production 16 |
| b6 | Autres matériaux | Prix à la production, général |
| c | Machines et matériel | Prix à la production 28 |

Le gazole utilise un prix, pas un indice : AYo est le prix au jour de l’appel d’offres et AYn la moyenne du mois d’exécution, tous 2 hors TVA. Les travaux publiés avant n’ont pas de terme gazole et l’ordre des poids est autre ; vérifiez le tableau qui vaut pour votre date et votre dossier. Les coefficients sont fixés par **le maître d’ouvrage dans le dossier d’appel d’offres** ; leur somme fait 1 et ils ne changent pas en cours d’exécution.

- **Indice de base « o » :** l’indice du mois où tombe la date de l’appel d’offres.
- **Indice courant « n » :** l’indice du mois où le travail doit se faire selon le planning approuvé. Pas celui où l’on prépare la situation.
- Pour la **main-d’œuvre**, on utilise l’indice général TÜFE de TurkStat ; pour les matériaux et machines, les indices Yİ-ÜFE (prix à la production intérieure).

Certains contrats prévoient l’**indice général** au lieu de la formule pondérée. Pn est alors simplement le rapport courant/base de l’indice général Yİ-ÜFE.

## Un exemple

Supposons un appel d’offres en novembre 2025 et un planning qui prévoit 10 000 000 TL de travaux pour novembre 2026. La même situation donne 2 résultats selon la méthode :

| | Indice général | Formule pondérée |
|---|---:|---:|
| Indice utilisé | Yİ-ÜFE général | TÜFE et sous-secteurs Yİ-ÜFE |
| Pn | 1,279969 | 1,344744 |
| Avec le coefficient arrondi | 10 000 000 × 0,90 × 0,279969 ≈ 2 519 721 TL | 10 000 000 × 0,90 × 0,344744 ≈ 3 102 696 TL |
| **Révision en pleine précision** | **2 519 722,47 TL** | **3 102 698,82 TL** |
| Ouvrir dans l’outil | [exemple indice général](/fr/tools/price-escalation/#?ornek=genel) | [exemple pondéré](/fr/tools/price-escalation/#?ornek=1) |

| Dans la formule | Dans l’exemple (indice général) |
|---|---|
| An, montant de la situation | 10 000 000 TL |
| B, coefficient fixe | 0,90 |
| Pn − 1, taux de hausse | 1,279969 − 1 = 0,279969 |
| **F = An × B × (Pn − 1)** | **10 000 000 × 0,90 × 0,279969 ≈ 2 519 721 TL** |

Pn est arrondi à 6 décimales dans le tableau, donc un calcul à la main diffère de quelques lires ; l’outil utilise le coefficient non arrondi. Vérifiez dans votre dossier combien de décimales prend le calcul officiel.

La colonne pondérée utilise des poids d’exemple : a = 0,30, b1 = 0,20, b2 = 0,20, b3 (gazole) = 0, b4 = 0,10, b5 = 0,05, b6 = 0,05, c = 0,10. L’écart de 582 976,35 TL vient du panier formé par ces poids, qui a monté plus vite que l’indice général ; d’autres poids peuvent inverser le résultat. Lisez la méthode dans le contrat, pas dans la taille du résultat.

<aside class="anlati" aria-label="Bref exemple">
<p>Même si l’inflation générale paraît faible, la hausse de la viande pèse davantage si c’est ce que vous cuisinez le plus. Si l’acier domine votre marché, la formule pondérée donne de même un résultat différent de l’indice général.</p>
</aside>

Calculez la révision chaque mois et suivez le cumul ; la même ligne entre dans le plan de trésorerie.

## Révision négative

Si Pn passe sous 1 (l’indice baisse), la révision est **négative** et se déduit du paiement. Dans ce cas, l’avance ne se déduit pas de An. Quand Pn dépasse 1, l’avance récupérée dans cette situation se retire d’abord de An. Les périodes de baisse sont rares, mais la formule pondérée peut devenir négative, surtout pour des postes volatils comme le fer et l’acier.

| Pn | Calcul | Révision | Sens |
|---|---|---:|---|
| 1,03 | 10 000 000 × 0,90 × 0,03 | **+270 000 TL** | S’ajoute au paiement |
| 0,97 | 10 000 000 × 0,90 × (−0,03) | **−270 000 TL** | Se déduit du paiement |

Le signe moins n’est pas une erreur ; il montre que l’indice a baissé de 3 % depuis le mois de l’appel d’offres. La balance penche dans les deux sens ; quand les prix baissent, la différence revient au maître d’ouvrage.

## Erreurs courantes

1. **Prendre l’indice du mois de paiement.** C’est le mois du planning qui compte. Si le retard vient de l’entreprise, on prend le **plus bas** des indices du mois prévu et du mois réel.
2. **Calculer avec les poids d’exemple.** Les coefficients font partie du contrat ; seuls les chiffres du dossier comptent.
3. **Lire la mauvaise ligne.** Un code de ligne décalé dans les sous-secteurs est une erreur courante. 2 personnes vérifient que l’on lit chaque mois le même tableau et la même ligne.
4. **Prendre le mois du contrat comme base.** Le mois de base est celui de l’appel d’offres (date de l’offre).
5. **Oublier la révision dans la trésorerie.** Avec une forte inflation, elle atteint une part sensible du paiement ; absente du plan de financement, elle serre le fonds de roulement.

## Liste de contrôle

- Clause de révision et coefficients (a, b1–b6, c) sont-ils repris exactement du contrat ?
- L’indice de base est-il celui du mois de l’offre ?
- L’indice courant est-il celui du mois où le travail était prévu au planning ?
- Si le retard vient de l’entreprise, l’indice le plus bas a-t-il été appliqué ?
- Les avances et les montants hors contrat ont-ils été retirés de An ?
- Les lignes d’indices sont-elles lues chaque mois dans le même tableau et vérifiées par une seconde personne ?

## Questions fréquentes

**La révision s’applique-t-elle aux contrats privés ?**
Seulement si le contrat le dit. Dans le privé, les parties fixent librement formule et indices ; la formule des travaux publics sert souvent de modèle, sans être obligatoire.

**Quel mois est l’indice de base ?**
Le mois où tombe la date de l’appel d’offres (de l’offre), pas celui de la signature.

**Quels travaux ont un terme gazole ?**
Les appels d’offres publics publiés à partir du 28 mars 2022. Dans leur tableau de poids, b3 est le gazole. Pour les travaux antérieurs, vérifiez avec la période et le dossier ce que désigne b3.

**D’où viennent les indices ?**
Des indices de prix à la production par sous-secteur et des prix à la consommation de TurkStat. Le [calculateur de révision](/fr/tools/price-escalation) du site charge ces séries automatiquement.

**La révision est-elle soumise à la TVA ?**
Comme elle est facturée avec le paiement, en général oui. Confirmez le traitement fiscal de votre contrat avec votre comptable.

<p class="fine">Information générale ; pour le calcul officiel, votre contrat, le dossier d’appel d’offres et les tableaux publiés par TurkStat priment.</p>

## Sources

- [Principes de révision pour les travaux selon la loi 4734 sur les marchés publics (Journal officiel 31.08.2013, n° 28751 ; texte du ministère, en turc)](https://webdosya.csb.gov.tr/db/yfk/icerikler//8-yap-m--sler-nde-uygulanacak-f-yat-fark-na--l-sk-n-esaslar-29.11.2013-ve-sonrasi-20190924100020.doc) : formule et poids sont à l’article 5.
- [Texte consolidé avec modifications (30.10.2023, en turc)](https://webdosya.csb.gov.tr/db/corum/icerikler/yap-m_-sler-nde_uygulanacak_f-yat_fark-na_-l-sk-n_esaslar_deg-s-kl-kler_-slenm-s-20231030134645.pdf)
- [Annonce de l’autorité turque des marchés publics, 30.07.2025 : modifications de la réglementation (en turc)](https://ihale.gov.tr/Duyuru/759/kamu_ihale_mevzuatinda_degisiklik_duyurusu.html)
- Décision présidentielle 5202 (Journal officiel 24.02.2022, n° 31760) : la modification qui a ajouté le terme gazole pour les travaux publiés après le 28.03.2022.
- [Portail de données de TurkStat](https://data.tuik.gov.tr) : tableaux des prix à la production par sous-secteur et des prix à la consommation.
- [Autorité turque des marchés publics](https://www.kik.gov.tr) : réglementation en vigueur et décisions (en turc).
