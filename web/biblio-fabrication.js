/* Bibliothèque Mach 1 : fabrication (usinage, soudage, tôlerie, fonderie, fabrication additive, métrologie). */
window.SCHEMAS = Object.assign(window.SCHEMAS || {}, {
  "fraisage": `<svg viewBox="0 0 340 160" xmlns="http://www.w3.org/2000/svg" font-family="Helvetica,Arial" font-size="11">
  <rect x="20" y="100" width="300" height="40" fill="#eef1fd" stroke="#3a4fb0" stroke-width="2"/>
  <path d="M20 100 H150 V88 H320" fill="none" stroke="#3a4fb0" stroke-width="2" stroke-dasharray="4 3"/>
  <g><circle cx="170" cy="70" r="30" fill="#fde8dc" stroke="#e8693a" stroke-width="2.5"/>
  <g stroke="#e8693a" stroke-width="3"><line x1="170" y1="40" x2="170" y2="100"/><line x1="140" y1="70" x2="200" y2="70"/><line x1="149" y1="49" x2="191" y2="91"/><line x1="191" y1="49" x2="149" y2="91"/></g>
  <animateTransform attributeName="transform" type="rotate" from="0 170 70" to="360 170 70" dur="2s" repeatCount="indefinite"/></g>
  <path d="M170 22 a14 14 0 1 1 -12 7" fill="none" stroke="#d6455d" stroke-width="2"/><path d="M154 24 l4 6 l3 -7 z" fill="#d6455d"/>
  <text x="190" y="20" fill="#d6455d">N (tr/min)</text>
  <line x1="230" y1="70" x2="300" y2="70" stroke="#2f8f6b" stroke-width="2.5"/><path d="M300 64 l10 6 l-10 6 z" fill="#2f8f6b"/>
  <text x="232" y="62" fill="#2f8f6b">avance Vf</text><text x="26" y="154" fill="#3a4fb0">pièce</text><text x="110" y="84" fill="#3a4fb0">ap</text></svg>`,
  "pliage": `<svg viewBox="0 0 340 150" xmlns="http://www.w3.org/2000/svg" font-family="Helvetica,Arial" font-size="11">
  <path d="M110 120 L150 80 H190 L230 120 Z" fill="#eef1fd" stroke="#3a4fb0" stroke-width="2"/>
  <path d="M60 50 L170 108 L280 50" fill="none" stroke="#e8693a" stroke-width="6" stroke-linejoin="round"/>
  <path d="M158 10 H182 V90 L170 104 L158 90 Z" fill="#fde8dc" stroke="#2b2420" stroke-width="2"/>
  <line x1="150" y1="132" x2="190" y2="132" stroke="#2b2420"/><text x="164" y="146">V</text>
  <text x="190" y="30">poinçon</text><text x="236" y="122" fill="#3a4fb0">matrice</text><text x="40" y="44" fill="#e8693a">tôle (e)</text></svg>`,
});

window.EXEMPLES = (window.EXEMPLES || []).concat([
{
  id: "bib-fab-fraisage", matiere: "Fabrication", categorie: "Usinage",
  titre: "Fraisage et perçage : régler la machine",
  contenu: `## Le principe
En **fraisage**, l'outil tourne et la pièce avance. En **perçage**, le foret tourne et descend. Dans les deux cas, tout part de la **vitesse de coupe Vc** (m/min), donnée par le fabricant d'outils selon la matière.
[[schema:fraisage|Fraise qui tourne (N) pendant que la pièce avance (Vf)]]

## Les 3 formules à connaître
$$ N = 1000 · Vc / (π · D) $$ (N en tr/min, Vc en m/min, D en mm)
$$ Vf = fz · Z · N $$ (Vf en mm/min, fz avance par dent en mm, Z nombre de dents)
$$ Q = ap · ae · Vf / 1000 $$ (débit de copeaux en cm³/min, ap et ae en mm)

## Ordres de grandeur de Vc
| Matière | Outil acier rapide (HSS) | Outil carbure |
|---|---|---|
| Acier courant | 20 à 30 m/min | 150 à 250 m/min |
| Inox | 10 à 15 m/min | 80 à 150 m/min |
| Aluminium | 60 à 100 m/min | 300 à 1000 m/min |
| Fonte | 15 à 25 m/min | 80 à 150 m/min |

> À retenir : ==petit diamètre = grande vitesse de rotation==. Un foret de 3 mm tourne bien plus vite qu'un foret de 20 mm pour la même Vc.

## En avalant ou en opposition
- **En avalant** (la dent attaque l'épaisseur maxi) : meilleur état de surface, moins d'usure. C'est le choix par défaut sur machine moderne sans jeu.
- **En opposition** : utile sur machine ancienne avec du jeu dans la vis, ou sur surface croûteuse (fonderie).

## Perçage et taraudage
- Pointe du foret standard : **118°** (acier), 135° pour les matières dures.
- Diamètre de perçage avant taraudage ≈ **diamètre − pas** : M6 → 5 mm, M8 → 6,8 mm, M10 → 8,5 mm, M12 → 10,2 mm.
- Débourrer souvent les trous profonds (plus de 3 fois le diamètre) et lubrifier.

> Astuce : un **foret à centrer** avant le perçage évite que le foret « parte » de côté.

> Attention : dans l'inox, ne jamais laisser l'outil frotter sans couper : la matière s'écrouit et devient très dure.

## Exercices
? Fraise carbure Ø20 mm, 4 dents, acier avec Vc = 150 m/min et fz = 0,1 mm. Calcule N et Vf.
= N = 1000 × 150 / (π × 20) ≈ **2 390 tr/min**.
= Vf = 0,1 × 4 × 2 390 ≈ **955 mm/min**.

? Quel diamètre percer pour tarauder M8 ?
= M8 a un pas de 1,25 mm : 8 − 1,25 = **6,75, donc foret de 6,8 mm**.`
},
{
  id: "bib-fab-soudage", matiere: "Fabrication", categorie: "Assemblage permanent",
  titre: "Soudage : procédés et bonnes pratiques",
  contenu: `## Les procédés courants
| Procédé | Code ISO | Pour quoi |
|---|---|---|
| Électrode enrobée (arc) | 111 | Chantier, extérieur, acier épais |
| MIG / MAG (fil + gaz) | 131 / 135 | Atelier, productif, acier et alu |
| TIG (électrode tungstène) | 141 | Soudures fines et propres, inox, alu, titane |
| Par points (résistance) | 21 | Tôles fines, carrosserie |
| Laser, faisceau d'électrons | 52 / 51 | Précision, faible déformation |

- **MIG** : gaz inerte (argon), pour l'alu. **MAG** : gaz actif (argon + CO₂), pour l'acier.

## La zone affectée thermiquement (ZAT)
Autour du cordon, le métal a été chauffé sans fondre : sa structure change. Sur un acier riche en carbone, la ZAT peut devenir **dure et fragile** (trempe), d'où les fissures à froid.

## Le carbone équivalent
$$ CE = C + Mn/6 + (Cr + Mo + V)/5 + (Ni + Cu)/15 $$
- CE < 0,40 : soudable sans précaution.
- CE de 0,40 à 0,45 : préchauffage conseillé selon l'épaisseur.
- CE > 0,45 : ==préchauffage obligatoire==, et souvent un traitement après soudage.

## L'énergie de soudage
$$ E = k · U · I / v $$ (E en J/mm, U en V, I en A, v en mm/s)
k est le rendement du procédé : 0,8 en MAG et électrode enrobée, 0,6 en TIG.
Trop d'énergie : grosse ZAT et déformations. Pas assez : manque de pénétration.

## Limiter les déformations
- Pointer avant de souder, souder **en symétrique** et par petits tronçons alternés.
- Prédéformer la pièce dans l'autre sens, brider.
- Ne pas mettre plus de cordon que nécessaire.

> À retenir : la dimension d'une soudure d'angle se donne par sa **gorge a** (hauteur du triangle inscrit). En règle simple, a ≈ 0,7 × l'épaisseur la plus fine.

> Attention : l'aluminium perd beaucoup de résistance dans la ZAT (un 6061-T6 retombe vers l'état recuit). Le calcul doit en tenir compte.

## Exercices
? MAG : U = 25 V, I = 200 A, v = 5 mm/s. Énergie de soudage ?
= E = 0,8 × 25 × 200 / 5 = **800 J/mm**, soit 0,8 kJ/mm.

? Acier : C = 0,20 %, Mn = 1,2 %, le reste négligeable. Faut-il préchauffer ?
= CE = 0,20 + 1,2/6 = **0,40** : limite. Préchauffage conseillé si la pièce est épaisse.`
},
{
  id: "bib-fab-tolerie", matiere: "Fabrication", categorie: "Mise en forme",
  titre: "Tôlerie : découper, plier, emboutir",
  contenu: `## Les opérations
- **Découpage / poinçonnage** : à la presse, au laser, au plasma, au jet d'eau.
- **Pliage** : à la presse plieuse, avec un poinçon et une matrice en V.
- **Emboutissage** : la tôle prend la forme d'une matrice (éviers, pièces de carrosserie).
- **Roulage, cintrage** : pour faire des viroles et des tubes courbés.
[[schema:pliage|Pliage en l'air : poinçon, tôle, matrice en V]]

## Effort de découpage
$$ F = p · e · Rcis $$
- p : périmètre découpé (mm), e : épaisseur (mm), Rcis ≈ **0,8 × Rm**.

## Le pliage
- Ouverture de matrice conseillée : **V ≈ 8 × e**.
- Effort de pliage en l'air (approché) : $$ F ≈ 1,33 · L · e² · Rm / V $$ (L longueur pliée).
- Rayon intérieur mini : environ **1 × e** pour un acier doux, plus pour les alus durs (sinon ça fissure à l'extérieur).
- **Retour élastique** : la tôle s'ouvre un peu après le pliage. On plie donc un peu plus que l'angle voulu.

## La longueur développée
Pour mettre à plat une pièce pliée, on suit la **fibre neutre**, qui n'est ni allongée ni raccourcie. Pour un pli à 90° :
$$ L = a + b + (π/2) · (r + k · e) $$
- a et b : longueurs droites, r : rayon intérieur, k ≈ 0,33 à 0,5 (souvent 0,4).

> Astuce : le sens de laminage compte. Plier **perpendiculairement** au sens de laminage limite les fissures.

> À retenir : ==sur un plan de tôlerie, on cote de préférence les dimensions extérieures et le rayon intérieur==, c'est ce que le plieur mesure.

## Exercices
? Poinçonner un trou Ø20 mm dans une tôle d'acier de 2 mm (Rm = 400 MPa). Effort ?
= p = π × 20 ≈ 62,8 mm ; Rcis = 320 MPa.
= F = 62,8 × 2 × 320 ≈ **40 200 N, soit environ 4 tonnes**.

? Quelle ouverture de matrice pour plier une tôle de 3 mm ?
= V ≈ 8 × 3 = **24 mm** (on prend la matrice standard la plus proche).`
},
{
  id: "bib-fab-fonderie-fa", matiere: "Fabrication", categorie: "Mise en forme",
  titre: "Fonderie et fabrication additive (impression 3D)",
  contenu: `## La fonderie
On coule du métal liquide dans un moule.
| Procédé | Moule | Pour quoi |
|---|---|---|
| Sable | Perdu, en sable | Grosses pièces, petites séries (bâtis, carters) |
| Coquille | Permanent, en acier | Séries moyennes, alu |
| Sous pression | Permanent, injection | Grandes séries, alu et zamak (boîtiers) |
| Cire perdue | Céramique sur modèle en cire | Formes complexes et précises (aubes de turbine, bijoux) |

## Les règles de dessin d'une pièce de fonderie
- **Dépouille** de 1 à 3° pour démouler.
- **Épaisseurs régulières** et congés partout : les zones épaisses refroidissent en dernier et créent des **retassures** (trous).
- **Retrait** au refroidissement : environ 1 à 1,3 % pour l'alu et la fonte, 2 % pour l'acier. Le modèle est agrandi d'autant.
- **Surépaisseur d'usinage** sur les surfaces fonctionnelles.

## La fabrication additive
On construit la pièce couche par couche.
| Procédé | Matière | Points forts |
|---|---|---|
| FDM (fil fondu) | PLA, PETG, ABS, nylon, fibre de carbone | Pas cher, prototypes, outillage |
| SLA / DLP (résine) | Résines photopolymères | Très fin et lisse, moules, petites pièces |
| SLS (poudre frittée) | Polyamide PA12 | Pièces fonctionnelles sans supports |
| LPBF / SLM (poudre métal) | Inox, alu, titane, Inconel | Pièces métal complexes (aéro, médical) |

## Concevoir pour l'impression 3D
- Les surfaces en surplomb à **plus de 45°** de la verticale demandent des **supports**.
- La pièce est ==moins résistante entre les couches== (axe Z) : orienter la pièce pour que l'effort principal soit dans le plan des couches.
- Prévoir des jeux : environ 0,2 à 0,3 mm entre deux pièces qui s'emboîtent en FDM.
- Épaisseur de paroi mini : environ 2 fois le diamètre de buse en FDM.
- Remplissage (infill) : 15 à 20 % pour un prototype, 40 % et plus pour une pièce qui travaille.

> Astuce : les résines SLA se post-traitent : rinçage à l'alcool isopropylique, puis **post-cuisson UV**. Sans elle, la pièce reste molle et collante.

> Attention : les résines non polymérisées sont irritantes. Gants nitrile et local aéré.

## Exercices
? Une pièce en alu doit mesurer 200 mm après refroidissement (retrait 1,3 %). Taille du modèle ?
= 200 × 1,013 ≈ **202,6 mm**.

? Un support imprimé en FDM casse entre deux couches. Que changer en premier ?
= **L'orientation d'impression**, pour que l'effort soit dans le plan des couches. Puis la température d'extrusion et le nombre de périmètres.`
},
{
  id: "bib-fab-metrologie", matiere: "Fabrication", categorie: "Métrologie et contrôle",
  titre: "Métrologie : bien mesurer",
  contenu: `## Les instruments
| Instrument | Résolution courante | Pour quoi |
|---|---|---|
| Réglet | 0,5 mm | Mesures rapides |
| Pied à coulisse | 0,02 mm (vernier) ou 0,01 mm (digital) | Extérieurs, intérieurs, profondeurs |
| Micromètre (Palmer) | 0,01 mm, ou 0,001 mm | Diamètres précis |
| Comparateur | 0,01 mm, ou 0,001 mm | Écarts, faux-ronds, planéités |
| Calibres tampons et bagues | Entre / n'entre pas | Contrôle rapide en série |
| Machine à mesurer tridimensionnelle (MMT) | Quelques microns | Géométrie complète, tolérances GPS |

## Lire un vernier au 1/50
1. Lire les **mm entiers** sur la règle, à gauche du zéro du vernier.
2. Chercher le trait du vernier qui est **aligné** avec un trait de la règle.
3. Ce trait donne les centièmes : chaque graduation vaut **0,02 mm**.

## Les règles d'une bonne mesure
- L'instrument doit être ==au moins 10 fois plus précis que la tolérance== à vérifier (au minimum 4 fois).
- La température de référence est **20 °C**. Une pièce chaude est plus grande.
- **Principe d'Abbe** : mesurer dans l'axe de l'instrument. Le pied à coulisse ne le respecte pas (la mesure est décalée des becs), le micromètre si.
- Nettoyer les touches, vérifier le zéro, mesurer plusieurs fois.

## La dilatation
$$ ΔL = α · L · ΔT $$
- α acier ≈ 11,5 × 10⁻⁶ /K, alu ≈ 23 × 10⁻⁶ /K, laiton ≈ 19 × 10⁻⁶ /K.

> À retenir : pour une cote tolérancée au centième, mesurer une pièce qui sort de la machine encore chaude peut suffire à la déclarer fausse.

## Exercices
? Pièce en alu de 200 mm mesurée à 30 °C. Écart dû à la température ?
= ΔL = 23 × 10⁻⁶ × 200 × 10 = **0,046 mm**, soit presque 5 centièmes.

? Tolérance de ± 0,01 mm. Le pied à coulisse au 1/50 suffit-il ?
= Non : la tolérance fait 0,02 mm, la résolution du pied aussi. Il faut un **micromètre au micron** ou un comparateur.`
},
]);
