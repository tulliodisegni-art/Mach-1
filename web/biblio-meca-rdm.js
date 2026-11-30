/* Bibliothèque Mach 1 : mécanique générale et résistance des matériaux. */
window.SCHEMAS = Object.assign(window.SCHEMAS || {}, {
  "poutre-flexion": `<svg viewBox="0 0 340 210" xmlns="http://www.w3.org/2000/svg" font-family="Helvetica,Arial" font-size="12">
  <rect x="30" y="40" width="280" height="12" fill="#fde8dc" stroke="#e8693a" stroke-width="2"/>
  <path d="M30 52 l-10 18 h20 z" fill="none" stroke="#2b2420" stroke-width="2"/><path d="M310 52 l-10 18 h20 z" fill="none" stroke="#2b2420" stroke-width="2"/>
  <line x1="170" y1="6" x2="170" y2="38" stroke="#d6455d" stroke-width="3"/><path d="M164 30 l6 10 l6 -10 z" fill="#d6455d"/><text x="178" y="20" fill="#d6455d">F</text>
  <text x="22" y="88">A</text><text x="312" y="88">B</text><text x="160" y="88">L/2</text>
  <text x="8" y="118" font-weight="700">T</text><path d="M30 105 H170 V135 H310" fill="none" stroke="#3a4fb0" stroke-width="2.5"/><line x1="30" y1="120" x2="310" y2="120" stroke="#8a7d73" stroke-dasharray="3 3"/>
  <text x="40" y="100" fill="#3a4fb0">+F/2</text><text x="262" y="150" fill="#3a4fb0">−F/2</text>
  <text x="8" y="182" font-weight="700">Mf</text><path d="M30 165 L170 200 L310 165" fill="none" stroke="#2f8f6b" stroke-width="2.5"/><line x1="30" y1="165" x2="310" y2="165" stroke="#8a7d73" stroke-dasharray="3 3"/>
  <text x="180" y="205" fill="#2f8f6b">Mf max = F·L/4</text></svg>`,
  "flambement": `<svg viewBox="0 0 340 170" xmlns="http://www.w3.org/2000/svg" font-family="Helvetica,Arial" font-size="11">
  <g stroke="#2b2420" stroke-width="2" fill="none">
  <line x1="20" y1="20" x2="70" y2="20"/><line x1="20" y1="150" x2="70" y2="150"/><path d="M45 20 Q70 85 45 150" stroke="#e8693a" stroke-width="3"/>
  <line x1="100" y1="150" x2="150" y2="150"/><path d="M125 150 Q140 90 125 20" stroke="#e8693a" stroke-width="3"/>
  <line x1="180" y1="20" x2="230" y2="20"/><line x1="180" y1="150" x2="230" y2="150"/><path d="M205 20 Q225 60 205 85 Q185 110 205 150" stroke="#e8693a" stroke-width="3"/>
  <line x1="260" y1="20" x2="310" y2="20"/><line x1="260" y1="150" x2="310" y2="150"/><path d="M285 20 Q300 85 285 150" stroke="#e8693a" stroke-width="3"/></g>
  <text x="14" y="166">articulé-articulé</text><text x="98" y="166">encastré-libre</text><text x="178" y="166">encastré-encastré</text><text x="258" y="166">encastré-articulé</text>
  <text x="30" y="12" fill="#3a4fb0">Lf = L</text><text x="110" y="12" fill="#3a4fb0">Lf = 2L</text><text x="186" y="12" fill="#3a4fb0">Lf = 0,5L</text><text x="264" y="12" fill="#3a4fb0">Lf ≈ 0,7L</text></svg>`
});

window.EXEMPLES = (window.EXEMPLES || []).concat([
{
  id: "bib-mg-statique", matiere: "Mécanique générale", categorie: "Statique",
  titre: "Statique : le principe fondamental (PFS)",
  contenu: `## Le principe
Un solide (ou un ensemble) **à l'équilibre** a une somme des forces nulle **et** une somme des moments nulle, en n'importe quel point :
$$ Σ F = 0   et   Σ M(A) = 0 $$

## La méthode en 5 étapes
1. **Isoler** le solide : on l'entoure par la pensée et on ne regarde que lui.
2. **Faire le bilan** des actions extérieures : poids, efforts connus, et une inconnue par liaison.
3. **Choisir** le point où calculer les moments : celui où passent le plus d'inconnues (elles disparaissent du calcul).
4. **Écrire** les équations : en plan, 3 équations (Σ Fx = 0, Σ Fy = 0, Σ M = 0).
5. **Résoudre** et **vérifier** les signes et les ordres de grandeur.

> À retenir : ==en plan, on a 3 équations, donc au maximum 3 inconnues==. Au-delà, le système est hyperstatique : il faut la RDM.

## Le moment d'une force
$$ M = F · d $$
- **d** : bras de levier, distance **perpendiculaire** entre le point et la ligne d'action de la force.
- Signe : positif dans le sens trigonométrique (inverse des aiguilles d'une montre), par convention.

> Astuce : une force dont la ligne d'action passe par le point de calcul a un moment **nul**. C'est pour ça qu'on choisit ce point malin.

[[simu:levier]]

## Cas utiles
- **Solide soumis à 2 forces** : elles sont égales, opposées et sur la **même droite** (bielle, tirant).
- **Solide soumis à 3 forces non parallèles** : elles sont **concourantes** en un point, et leur triangle des forces est fermé (méthode graphique).

## Le frottement (loi de Coulomb)
À la limite du glissement : $$ T = f · N $$
- **N** : effort normal, **T** : effort tangentiel, **f** : coefficient de frottement (acier/acier sec ≈ 0,15 à 0,2 ; caoutchouc/route sèche ≈ 0,7 à 1).
- L'angle de frottement φ vérifie tan φ = f : la réaction reste dans le **cône de frottement**.

## Exercices
? Une poutre de 4 m sur deux appuis A et B porte 1 000 N à 1 m de A. Calcule les réactions.
= Moments en A : RB × 4 − 1000 × 1 = 0 donc **RB = 250 N**. Forces : RA + RB = 1000 donc **RA = 750 N**.

? Pourquoi une bielle articulée à ses deux bouts ne transmet-elle qu'un effort dans son axe ?
= Elle est soumise à **2 forces** seulement (aux articulations) : elles sont forcément sur la **droite** qui relie les deux articulations.

? Une caisse de 500 N repose sur un sol avec f = 0,3. Quel effort horizontal pour la faire glisser ?
= T = f · N = 0,3 × 500 = **150 N**.`
},
{
  id: "bib-mg-cinematique", matiere: "Mécanique générale", categorie: "Cinématique",
  titre: "Cinématique : vitesses et mouvements",
  contenu: `## Mouvement de translation
Tous les points ont la **même vitesse** au même instant.
- Mouvement uniforme : $$ x = v · t $$
- Mouvement uniformément accéléré : $$ v = a · t + v0   et   x = ½ · a · t² + v0 · t $$
- Sans le temps : $$ v² − v0² = 2 · a · x $$

## Mouvement de rotation
- Vitesse angulaire : $$ ω = 2π · N / 60 $$ (ω en rad/s, N en tr/min)
- Vitesse d'un point à la distance R de l'axe : $$ v = R · ω $$
- Rotation uniformément accélérée : ω = α · t + ω0, avec α l'accélération angulaire (rad/s²).

> À retenir : ==1 tr/min ≈ 0,105 rad/s==. Pour passer vite : diviser par 10, c'est presque juste (1 500 tr/min ≈ 157 rad/s).

## Composition des vitesses
La vitesse d'un point par rapport au bâti = vitesse par rapport à la pièce intermédiaire + vitesse de cette pièce par rapport au bâti :
$$ V(M, 2/0) = V(M, 2/1) + V(M, 1/0) $$

## Le centre instantané de rotation (CIR)
À un instant donné, un solide en mouvement plan **tourne** autour d'un point I (le CIR). Les vitesses de ses points sont **perpendiculaires** à la droite qui les relie à I, et **proportionnelles** à leur distance à I.

> Astuce : pour trouver le CIR, trace les perpendiculaires aux vitesses connues de deux points : elles se coupent en I. Très utile pour une bielle de système bielle-manivelle.

## Roulement sans glissement
Au point de contact entre une roue et le sol (ou deux roues d'engrenage), la vitesse relative est **nulle**. Une roue de rayon R qui avance à v tourne à ω = v / R.

## Le système bielle-manivelle
La manivelle tourne à vitesse constante, la bielle transforme cette rotation en va-et-vient du piston (moteur, compresseur, pompe). La course vaut **2 fois le rayon** de la manivelle, et la vitesse du piston n'est pas constante : elle est nulle aux points morts et maximale vers le milieu.
$$ course = 2 · r $$
[[simu:bielle]]

## Exercices
? Une meule de Ø 200 mm tourne à 3 000 tr/min. Vitesse à la périphérie ?
= ω = 2π × 3000 / 60 ≈ 314 rad/s ; v = 0,1 × 314 ≈ **31,4 m/s**.

? Une voiture passe de 0 à 100 km/h en 10 s. Accélération moyenne ?
= 100 km/h = 27,8 m/s ; a = 27,8 / 10 ≈ **2,8 m/s²**.

? Quelle distance parcourt-elle pendant ces 10 s ?
= x = ½ × 2,8 × 10² ≈ **139 m**.`
},
{
  id: "bib-mg-dynamique", matiere: "Mécanique générale", categorie: "Dynamique",
  titre: "Dynamique : principe fondamental et inertie",
  contenu: `## Le principe fondamental de la dynamique (PFD)
En translation : $$ Σ F = m · a $$
En rotation autour d'un axe fixe : $$ Σ M = J · α $$
- **m** : masse (kg), **a** : accélération (m/s²)
- **J** : moment d'inertie autour de l'axe (kg·m²), **α** : accélération angulaire (rad/s²)

> À retenir : ==J est à la rotation ce que la masse est à la translation==. Plus J est grand, plus il faut de couple pour lancer ou freiner.

## Moments d'inertie courants
| Solide | J autour de l'axe |
|---|---|
| Cylindre plein (disque, volant) | ½ · m · R² |
| Cylindre creux mince (couronne) | m · R² |
| Tube épais | ½ · m · (R² + r²) |
| Barre autour de son milieu | m · L² / 12 |
| Barre autour d'un bout | m · L² / 3 |

**Théorème de Huygens** : autour d'un axe parallèle décalé de d : $$ J = JG + m · d² $$

## Inertie ramenée à travers un réducteur
Une inertie J2 sur l'arbre de sortie (rapport k = ω2 / ω1) « pèse » sur le moteur comme :
$$ Jéq = J2 · k² $$

> Astuce : un réducteur divise l'inertie vue par le moteur par le **carré** du rapport. C'est pour ça qu'un petit moteur rapide peut lancer une grosse charge lente.

## Force centrifuge
Une masse qui tourne exige une force vers le centre : $$ F = m · R · ω² $$
C'est elle qui fait vibrer un rotor **déséquilibré** (balourd) : elle croît avec le **carré** de la vitesse.

## Exercices
? Un volant plein de 20 kg et de rayon 0,2 m doit atteindre 300 rad/s en 5 s. Quel couple ?
= J = ½ × 20 × 0,2² = 0,4 kg·m² ; α = 300 / 5 = 60 rad/s² ; C = J · α = **24 N·m**.

? Un balourd de 10 g à 0,1 m du centre tourne à 3 000 tr/min. Force tournante ?
= ω ≈ 314 rad/s ; F = 0,01 × 0,1 × 314² ≈ **99 N** : 10 g suffisent à faire vibrer une machine.`
},
{
  id: "bib-mg-energie", matiere: "Mécanique générale", categorie: "Énergétique",
  titre: "Travail, énergie, puissance et rendement",
  contenu: `## Travail et puissance
- Travail d'une force constante sur un déplacement : $$ W = F · d · cos θ $$ (en joules)
- Puissance en translation : $$ P = F · v $$
- Puissance en rotation : $$ P = C · ω $$ (W, N·m, rad/s)

> Astuce : en atelier, avec N en tr/min : P (kW) ≈ C (N·m) × N / 9 550.

## Énergies
- Cinétique de translation : $$ Ec = ½ · m · v² $$
- Cinétique de rotation : $$ Ec = ½ · J · ω² $$
- Potentielle de pesanteur : $$ Ep = m · g · h $$ (g ≈ 9,81 m/s²)
- Ressort : $$ E = ½ · k · x² $$

## Théorème de l'énergie cinétique
La variation d'énergie cinétique entre deux instants = la somme des travaux des forces (moteurs moins résistants). Très pratique pour calculer une distance de freinage sans passer par les accélérations.

## Rendement
$$ η = Psortie / Pentrée $$
Pour plusieurs éléments en série, les rendements se **multiplient** : η = η1 × η2 × η3.

| Élément | Rendement typique |
|---|---|
| Engrenage droit | 0,97 à 0,99 |
| Roue et vis sans fin | 0,4 à 0,9 (selon l'angle) |
| Courroie | 0,95 à 0,98 |
| Chaîne | 0,97 à 0,98 |
| Vis-écrou trapézoïdale | 0,3 à 0,5 |
| Vis à billes | 0,9 et plus |
| Moteur électrique | 0,85 à 0,96 |

> Attention : ==un système vis sans fin peu efficace (η < 0,5) est souvent irréversible==. C'est voulu sur un levage : la charge ne fait pas tourner le moteur à l'envers.

## Exercices
? Un moteur fournit 30 N·m à 1 450 tr/min. Puissance ?
= P ≈ 30 × 1450 / 9550 ≈ **4,6 kW**.

? Moteur (η = 0,9) puis réducteur (0,95) puis chaîne (0,97). Rendement global ?
= 0,9 × 0,95 × 0,97 ≈ **0,83**.

? Une voiture de 1 200 kg roule à 20 m/s. Énergie à dissiper pour s'arrêter ?
= Ec = ½ × 1200 × 20² = **240 000 J** (240 kJ), transformés en chaleur dans les freins.`
},
{
  id: "bib-rdm-sections", matiere: "Résistance des matériaux", categorie: "Bases",
  titre: "Caractéristiques des sections et torseur de cohésion",
  contenu: `## Les hypothèses de la RDM
Matériau **homogène** et **isotrope**, petites déformations, domaine **élastique**, et le principe de Saint-Venant : loin des points d'application des efforts, seule compte leur résultante.

## Le torseur de cohésion
On coupe la poutre par la pensée : la partie gauche exerce sur la droite des efforts intérieurs qui se résument à 6 composantes :
| Composante | Nom | Sollicitation |
|---|---|---|
| N | effort normal | traction ou compression |
| Ty, Tz | efforts tranchants | cisaillement |
| Mt | moment de torsion | torsion |
| Mfy, Mfz | moments fléchissants | flexion |

> À retenir : ==on calcule les efforts intérieurs en isolant le tronçon de gauche (ou de droite)== et en appliquant le PFS. On trace ensuite leurs diagrammes le long de la poutre.

## Moment quadratique I
Mesure la résistance d'une section à la **flexion** (en mm⁴).
| Section | I (autour de l'axe horizontal) | Module I/v |
|---|---|---|
| Rectangle b × h | b·h³ / 12 | b·h² / 6 |
| Rond plein Ø d | π·d⁴ / 64 | π·d³ / 32 |
| Tube Ø D, d | π·(D⁴ − d⁴) / 64 | π·(D⁴ − d⁴) / (32·D) |

## Moment quadratique polaire I0
Pour la **torsion** des arbres ronds : $$ I0 = π · d⁴ / 32 $$ (le double de I).

> Astuce : le **h³** du rectangle explique tout : une planche posée sur la tranche est beaucoup plus rigide qu'à plat. Doubler la hauteur rend la poutre **8 fois** plus rigide.

## Exercices
? Compare I d'un plat 10 × 40 mm posé à plat et sur la tranche.
= À plat : 40 × 10³ / 12 ≈ 3 333 mm⁴. Sur la tranche : 10 × 40³ / 12 ≈ 53 333 mm⁴, soit **16 fois plus**.

? Quel est I0 d'un arbre plein de Ø 20 mm ?
= I0 = π × 20⁴ / 32 ≈ **15 708 mm⁴**.`
},
{
  id: "bib-rdm-cisaillement", matiere: "Résistance des matériaux", categorie: "Sollicitations simples",
  titre: "Cisaillement",
  contenu: `## Définition
Deux forces opposées, très proches, perpendiculaires à la pièce : elles tendent à la **trancher**. Cas typiques : goupilles, axes d'articulation, rivets, clavettes, poinçonnage.

$$ τ = T / S $$
- **τ** : contrainte de cisaillement (MPa)
- **T** : effort tranchant (N)
- **S** : section cisaillée (mm²)

## Condition de résistance
$$ τ ≤ Rpg = Reg / s $$
Pour les aciers, on prend souvent ==Reg ≈ 0,5 × Re== (critère de Tresca) ou 0,58 × Re (Von Mises).

## Cisaillement simple ou double
- **Simple** : une seule section coupée (un rivet entre deux tôles).
- **Double** : deux sections coupées (un axe dans une chape) : chaque section ne prend que **T/2**.

> Astuce : une chape (cisaillement double) permet un axe **plus petit** pour le même effort. C'est pourquoi on en voit sur tous les vérins.

## Poinçonnage
Pour découper un trou de diamètre d dans une tôle d'épaisseur e, il faut dépasser la résistance au cisaillement Rg (≈ 0,8 × Rm) sur la surface latérale :
$$ F = π · d · e · Rg $$

## Exercices
? Un axe Ø 10 mm en double cisaillement porte 12 kN. Contrainte ?
= S = π × 10² / 4 ≈ 78,5 mm² ; chaque section porte 6 000 N ; τ = 6000 / 78,5 ≈ **76 MPa**.

? Effort pour poinçonner un trou Ø 20 dans une tôle de 3 mm (Rm = 400 MPa) ?
= Rg ≈ 320 MPa ; F = π × 20 × 3 × 320 ≈ **60 300 N**, soit environ 6 tonnes.`
},
{
  id: "bib-rdm-torsion", matiere: "Résistance des matériaux", categorie: "Sollicitations simples",
  titre: "Torsion des arbres",
  contenu: `## Contrainte
Un arbre qui transmet un couple Mt subit une contrainte de cisaillement **maximale à la périphérie** et nulle au centre :
$$ τmax = Mt · R / I0 = 16 · Mt / (π · d³) $$

## Déformation : angle de torsion
$$ θ = Mt · L / (G · I0) $$ (en radians)
- **G** : module de cisaillement. Acier : ==G ≈ 80 000 MPa== ; aluminium ≈ 26 000 MPa.
- Relation : G = E / (2 · (1 + ν)), avec ν ≈ 0,3 pour les métaux.

> À retenir : la matière au centre d'un arbre travaille très peu. Un **tube** transmet presque le même couple qu'un arbre plein, pour bien moins de masse (arbres de transmission de voiture, d'hélicoptère).

## Dimensionner un arbre
1. Calculer le couple : Mt = P / ω.
2. Choisir τ admissible (Rpg).
3. En déduire : $$ d ≥ ∛( 16 · Mt / (π · Rpg) ) $$
4. Vérifier aussi la **rigidité** : souvent θ ≤ 0,25° par mètre pour un arbre de machine.

> Attention : les rainures de clavette et les épaulements concentrent les contraintes. On prend un coefficient de sécurité plus large, ou un coefficient de concentration Kt.

## Exercices
? Arbre plein Ø 30 mm, Mt = 200 N·m. Contrainte maximale ?
= τ = 16 × 200 000 / (π × 30³) ≈ **37,7 MPa** (Mt en N·mm).

? Un moteur de 7,5 kW à 1 450 tr/min. Ø minimal avec Rpg = 50 MPa ?
= ω ≈ 151,8 rad/s ; Mt ≈ 49,4 N·m = 49 400 N·mm ; d ≥ ∛(16 × 49400 / (π × 50)) ≈ **17,1 mm**, on prendra Ø 20.`
},
{
  id: "bib-rdm-flexion", matiere: "Résistance des matériaux", categorie: "Sollicitations simples",
  titre: "Flexion simple",
  contenu: `## Contrainte normale de flexion
La poutre fléchit : une face est **tendue**, l'autre **comprimée**, la fibre neutre au milieu ne travaille pas.
$$ σmax = Mfmax · v / I = Mfmax / (I/v) $$
- **Mf** : moment fléchissant (N·mm), **v** : distance de la fibre la plus éloignée (mm), **I/v** : module de flexion (mm³).

## Les diagrammes
On trace l'effort tranchant **T** et le moment fléchissant **Mf** le long de la poutre. Mf est **maximal là où T s'annule**.

[[schema:poutre-flexion|Poutre sur deux appuis chargée au milieu : effort tranchant et moment fléchissant]]

[[simu:poutre]]

### Au tableau : un camion sur un pont
Un pont de 20 m posé sur deux appuis. Un camion s'arrête avec l'essieu avant (60 kN) à 8 m et l'essieu arrière (140 kN) à 12 m. Touche « Explique-moi pas à pas ».
[[tableau {"type":"poutre","titre":"Camion sur un pont de 20 m","L":20,"unite_L":"m","unite_F":"kN","appuis":"simples","charges":[{"x":8,"F":60,"nom":"avant"},{"x":12,"F":140,"nom":"arrière"}]}]]

## Cas classiques à connaître
| Cas | Mf max | Flèche max |
|---|---|---|
| Appuis simples, F au milieu | F·L / 4 | F·L³ / (48·E·I) |
| Appuis simples, charge répartie p | p·L² / 8 | 5·p·L⁴ / (384·E·I) |
| Encastrée, F au bout (console) | F·L | F·L³ / (3·E·I) |
| Encastrée, charge répartie p | p·L² / 2 | p·L⁴ / (8·E·I) |

> À retenir : ==la flèche dépend de L³ (ou L⁴)==. Doubler la portée multiplie la flèche par 8 (ou 16) : c'est souvent la rigidité, pas la résistance, qui dimensionne.

> Astuce : pour une même masse de matière, un profilé en **I** (IPE, HEA) met la matière loin de la fibre neutre : I est bien plus grand qu'avec un rectangle plein.

## Les profilés
Les catalogues (IPE, HEA, UPN, tubes) donnent directement **I** et **I/v** (souvent notés Iy et Wel,y). Il suffit de vérifier Mf / Wel ≤ Rpe.

## Exercices
? Poutre IPE 200 (Wel = 194 000 mm³) sur 4 m, charge centrée de 20 kN. Contrainte ?
= Mf = 20 000 × 4 000 / 4 = 2 × 10⁷ N·mm ; σ = 2 × 10⁷ / 194 000 ≈ **103 MPa**.

? Flèche de cette poutre (I = 19,4 × 10⁶ mm⁴, E = 210 000 MPa) ?
= f = 20 000 × 4000³ / (48 × 210 000 × 19,4 × 10⁶) ≈ **6,5 mm**, soit L/615.

? Une étagère encastrée de 0,5 m porte 200 N au bout. Mf maximal ?
= Mf = F · L = 200 × 0,5 = **100 N·m**, au ras du mur.`
},
{
  id: "bib-rdm-flambement", matiere: "Résistance des matériaux", categorie: "Sollicitations simples",
  titre: "Flambement",
  contenu: `## Le phénomène
Une pièce **longue et fine en compression** se dérobe brusquement sur le côté, bien avant d'atteindre Re. C'est une instabilité : tiges de vérins, colonnes, bielles, poteaux.

## Charge critique d'Euler
$$ Fc = π² · E · I / Lf² $$
- **I** : moment quadratique **le plus faible** de la section (elle flambe du côté le plus souple).
- **Lf** : longueur de flambement, qui dépend des fixations aux extrémités.

[[schema:flambement|Longueur de flambement selon les conditions aux extrémités]]

[[simu:flambement]]

## Élancement
$$ λ = Lf / ρ   avec   ρ = √(I / S) $$
- λ petit (< 20 environ pour l'acier) : pas de flambement, on calcule en compression simple.
- λ grand (> 100 environ) : Euler s'applique directement.
- Entre les deux : on utilise des formules pratiques (Rankine, Eurocode 3) qui combinent les deux effets.

> À retenir : ==Lf est au carré dans la formule==. Une tige de vérin encastrée-libre (Lf = 2L) supporte **4 fois moins** que la même articulée aux deux bouts.

> Attention : Euler suppose une pièce parfaitement droite et centrée. On applique un coefficient de sécurité **d'au moins 3** pour couvrir les défauts réels.

## Exercices
? Tige pleine Ø 20 mm, 1 m, articulée aux deux bouts, acier. Charge critique ?
= I = π × 20⁴ / 64 ≈ 7 854 mm⁴ ; Fc = π² × 210 000 × 7 854 / 1000² ≈ **16 300 N**.

? Même tige encastrée en bas et libre en haut ?
= Lf = 2 m : Fc est divisée par 4, soit **≈ 4 070 N**.`
},
{
  id: "bib-rdm-combinees", matiere: "Résistance des matériaux", categorie: "Sollicitations composées",
  titre: "Sollicitations composées et critères de résistance",
  contenu: `## Quand plusieurs efforts se cumulent
- **Flexion + traction** : les contraintes normales s'**additionnent** : σ = N/S + Mf/(I/v).
- **Flexion + torsion** (cas des arbres) : on combine une contrainte normale σ et une contrainte de cisaillement τ avec un **critère**.

## Les critères
- **Von Mises** (le plus utilisé pour les métaux ductiles) : $$ σéq = √(σ² + 3·τ²) ≤ Rpe $$
- **Tresca** (plus prudent) : $$ σéq = √(σ² + 4·τ²) ≤ Rpe $$

## Le cas de l'arbre en flexion-torsion
Pour un arbre rond plein, on calcule un moment idéal puis on dimensionne comme en flexion :
$$ Mi = √(Mf² + 0,75 · Mt²) $$ (Von Mises)
$$ d ≥ ∛( 32 · Mi / (π · Rpe) ) $$

> À retenir : ==dans un logiciel de calcul (éléments finis), la couleur affichée est en général la contrainte de Von Mises==. On la compare à Re divisé par le coefficient de sécurité.

## Concentrations de contraintes
Gorges, trous, épaulements, filetages : la contrainte réelle locale vaut **Kt** fois la contrainte nominale (Kt de 1,5 à 3, voire plus pour une entaille vive).

> Astuce : un **rayon** de raccordement généreux, un trou de décharge, ou un bon état de surface font chuter Kt. C'est souvent plus efficace que d'épaissir la pièce, surtout en fatigue.

## Exercices
? Un point d'un arbre subit σ = 80 MPa et τ = 40 MPa. Contrainte équivalente de Von Mises ?
= σéq = √(80² + 3 × 40²) = √(6400 + 4800) ≈ **106 MPa**.

? Mf = 150 N·m et Mt = 200 N·m sur un arbre. Moment idéal ?
= Mi = √(150² + 0,75 × 200²) = √(22 500 + 30 000) ≈ **229 N·m**.`
}
]);
