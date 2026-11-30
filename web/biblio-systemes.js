/* Bibliothèque Mach 1 : vibrations, automatique, calcul et simulation, aéronautique et spatial, formulaire. */
window.SCHEMAS = Object.assign(window.SCHEMAS || {}, {
  "boucle": `<svg viewBox="0 0 340 120" xmlns="http://www.w3.org/2000/svg" font-family="Helvetica,Arial" font-size="11">
  <g fill="none" stroke="#2b2420" stroke-width="1.8">
  <circle cx="60" cy="45" r="11"/><rect x="100" y="28" width="70" height="34" rx="6" fill="#fde8dc" stroke="#e8693a"/><rect x="200" y="28" width="70" height="34" rx="6" fill="#eef1fd" stroke="#3a4fb0"/>
  <line x1="10" y1="45" x2="49" y2="45"/><line x1="71" y1="45" x2="100" y2="45"/><line x1="170" y1="45" x2="200" y2="45"/><line x1="270" y1="45" x2="330" y2="45"/>
  <path d="M300 45 V100 H60 V56"/></g>
  <g fill="#2b2420"><path d="M43 41 l6 4 l-6 4z"/><path d="M94 41 l6 4 l-6 4z"/><path d="M194 41 l6 4 l-6 4z"/><path d="M324 41 l6 4 l-6 4z"/><path d="M56 62 l4 -6 l4 6z"/></g>
  <text x="8" y="36">consigne</text><text x="74" y="36">erreur</text><text x="113" y="49" fill="#e8693a" font-weight="700">PID</text><text x="208" y="49" fill="#3a4fb0" font-weight="700">système</text>
  <text x="280" y="36">mesure</text><text x="140" y="114">capteur (retour)</text><text x="64" y="66">−</text><text x="40" y="40">+</text></svg>`,
  "portance": `<svg viewBox="0 0 340 150" xmlns="http://www.w3.org/2000/svg" font-family="Helvetica,Arial" font-size="11">
  <path d="M70 92 C100 62 190 58 270 84 C190 90 110 96 70 92 Z" fill="#eef1fd" stroke="#3a4fb0" stroke-width="2.5"/>
  <g stroke="#8a7d73" stroke-width="1.3" fill="none"><path d="M10 60 C80 40 200 40 330 66"/><path d="M10 110 C80 110 200 105 330 98"/></g>
  <line x1="165" y1="75" x2="165" y2="15" stroke="#2f8f6b" stroke-width="3"/><path d="M159 22 l6 -10 l6 10z" fill="#2f8f6b"/><text x="172" y="22" fill="#2f8f6b">Portance</text>
  <line x1="165" y1="75" x2="235" y2="75" stroke="#d6455d" stroke-width="3"/><path d="M228 69 l10 6 l-10 6z" fill="#d6455d"/><text x="240" y="72" fill="#d6455d">Traînée</text>
  <line x1="10" y1="135" x2="60" y2="135" stroke="#2b2420" stroke-width="2"/><path d="M56 130 l8 5 l-8 5z" fill="#2b2420"/><text x="70" y="139">vent relatif V</text>
  <text x="200" y="128" fill="#3a4fb0">dessus : air rapide, pression basse</text></svg>`,
});

window.EXEMPLES = (window.EXEMPLES || []).concat([
{
  id: "bib-vib-oscillateur", matiere: "Vibrations", categorie: "Oscillateurs",
  titre: "Vibrations : masse, ressort, résonance",
  contenu: `## L'oscillateur masse-ressort
Toute structure se comporte, en première approche, comme **une masse sur un ressort**. Si on l'écarte et qu'on la lâche, elle oscille à sa **fréquence propre** :
$$ ω0 = √(k / m)      f0 = ω0 / (2π) $$
- k : raideur (N/m), m : masse (kg), ω0 en rad/s, f0 en Hz.

> Astuce : avec la flèche statique δ (mm) sous son propre poids : ==f0 ≈ 15,8 / √δ== (Hz). Un support qui s'écrase de 1 mm vibre vers 16 Hz.

## L'amortissement
Le taux d'amortissement ξ dit à quelle vitesse les oscillations s'éteignent :
$$ ξ = c / (2 · √(k · m)) $$
- ξ ≈ 0,01 à 0,05 pour une structure métallique (presque rien),
- ξ ≈ 0,2 à 0,3 pour une suspension de voiture,
- ξ = 1 : amortissement critique, retour sans dépasser (porte avec ferme-porte bien réglé).

[[simu:oscillateur]]

## La résonance
Si on excite le système à une fréquence f **proche de f0**, l'amplitude explose (limitée seulement par l'amortissement). C'est ce qui fait casser les ponts, les supports de moteur et les arbres.
- r = f / f0 est le rapport de fréquences.
- Facteur d'amplification à la résonance ≈ **1 / (2ξ)**. Avec ξ = 0,02, l'amplitude est multipliée par 25.

## Isoler une machine
Pour qu'un support souple (plots caoutchouc) **filtre** les vibrations, il faut :
$$ f / f0 > √2 $$
En pratique on vise f / f0 = 3 ou plus. Sans amortissement, la part transmise vaut :
$$ T = 1 / |1 − r²| $$

> Attention : au démarrage, la machine **traverse** la résonance. Il faut passer vite, ou avoir un peu d'amortissement.

## Le balourd
Une masse m décentrée de e qui tourne à ω crée une force tournante :
$$ F = m · e · ω² $$
Elle croît avec le **carré** de la vitesse : on équilibre les rotors (roues, turbines, broches).

## Exercices
? Machine de 10 kg sur des plots de raideur totale 40 000 N/m. Fréquence propre ?
= ω0 = √(40 000 / 10) ≈ 63,2 rad/s, donc f0 ≈ **10,1 Hz**.

? Cette machine tourne à 1 500 tr/min. Les plots isolent-ils ?
= f = 1 500 / 60 = 25 Hz ; r = 25 / 10,1 ≈ 2,5 > √2 : **oui**.
= T = 1 / (2,5² − 1) ≈ 0,19 : environ **19 % seulement** de la vibration passe.

? Balourd de 10 g à 50 mm du centre, à 3 000 tr/min. Force ?
= ω = 3 000 × π / 30 ≈ 314 rad/s.
= F = 0,010 × 0,050 × 314² ≈ **49 N**, qui tourne avec le rotor.`
},
{
  id: "bib-auto-pid", matiere: "Automatique et régulation", categorie: "Asservissements",
  titre: "Régulation : boucle fermée et PID",
  contenu: `## Boucle ouverte, boucle fermée
- **Boucle ouverte** : on envoie une commande sans vérifier le résultat (grille-pain à minuterie).
- **Boucle fermée** : un **capteur** mesure le résultat, on le compare à la **consigne**, et on corrige selon l'**erreur** (four à thermostat, régulateur de vitesse).
[[schema:boucle|La boucle fermée : on corrige à partir de l'écart entre consigne et mesure]]

## Les trois actions du PID
- **P, proportionnelle** : corrige proportionnellement à l'erreur. Plus Kp est grand, plus c'est rapide, mais ça finit par osciller. Seul, il laisse souvent une **erreur statique**.
- **I, intégrale** : additionne l'erreur dans le temps. ==Elle annule l'erreur statique==, mais trop d'intégrale rend le système lent à se calmer et oscillant.
- **D, dérivée** : réagit à la **vitesse** de l'erreur. Elle anticipe et **amortit**, mais elle amplifie le bruit du capteur.
$$ u = Kp · e + Ki · ∫ e dt + Kd · de/dt $$

[[simu:pid]]

## Les critères d'un bon réglage
- **Rapidité** : temps de réponse à 5 %.
- **Précision** : erreur statique (idéalement nulle).
- **Stabilité** : dépassement limité (souvent moins de 10 à 20 %), pas d'oscillations qui durent.

## Le système du premier ordre
Beaucoup de systèmes (chauffage, moteur électrique, cuve) répondent comme un premier ordre de constante de temps τ :
- à t = τ, on atteint **63 %** de la valeur finale,
- à t = 3τ, on atteint **95 %**.

## Régler un PID à la main
1. Mettre I et D à zéro. Monter Kp jusqu'à une réponse rapide qui dépasse un peu.
2. Ajouter de l'intégrale jusqu'à faire disparaître l'erreur statique sans trop d'oscillations.
3. Ajouter un peu de dérivée si le dépassement est trop grand.

> Astuce : méthode de **Ziegler-Nichols** : en P seul, monter Kp jusqu'à une oscillation entretenue (gain Ku, période Tu). Puis Kp = 0,6·Ku, Ti = Tu/2, Td = Tu/8. C'est un point de départ, souvent un peu nerveux.

> Attention : si l'actionneur sature (vanne grande ouverte, moteur à fond), l'intégrale continue de grossir et provoque un gros dépassement : c'est l'**emballement de l'intégrale** (anti-windup à prévoir).

## Exercices
? Un four répond en premier ordre avec τ = 4 min. Au bout de combien de temps est-il à 95 % ?
= 3τ = **12 minutes**.

? En P seul, la température se stabilise 3 °C sous la consigne. Que faire ?
= Ajouter de l'**action intégrale** : elle annule l'erreur statique.`
},
{
  id: "bib-calc-ef", matiere: "Calcul et simulation", categorie: "Dimensionnement",
  titre: "Dimensionner une pièce et utiliser les éléments finis",
  contenu: `## La démarche de dimensionnement
1. **Cahier des charges** : efforts, vitesses, durée de vie, environnement, masse, coût.
2. **Modèle** : on simplifie (poutre, plaque, liaison parfaite) et on écrit ses hypothèses.
3. **Efforts** : statique (PFS), puis cas les plus défavorables, chocs, fatigue.
4. **Contraintes et déformations** : RDM à la main, ou éléments finis pour les formes complexes.
5. **Critère** : comparer à la limite du matériau avec un **coefficient de sécurité**.
6. **Vérifier** : ordres de grandeur, essais, retour d'expérience.

## Le critère de Von Mises
Quand une pièce subit à la fois de la traction (σ) et du cisaillement (τ), on calcule une contrainte équivalente :
$$ σeq = √(σ² + 3 · τ²) $$
et on vérifie σeq ≤ Re / s.

## Le coefficient de sécurité
| Situation | s conseillé |
|---|---|
| Efforts et matériau bien connus, calcul validé | 1,5 à 2 |
| Charges courantes de construction mécanique | 2 à 3 |
| Chocs, incertitudes, fatigue mal connue | 3 à 5 |
| Levage de personnes, appareils sous pression | Imposé par la norme |

## Les éléments finis en 5 étapes
1. **Géométrie** simplifiée : enlever les petits congés et logos inutiles.
2. **Matériau** : E, ν (0,3 pour les métaux), masse volumique.
3. **Conditions aux limites** : où la pièce est tenue. C'est l'étape la plus importante.
4. **Chargement** : efforts, pressions, couples, températures.
5. **Maillage**, calcul, puis lecture des résultats (Von Mises, déplacements).

> À retenir : ==un résultat d'éléments finis n'est jamais plus juste que les conditions aux limites qu'on a mises==. Un encastrement parfait est souvent plus rigide que la réalité.

## Les pièges classiques
- **Singularités** : sur un angle vif ou sous un effort ponctuel, la contrainte augmente à chaque raffinement du maillage, sans fin. Ce n'est pas réel : mettre un congé ou répartir l'effort.
- **Convergence** : raffiner le maillage dans les zones critiques jusqu'à ce que le résultat ne bouge plus (moins de 5 %).
- **Unités** : rester cohérent. En mm, N, MPa, la masse volumique est en t/mm³ (acier : 7,85 × 10⁻⁹).
- **Vérifier à la main** : une poutre équivalente donne l'ordre de grandeur. Si l'écart dépasse un facteur 2, chercher l'erreur.

> Astuce : regarder d'abord la **déformée** amplifiée. Si la pièce ne bouge pas comme on l'imagine, les conditions aux limites sont fausses.

## Exercices
? Un arbre subit σ = 80 MPa en flexion et τ = 40 MPa en torsion. Contrainte de Von Mises ?
= σeq = √(80² + 3 × 40²) = √(6 400 + 4 800) = √11 200 ≈ **106 MPa**.

? Le calcul EF donne 900 MPa dans un angle vif d'une pièce en S235, et 120 MPa partout ailleurs. Que conclure ?
= Probablement une **singularité** : vérifier en raffinant le maillage. Si le pic grimpe toujours, il faut un congé réel sur la pièce et le modéliser.`
},
{
  id: "bib-aero-vol", matiere: "Aéronautique et spatial", categorie: "Aérodynamique",
  titre: "Pourquoi un avion vole : portance, traînée, Mach",
  contenu: `## Les quatre forces
- **Portance** (vers le haut) contre le **poids**.
- **Poussée** (moteurs) contre la **traînée** (résistance de l'air).
En vol stabilisé, portance = poids et poussée = traînée.
[[schema:portance|Profil d'aile : l'air plus rapide au-dessus crée une dépression]]

## Les formules
$$ Fz = ½ · ρ · V² · S · Cz $$
$$ Fx = ½ · ρ · V² · S · Cx $$
- ρ : masse volumique de l'air (**1,225 kg/m³** au niveau de la mer, 15 °C), V : vitesse (m/s), S : surface de l'aile (m²).
- Cz et Cx : coefficients de portance et de traînée, qui dépendent surtout de l'**incidence** (angle de l'aile par rapport au vent).

> À retenir : ==la portance augmente avec le carré de la vitesse==. À vitesse divisée par 2, il faut 4 fois plus de Cz ou de surface : d'où les volets à l'atterrissage.

[[simu:aile]]

## Finesse et décrochage
- **Finesse** f = Cz / Cx : un planeur dépasse 40, un avion de ligne vers 17 à 20. Avec une finesse de 20, on parcourt 20 km en perdant 1 km d'altitude.
- Au-delà d'une incidence d'environ **15°**, l'écoulement se décolle du dessus de l'aile : la portance chute brutalement, c'est le **décrochage**.

## Le nombre de Mach
$$ M = V / a      a = √(γ · r · T) $$
- a : vitesse du son. Avec γ = 1,4 et r = 287 J/(kg·K) pour l'air : **340 m/s** à 15 °C, **295 m/s** à 11 km d'altitude (−56,5 °C).
- M < 0,8 : subsonique. 0,8 à 1,2 : transsonique (ondes de choc locales). M > 1 : supersonique. M > 5 : hypersonique.

> Note : Mach 1, c'est la vitesse du son. C'est le nom de l'appli !

## Exercices
? Aile de 16 m², V = 50 m/s, Cz = 0,5, au niveau de la mer. Portance ?
= Fz = 0,5 × 1,225 × 50² × 16 × 0,5 = **12 250 N**, de quoi porter environ 1 250 kg.

? Un avion vole à 900 km/h à 11 km d'altitude. Quel Mach ?
= V = 900 / 3,6 = 250 m/s ; M = 250 / 295 ≈ **0,85**.`
},
{
  id: "bib-aero-propulsion", matiere: "Aéronautique et spatial", categorie: "Propulsion",
  titre: "Propulsion : turboréacteurs et fusées",
  contenu: `## Le principe : action et réaction
Un moteur accélère une masse de gaz vers l'arrière, le gaz pousse le moteur vers l'avant.
$$ F = ṁ · (Ve − V0) $$
- ṁ : débit de gaz (kg/s), Ve : vitesse d'éjection, V0 : vitesse de l'avion.

## Le turboréacteur
1. **Entrée d'air** et **soufflante** (fan),
2. **Compresseur** (taux de compression 30 à 50 sur un moteur moderne),
3. **Chambre de combustion** (plus de 1 500 °C),
4. **Turbine**, qui récupère de l'énergie pour entraîner le compresseur,
5. **Tuyère**, qui accélère les gaz.
C'est un **cycle de Brayton** (voir le cours sur les cycles thermodynamiques).

- **Taux de dilution** : rapport entre l'air qui contourne le cœur et l'air qui le traverse. Plus il est grand (10 et plus sur les moteurs récents), plus le moteur est **sobre et silencieux** : on accélère beaucoup d'air un peu, plutôt que peu d'air beaucoup.

> À retenir : les aubes de turbine travaillent au-delà de la température de fusion de leur alliage : ==superalliages base nickel monocristallins, revêtements céramiques et refroidissement par de l'air qui circule dedans==.

## La fusée et l'équation de Tsiolkovski
Une fusée emporte son propre comburant et peut donc fonctionner dans le vide.
$$ Δv = Isp · g0 · ln(m0 / mf) $$
- Isp : impulsion spécifique (s), environ 300 s pour kérosène-oxygène, 450 s pour hydrogène-oxygène.
- m0 : masse au départ, mf : masse à la fin (sans ergols). g0 = 9,81 m/s².
- Pour se mettre en orbite basse, il faut environ **9,4 km/s** de Δv (7,8 km/s de vitesse orbitale plus les pertes).

> Astuce : comme le gain est en logarithme, doubler la quantité d'ergols ne double pas du tout Δv. D'où les **étages** : on largue la masse inutile en route.

## Exercices
? Moteur : Isp = 300 s, rapport de masse m0 / mf = 5. Quel Δv ?
= Δv = 300 × 9,81 × ln 5 ≈ 2 943 × 1,609 ≈ **4 740 m/s**. Un seul étage ne suffit pas pour l'orbite.

? Un réacteur avale 200 kg/s d'air, l'éjecte à 400 m/s, l'avion vole à 250 m/s. Poussée (on néglige le carburant) ?
= F = 200 × (400 − 250) = **30 000 N**.`
},
{
  id: "bib-form-unites", matiere: "Formulaire", categorie: "Unités et conversions",
  titre: "Unités, conversions et valeurs utiles",
  contenu: `## Les unités de base en mécanique
| Grandeur | Unité SI | Pratique en atelier |
|---|---|---|
| Longueur | m | mm |
| Force | N | kN, daN (≈ 1 kg) |
| Contrainte, pression | Pa | MPa = N/mm², bar |
| Couple, moment | N·m | N·mm, daN·m |
| Puissance | W | kW |
| Vitesse de rotation | rad/s | tr/min |

## Les conversions à connaître
- ==1 MPa = 1 N/mm²== (le réflexe le plus utile en RDM).
- 1 bar = 10⁵ Pa = 0,1 MPa ; 1 atm = 1,013 bar ; 1 psi ≈ 0,069 bar.
- 1 kgf ≈ 9,81 N ≈ 1 daN ; 1 lbf ≈ 4,45 N.
- 1 ch = 736 W ; 1 hp = 746 W.
- 1 kWh = 3,6 MJ ; 1 cal = 4,184 J.
- 1 pouce (inch) = 25,4 mm ; 1 pied = 304,8 mm.
- tr/min vers rad/s : multiplier par π / 30 (environ ÷ 9,55).
- °C vers K : ajouter 273,15.

## Les relations de base
$$ P = C · ω $$ (puissance en W, couple en N·m, ω en rad/s)
$$ P = F · v $$ (en translation)
$$ σ = F / S      ε = ΔL / L      σ = E · ε $$
$$ Ec = ½ · m · v²      Ep = m · g · h $$

## Préfixes
| Préfixe | Valeur | Préfixe | Valeur |
|---|---|---|---|
| G (giga) | 10⁹ | m (milli) | 10⁻³ |
| M (méga) | 10⁶ | µ (micro) | 10⁻⁶ |
| k (kilo) | 10³ | n (nano) | 10⁻⁹ |

## Valeurs utiles
| Matériau | Masse volumique (kg/m³) | E (GPa) |
|---|---|---|
| Acier | 7 850 | 210 |
| Aluminium | 2 700 | 70 |
| Titane | 4 430 | 110 |
| Cuivre | 8 960 | 120 |
| Béton | 2 400 | 30 |
| Eau | 1 000 | – |
| Air (15 °C) | 1,225 | – |
- g = 9,81 m/s² ; G acier ≈ 80 GPa ; ν métaux ≈ 0,3.

> Astuce : avant de rendre un calcul, vérifier les **unités** à chaque ligne. La moitié des erreurs viennent d'un mm mélangé à un m.

## Exercices
? Un moteur fournit 30 N·m à 3 000 tr/min. Puissance ?
= ω = 3 000 × π / 30 ≈ 314 rad/s ; P = 30 × 314 ≈ **9,4 kW**.

? 250 bar, c'est combien en MPa ?
= 250 × 0,1 = **25 MPa**.`
},
]);
