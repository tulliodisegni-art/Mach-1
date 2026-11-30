/* Bibliothèque Mach 1 : thermodynamique, transferts thermiques, mécanique des fluides, hydraulique et pneumatique. */
window.SCHEMAS = Object.assign(window.SCHEMAS || {}, {
  "bernoulli": `<svg viewBox="0 0 340 150" xmlns="http://www.w3.org/2000/svg" font-family="Helvetica,Arial" font-size="12">
  <path d="M20 40 H130 L190 62 H320 M20 120 H130 L190 98 H320" fill="none" stroke="#2b2420" stroke-width="2.5"/>
  <path d="M30 80 h50" stroke="#3a4fb0" stroke-width="2"/><path d="M74 75 l8 5 l-8 5" fill="#3a4fb0"/>
  <path d="M220 80 h80" stroke="#3a4fb0" stroke-width="2"/><path d="M294 75 l8 5 l-8 5" fill="#3a4fb0"/>
  <text x="40" y="70" fill="#3a4fb0">v1 faible</text><text x="230" y="74" fill="#3a4fb0">v2 forte</text>
  <text x="40" y="140" fill="#e8693a">p1 élevée</text><text x="230" y="140" fill="#e8693a">p2 plus faible</text>
  <text x="96" y="20">débit Q = S1·v1 = S2·v2</text></svg>`,
  "cycle-frigo": `<svg viewBox="0 0 340 190" xmlns="http://www.w3.org/2000/svg" font-family="Helvetica,Arial" font-size="12">
  <rect x="110" y="14" width="120" height="30" rx="8" fill="#fdecea" stroke="#d6455d" stroke-width="2"/><text x="132" y="34" fill="#b0382c">Condenseur</text>
  <rect x="110" y="146" width="120" height="30" rx="8" fill="#eef1fd" stroke="#3a4fb0" stroke-width="2"/><text x="134" y="166" fill="#3a4fb0">Évaporateur</text>
  <circle cx="290" cy="95" r="24" fill="#fde8dc" stroke="#e8693a" stroke-width="2"/><text x="262" y="134" fill="#e8693a">Compresseur</text>
  <path d="M40 80 l14 15 l-14 15 l14 0 l-14 -15 l14 -15 z" fill="#f4eefc" stroke="#6b46a8" stroke-width="2"/><text x="4" y="134" fill="#6b46a8">Détendeur</text>
  <path d="M230 29 H290 V71 M290 119 V161 H230 M110 161 H47 V110 M47 80 V29 H110" fill="none" stroke="#2b2420" stroke-width="1.8"/>
  <text x="236" y="10" fill="#b0382c">chaleur rejetée</text><text x="236" y="188" fill="#3a4fb0">chaleur prise</text></svg>`
});

window.EXEMPLES = (window.EXEMPLES || []).concat([
{
  id: "bib-th-bases", matiere: "Thermodynamique", categorie: "Bases",
  titre: "Bases : énergie, chaleur, gaz parfaits",
  contenu: `## Les grandeurs
- **Température** : en kelvins pour tous les calculs : ==T (K) = t (°C) + 273,15==.
- **Pression** : 1 bar = 10⁵ Pa = 0,1 MPa. Pression **absolue** = pression relative (lue au manomètre) + pression atmosphérique (≈ 1 bar).
- **Chaleur Q** et **travail W** : deux façons d'échanger de l'énergie, en joules.

> Attention : les formules des gaz utilisent la pression **absolue** et la température en **kelvins**. Oublier l'un des deux est l'erreur la plus fréquente.

## Chaleur sensible et latente
- Échauffer sans changer d'état : $$ Q = m · c · ΔT $$ (eau : c ≈ 4 180 J/(kg·K) ; acier ≈ 460 ; air ≈ 1 000)
- Changer d'état à température constante : $$ Q = m · L $$ (vaporisation de l'eau : L ≈ 2 260 kJ/kg)

## Le gaz parfait
$$ p · V = n · R · T   ou   p · V = m · r · T $$
- R = 8,314 J/(mol·K) ; pour l'air, r ≈ 287 J/(kg·K).

## Les transformations simples
| Transformation | Ce qui reste constant | Relation |
|---|---|---|
| Isotherme | T | p·V = constante |
| Isobare | p | V / T = constante |
| Isochore | V | p / T = constante |
| Adiabatique réversible | pas d'échange de chaleur | p·V^γ = constante (air : γ = 1,4) |

## Premier principe (conservation de l'énergie)
Pour un système fermé : $$ ΔU = W + Q $$
Pour un fluide qui traverse une machine (compresseur, turbine) : $$ wu + q = Δh $$ (h : enthalpie massique, en J/kg).

> Astuce : convention de signe : ce qui **entre** dans le système est **positif**. Un compresseur reçoit du travail (W > 0), une turbine en fournit (W < 0).

## Exercices
? Combien d'énergie pour chauffer 200 L d'eau de 15 à 60 °C ?
= Q = 200 × 4 180 × 45 ≈ **37,6 MJ**, soit environ 10,4 kWh.

? Une bouteille d'air à 200 bar et 20 °C chauffe au soleil à 50 °C. Nouvelle pression (volume constant) ?
= p2 = p1 × T2 / T1 = 201 × 323 / 293 ≈ 221,6 bar absolus, soit **≈ 220,6 bar** au manomètre.`
},
{
  id: "bib-th-cycles", matiere: "Thermodynamique", categorie: "Cycles et machines",
  titre: "Second principe, rendements et cycles moteurs",
  contenu: `## Le second principe
La chaleur va spontanément du **chaud vers le froid**. Un moteur thermique ne peut pas transformer toute la chaleur en travail : il en rejette forcément une partie à la source froide.

## Le rendement maximal : Carnot
$$ ηCarnot = 1 − Tf / Tc $$ (températures en kelvins)
Aucun moteur réel ne peut faire mieux.

> À retenir : ==pour un meilleur rendement, il faut une source chaude la plus chaude possible==. D'où les turbines qui fonctionnent à plus de 1 500 °C avec des aubes refroidies et des superalliages.

## Les grands cycles
| Cycle | Machine | Principe |
|---|---|---|
| Otto (Beau de Rochas) | moteur essence | compression, combustion à volume constant (étincelle), détente, échappement |
| Diesel | moteur diesel | combustion à pression à peu près constante, allumage par compression |
| Brayton (Joule) | turbine à gaz, turboréacteur | compression, combustion à pression constante, détente dans la turbine |
| Rankine | centrale vapeur | pompe, chaudière (vaporisation), turbine, condenseur |

## Rendement du cycle d'Otto
$$ η = 1 − 1 / ε^(γ−1) $$ avec ε le **rapport volumétrique** (de 9 à 12 pour un moteur essence).
- ε = 10 donne η théorique ≈ 60 %. En réalité, un moteur essence atteint 30 à 38 %.

## Moteur 4 temps
1. **Admission** : le piston descend, la soupape d'admission est ouverte.
2. **Compression** : le piston remonte, soupapes fermées.
3. **Combustion-détente** : le seul temps moteur.
4. **Échappement** : le piston remonte et chasse les gaz brûlés.

> Astuce : un 4 temps fait **un temps moteur tous les 2 tours** de vilebrequin. Un 2 temps en fait un à chaque tour.

## Exercices
? Rendement de Carnot entre 1 200 °C et 30 °C ?
= η = 1 − 303 / 1473 ≈ **0,79**, soit 79 % au maximum.

? Rendement théorique d'Otto pour ε = 9 (γ = 1,4) ?
= η = 1 − 1 / 9^0,4 ≈ 1 − 1/2,41 ≈ **0,585**, soit 58,5 %.`
},
{
  id: "bib-th-frigo", matiere: "Thermodynamique", categorie: "Cycles et machines",
  titre: "Machines frigorifiques et pompes à chaleur",
  contenu: `## Le principe
On fait circuler un **fluide frigorigène** qui s'évapore à basse pression (il prend de la chaleur) et se condense à haute pression (il rend de la chaleur). Le compresseur fournit le travail pour « remonter » la chaleur du froid vers le chaud.

[[schema:cycle-frigo|Les 4 organes d'une machine frigorifique ou d'une pompe à chaleur]]

## Les 4 organes
1. **Évaporateur** : le fluide s'évapore et absorbe la chaleur (le côté froid du frigo).
2. **Compresseur** : élève la pression et la température de la vapeur.
3. **Condenseur** : le fluide se condense et rejette la chaleur (la grille noire derrière le frigo).
4. **Détendeur** : fait chuter la pression, le fluide repart froid vers l'évaporateur.

## Coefficients de performance
- Machine frigorifique : $$ COPfroid = Qf / W $$
- Pompe à chaleur : $$ COPchaud = Qc / W = COPfroid + 1 $$
- Limite théorique (Carnot) : COPchaud max = Tc / (Tc − Tf).

> À retenir : ==un COP de 3 à 4 veut dire qu'on récupère 3 à 4 kWh de chaleur pour 1 kWh d'électricité==. Ce n'est pas un rendement supérieur à 100 % : la chaleur est prise dans l'air ou le sol, pas créée.

> Attention : le COP baisse quand l'écart de température augmente. Une pompe à chaleur air-eau est bien moins performante par −10 °C dehors.

## Exercices
? Une PAC consomme 2 kW électriques et fournit 7 kW de chauffage. COP ?
= COP = 7 / 2 = **3,5**.

? COP de Carnot d'une PAC entre 0 °C dehors et 35 °C dans le plancher chauffant ?
= Tc / (Tc − Tf) = 308 / 35 ≈ **8,8**. Les machines réelles atteignent à peu près la moitié.`
},
{
  id: "bib-tt-transferts", matiere: "Transferts thermiques", categorie: "Les trois modes",
  titre: "Conduction, convection, rayonnement",
  contenu: `## 1. Conduction : à travers la matière
La chaleur passe de proche en proche dans un solide (une paroi, un arbre, un radiateur).
$$ Φ = λ · S · ΔT / e $$
- **Φ** : flux de chaleur (W), **λ** : conductivité thermique (W/(m·K)), **e** : épaisseur (m)

| Matériau | λ (W/(m·K)) |
|---|---|
| Cuivre | ≈ 390 |
| Aluminium | ≈ 200 |
| Acier | ≈ 50 |
| Inox | ≈ 15 |
| Béton | ≈ 1,5 |
| Bois | ≈ 0,15 |
| Laine minérale | ≈ 0,035 |
| Air immobile | ≈ 0,025 |

## La résistance thermique
Comme en électricité : $$ Rth = e / (λ · S) $$ et Φ = ΔT / Rth. Les résistances en série s'**ajoutent** (mur + isolant + plâtre).

## 2. Convection : par un fluide qui bouge
$$ Φ = h · S · (Tparoi − Tfluide) $$
- **h** : coefficient d'échange (W/(m²·K)). Air calme : 5 à 25 ; air soufflé : 25 à 250 ; eau qui circule : 500 à 10 000.

> Astuce : ==souffler de l'air (ventilateur) ou faire circuler de l'eau multiplie h==. C'est ce qui refroidit un processeur ou un moteur.

## 3. Rayonnement : sans contact, par ondes
$$ Φ = ε · σ · S · (T1⁴ − T2⁴) $$
- **σ** = 5,67 × 10⁻⁸ W/(m²·K⁴), **ε** : émissivité (0 à 1 ; peinture noire ≈ 0,95 ; aluminium poli ≈ 0,05).
- Températures en **kelvins**, à la puissance 4 : le rayonnement domine à haute température.

## Les échangeurs de chaleur
Deux fluides échangent de la chaleur à travers une paroi : radiateur de voiture, échangeur à plaques, condenseur. Le montage **à contre-courant** est le plus efficace.

## Exercices
? Flux à travers 10 m² de laine minérale de 20 cm, avec 20 °C d'écart ?
= Φ = 0,035 × 10 × 20 / 0,2 = **35 W**.

? Et à travers 10 m² de béton de 20 cm non isolé ?
= Φ = 1,5 × 10 × 20 / 0,2 = **1 500 W** : environ 43 fois plus.`
},
{
  id: "bib-mf-statique", matiere: "Mécanique des fluides", categorie: "Hydrostatique",
  titre: "Hydrostatique : pression et poussée",
  contenu: `## Pression dans un liquide au repos
$$ p = p0 + ρ · g · h $$
- **ρ** : masse volumique (eau : 1 000 kg/m³ ; huile hydraulique ≈ 870 ; mercure 13 600)
- **h** : profondeur sous la surface (m)

> À retenir : ==dans l'eau, la pression augmente d'environ 1 bar tous les 10 m==.

## Principe de Pascal
Une pression appliquée sur un liquide enfermé se transmet **partout**. C'est le principe de la presse et du cric hydrauliques :
$$ F2 / S2 = F1 / S1 $$
Un petit effort sur un petit piston donne un grand effort sur un grand piston (mais avec une petite course).

## Poussée d'Archimède
Tout corps plongé reçoit une poussée verticale vers le haut égale au poids du fluide déplacé :
$$ FA = ρfluide · g · Vimmergé $$

## Force sur une paroi
Sur une paroi plane verticale, la force vaut la pression au **centre de gravité** de la surface multipliée par l'aire : $$ F = ρ · g · hG · S $$

## Exercices
? Pression relative au fond d'une cuve de 4 m d'eau ?
= p = 1000 × 9,81 × 4 ≈ **39 240 Pa**, soit 0,39 bar.

? Cric : petit piston Ø 10 mm, grand piston Ø 50 mm. Effort de 200 N en entrée ?
= Le rapport des sections est (50/10)² = 25 : F2 = **5 000 N**.

? Quelle poussée reçoit 1 dm³ d'acier plongé dans l'eau ?
= FA = 1000 × 9,81 × 0,001 ≈ **9,8 N**, alors qu'il pèse environ 77 N : il coule.`
},
{
  id: "bib-mf-dynamique", matiere: "Mécanique des fluides", categorie: "Écoulements",
  titre: "Écoulements : débit, Bernoulli, Reynolds",
  contenu: `## Le débit
- Débit volumique : $$ Qv = S · v $$ (m³/s)
- Débit massique : $$ Qm = ρ · Qv $$
- **Conservation** : dans un tuyau sans fuite, Q est le même partout : S1·v1 = S2·v2. Quand le tuyau rétrécit, le fluide **accélère**.

> Astuce : 1 L/min = 1/60 000 m³/s. Pour des calculs en atelier, raisonne en L/min et mm², puis convertis à la fin.

## Le théorème de Bernoulli
Pour un fluide parfait, le long d'une ligne de courant :
$$ p + ½ · ρ · v² + ρ · g · z = constante $$
- La pression, la vitesse et l'altitude s'échangent : quand la vitesse augmente, la pression **baisse**.

[[schema:bernoulli|Dans un rétrécissement : la vitesse augmente et la pression baisse (effet Venturi)]]

Applications : venturi, carburateur, débitmètre, aile d'avion, tube de Pitot (mesure de vitesse d'un avion).

[[simu:venturi]]

## Le nombre de Reynolds
$$ Re = v · D / ν $$ (ν : viscosité cinématique en m²/s ; eau à 20 °C : 10⁻⁶)
- Re < 2 000 : écoulement **laminaire** (filets parallèles, réguliers).
- Re > 4 000 : écoulement **turbulent** (tourbillons).

> À retenir : ==presque tous les écoulements d'eau et d'air dans l'industrie sont turbulents==. Les huiles très visqueuses à faible vitesse restent souvent laminaires.

## Exercices
? De l'eau circule à 2 m/s dans un tube Ø 50 mm. Débit ?
= S = π × 0,05² / 4 ≈ 0,00196 m³ ; Q ≈ 0,0039 m³/s ≈ **236 L/min**.

? Le tube passe à Ø 25 mm. Nouvelle vitesse ?
= Section divisée par 4, vitesse **× 4** : **8 m/s**.

? Reynolds de l'écoulement à 2 m/s dans le Ø 50 ?
= Re = 2 × 0,05 / 10⁻⁶ = **100 000** : turbulent.`
},
{
  id: "bib-mf-pertes", matiere: "Mécanique des fluides", categorie: "Écoulements",
  titre: "Pertes de charge et pompes",
  contenu: `## Pertes de charge
Un fluide réel perd de la pression à cause des frottements.
- **Régulières** (le long des tuyaux) : $$ Δp = λ · (L / D) · ½ · ρ · v² $$
- **Singulières** (coudes, vannes, tés, rétrécissements) : $$ Δp = K · ½ · ρ · v² $$
- λ dépend de Reynolds et de la rugosité (diagramme de Moody) : environ 0,02 à 0,03 en turbulent dans un tube lisse. En laminaire : λ = 64 / Re.

> À retenir : ==les pertes de charge varient comme le carré de la vitesse==. Un tuyau un peu plus gros réduit fortement les pertes, et donc la puissance de pompage.

## Puissance d'une pompe
$$ P = Qv · Δp / η $$ (W, m³/s, Pa)
- Δp : la pression à fournir (hauteur à monter + pertes de charge).
- η : rendement de la pompe (0,5 à 0,85).

On parle aussi de **hauteur manométrique** H (en mètres de colonne d'eau) : Δp = ρ · g · H.

## Point de fonctionnement
La courbe de la pompe (H en fonction de Q, fournie par le fabricant) croise la courbe du **réseau** (H nécessaire en fonction de Q) : c'est là que l'installation fonctionne.

> Attention : la **cavitation**. Si la pression à l'aspiration descend trop bas, le liquide bout, des bulles implosent et rongent la roue de la pompe (bruit de graviers). On vérifie le **NPSH** et on évite les aspirations longues ou trop hautes.

## Exercices
? Une pompe débite 6 m³/h sous 3 bar avec η = 0,6. Puissance absorbée ?
= Q = 6/3600 ≈ 0,00167 m³/s ; P = 0,00167 × 300 000 / 0,6 ≈ **833 W**.

? On double le débit dans le même réseau. Que deviennent les pertes de charge ?
= La vitesse double, les pertes sont **multipliées par 4**.`
},
{
  id: "bib-hyd-composants", matiere: "Hydraulique et pneumatique", categorie: "Composants",
  titre: "Vérins, distributeurs et circuits",
  contenu: `## Hydraulique ou pneumatique ?
| | Hydraulique | Pneumatique |
|---|---|---|
| Fluide | huile | air comprimé |
| Pression | 100 à 350 bar | 6 à 8 bar |
| Efforts | très grands | faibles à moyens |
| Vitesse | précise, réglable | rapide, peu précise (air compressible) |
| Usage | presses, engins, levage | automatismes, serrages, manutention légère |

## Le vérin
- **Simple effet** : pousse sous pression, revient par un ressort.
- **Double effet** : pression d'un côté ou de l'autre.
- Effort en sortie de tige : $$ F = p · S = p · π · D² / 4 $$
- Effort en rentrée : sur la section **annulaire** π · (D² − d²) / 4 (d : diamètre de tige), donc plus faible.
- Vitesse de sortie : $$ v = Q / S $$

> Astuce : avec p en MPa (1 MPa = 10 bar) et S en mm², F sort directement en newtons.

[[simu:verin]]

## Le distributeur
Il aiguille le fluide. On le désigne par **nombre d'orifices / nombre de positions** :
- **3/2** : 3 orifices, 2 positions (vérin simple effet).
- **5/2** : le classique en pneumatique pour un vérin double effet.
- **4/3** : en hydraulique, avec une position centrale (tout fermé, tout ouvert…).
Commande : manuelle, électrique (électrovanne), pneumatique, avec retour par ressort.

## Les autres composants
- **Pompe** (hydraulique) / **compresseur** (pneumatique) : la source d'énergie.
- **Limiteur de pression** : la sécurité, il renvoie l'huile au réservoir au-delà de la pression réglée.
- **Réducteur de débit** (avec clapet anti-retour) : règle la vitesse d'un vérin.
- **Clapet anti-retour** : laisse passer dans un seul sens.
- **Accumulateur** : réserve d'huile sous pression.
- **Unité de conditionnement FRL** (pneumatique) : Filtre, Régulateur (détendeur), Lubrificateur.

> Attention : ==un circuit hydraulique reste sous pression même machine arrêtée== (accumulateur, charge suspendue). Décharger la pression avant toute intervention. Un jet d'huile à haute pression peut perforer la peau.

## Exercices
? Vérin Ø 63 mm à 6 bar. Effort en poussée ?
= S = π × 63² / 4 ≈ 3 117 mm² ; F = 0,6 × 3117 ≈ **1 870 N**.

? Vérin hydraulique Ø 100 à 200 bar. Effort ?
= S ≈ 7 854 mm² ; F = 20 × 7 854 ≈ **157 000 N**, soit environ 16 tonnes.

? Ce vérin reçoit 20 L/min. Vitesse de sortie ?
= Q = 20 / 60 000 ≈ 3,33 × 10⁻⁴ m³/s ; S = 0,00785 m² ; v ≈ **0,042 m/s** (4,2 cm/s).`
}
]);
