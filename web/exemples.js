/* Cours d'exemple, livrés avec l'appli pour pouvoir l'essayer tout de suite.
   Ils sont en lecture seule et peuvent être masqués dans « Mon compte ».
   Format du texte : voir AIDE_FORMAT dans app.js. */
window.SCHEMAS = {
  "courbe-traction": `<svg viewBox="0 0 340 220" xmlns="http://www.w3.org/2000/svg" font-family="Helvetica,Arial" font-size="12">
  <line x1="40" y1="190" x2="320" y2="190" stroke="#2b2420" stroke-width="1.5"/><line x1="40" y1="190" x2="40" y2="14" stroke="#2b2420" stroke-width="1.5"/>
  <path d="M40 190 L95 70 Q110 58 130 62 Q200 40 250 52 Q280 62 300 100" fill="none" stroke="#e8693a" stroke-width="3"/>
  <line x1="95" y1="70" x2="95" y2="190" stroke="#8a7d73" stroke-dasharray="4 4"/><line x1="40" y1="70" x2="95" y2="70" stroke="#8a7d73" stroke-dasharray="4 4"/>
  <line x1="40" y1="48" x2="225" y2="48" stroke="#8a7d73" stroke-dasharray="4 4"/>
  <circle cx="300" cy="100" r="4" fill="#e8693a"/>
  <text x="8" y="74">Re</text><text x="8" y="52">Rm</text><text x="304" y="96">rupture</text>
  <text x="52" y="150" fill="#1f3a5f">élastique</text><text x="150" y="88" fill="#1f3a5f">plastique</text>
  <text x="300" y="208">ε</text><text x="26" y="16">σ</text></svg>`,
  "jeu-ajustement": `<svg viewBox="0 0 340 200" xmlns="http://www.w3.org/2000/svg" font-family="Helvetica,Arial" font-size="12">
  <line x1="20" y1="110" x2="320" y2="110" stroke="#2b2420" stroke-width="1.5"/><text x="232" y="126">ligne zéro (Ø 20)</text>
  <rect x="70" y="47" width="70" height="63" fill="#fde8dc" stroke="#e8693a" stroke-width="2"/><text x="78" y="40">Alésage H7</text>
  <text x="146" y="52">+21 µm</text><text x="146" y="108">0</text>
  <rect x="190" y="131" width="70" height="39" fill="#eef1fd" stroke="#3a4fb0" stroke-width="2"/><text x="198" y="188">Arbre g6</text>
  <text x="266" y="136">−7 µm</text><text x="266" y="170">−20 µm</text>
  <text x="40" y="160" fill="#23704a">jeu toujours positif</text><text x="40" y="176" fill="#23704a">→ ajustement glissant</text></svg>`,
  "engrenage": `<svg viewBox="0 0 330 215" xmlns="http://www.w3.org/2000/svg" font-family="Helvetica,Arial" font-size="12">
  <g><path d="M123.5,90.7 L124.5,94.7 L142.8,95.2 L142.8,104.8 L124.5,105.3 L123.5,109.3 L122.0,113.1 L136.5,124.2 L130.8,132.0 L115.8,121.6 L112.6,124.3 L109.1,126.5 L114.3,143.9 L105.2,146.9 L99.1,129.7 L95.0,130.0 L90.9,129.7 L84.8,146.9 L75.7,143.9 L80.9,126.5 L77.4,124.3 L74.2,121.6 L59.2,132.0 L53.5,124.2 L68.0,113.1 L66.5,109.3 L65.5,105.3 L47.2,104.8 L47.2,95.2 L65.5,94.7 L66.5,90.7 L68.0,86.9 L53.5,75.8 L59.2,68.0 L74.2,78.4 L77.4,75.7 L80.9,73.5 L75.7,56.1 L84.8,53.1 L90.9,70.3 L95.0,70.0 L99.1,70.3 L105.2,53.1 L114.3,56.1 L109.1,73.5 L112.6,75.7 L115.8,78.4 L130.8,68.0 L136.5,75.8 L122.0,86.9Z" fill="#fde8dc" stroke="#e8693a" stroke-width="2"/><circle cx="95" cy="100" r="40" fill="none" stroke="#e8693a" stroke-dasharray="3 3"/><circle cx="95" cy="100" r="6" fill="#2b2420"/><line x1="95" y1="100" x2="95" y2="72" stroke="#2b2420" stroke-width="3"/>
    <animateTransform attributeName="transform" type="rotate" from="0 95 100" to="360 95 100" dur="4s" repeatCount="indefinite"/></g>
  <g><g transform="rotate(9 215 100)"><path d="M284.1,89.0 L284.7,93.9 L302.9,95.6 L302.9,104.4 L284.7,106.1 L284.1,111.0 L283.2,115.7 L300.0,123.0 L297.2,131.4 L279.4,127.4 L277.4,131.8 L275.0,136.0 L288.7,148.1 L283.5,155.2 L267.8,146.0 L264.5,149.5 L261.0,152.8 L270.2,168.5 L263.1,173.7 L251.0,160.0 L246.8,162.4 L242.4,164.4 L246.4,182.2 L238.0,185.0 L230.7,168.2 L226.0,169.1 L221.1,169.7 L219.4,187.9 L210.6,187.9 L208.9,169.7 L204.0,169.1 L199.3,168.2 L192.0,185.0 L183.6,182.2 L187.6,164.4 L183.2,162.4 L179.0,160.0 L166.9,173.7 L159.8,168.5 L169.0,152.8 L165.5,149.5 L162.2,146.0 L146.5,155.2 L141.3,148.1 L155.0,136.0 L152.6,131.8 L150.6,127.4 L132.8,131.4 L130.0,123.0 L146.8,115.7 L145.9,111.0 L145.3,106.1 L127.1,104.4 L127.1,95.6 L145.3,93.9 L145.9,89.0 L146.8,84.3 L130.0,77.0 L132.8,68.6 L150.6,72.6 L152.6,68.2 L155.0,64.0 L141.3,51.9 L146.5,44.8 L162.2,54.0 L165.5,50.5 L169.0,47.2 L159.8,31.5 L166.9,26.3 L179.0,40.0 L183.2,37.6 L187.6,35.6 L183.6,17.8 L192.0,15.0 L199.3,31.8 L204.0,30.9 L208.9,30.3 L210.6,12.1 L219.4,12.1 L221.1,30.3 L226.0,30.9 L230.7,31.8 L238.0,15.0 L246.4,17.8 L242.4,35.6 L246.8,37.6 L251.0,40.0 L263.1,26.3 L270.2,31.5 L261.0,47.2 L264.5,50.5 L267.8,54.0 L283.5,44.8 L288.7,51.9 L275.0,64.0 L277.4,68.2 L279.4,72.6 L297.2,68.6 L300.0,77.0 L283.2,84.3Z" fill="#eef1fd" stroke="#3a4fb0" stroke-width="2"/><circle cx="215" cy="100" r="80" fill="none" stroke="#3a4fb0" stroke-dasharray="3 3"/><circle cx="215" cy="100" r="6" fill="#2b2420"/><line x1="215" y1="100" x2="215" y2="44" stroke="#2b2420" stroke-width="3"/></g>
    <animateTransform attributeName="transform" type="rotate" from="0 215 100" to="-180 215 100" dur="4s" repeatCount="indefinite"/></g>
  <text x="20" y="207" fill="#e8693a">pignon Z1 = 10 (menant)</text><text x="185" y="207" fill="#3a4fb0">roue Z2 = 20 (menée)</text></svg>`
};

window.EXEMPLES = [
{
  id: "ex-rdm-traction", matiere: "Résistance des matériaux", categorie: "Sollicitations simples",
  titre: "Traction et compression",
  contenu: `## L'essentiel
Une poutre est en **traction** quand deux forces opposées tendent à l'allonger, en **compression** quand elles tendent à la raccourcir.

La contrainte normale vaut :
$$ σ = N / S $$
- **σ** : contrainte normale (MPa = N/mm²)
- **N** : effort normal (N)
- **S** : aire de la section droite (mm²)

> À retenir : 1 MPa = 1 N/mm². En travaillant en N et en mm, on obtient directement des MPa.

## Loi de Hooke
Dans le domaine **élastique**, la contrainte est proportionnelle à la déformation :
$$ σ = E · ε   avec   ε = ΔL / L0 $$
- **E** : module d'Young. ==Acier ≈ 210 000 MPa==, aluminium ≈ 70 000 MPa.
- **ε** : allongement relatif, sans unité.

On en tire l'allongement : $$ ΔL = N · L0 / (E · S) $$

[[schema:courbe-traction|Essai de traction : zone élastique jusqu'à Re, puis zone plastique jusqu'à Rm]]

[[simu:traction]]

## Condition de résistance
On vérifie que la contrainte reste sous la **résistance pratique** :
$$ σ ≤ Rpe = Re / s $$
- **Re** : limite d'élasticité du matériau (S235 : 235 MPa)
- **s** : coefficient de sécurité (souvent 1,5 à 3 selon l'application)

> Astuce : si on cherche la section minimale, on écrit S ≥ N / Rpe, puis on arrondit à la dimension commerciale supérieure.

> Attention : en compression, une pièce longue et fine peut **flamber** bien avant d'atteindre Re. Vérifier l'élancement.

## Exercices
? Un tirant en acier S235 de diamètre 12 mm supporte 15 kN. Quelle est la contrainte ?
= S = π × 12² / 4 ≈ 113 mm². σ = 15 000 / 113 ≈ **133 MPa**, inférieur à 235 MPa : ça tient (coefficient de sécurité ≈ 1,77).

? Ce même tirant mesure 2 m. De combien s'allonge-t-il ?
= ΔL = N·L0 / (E·S) = 15 000 × 2 000 / (210 000 × 113) ≈ **1,26 mm**.

? Quelle section minimale pour 40 kN, avec Re = 355 MPa et s = 2 ?
= Rpe = 355 / 2 = 177,5 MPa. S ≥ 40 000 / 177,5 ≈ **225 mm²**, soit un rond de Ø 17 mm minimum (on prendra Ø 18 ou Ø 20).`
},
{
  id: "ex-dessin-ajustements", matiere: "Dessin technique", categorie: "Cotation et tolérances",
  titre: "Tolérances et ajustements ISO",
  contenu: `## Principe
Une cote ne peut jamais être réalisée exactement : on donne une **cote nominale** et un **intervalle de tolérance (IT)**.

- **Lettre majuscule** = alésage (le trou) : H7, G6, F7…
- **Lettre minuscule** = arbre : g6, h6, k6, p6…
- Le **chiffre** donne la qualité : plus il est petit, plus c'est précis (et cher).

> À retenir : ==le système « alésage normal » H est le plus utilisé== car un alésage est plus difficile à usiner qu'un arbre. On choisit H7 pour le trou et on joue sur l'arbre.

## Les trois familles d'ajustements
| Ajustement | Exemple | Usage |
|---|---|---|
| Avec jeu | H7/g6, H8/f7 | pièces qui glissent ou tournent |
| Incertain | H7/k6, H7/j6 | positionnement précis, montage au maillet |
| Serré | H7/p6, H7/s6 | assemblage définitif à la presse |

## Exemple : Ø 20 H7/g6
- Alésage Ø 20 H7 : écart supérieur **+21 µm**, écart inférieur **0**
- Arbre Ø 20 g6 : écart supérieur **−7 µm**, écart inférieur **−20 µm**

[[schema:jeu-ajustement|Position des tolérances par rapport à la ligne zéro]]

$$ Jeu max = ES − ei = 21 − (−20) = 41 µm $$
$$ Jeu min = EI − es = 0 − (−7) = 7 µm $$

> Astuce : pour retenir les formules, « le jeu max, c'est le plus grand trou moins le plus petit arbre ».

> Attention : les écarts dépendent du **diamètre**. Toujours relire la valeur dans le tableau pour la bonne plage (ici 18 à 30 mm).

## Exercices
? Que signifie la désignation Ø 30 H7/p6 ?
= Alésage Ø 30 de qualité 7 en système H, arbre en p6 : c'est un **ajustement serré**, monté à la presse.

? Calcule le jeu max et le jeu min de Ø 20 H7/g6.
= Jeu max = 41 µm, jeu min = 7 µm. Le jeu est toujours positif : **ajustement avec jeu**.`
},
{
  id: "ex-mat-aciers", matiere: "Matériaux", categorie: "Métaux ferreux",
  titre: "Désignation des aciers",
  contenu: `## Aciers d'usage général (selon l'emploi)
Lettre **S** (construction) ou **E** (mécanique) suivie de la **limite d'élasticité minimale** en MPa.
- **S235** : Re = 235 MPa, le plus courant en charpente
- **S355** : Re = 355 MPa
- **E295**, **E335** : arbres, axes peu sollicités

## Aciers non alliés (selon la composition)
Lettre **C** suivie de **100 × le % de carbone**.
- **C45** : 0,45 % de carbone, acier de mécanique classique (arbres, axes)
- **C35**, **C60**…

## Aciers faiblement alliés
==Aucun élément d'alliage ne dépasse 5 %==. On écrit : 100 × %C, puis les symboles des éléments, puis leurs teneurs **multipliées par un facteur**.

| Facteur | Éléments |
|---|---|
| 4 | Cr, Co, Mn, Ni, Si, W |
| 10 | Al, Be, Cu, Mo, Nb, Pb, Ta, Ti, V, Zr |
| 100 | Ce, N, P, S |
| 1000 | B |

Exemple **42CrMo4** : 0,42 % de carbone, 4 / 4 = **1 % de chrome**, molybdène présent en faible quantité.

## Aciers fortement alliés
Lettre **X**, puis 100 × %C, puis les éléments et leurs **teneurs réelles** en %.
- **X5CrNi18-10** : inox austénitique (type 304), 0,05 % C, 18 % Cr, 10 % Ni.

> Astuce : « X » = au moins un élément au-dessus de 5 %, donc on lit les pourcentages directement, sans facteur.

## Traitements thermiques
- **Trempe** : chauffage puis refroidissement rapide, l'acier devient dur mais fragile.
- **Revenu** : réchauffage modéré après trempe, on gagne en ténacité.
- **Recuit** : refroidissement lent, l'acier redevient doux et usinable.

> Attention : un acier ne prend bien la trempe que s'il contient assez de carbone (au-delà d'environ 0,3 %).

## Exercices
? Que signifie 25CrMo4 ?
= Acier faiblement allié : 0,25 % de carbone, 1 % de chrome (4 / 4), un peu de molybdène.

? Quelle différence entre S235 et C45 ?
= S235 est désigné par sa **résistance** (Re = 235 MPa), C45 par sa **composition** (0,45 % de carbone).`
},
{
  id: "ex-fab-tournage", matiere: "Fabrication", categorie: "Usinage",
  titre: "Conditions de coupe en tournage",
  contenu: `## Vitesse de rotation
On choisit la **vitesse de coupe Vc** (m/min) selon le couple matière à usiner / outil, puis on calcule la fréquence de rotation :
$$ N = 1000 · Vc / (π · D) $$
- **N** : fréquence de rotation (tr/min)
- **Vc** : vitesse de coupe (m/min)
- **D** : diamètre usiné (mm)

> À retenir : ==le 1000 sert à passer des mètres aux millimètres==.

## Ordres de grandeur de Vc
| Matière | Outil ARS | Outil carbure |
|---|---|---|
| Acier doux (S235) | 25 à 35 | 150 à 250 |
| Acier C45 | 20 à 25 | 120 à 200 |
| Inox | 10 à 20 | 80 à 150 |
| Aluminium | 60 à 100 | 300 à 600 |

> Attention : ce sont des repères. Toujours se fier aux valeurs du fabricant d'outils.

## Avance et vitesse d'avance
- **f** : avance par tour (mm/tr), petite en finition (0,05 à 0,15), plus grande en ébauche (0,2 à 0,5).
$$ Vf = f · N $$ (en mm/min)

> Astuce : en finition, on **augmente Vc** et on **diminue f** pour un meilleur état de surface. En ébauche, c'est l'inverse.

## Exercices
? On tourne un arbre en C45 de Ø 50 avec un outil carbure, Vc = 160 m/min. Quelle vitesse de broche ?
= N = 1000 × 160 / (π × 50) ≈ **1 019 tr/min**. On affiche la valeur la plus proche disponible sur le tour.

? Avec f = 0,25 mm/tr, quelle vitesse d'avance ?
= Vf = 0,25 × 1 019 ≈ **255 mm/min**.`
},
{
  id: "ex-cm-engrenages", matiere: "Construction mécanique", categorie: "Transmission de puissance",
  titre: "Engrenages droits",
  contenu: `## Caractéristiques
Deux roues ne peuvent engrener que si elles ont le **même module m**.
$$ d = m · Z $$
- **d** : diamètre primitif (mm)
- **m** : module (mm), valeurs normalisées : 1 ; 1,25 ; 1,5 ; 2 ; 2,5 ; 3 ; 4 ; 5…
- **Z** : nombre de dents

$$ Entraxe a = m · (Z1 + Z2) / 2 $$

[[schema:engrenage|Les cercles primitifs (pointillés) roulent sans glisser : la roue de 20 dents fait un demi-tour quand le pignon de 10 dents en fait un]]

## Rapport de transmission
$$ i = N2 / N1 = Z1 / Z2 = d1 / d2 $$
- La roue **menante** (1) entraîne la roue **menée** (2).
- Si Z2 > Z1, la sortie tourne **moins vite** mais avec **plus de couple** : c'est un réducteur.

> À retenir : ==la vitesse et le couple varient en sens inverse==. Si on divise la vitesse par 3, on multiplie le couple par 3 (aux pertes près).

[[simu:engrenages]]

## Puissance et couple
$$ P = C · ω   avec   ω = 2π · N / 60 $$
- **P** : puissance (W), **C** : couple (N·m), **ω** : vitesse angulaire (rad/s), **N** : tr/min

> Astuce : avec un rendement η, la puissance de sortie vaut P2 = η · P1. Un engrenage droit a un bon rendement, de l'ordre de 0,97 à 0,99.

## Exercices
? Pignon Z1 = 20, roue Z2 = 60, module 2. Calcule les diamètres et l'entraxe.
= d1 = 2 × 20 = **40 mm**, d2 = 2 × 60 = **120 mm**, a = 2 × (20 + 60) / 2 = **80 mm**.

? Le pignon tourne à 1 500 tr/min avec un couple de 10 N·m. Vitesse et couple de sortie (sans pertes) ?
= i = 20 / 60 = 1/3. N2 = **500 tr/min**. C2 = 10 × 3 = **30 N·m**. Vérification : P = 10 × 2π × 1500 / 60 ≈ 1 571 W des deux côtés.`
},
{
  id: "ex-cm-vis", matiere: "Construction mécanique", categorie: "Assemblages",
  titre: "Assemblages vissés",
  contenu: `## Classes de qualité des vis
La classe s'écrit **X.Y** :
- **X × 100** = résistance à la rupture Rm (MPa)
- **X × Y × 10** = limite d'élasticité Re (MPa)

Exemple **8.8** : Rm = 800 MPa, Re = 8 × 8 × 10 = **640 MPa**.

| Classe | Rm (MPa) | Re (MPa) | Usage |
|---|---|---|---|
| 4.6 | 400 | 240 | peu sollicité |
| 8.8 | 800 | 640 | mécanique courante |
| 10.9 | 1 000 | 900 | fortement sollicité |
| 12.9 | 1 200 | 1 080 | très haute résistance |

> À retenir : ==la classe est frappée sur la tête de la vis==. Un écrou doit être de classe au moins égale (écrou classe 8 pour vis 8.8).

## Le serrage
Le serrage crée une **précharge** qui plaque les pièces. C'est le frottement entre les pièces qui transmet l'effort, pas la tige de la vis.

> Astuce : utilise une clé dynamométrique et le couple donné par le tableau du fabricant (il dépend du diamètre, de la classe et de la lubrification).

> Attention : une vis trop serrée travaille au-delà de Re et peut casser ou se détendre. Une vis pas assez serrée se desserre aux vibrations.

## Freinage des vis
- Rondelle élastique ou à dents
- Écrou autobloquant (Nylstop)
- Frein filet (colle anaérobie)
- Contre-écrou

## Exercices
? Que valent Rm et Re pour une vis 10.9 ?
= Rm = 10 × 100 = **1 000 MPa**, Re = 10 × 9 × 10 = **900 MPa**.

? Pourquoi dit-on que dans un assemblage bien serré, la vis ne travaille pas au cisaillement ?
= Parce que l'effort est transmis par **adhérence** entre les pièces, grâce à la précharge. La vis travaille surtout en traction.`
}
];
