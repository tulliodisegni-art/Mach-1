/* Bibliothèque Mach 1 : conception mécanique et dessin technique. */
window.EXEMPLES = (window.EXEMPLES || []).concat([
{
  id: "bib-cm-liaisons", matiere: "Construction mécanique", categorie: "Liaisons et schémas",
  titre: "Les liaisons mécaniques et le schéma cinématique",
  contenu: `## Degrés de liberté
Un solide libre dans l'espace a **6 degrés de liberté** : 3 translations (Tx, Ty, Tz) et 3 rotations (Rx, Ry, Rz). Une liaison en supprime certains.

## Les liaisons normalisées
| Liaison | Mouvements possibles | Exemple |
|---|---|---|
| Encastrement (fixe) | aucun | pièces vissées ensemble |
| Pivot | 1 rotation | arbre dans ses roulements, charnière |
| Glissière | 1 translation | tiroir, coulisseau sur rail |
| Hélicoïdale | rotation et translation liées | vis-écrou |
| Pivot glissant | 1 rotation + 1 translation | tige de vérin dans son palier |
| Sphérique à doigt | 2 rotations | joint de cardan (vu simplement) |
| Appui plan | 2 translations + 1 rotation | pièce posée sur une table |
| Rotule (sphérique) | 3 rotations | rotule de direction, rotule de suspension |
| Linéaire annulaire | 3 rotations + 1 translation | roulement à rotule seul |
| Linéaire rectiligne | 2 translations + 2 rotations | cylindre posé sur un plan |
| Ponctuelle | 3 rotations + 2 translations | bille sur un plan |

> À retenir : ==le nom de la liaison dit ce qui reste possible, pas ce qui est bloqué==. Une pivot bloque 5 mouvements et en laisse 1.

## Le schéma cinématique
Un dessin simplifié où chaque pièce (ou groupe de pièces fixes entre elles, appelé **classe d'équivalence**) est une couleur, et chaque liaison un symbole normalisé. Il sert à comprendre **comment ça bouge** avant de dessiner les pièces.

**Méthode** :
1. Repérer les groupes de pièces qui bougent ensemble (classes d'équivalence).
2. Pour chaque contact entre deux groupes, identifier la liaison.
3. Tracer le **graphe des liaisons** (des bulles reliées par des traits).
4. Dessiner le schéma avec les symboles, en respectant l'orientation des axes.

## Isostatisme et hyperstatisme
- **Isostatique** : juste ce qu'il faut de liaisons, le mécanisme se monte sans contrainte.
- **Hyperstatique** : liaisons redondantes (deux paliers rigides pour un même arbre, par exemple). Plus rigide, mais exige des tolérances serrées, sinon on force au montage.

> Astuce : un arbre sur deux roulements est souvent modélisé par une **rotule** d'un côté et une **linéaire annulaire** de l'autre : c'est isostatique et ça laisse l'arbre se dilater.

## Exercices
? Combien de mouvements une liaison pivot glissant laisse-t-elle ?
= **2** : une rotation et une translation autour du même axe.

? Quelle liaison entre une vis et son écrou ?
= Une **hélicoïdale** : rotation et translation liées par le pas.`
},
{
  id: "bib-cm-roulements", matiere: "Construction mécanique", categorie: "Guidage en rotation",
  titre: "Roulements : choix, montage, durée de vie",
  contenu: `## Guidage en rotation : deux familles
- **Paliers lisses** (bagues bronze, polymère) : simples, silencieux, peu chers, pour faibles vitesses ou chocs.
- **Roulements** : frottement très faible, précis, normalisés, mais sensibles aux chocs et à la pollution.

## Les principaux roulements
| Type | Charges | Usage |
|---|---|---|
| À billes à gorge profonde | radiale + axiale modérée | le plus courant, moteurs électriques |
| À contact oblique | radiale + axiale forte (un sens) | montés par paire, broches de machines |
| À rouleaux cylindriques | radiale forte, pas d'axiale | réducteurs, fortes charges |
| À rouleaux coniques | radiale + axiale fortes | moyeux de roue, montés par paire |
| À rotule (billes ou rouleaux) | accepte un désalignement | arbres longs, paliers de convoyeurs |
| À aiguilles | radiale, très faible encombrement | bielles, boîtes de vitesses |
| Butée à billes | axiale seulement | tables tournantes |

## Durée de vie
$$ L10 = (C / P)^n $$ en millions de tours
- **C** : charge dynamique de base (catalogue), **P** : charge équivalente appliquée.
- **n = 3** pour les billes, **10/3** pour les rouleaux.
- En heures : L10h = L10 × 10⁶ / (60 × N).
- L10 : durée atteinte par **90 %** des roulements.

> À retenir : ==diviser la charge par 2 multiplie la durée de vie par 8== (pour des billes).

## Règles de montage
- La bague qui **tourne par rapport à la charge** est montée **serrée** ; l'autre glissante. Cas courant : arbre tournant, bague intérieure serrée sur l'arbre (k5, m5), bague extérieure glissante dans le logement (H7).
- Un seul roulement est **arrêté axialement des deux côtés** (roulement fixe) ; l'autre est libre axialement pour laisser l'arbre se **dilater**.
- Arrêts axiaux : épaulement, anneau élastique (circlip), écrou à encoches avec rondelle frein.

> Attention : on monte un roulement en appuyant **sur la bague qui est serrée**, jamais à travers les billes. Sinon on marque les pistes et le roulement sera bruyant. Pour les gros, on chauffe la bague (≈ 80 à 100 °C) au chauffe-roulement.

## Désignation (exemple 6205-2RS)
- **6** : roulement à billes à gorge profonde.
- **2** : série de dimensions.
- **05** : alésage = 05 × 5 = **25 mm** (à partir de 04).
- **2RS** : deux joints d'étanchéité en caoutchouc (2Z : deux flasques métalliques).

## Exercices
? Alésage d'un 6308 ?
= 08 × 5 = **40 mm**.

? Roulement à billes, C = 14 kN, P = 2 kN, 1 500 tr/min. Durée de vie en heures ?
= L10 = 7³ = 343 millions de tours ; L10h = 343 × 10⁶ / (60 × 1500) ≈ **3 811 h**.`
},
{
  id: "bib-cm-arbres", matiere: "Construction mécanique", categorie: "Transmission de puissance",
  titre: "Arbres, clavettes et cannelures",
  contenu: `## L'arbre
Il transmet un **couple** (torsion) et supporte les efforts des engrenages, poulies, roues (flexion). On le dimensionne en flexion-torsion (moment idéal), puis on vérifie la **rigidité** (flèche, angle) et la **fatigue**.

> Attention : la plupart des arbres cassent en **fatigue**, au niveau d'un épaulement, d'une gorge de circlip ou d'une rainure de clavette. Prévoir des rayons et soigner l'état de surface.

## Liaisons arbre-moyeu
| Solution | Couple | Remarques |
|---|---|---|
| Clavette parallèle | moyen | la plus courante, normalisée, démontable |
| Cannelures | fort | permet un coulissement axial (boîte de vitesses) |
| Frettage (serrage) | fort | pas d'usinage de rainure, montage à chaud |
| Moyeu expansible (frein de serrage) | fort | réglage angulaire facile |
| Goupille | faible | simple, affaiblit l'arbre |
| Vis de pression | très faible | arrêt de petites pièces seulement |

## La clavette parallèle
Les dimensions (largeur b × hauteur h) dépendent du **diamètre de l'arbre** (norme). On choisit la **longueur** pour que la clavette résiste au matage :
$$ p = 2 · C / (d · L · k) ≤ padm $$
- k : hauteur de contact dans le moyeu (≈ h/2), padm : pression admissible (≈ 100 MPa pour un moyeu en acier sans chocs).

> Astuce : une clavette est volontairement le **fusible** de la liaison : elle casse ou se déforme avant l'arbre, et se remplace facilement.

## Ajustements usuels
- Moyeu sur arbre avec clavette : H7/k6 ou H7/j6.
- Frettage : H7/p6, H7/s6.

## Exercices
? Pourquoi utilise-t-on des cannelures dans une boîte de vitesses ?
= Elles transmettent un **fort couple** tout en laissant les baladeurs **coulisser** le long de l'arbre.

? Clavette dans un arbre Ø 30 (k = 3,5 mm, L = 40 mm), couple de 150 N·m. Pression de matage ?
= p = 2 × 150 000 / (30 × 40 × 3,5) ≈ **71 MPa** : acceptable.`
},
{
  id: "bib-cm-courroies", matiere: "Construction mécanique", categorie: "Transmission de puissance",
  titre: "Courroies et chaînes",
  contenu: `## Courroies
- **Trapézoïdales** : bon rapport prix/puissance, glissement léger. Ne pas mélanger courroies neuves et usées sur une même poulie.
- **Poly-V (striées)** : plus souples, petites poulies possibles (accessoires de moteur).
- **Crantées (synchrones)** : **pas de glissement**, rapport exact (distribution de moteur, axes de machines CNC).
- **Plates** : grandes vitesses, faible bruit.

## Rapport de transmission
$$ N2 / N1 = d1 / d2 $$ (diamètres primitifs des poulies)
Vitesse linéaire de la courroie : v = π · d1 · N1 / 60 (typiquement 5 à 30 m/s).

## Tension
Une courroie transmet par **adhérence** : il faut une tension de pose. Trop faible : patinage, sifflement, échauffement. Trop forte : roulements et arbres surchargés.

> Astuce : pour une trapézoïdale, la règle d'atelier : on doit pouvoir enfoncer la courroie d'environ **1,5 cm par mètre d'entraxe** avec une pression modérée du pouce. Le mieux reste le tensiomètre (fréquence de vibration).

## Chaînes
- Transmettent de **forts couples** à vitesse modérée, sans glissement.
- Besoin de **lubrification** et d'un **tendeur** (allongement par usure).
- Désignation par le pas (ex. 08B-1 : pas 12,7 mm, chaîne simple).
- Rapport : N2 / N1 = Z1 / Z2 (nombre de dents des pignons).

> À retenir : ==l'alignement des poulies ou des pignons est essentiel==. Un désalignement use la courroie ou la chaîne très vite.

## Exercices
? Poulie moteur Ø 100 à 1 450 tr/min, poulie menée Ø 250. Vitesse de sortie ?
= N2 = 1450 × 100 / 250 = **580 tr/min**.

? Vitesse de la courroie ?
= v = π × 0,1 × 1450 / 60 ≈ **7,6 m/s**.`
},
{
  id: "bib-cm-ressorts", matiere: "Construction mécanique", categorie: "Éléments élastiques",
  titre: "Ressorts",
  contenu: `## Les types
- **Compression** (hélicoïdal) : le plus courant (soupapes, amortisseurs).
- **Traction** : avec crochets aux bouts (rappels, portes).
- **Torsion** : pour des rotations (pinces à linge, charnières à rappel).
- **Rondelles ressorts (Belleville)** : très grande raideur sous faible encombrement, empilables.
- **Lames** : suspension de véhicules utilitaires.

## La raideur
$$ F = k · x $$ (k en N/mm, x l'écrasement en mm)
Pour un ressort hélicoïdal en fil rond :
$$ k = G · d⁴ / (8 · D³ · n) $$
- **d** : diamètre du fil, **D** : diamètre moyen d'enroulement, **n** : nombre de spires utiles, **G** ≈ 80 000 MPa (acier ressort).

> À retenir : ==le diamètre du fil est à la puissance 4==. Un fil un peu plus gros rend le ressort beaucoup plus raide.

[[simu:ressort]]

## Associations
- **En série** (bout à bout) : 1/k = 1/k1 + 1/k2 (plus souple).
- **En parallèle** (côte à côte) : k = k1 + k2 (plus raide).

## Matériaux
Acier à ressort (C70, 51CrV4), corde à piano, inox pour la corrosion. Le **grenaillage** de précontrainte améliore beaucoup la tenue en fatigue.

> Attention : un ressort de compression ne doit pas travailler à spires jointives, et un ressort long et fin peut **flamber** : prévoir un guidage (tige ou alésage).

## Exercices
? Un ressort de raideur 5 N/mm doit fournir 60 N. Écrasement ?
= x = F / k = 60 / 5 = **12 mm**.

? Deux ressorts de 10 N/mm montés en série. Raideur totale ?
= 1/k = 1/10 + 1/10 : **k = 5 N/mm**.`
},
{
  id: "bib-cm-etancheite", matiere: "Construction mécanique", categorie: "Étanchéité et lubrification",
  titre: "Étanchéité et lubrification",
  contenu: `## Étanchéité statique (pièces fixes)
- **Joint torique** (O-ring) : dans une gorge normalisée, écrasé d'environ 15 à 30 %. Le plus répandu.
- **Joint plat** (papier, fibre, cuivre) : entre deux brides.
- **Pâte d'étanchéité** / joint liquide : carters, surfaces usinées.

## Étanchéité dynamique (pièces en mouvement)
- **Bague à lèvre** (joint spi) : sur un arbre tournant. La lèvre et son ressort frottent sur l'arbre, qui doit être dur et lisse (Ra ≈ 0,2 à 0,8 µm). La lèvre est tournée **vers le fluide à retenir**.
- **Joints de tige et de piston** de vérins (lèvres en U, racleur pour la poussière).
- **Garniture mécanique** : pompes, pour de fortes pressions et vitesses.
- **Chicanes, labyrinthes** : sans contact, pour les grandes vitesses (turbines).

> Astuce : au montage d'un joint torique ou d'une bague à lèvre, **graisser** et protéger des arêtes vives (filetages, rainures) avec un manchon ou du ruban. Un joint coupé au montage fuit dès le départ.

## Matériaux de joints
| Matériau | Points forts |
|---|---|
| NBR (nitrile) | huiles et graisses, −30 à +100 °C, le standard |
| FKM (Viton) | haute température (≈ 200 °C), carburants, produits chimiques |
| EPDM | eau, vapeur, liquide de frein, mais **pas les huiles minérales** |
| Silicone | large plage de température, faible résistance mécanique |
| PTFE | presque tous les produits chimiques, très faible frottement |

## Lubrification
- **Huile** : refroidit et évacue les impuretés (réducteurs, moteurs). Viscosité ISO VG (32, 46, 68…).
- **Graisse** : reste en place, protège de la poussière (roulements). Ne pas trop en mettre : un roulement rempli à ras chauffe. Environ **30 à 50 %** du volume libre.

> Attention : ==mélanger deux graisses incompatibles peut les liquéfier==. Nettoyer avant de changer de graisse.

## Exercices
? Quel joint pour du liquide de frein (glycol) ?
= **EPDM**. Le NBR gonflerait.

? Dans quel sens monter une bague à lèvre ?
= La **lèvre** (côté ressort) tournée **vers le fluide** à retenir.`
},
{
  id: "bib-cm-translation", matiere: "Construction mécanique", categorie: "Guidage en translation",
  titre: "Guidages en translation et vis à billes",
  contenu: `## Les solutions
- **Glissières lisses** (queue d'aronde, prismatique) : robustes, amortissantes, rattrapage de jeu par lardon (machines-outils conventionnelles).
- **Douilles à billes sur arbres** : simple et économique, imprimantes 3D.
- **Rails à billes (patins sur rail profilé)** : précis, rigides, faible frottement. Le standard en CNC et automatisme.
- **Guidages à galets** : grandes longueurs, environnements sales.

> À retenir : ==pour éviter l'arc-boutement, la longueur de guidage doit être au moins 1,5 à 2 fois le diamètre== (ou la largeur), et l'effort moteur doit passer près de l'axe du guidage.

## Transformer une rotation en translation
| Solution | Rendement | Remarques |
|---|---|---|
| Vis trapézoïdale | 0,3 à 0,5 | irréversible souvent, peu chère, jeu |
| Vis à billes | ≥ 0,9 | précise, sans jeu si précontrainte, réversible : prévoir un frein en vertical |
| Pignon-crémaillère | ≈ 0,95 | grandes courses |
| Courroie crantée | ≈ 0,95 | rapide, légère, moins rigide |

## Déplacement d'une vis
$$ v = p · N $$ (p : pas en mm, N : tr/min, v en mm/min)
Effort axial à partir du couple : $$ F = 2π · η · C / p $$

## Exercices
? Vis à billes au pas de 5 mm tournant à 1 200 tr/min. Vitesse d'avance ?
= v = 5 × 1200 = **6 000 mm/min** = 100 mm/s.

? Couple de 2 N·m sur cette vis (η = 0,9). Effort axial ?
= F = 2π × 0,9 × 2 000 / 5 ≈ **2 260 N** (couple en N·mm).`
},
{
  id: "bib-dt-projections", matiere: "Dessin technique", categorie: "Représentation",
  titre: "Projections, vues, coupes et sections",
  contenu: `## La projection européenne
On place la pièce devant soi, et chaque vue est dessinée **du côté opposé** à celui d'où on la regarde :
- vue de **gauche** placée à **droite** de la vue de face ;
- vue de **dessus** placée **sous** la vue de face.

> Attention : les Américains utilisent la projection **américaine** (inverse). Le symbole du cône tronqué dans le cartouche indique laquelle est utilisée.

## Les traits
| Trait | Signification |
|---|---|
| Continu fort | arêtes et contours vus |
| Interrompu fin (pointillés) | arêtes cachées |
| Mixte fin (trait-point) | axes, plans de symétrie |
| Continu fin | cotes, hachures, lignes d'attache |
| Mixte fort aux extrémités | trace du plan de coupe |

## Coupes et sections
- **Coupe** : on scie la pièce par la pensée, on enlève la partie avant, et on dessine **tout ce qu'on voit** derrière. La matière coupée est **hachurée**.
- **Section** : on ne dessine **que** la surface coupée (utile pour un profil d'arbre, une nervure).
- **Demi-coupe** : moitié en vue, moitié en coupe, pour les pièces symétriques.
- **Coupe brisée** : plusieurs plans pour passer par tous les détails.

> Astuce : ==on ne hachure jamais les pièces pleines coupées dans leur longueur== : arbres, vis, goupilles, clavettes, billes, nervures. On les dessine comme non coupées.

## Les échelles
1:1 (grandeur réelle), 1:2 (réduction), 2:1 (agrandissement). Les **cotes** indiquent toujours la dimension **réelle**, quelle que soit l'échelle.

## Exercices
? Où se place la vue de dessus en projection européenne ?
= **Sous** la vue de face.

? Un arbre est coupé dans sa longueur. Le hachure-t-on ?
= **Non** : les pièces pleines de révolution coupées dans la longueur ne sont pas hachurées.`
},
{
  id: "bib-dt-gps", matiere: "Dessin technique", categorie: "Cotation et tolérances",
  titre: "Tolérances géométriques (GPS)",
  contenu: `## Pourquoi ?
Une tolérance de dimension ne garantit pas la **forme** ni la **position**. Un arbre peut être au bon diamètre mais **cintré**. Les tolérances géométriques fixent ces défauts.

## Le cadre de tolérance
Il se lit de gauche à droite : **symbole** | **valeur de la tolérance** (en mm, avec Ø si la zone est cylindrique) | **références** (A, B, C).

## Les familles de symboles
| Famille | Tolérances | Référence ? |
|---|---|---|
| Forme | rectitude, planéité, circularité, cylindricité | non |
| Orientation | parallélisme, perpendicularité, inclinaison | oui |
| Position | localisation, coaxialité, symétrie | oui |
| Battement | battement simple, battement total | oui |
| Profil | profil d'une ligne, profil d'une surface | parfois |

## Les plus courants en atelier
- **Planéité** : la surface doit tenir entre deux plans parallèles distants de t.
- **Perpendicularité** : une face par rapport à une référence.
- **Coaxialité** : l'axe d'un diamètre dans un petit cylindre de Ø t autour de l'axe de référence.
- **Localisation** : la position d'un trou dans un cylindre de Ø t autour de sa position théorique (cotes encadrées).
- **Battement** : ce qu'on mesure au **comparateur** en faisant tourner la pièce entre pointes.

> À retenir : ==les cotes encadrées (cotes théoriquement exactes) n'ont pas de tolérance propre== : c'est le cadre de localisation qui fixe la tolérance.

> Astuce : le **battement** se contrôle très simplement en atelier (comparateur + pièce qui tourne) : c'est souvent le meilleur choix pour une pièce de révolution.

## Exigences particulières
- **Ⓜ (maximum de matière)** : la tolérance peut grandir quand la pièce s'éloigne de son état « maximum de matière ». Elle garantit le montage et permet un contrôle par calibre.
- **Ⓔ (enveloppe)** : la pièce ne doit pas dépasser son enveloppe de forme parfaite au maximum de matière.

## Exercices
? Une tolérance de planéité a-t-elle besoin d'une référence ?
= **Non**, c'est une tolérance de **forme**.

? Comment contrôle-t-on simplement un battement radial ?
= Pièce entre pointes ou dans un mandrin, **comparateur** sur la surface, on fait un tour : l'écart lu doit être inférieur à la tolérance.`
},
{
  id: "bib-dt-ajustements", matiere: "Dessin technique", categorie: "Cotation et tolérances",
  titre: "Cotation fonctionnelle (1) : tolérances et ajustements (jeu, serrage, incertain)",
  contenu: `## Pourquoi tolérancer ?
Aucune machine ne fabrique une cote exacte. On donne donc une **cote nominale** et deux limites : la pièce est bonne si sa cote réelle est **entre la cote mini et la cote maxi**. C'est la **cotation fonctionnelle** : on ne cote pas « au hasard », on cote ce qui fait **fonctionner** le mécanisme (un jeu pour que ça tourne, un serrage pour que ça tienne).

## Le vocabulaire
| Terme | Définition | Exemple Ø25 +0,021/0 |
|---|---|---|
| Cote nominale | la cote « ronde » du dessin | 25 |
| Écart supérieur (ES alésage, es arbre) | cote maxi − nominale | +0,021 |
| Écart inférieur (EI alésage, ei arbre) | cote mini − nominale | 0 |
| Cote maxi / mini | nominale + écart | 25,021 / 25,000 |
| Tolérance (IT) | cote maxi − cote mini | 0,021 mm = 21 µm |

> À retenir : ==MAJUSCULES pour l'alésage (le trou), minuscules pour l'arbre== (ce qui rentre dedans). Valable pour les lettres ISO (H7, g6) et pour les écarts (ES, ei).

## Croiser les cotes mini et maxi
Un **ajustement**, c'est un arbre monté dans un alésage. Pour savoir ce qui se passe, on **croise** les cotes :
$$ Jeu maxi = Alésage maxi − Arbre mini $$
$$ Jeu mini = Alésage mini − Arbre maxi $$
Un « jeu » négatif est un **serrage**.

| Résultat | Type d'ajustement | Montage |
|---|---|---|
| Jmini ≥ 0 (donc Jmaxi > 0) | **avec jeu** | à la main : ça glisse ou ça tourne |
| Jmaxi ≤ 0 (donc Jmini < 0) | **avec serrage** | à la presse, ou à chaud (frettage) |
| Jmini < 0 < Jmaxi | **incertain** | au maillet : selon les pièces, jeu ou léger serrage |

> Astuce : pour ne pas se tromper, imagine le **pire cas** : le plus gros trou avec le plus petit arbre donne le jeu le plus grand ; le plus petit trou avec le plus gros arbre donne le jeu le plus petit (ou le serrage le plus fort).

La **tolérance de l'ajustement** = Jmaxi − Jmini = IT alésage + IT arbre. Plus on serre les tolérances des pièces, plus l'ajustement est précis… et cher.

## Exemple corrigé : Ø25 H7/g6
- Alésage Ø25 H7 : **25,000 à 25,021** (ES = +21 µm, EI = 0).
- Arbre Ø25 g6 : **24,980 à 24,993** (es = −7 µm, ei = −20 µm).
- Jeu maxi = 25,021 − 24,980 = **0,041 mm**.
- Jeu mini = 25,000 − 24,993 = **0,007 mm** (positif).
- Les deux jeux sont positifs : ajustement **avec jeu**, glissant juste. Tolérance de l'ajustement = 41 − 7 = 34 µm = 21 + 13 ✔.

[[simu:ajustement]]

## Le système ISO (ex. H7/g6)
- La **lettre** place la zone de tolérance par rapport à la cote nominale : **H** = alésage dont la cote mini est la nominale (EI = 0) ; **h** = arbre dont la cote maxi est la nominale (es = 0).
- Arbres **a à g** : plus petits que la nominale (jeu). Arbres **k à z** : plus gros (serrage ou incertain). **js** : centré.
- Le **chiffre** est la **qualité** (IT) : plus il est petit, plus c'est précis. IT6-IT7 = rectification ou alésage soigné, IT8-IT9 = tournage soigné, IT11 = usinage courant.
- **Alésage normal** (le plus utilisé) : on garde **H** et on choisit la lettre de l'arbre, car il est plus facile d'usiner un arbre à une cote précise qu'un trou.

| Ajustement | Type | Usage |
|---|---|---|
| H11/d11 | jeu large | pièces brutes, articulations grossières |
| H8/e8, H7/f7 | jeu, tournant | paliers lisses, arbres qui tournent |
| H7/g6 | jeu faible, glissant juste | guidage précis, pignon baladeur |
| H7/h6 | glissant (jeu mini nul) | centrage démontable |
| H7/js6, H7/k6 | incertain | moyeu claveté, bague de roulement |
| H7/m6 | incertain plutôt serré | roulement, goupille de positionnement |
| H7/n6 | incertain, presque toujours serré | montage à la petite presse |
| H7/p6, H7/s6 | serrage | frettage, transmission de couple sans clavette |

> Attention : un ajustement H7/k6 n'est **ni** glissant **ni** serré : il est **incertain**. Il faut en général un maillet ou une petite presse, et on ne doit pas compter dessus pour transmettre un couple (c'est la clavette qui le fait).

## Exercices
? Alésage 30 +0,033/0 et arbre 30 −0,020/−0,041. Jeu, serrage ou incertain ?
= Jmaxi = 30,033 − 29,959 = 0,074 ; Jmini = 30,000 − 29,980 = 0,020. Les deux sont positifs : **avec jeu**.

? Alésage 40 +0,025/0 et arbre 40 +0,042/+0,026. Jeu, serrage ou incertain ?
= Jmaxi = 40,025 − 40,026 = −0,001 ; Jmini = 40,000 − 40,042 = −0,042. Les deux sont négatifs : **avec serrage** (de 1 à 42 µm).

? Alésage 25 +0,021/0 et arbre 25 +0,015/+0,002 (k6). Jeu, serrage ou incertain ?
= Jmaxi = 25,021 − 25,002 = +0,019 ; Jmini = 25,000 − 25,015 = −0,015. Un positif, un négatif : **incertain**.

? Dans H7/g6, lequel est l'alésage ? Lequel est le plus précis ?
= **H7** (majuscule) est l'alésage, **g6** l'arbre. L'arbre est plus précis (qualité **6** < 7).

? Formule du jeu mini ?
= Jmini = **alésage mini − arbre maxi**. S'il est négatif, c'est un serrage.

? On veut un pignon qui coulisse sur son arbre avec un minimum de jeu. Quel ajustement ?
= **H7/g6** (glissant juste), ou H7/h6 si un jeu mini nul est acceptable.

? Tolérance de l'ajustement si l'alésage a IT = 25 µm et l'arbre IT = 16 µm ?
= Jmaxi − Jmini = 25 + 16 = **41 µm**.

Mots-clés : cotation fonctionnelle, tolérance, ajustement, jeu, serrage, incertain, jeu mini, jeu maxi, cote mini, cote maxi, alésage, arbre, écart supérieur, écart inférieur, ES, EI, es, ei, IT, qualité, ISO 286, H7, g6, h6, k6, p6, alésage normal, frettage, BTS.`
},
{
  id: "bib-dt-chaines-cotes", matiere: "Dessin technique", categorie: "Cotation et tolérances",
  titre: "Cotation fonctionnelle (2) : chaînes de cotes",
  contenu: `## L'idée
Dans un mécanisme, un **jeu** (ou un dépassement, un serrage) dépend de **plusieurs pièces mises bout à bout**. Ce jeu est la **condition fonctionnelle** (notée J, Ja…). Une **chaîne de cotes** relie cette condition aux cotes des pièces : elle dit **quelles cotes il faut tolérancer, et de combien**.

> À retenir : ==la condition fonctionnelle n'est jamais cotée sur une pièce==. Elle résulte des cotes des pièces qui forment la chaîne.

## La méthode (comme en BTS)
1. **Repérer la condition** J : un vecteur entre deux surfaces de pièces différentes (sens conventionnel : vers la droite ou vers le haut = positif).
2. **Partir de l'origine** du vecteur J, passer de pièce en pièce **par les surfaces de contact** (surfaces d'appui) jusqu'à revenir à l'extrémité de J.
3. Sur chaque pièce traversée, on trace **une seule cote** : celle qui relie ses deux surfaces de contact. C'est la **cote fonctionnelle** de la pièce.
4. Écrire l'**équation de projection** : J = somme des cotes dans le sens de J − somme des cotes en sens contraire.
5. Calculer les deux pires cas :
$$ Jmaxi = Σ cotes positives maxi − Σ cotes négatives mini $$
$$ Jmini = Σ cotes positives mini − Σ cotes négatives maxi $$
6. Vérifier : la **tolérance** de J est la **somme des tolérances** de toutes les cotes de la chaîne :
$$ IT(J) = Σ IT(cotes) $$

> Astuce : ==la chaîne la plus courte est la meilleure==. Moins il y a de pièces dans la chaîne, plus chaque cote peut avoir une tolérance large, donc moins c'est cher.

> Attention : une pièce ne doit apparaître **qu'une fois** dans la chaîne. Si elle apparaît deux fois, la chaîne est mal tracée (on n'est pas passé par les bonnes surfaces de contact).

## Exemple corrigé : deux bagues dans un carter
Un carter a un logement de longueur A. On y empile deux bagues B et C. Il faut un jeu axial J entre **0,1 et 0,5 mm** pour que ça ne bloque pas à chaud.
- Chaîne : J = A − B − C (A va dans le sens de J, B et C en sens contraire).
- Cotes : A = 40,3 ± 0,1 ; B = 20 ± 0,05 ; C = 20 ± 0,05.
- Jmaxi = Amaxi − Bmini − Cmini = 40,4 − 19,95 − 19,95 = **0,50 mm** ✔
- Jmini = Amini − Bmaxi − Cmaxi = 40,2 − 20,05 − 20,05 = **0,10 mm** ✔
- Vérification : IT(J) = 0,4 = IT(A) + IT(B) + IT(C) = 0,2 + 0,1 + 0,1 ✔

[[simu:chaine]]

## Répartir les tolérances (problème inverse)
Souvent, on connaît J (exigence du cahier des charges) et on cherche les tolérances des pièces :
1. IT(J) = Jmaxi − Jmini : c'est le « budget » de tolérance.
2. On le **partage** entre les cotes, en donnant plus aux cotes difficiles à réaliser (grandes cotes, pièces moulées) et moins aux cotes faciles (épaisseur rectifiée, bague achetée).
3. On fixe la **cote nominale** de la dernière pièce (cote « de bouclage ») pour retomber exactement sur Jmini et Jmaxi.

> Note : la méthode « pire des cas » (aux limites) garantit le montage à 100 %. En grande série, on utilise parfois la **méthode statistique** : IT(J) = √(Σ IT²), qui autorise des tolérances plus larges en acceptant un tout petit risque.

## Exercices
? Condition J = A − B. A = 50 ± 0,1 ; B = 49,8 ± 0,05. Jmaxi et Jmini ?
= Jmaxi = 50,1 − 49,75 = **0,35** ; Jmini = 49,9 − 49,85 = **0,05**. IT(J) = 0,3 = 0,2 + 0,1 ✔.

? Combien de cotes une pièce peut-elle avoir dans une même chaîne de cotes ?
= **Une seule** : celle entre ses deux surfaces de contact.

? Pourquoi cherche-t-on la chaîne de cotes la plus courte ?
= Parce que IT(J) = **somme** des IT : moins il y a de cotes, plus chacune peut être **large**, donc moins chère à fabriquer.

? J = A − B − C doit être entre 0,2 et 0,6. B = C = 15 ± 0,05. Quelle cote A ?
= IT(J) = 0,4 ; il reste 0,4 − 0,1 − 0,1 = 0,2 pour A, donc A = x ± 0,1. Jmini = (x − 0,1) − 15,05 − 15,05 = 0,2 → x = **30,4**. A = **30,4 ± 0,1**.

? La condition fonctionnelle J se trouve-t-elle cotée sur une pièce ?
= **Non** : elle résulte des cotes des pièces de la chaîne.

Mots-clés : cotation fonctionnelle, chaîne de cotes, condition fonctionnelle, jeu axial, vecteur cote, surface d'appui, surface terminale, cote fonctionnelle, équation de projection, Jmaxi, Jmini, IT, répartition des tolérances, cote de bouclage, pire des cas, méthode statistique, BTS.`
},
{
  id: "bib-dt-etats-surface", matiere: "Dessin technique", categorie: "Cotation et tolérances",
  titre: "États de surface",
  contenu: `## Le critère Ra
**Ra** = rugosité moyenne arithmétique, en **µm** : la moyenne des écarts du profil par rapport à sa ligne moyenne. C'est le critère le plus utilisé sur les plans.
- **Rz** : hauteur maximale du profil (pic le plus haut + creux le plus profond), plus sévère.

## Ordres de grandeur
| Ra (µm) | Procédé typique | Usage |
|---|---|---|
| 12,5 à 25 | sciage, oxycoupage, ébauche | surfaces libres |
| 3,2 à 6,3 | tournage et fraisage courants | surfaces d'appui sans glissement |
| 1,6 | finition soignée | portées de roulements, ajustements |
| 0,4 à 0,8 | rectification | portées de joints, glissements |
| 0,1 à 0,2 | rodage, polissage, superfinition | pistons, outils, étanchéité exigeante |

> À retenir : ==chaque fois qu'on divise Ra par 2, le coût d'usinage augmente nettement==. On ne demande une faible rugosité que là où c'est utile.

## Le symbole
Un « V » avec une barre :
- V simple : tout procédé.
- V avec un trait horizontal fermant : enlèvement de matière obligatoire.
- V avec un cercle : enlèvement de matière interdit (brut de fonderie ou de forge).
La valeur (par exemple Ra 1,6) s'écrit sur le symbole.

> Astuce : en tournage, la rugosité théorique dépend de l'avance f et du rayon de bec r de la plaquette : Rt ≈ f² / (8 · r). Diminuer l'avance améliore très vite l'état de surface.

## Exercices
? Quel état de surface pour la portée d'une bague à lèvre ?
= Environ **Ra 0,2 à 0,8 µm**, obtenu en rectification.

? Tournage avec f = 0,2 mm/tr et rayon de bec 0,8 mm. Hauteur théorique du profil ?
= Rt ≈ 0,2² / (8 × 0,8) = 0,00625 mm ≈ **6,3 µm** (Ra est environ 4 fois plus petit, ≈ 1,6 µm).`
},
{
  id: "bib-dt-filetages", matiere: "Dessin technique", categorie: "Représentation",
  titre: "Filetages : désignation, représentation, perçages",
  contenu: `## Désignation ISO métrique
**M10** : filetage métrique de diamètre nominal 10 mm, pas **gros** (normal) : 1,5 mm.
**M10 × 1,25** : pas **fin** de 1,25 mm (meilleure tenue aux vibrations, réglages fins).

| Filetage | Pas normal (mm) | Perçage avant taraudage (mm) | Clé (mm) |
|---|---|---|---|
| M3 | 0,5 | 2,5 | 5,5 |
| M4 | 0,7 | 3,3 | 7 |
| M5 | 0,8 | 4,2 | 8 |
| M6 | 1 | 5 | 10 |
| M8 | 1,25 | 6,8 | 13 |
| M10 | 1,5 | 8,5 | 16 (ou 17) |
| M12 | 1,75 | 10,2 | 18 (ou 19) |
| M16 | 2 | 14 | 24 |
| M20 | 2,5 | 17,5 | 30 |

> À retenir : ==perçage avant taraudage ≈ diamètre − pas==. M8 : 8 − 1,25 = 6,8 mm.

> Astuce : trou de passage d'une vis : environ **d + 0,5 à 1 mm** (M8 → Ø 9). Pour une tête cylindrique noyée (CHC), le lamage fait environ 1,6 × d (M8 → Ø 14).

## Représentation sur un dessin
- **Tige filetée (vis)** : le sommet des filets (diamètre nominal) en trait **fort**, le fond des filets en trait **fin**.
- **Taraudage (trou)** : l'inverse : fond des filets (nominal) en trait **fin**, sommet des filets (perçage) en trait **fort**.
- En vue de bout : le cercle en trait fin est un **arc de 3/4** de cercle.

## Autres filetages courants
- **G** (gaz, BSPP) : raccords hydrauliques et plomberie, cylindrique, étanchéité par joint.
- **R** ou NPT : coniques, étanchéité dans le filet (avec pâte ou ruban).
- **Tr** (trapézoïdal) : vis de manœuvre (étaux, vérins mécaniques).
- **UNC / UNF** : filetages américains en pouces.

## Exercices
? Quel foret pour tarauder du M12 ?
= 12 − 1,75 = **Ø 10,2 mm**.

? Que signifie M16 × 1,5 ?
= Filetage métrique Ø 16 au **pas fin** de 1,5 mm (le pas normal du M16 est 2 mm).`
}
]);
