/* Bibliothèque Mach 1 : plasturgie, concevoir une pièce injectée (formation de Stéphan, décembre 2026). */
window.SCHEMAS = Object.assign(window.SCHEMAS || {}, {
  "nervure-ratio": `<svg viewBox="0 0 340 150" xmlns="http://www.w3.org/2000/svg" font-family="Helvetica,Arial" font-size="11">
  <rect x="10" y="20" width="300" height="16" fill="#eef1fd" stroke="#3a4fb0" stroke-width="2"/>
  <text x="14" y="14" fill="#3a4fb0">face d'aspect (côté cavité)</text><text x="318" y="33" fill="#3a4fb0" font-weight="700">E</text>
  <path d="M38 36 h24 l-3 70 h-18 z" fill="#fdecea" stroke="#b0382c" stroke-width="2"/><path d="M40 20 q10 6 20 0" fill="none" stroke="#b0382c" stroke-width="2"/>
  <path d="M148 36 h14 l-2 70 h-10 z" fill="#fff3d6" stroke="#c8902b" stroke-width="2"/>
  <path d="M254 36 h9 l-1.5 70 h-6 z" fill="#e9f6ee" stroke="#2f8f6b" stroke-width="2"/>
  <g text-anchor="middle"><text x="50" y="122" fill="#b0382c" font-weight="700">&gt; 50 % E</text><text x="50" y="138" fill="#b0382c">retassure</text>
  <text x="155" y="122" fill="#9a6a12" font-weight="700">50 à 30 % E</text><text x="155" y="138" fill="#9a6a12">tache de brillance</text>
  <text x="258" y="122" fill="#23704a" font-weight="700">&lt; 30 % E</text><text x="258" y="138" fill="#23704a">aucune trace</text></g></svg>`,
  "injection-types": `<svg viewBox="0 0 340 110" xmlns="http://www.w3.org/2000/svg" font-family="Helvetica,Arial" font-size="11">
  <g fill="#eef1fd" stroke="#3a4fb0" stroke-width="2"><rect x="10" y="40" width="90" height="16"/><rect x="125" y="40" width="90" height="16"/><rect x="240" y="40" width="90" height="16"/></g>
  <g stroke="#e8693a" stroke-width="4" fill="none"><path d="M55 14 V40"/><path d="M112 48 H125"/><path d="M285 90 V72 M260 72 H310 M260 72 V56 M310 72 V56"/></g>
  <g text-anchor="middle" font-weight="700"><text x="55" y="76">Directe</text><text x="170" y="76">En nappe</text><text x="285" y="104">Sous-marine</text></g>
  <g text-anchor="middle" fill="#8a7d73" font-size="9.5"><text x="55" y="90">pâté rond au milieu</text><text x="170" y="90">par le bord, au plan de joint</text><text x="240" y="24">plusieurs points par-dessous</text></g></svg>`,
});

window.EXEMPLES = (window.EXEMPLES || []).concat([
{
  id: "bib-plast-moule", matiere: "Matériaux", categorie: "Plasturgie",
  titre: "Plasturgie séance 1 : penser au moule",
  contenu: `> Formation plasturgie avec Stéphan, **séance 1** (décembre 2026). Trois fiches : penser au moule, matières et nervures, injection et cotation. La **séance 2** (pièces en main) viendra compléter.

## L'essentiel en 10 points
1. **On définit la pièce, le mouliste définit le moule.** Chaque choix a un impact sur l'outillage.
2. **Une modif tardive coûte très cher** : derrière chaque surface passent canaux, éjecteurs, mouvements.
3. **Zones de mise au point** : environ ==0,3 mm de jeu== au départ et de l'acier à reprendre.
4. **Plan de joint puis dépouilles** : 1° mini, 3° avec du grain, 5 à 7° aux fermetures de mouvements.
5. **Démoulage naturel d'abord** : chaque contre-dépouille = un tiroir ou une cale montante.
6. **Épaisseur constante** : refroidissement homogène (une boîte se déforme quand même).
7. **Nervures fines** : base < 50 % de l'épaisseur, ~30 % sous une face d'aspect ; sommet ≥ 0,8 mm en ABS-PC.
8. **Point d'injection négocié tôt**, jamais sur une face d'aspect ; exiger rhéologie + déformation.
9. **Cotes centrées, tolérances symétriques**, classe normale NF T 58-000 au cartouche.
10. **La 3D fait foi** : le moule est usiné depuis le STEP, au nominal centré.

## Le moule d'injection
Deux gros blocs d'acier de **30 à 60 cm** (parfois des tonnes), avec canaux de régulation, éjecteurs, mouvements et alimentation. Fait pour durer : des centaines de milliers de pièces.
- **Côté cavité (A)** : face d'aspect. En principe, on injecte de ce côté.
- **Côté noyau (B)** : face technique (nervures, clips, bossages, éjecteurs).

## Déroulé d'un outillage
1. Pièce en 3D au nominal centré + plan des cotes critiques.
2. **DFM** du fournisseur (dépouilles, mouvements, injection, mise au point) → on corrige.
3. Validation, lancement (acompte ~30 % pour l'acier).
4. Premières injections et mesures.
5. 1 à 2 phases de mise au point.
6. Validation des pièces.

> À retenir : ==plus une modif arrive tard, plus elle coûte cher==. Une nervure ajoutée après coup peut tomber sur un canal ; dévier un canal change la thermique ; au pire on refait le bloc.

## Mise au point : enlever de l'acier, pas en rajouter
On mesure, puis on demande des corrections relatives en **dixièmes** (« rajoute-moi un dixième »).
- **Enlever de l'acier** (= ajouter de la matière sur la pièce) : simple reprise d'usinage.
- **Ajouter de l'acier** : soudure. Moins bonne que l'acier, s'use vite, laisse une marque sur une face visible.
- On conçoit donc chaque zone pour s'ajuster **en enlevant de l'acier**.
- **Insert rapporté** : poche carrée + insert d'acier échangeable. Laisse une marque carrée : sur une face intérieure de préférence.

## Plan de joint et dépouilles
Le **plan de joint** fixe le sens de démoulage. **Pas d'arrondi à travers** : l'acier finirait en pointe fragile, on garde une petite arête vive.

| Cas | Dépouille |
|---|---|
| Minimum général | **1°** |
| Parties fines, faible hauteur | 0,5° possible |
| Poli brillant (polyglace) | 1,5° |
| Grain 12 µm sur ABS-PC, pièce d'aspect | **3°** (2,5 + 0,5 de marge) |
| Pièce polie qui pourrait être grainée | prévoir 3° d'emblée |
| Fermeture de tiroirs et cales | **5 à 7°** |

> Astuce : le fournisseur demande 7°, on répond 3-4°, on finit souvent vers 5°. On défend la valeur là où elle compte vraiment.

## Contre-dépouilles
| Mouvement | Où | Comment |
|---|---|---|
| **Tiroir** | formes extérieures | un bloc recule latéralement |
| **Cale montante** | formes intérieures | monte avec l'éjection en se décalant, puis se dégage |

- Les mouvements prennent de la place : deux clips voisins peuvent avoir des trajectoires qui se croisent. Près du bord, un tiroir sort facilement.
- Le choix des mouvements revient au mouliste. Leur trace sur la pièce est plus grande que la forme.
- **Astuces de démoulage naturel** : clip démoulé par une **fenêtre** (trou en face du crochet), charnière rusée, axe par emboîtement. Impossible si la paroi doit fermer le produit.
- Le **clip** reste l'assemblage le plus robuste : on le place là où le mouvement est possible.

## Exercices
? Une zone de clip doit être ajustée après les essais. Comment la concevoir ?
= Avec **du jeu au départ (~0,3 mm)** pour que l'ajustement se fasse **en enlevant de l'acier**, sans canal de refroidissement juste derrière.

? Pièce d'aspect grainée 12 µm en ABS-PC : quelle dépouille ?
= **3°** (2,5° pour le grain + 0,5° de marge).

? Pourquoi pas de congé à travers le plan de joint ?
= L'acier du moule finirait en **pointe très fine** qui s'abîme. On s'arrête au plan de joint avec une petite arête vive.

Mots-clés : plasturgie, séance 1, injection plastique, moule, mouliste, mouleur, DFM, outillage, mise au point, insert, plan de joint, dépouille, contre-dépouille, tiroir, cale montante, clip, démoulage.`
},
{
  id: "bib-plast-matiere", matiere: "Matériaux", categorie: "Plasturgie",
  titre: "Plasturgie séance 1 : matières, nervures, déformations",
  contenu: `## Matières et fiche matière
- **PP** : très fluide, pas cher, recyclable, peu de propriétés, défauts d'aspect. Boîtiers de DVD, bacs.
- **ABS-PC** (nos capots) : **assez visqueux** (PC + charges). Il lui faut de l'épaisseur et des parcours raisonnables.
- Sur la fiche, lire au minimum : **densité, indice de fluidité (MFI / MVR), température d'injection, retrait**.
- Matière visqueuse → injectée plus chaude → plus de tensions internes → la pièce part dans tous les sens.

| Famille | Matières | Retrait |
|---|---|---|
| **Amorphes** | ABS, PC, PMMA, PS | faible et régulier : tiennent mieux les cotes |
| **Semi-cristallines** | PP, PE, PA, POM | plus fort et plus dispersé |

- Retrait : ~**0,5 % pour l'ABS**, jusqu'à **2,5 % pour le PP**. On dessine la pièce finale, le mouliste agrandit l'empreinte.
- **Billes de verre** : retrait homogène. **Fibres de verre** : s'orientent dans l'écoulement → retrait différentiel → plus rigide mais se déforme plus.

## Épaisseur de paroi
- Pièces techniques : **1,5 à 3 mm** ; paroi très chargée en fonctions : **3 à 3,5 mm**.
- Trop épais : cycle long, retassures, déformations. On rigidifie avec des **nervures**, pas en épaississant.
- **Retassure** : là où la matière s'accumule, elle refroidit plus tard et la surface d'en face se creuse.

## Nervures : le ratio base / épaisseur E
[[schema:nervure-ratio|Base de nervure : sous 50 % de E pas de creux, sous 30 % aucune trace]]

| Base de la nervure | Sur la face visible |
|---|---|
| > 50 % de E | **retassure** (creux) |
| 50 à 30 % de E | tache de brillance en lumière rasante |
| < 30 % de E | quasiment rien |

- La dépouille **amincit la nervure en montant** : en ABS-PC, ==sommet ≥ 0,8 mm==, sinon elle se remplit mal.
- Paroi fine : 30 % de 2 mm = 0,6 mm à la base, sommet impossible → réépaissir la paroi.
- Une paroi est **tirée du côté de sa nervure** au refroidissement : on s'en sert ou on s'en méfie.
- **Lames d'acier** : une gorge fine et profonde dans la pièce = une lame fine dans le moule, qui casse et remplit mal. Fentes très fines = électroérosion, longue et chère.

## Refroidissement et déformations
- Le moule est régulé **zone par zone** : on chauffe pour remplir, on refroidit fort pour figer avant l'éjection.
- **Épaisseur constante** = refroidissement homogène. Zone épaisse inévitable → l'évider ou la remplacer par des nervures.
- **Effet boîte** : même à épaisseur constante, les parois d'une boîte se cintrent. Compenser par nervures, assemblage (les pièces se redressent), conformateur.
- Plus à risque : pièce **ouverte de partout** (grande fenêtre), surtout avec fibres.

## Moules et presses
| Moule | Délai | Pour |
|---|---|---|
| **Acier** | ~16 semaines | série, durable, régulation thermique |
| **Aluminium** (moule rapide) | ~4 semaines | avancer avec la vraie matière ; pas de mise au point thermique |
| **Silicone** (coulée sous vide) | très court | prototype en polyuréthane |

- Presses : 100 à 300 t (petites pièces), ~500 t (capots moyens), 700 à 1 000 t (grands capots). Cycle ~30 s, 50 à 60 s pour un grand capot.
- **Multi-empreintes** : peu d'intérêt pour nos grosses pièces ; marquer le **numéro d'empreinte**. Utile pour de petites pièces identiques (caches-vis).
- **Moule famille** : 2 pièces différentes, même carcasse, injectées l'une après l'autre ; taille voisine, **même matière et même couleur**.

> Parenthèse tôlerie : l'inox 304 en 0,5 mm se plie facilement mais n'est **pas magnétique** (mauvais pour la CEM). Acier ≥ 1 mm, protégé par galvanisation ou aluzinc.

## Exercices
? Paroi de 2,5 mm sous une face d'aspect : base de nervure ?
= Vers **30 % de 2,5 = 0,75 mm** pour ne laisser aucune trace (50 % = 1,25 mm au maximum).

? Pourquoi un PA 30 % fibres de verre se déforme plus qu'un ABS ?
= Semi-cristallin (retrait plus fort) et **fibres orientées** dans l'écoulement : **retrait différentiel**.

? Deux pièces dans un moule famille : quelles conditions ?
= Taille voisine, **même matière, même couleur** ; injectées l'une après l'autre.

Mots-clés : plasturgie, séance 1, ABS-PC, PP, fiche matière, MFI, MVR, retrait, amorphe, semi-cristallin, fibre de verre, épaisseur, nervure, retassure, effet boîte, déformation, refroidissement, moule acier, moule aluminium, silicone, presse, multi-empreinte, moule famille, conformateur.`
},
{
  id: "bib-plast-cotation", matiere: "Matériaux", categorie: "Plasturgie",
  titre: "Plasturgie séance 1 : injection, cotation, check-list",
  contenu: `## Les trois façons d'injecter
[[schema:injection-types|Directe, en nappe, sous-marine]]

| Type | Principe | Pour nous |
|---|---|---|
| **Directe** | carotte au milieu d'une face, laisse un pâté rond | pièces techniques ou zone cachée (sous une étiquette). **Jamais sur une face d'aspect** |
| **En nappe** | par le bord, au plan de joint | pièces pas trop grandes ; ABS-PC : ~50 à 60 cm de parcours max |
| **Sous-marine** | canal sous la pièce, plusieurs points | très utilisée sur nos pièces d'aspect ; lignes de recollement |

- Exemple VC600 : zone de l'étiquette creusée au dos du capot, injection là, l'étiquette cache la carotte.
- **Lignes de recollement** : deux fronts de matière se rejoignent (210 °C contre 150 °C). Rayure visible, pas au toucher, surtout sur poli brillant ou noir. **Chaque ouverture en crée une.** Une fois acceptées et reportées sur le plan, on ne rejette plus les pièces pour elles.

## Les deux études à exiger
- **Rhéologique** : remplissage seconde par seconde, zone remplie en dernier, lignes de soudure, jetting. Propose de décaler un point ou d'épaissir une zone. La moitié des fournisseurs les font mal.
- **Déformation** : quoi, de combien, où (ex. bord qui se soulève de 0,5 mm). On ajoute vis, nervure ou clip pour tenir l'accostage.

> À retenir : ==un problème prévu reste un problème==. « On le rattrapera aux réglages » ne suffit pas.

## Éjecteurs
Marques rondes côté noyau. Rainurés pour retenir la pièce ; **éjecteurs lames** sur une nervure (marque « mordue »). Amovibles. Le fournisseur doit **déclarer chaque emplacement** : on le valide (jamais sur une zone de mise au point).

## Cotation : NF T 58-000
La tolérance dépend de **la valeur de la cote**, de **la matière** (catégorie) et de **la classe** (normale, réduite, précision). Deux colonnes : cote **hors plan de joint** ou **traversant le plan de joint** (plus large).

| Cat. | Matières | Hors PJ normale / réduite | Avec PJ normale / réduite |
|---|---|---|---|
| 3 | PA 6, POM | ± 0,22 / 0,13 | ± 0,25 / 0,16 |
| 4 | ABS, PC, PMMA, PS, PA 6 30 % FV | ± 0,22 / 0,10 | ± 0,25 / 0,13 |
| 5 | PP, PEHD, PEBD | ± 0,24 / 0,17 | ± 0,34 / 0,27 |

Ordres de grandeur pour une cote de 10 à 15 mm (guide Plastisem).

## Les 4 règles de cotation
1. **Cotes centrées, tolérances symétriques** : écrire 5,05 ± 0,15, pas 5 +0,2/−0,1. Le mouliste vise toujours le nominal.
2. **Classe normale au cartouche**, jamais réduite ou précision pour toute la pièce. Réduite seulement là où le calcul l'exige.
3. **Tolérance écrite en clair** sur les seules cotes critiques (« 5 ± 0,15 »), sinon le fournisseur s'abrite derrière la norme.
4. **3D irréprochable au nominal centré** : le moule est usiné depuis le STEP, le plan sert au contrôle.

> Exception : une reprise (gravure laser des plexis du pupillomètre) se cote comme en usinage, tolérance décentrée possible. À l'international : **ISO 20457** (2026).

## Check-list avant de lancer un outillage
- Plan de joint placé, sens de démoulage défini.
- Dépouilles : 1° mini, 3° avec grain, 5 à 7° aux fermetures.
- Contre-dépouilles au strict nécessaire, mouvements qui ne se croisent pas.
- Épaisseur constante, sans surépaisseur locale ; aucune lame d'acier fine et haute.
- Nervures : base < 50 % (≈ 30 % sous l'aspect), sommet ≥ 0,8 mm en ABS-PC.
- Zones de mise au point choisies avec le fournisseur (~0,3 mm de jeu, acier à reprendre).
- Point d'injection validé, hors faces d'aspect.
- Étude rhéologique reçue, lignes de recollement acceptées et sur le plan.
- Étude de déformation reçue, accostages tenus.
- Éjecteurs déclarés et validés.
- 3D au nominal centré, STEP transmis.
- Plan : classe normale au cartouche, tolérances symétriques en clair sur les cotes critiques.
- Multi-empreinte : numéro d'empreinte sur la pièce.

## Exercices
? Le besoin est « entre 4,9 et 5,2 ». Comment l'écrire sur le plan ?
= En cote centrée : **5,05 ± 0,15**.

? Une cote de 12 mm en ABS traverse le plan de joint, classe normale : tolérance ?
= Environ **± 0,25 mm** (catégorie 4, colonne avec plan de joint).

? Le designer veut une face avant parfaite et l'injection au milieu. Que proposer ?
= Une injection **sous-marine**, ou une injection directe dans une zone cachée (sous une étiquette), jamais sur la face d'aspect.

## Suite : séance 2
Prévue la semaine suivante (~2 h, pièces en main) : ratios de nervures en détail, éjecteurs, références matières, plans.

Mots-clés : plasturgie, séance 1, point d'injection, carotte, nappe, sous-marine, ligne de recollement, ligne de soudure, rhéologie, étude de déformation, éjecteur, cotation, tolérance, NF T 58-000, ISO 20457, plan de joint, cote centrée, classe normale, classe réduite, STEP, check-list outillage.`
},
]);
