/* Bibliothèque Mach 1 : mathématiques pour l'ingénieur (rappels, méthodes, exercices corrigés)
   et cahiers d'exercices corrigés de mécanique. */
window.EXEMPLES = (window.EXEMPLES || []).concat([
{
  id: "bib-ma-calcul", matiere: "Mathématiques", categorie: "Bases du calcul",
  titre: "Calcul littéral, puissances et équations",
  contenu: `## Les puissances
$$ a^m · a^n = a^(m+n) ; (a^m)^n = a^(m·n) ; a^(−n) = 1 / a^n ; a^0 = 1 $$
- **Puissances de 10** : 10³ = 1 000 ; 10⁻³ = 0,001. Pour multiplier, on **additionne** les exposants : 10⁶ × 10⁻³ = 10³.
- **Racines** : √a = a^(1/2) ; ∛a = a^(1/3). √(a·b) = √a · √b, mais ==√(a + b) n'est PAS √a + √b==.

## Les préfixes à connaître
| Préfixe | Symbole | Valeur |
| giga | G | 10⁹ |
| méga | M | 10⁶ |
| kilo | k | 10³ |
| milli | m | 10⁻³ |
| micro | µ | 10⁻⁶ |
| nano | n | 10⁻⁹ |

> Piège : 1 mm² = 10⁻⁶ m² (on met **au carré** le facteur 10⁻³), et 1 MPa = 1 N/mm².

## Développer et factoriser
Les identités remarquables :
$$ (a + b)² = a² + 2ab + b² ; (a − b)² = a² − 2ab + b² ; (a + b)(a − b) = a² − b² $$
- **Développer** : on distribue chaque terme. **Factoriser** : on cherche le facteur commun (ou une identité).

## Équations du 1er degré
On isole l'inconnue en faisant **la même opération des deux côtés**. Exemple : 3x + 5 = 20, donc 3x = 15, donc **x = 5**.
> Astuce : pour isoler une grandeur dans une formule (σ = F/S donc S = F/σ), raisonne pareil : ce qui divise d'un côté multiplie de l'autre.

## Équations du 2e degré : ax² + bx + c = 0
$$ Δ = b² − 4ac $$
- Δ > 0 : deux solutions x = (−b ± √Δ) / (2a).
- Δ = 0 : une solution double x = −b / (2a).
- Δ < 0 : pas de solution réelle (deux solutions complexes).

## Proportionnalité et règle de trois
Si y est proportionnel à x : y = k·x. Si 4 pièces pèsent 2,8 kg, 10 pièces pèsent 2,8 × 10 / 4 = **7 kg**.
- **Pourcentage** : augmenter de 20 % revient à multiplier par 1,2 ; baisser de 20 % à multiplier par 0,8.
- **Écart relatif** : (valeur − référence) / référence.

## Exercices
? Calcule 2·10⁵ × 3·10⁻² et donne le résultat en écriture scientifique.
= 2 × 3 = 6 et 10⁵ × 10⁻² = 10³, donc **6·10³** (soit 6 000).

? Convertis 250 mm² en m², puis en cm².
= 1 mm² = 10⁻⁶ m² donc **2,5·10⁻⁴ m²**. 1 cm² = 100 mm² donc **2,5 cm²**.

? Dans P = C·ω, isole ω, puis calcule-le pour P = 3 000 W et C = 20 N·m.
= ω = P / C = 3 000 / 20 = **150 rad/s** (≈ 1 432 tr/min).

? Résous x² − 5x + 6 = 0.
= Δ = 25 − 24 = 1, donc x = (5 ± 1) / 2 : **x = 2 ou x = 3**.

? Développe (2x − 3)².
= (2x)² − 2·2x·3 + 3² = **4x² − 12x + 9**.

? Une pièce mesure 49,8 mm pour une cote nominale de 50 mm. Quel est l'écart relatif ?
= (49,8 − 50) / 50 = −0,004, soit **−0,4 %**.`
},
{
  id: "bib-ma-trigo", matiere: "Mathématiques", categorie: "Géométrie et trigonométrie",
  titre: "Trigonométrie : angles, triangles et cercle",
  contenu: `## Radians et degrés
$$ π rad = 180° $$
- Pour passer des degrés aux radians, on multiplie par π/180. 90° = π/2 ≈ 1,571 rad ; 1 rad ≈ 57,3°.
- **Longueur d'arc** : s = R·θ (θ en radians). **Vitesse** : v = R·ω.
> À retenir : ==dans toutes les formules de méca (v = Rω, s = Rθ), l'angle est en radians==. Vérifie le mode de ta calculatrice.

## Le triangle rectangle : SOH CAH TOA
$$ sin α = opposé / hypoténuse $$
$$ cos α = adjacent / hypoténuse $$
$$ tan α = opposé / adjacent $$
- **Pythagore** : hyp² = a² + b².
- Pour retrouver un angle : α = arctan(opposé / adjacent) (touche tan⁻¹).

## Le cercle trigonométrique
[[simu:trigo]]
- cos α = abscisse du point sur le cercle de rayon 1, sin α = ordonnée.
- **Relation fondamentale** : cos² α + sin² α = 1.
- cos est **pair** (cos(−α) = cos α), sin est **impair** (sin(−α) = −sin α).

## Les valeurs à connaître par cœur
| Angle | 0° | 30° | 45° | 60° | 90° |
| sin | 0 | 1/2 | √2/2 ≈ 0,707 | √3/2 ≈ 0,866 | 1 |
| cos | 1 | √3/2 | √2/2 | 1/2 | 0 |
| tan | 0 | √3/3 ≈ 0,577 | 1 | √3 ≈ 1,732 | — |

## N'importe quel triangle
- **Al-Kashi** (Pythagore généralisé) : $$ a² = b² + c² − 2bc·cos A $$
- **Loi des sinus** : a / sin A = b / sin B = c / sin C.
- Somme des angles : 180°.

## Formules utiles
- cos(a + b) = cos a·cos b − sin a·sin b ; sin(a + b) = sin a·cos b + cos a·sin b.
- sin 2a = 2 sin a·cos a ; cos 2a = cos² a − sin² a.
- **Décomposer une force** : Fx = F·cos α ; Fy = F·sin α (α mesuré depuis l'axe x).

## Exercices
? Une force de 500 N fait un angle de 30° avec l'horizontale. Calcule ses composantes.
= Fx = 500 × cos 30° ≈ **433 N** ; Fy = 500 × sin 30° = **250 N**.

? Une rampe monte de 0,6 m sur 4 m de longueur horizontale. Quel est son angle ?
= tan α = 0,6 / 4 = 0,15, donc α = arctan 0,15 ≈ **8,5°**.

? Convertis 1 500 tr/min en rad/s.
= ω = 1 500 × 2π / 60 ≈ **157 rad/s**.

? Dans un triangle, b = 80 mm, c = 120 mm et l'angle A entre eux vaut 60°. Calcule a.
= a² = 80² + 120² − 2·80·120·cos 60° = 6 400 + 14 400 − 9 600 = 11 200, donc **a ≈ 105,8 mm**.

? Quelle est la longueur d'arc parcourue par un point à 50 mm de l'axe quand la roue tourne de 90° ?
= θ = π/2 rad, s = 50 × π/2 ≈ **78,5 mm**.`
},
{
  id: "bib-ma-fonctions", matiere: "Mathématiques", categorie: "Analyse",
  titre: "Fonctions usuelles : affine, puissance, exponentielle, logarithme",
  contenu: `## Fonction affine : y = a·x + b
- **a** : pente (coefficient directeur) = Δy / Δx. **b** : ordonnée à l'origine.
- Une droite passant par (x1, y1) et (x2, y2) : a = (y2 − y1) / (x2 − x1).
- En méca : loi de Hooke σ = E·ε (droite passant par 0, pente E), ressort F = k·x.

## Fonctions puissance
- y = x² (parabole), y = x³, y = √x, y = 1/x (hyperbole).
- Exemples : énergie cinétique ½mv² (carré de la vitesse), traînée ½ρSCx·v², pression hydrostatique linéaire en profondeur.

## L'exponentielle
$$ e^(a+b) = e^a · e^b ; e^0 = 1 ; (e^x)' = e^x $$
- Croissance très rapide ; e^(−x) décroît vers 0 sans jamais l'atteindre.
- Forme typique d'un **régime transitoire** : y(t) = Y∞·(1 − e^(−t/τ)). Au bout de τ, 63 % ; au bout de 3τ, 95 % ; au bout de 5τ, 99 %.
[[tableau {"type":"courbe","titre":"Montée exponentielle : 1 − e^(−t/τ) avec τ = 1 s","x":{"nom":"t","unite":"s","min":0,"max":5},"y":{"nom":"y","unite":"%"},"f":"100*(1-exp(-x))","asymptote":100,"reperes":[{"x":1,"label":"τ : 63 %"},{"x":3,"label":"3τ : 95 %"}],"etapes":["On trace le temps en abscisse et la sortie en pourcentage.","La valeur finale est 100 % : la courbe s'en approche sans l'atteindre. À τ on a 63 %, à 3τ on a 95 %.","La courbe monte vite puis ralentit : c'est la signature d'une exponentielle."]}]]

## Le logarithme népérien (ln)
C'est la fonction inverse de l'exponentielle : y = e^x ⇔ x = ln y.
$$ ln(a·b) = ln a + ln b ; ln(a/b) = ln a − ln b ; ln(a^n) = n·ln a $$
- ln 1 = 0, ln e = 1 ; ln n'existe que pour x > 0.
- **log décimal** : log x = ln x / ln 10 ; log 10 = 1, log 1 000 = 3.
- **Décibels** : gain en dB = 20·log(Us/Ue) ; niveau sonore = 10·log(I/I0).

> Astuce : pour trouver t dans e^(−t/τ) = 0,1, on prend le ln des deux côtés : −t/τ = ln 0,1, donc t = τ·ln 10 ≈ 2,3τ.

## Exercices
? Un ressort s'allonge de 12 mm sous 60 N et de 20 mm sous 100 N. Quelle est sa raideur ?
= Pente : k = (100 − 60) / (20 − 12) = **5 N/mm** (la droite passe bien par 0).

? Un condensateur se charge avec τ = 2 s. Au bout de combien de temps atteint-il 95 % ?
= 95 % est atteint à 3τ, donc **≈ 6 s**.

? Résous e^(−t/4) = 0,5.
= −t/4 = ln 0,5 = −0,693, donc **t ≈ 2,77** (c'est la demi-vie : τ·ln 2).

? Un ampli fait passer un signal de 0,1 V à 10 V. Quel est son gain en dB ?
= 20·log(10/0,1) = 20·log 100 = **40 dB**.

? Si on double la vitesse d'une voiture, par combien est multipliée la traînée ?
= La traînée est en v², donc par **4**.`
},
{
  id: "bib-ma-derivees", matiere: "Mathématiques", categorie: "Analyse",
  titre: "Dérivées : pente, vitesse et optimisation",
  contenu: `## Ce que c'est
La dérivée f'(x) est la **pente de la tangente** à la courbe au point x : elle mesure à quelle vitesse f change quand x change.
$$ f'(x) = lim (f(x+h) − f(x)) / h  quand h → 0 $$
[[simu:derivee]]
- En méca : la vitesse est la dérivée de la position, l'accélération est la dérivée de la vitesse. v = dx/dt ; a = dv/dt.
- En élec : i = C·du/dt dans un condensateur, u = L·di/dt dans une bobine.

## Le tableau des dérivées
| f(x) | f'(x) |
| constante k | 0 |
| x^n | n·x^(n−1) |
| √x | 1 / (2√x) |
| 1/x | −1/x² |
| e^x | e^x |
| e^(ax) | a·e^(ax) |
| ln x | 1/x |
| sin x | cos x |
| cos x | −sin x |

## Les règles de calcul
- (u + v)' = u' + v' ; (k·u)' = k·u'.
- **Produit** : (u·v)' = u'·v + u·v'.
- **Quotient** : (u/v)' = (u'·v − u·v') / v².
- **Composée** : (f(u))' = u'·f'(u). Exemple : (sin ωt)' = ω·cos ωt.

## Variations et optimum
- f' > 0 : f croît ; f' < 0 : f décroît.
- ==Un maximum ou un minimum se trouve là où f' = 0== (puis on vérifie le changement de signe).
- **Équation de la tangente** en a : y = f'(a)·(x − a) + f(a).

## Exercices
? Dérive f(x) = 3x⁴ − 2x² + 7.
= f'(x) = **12x³ − 4x**.

? La position d'un mobile est x(t) = 2t² + 3t (en m, t en s). Donne sa vitesse et son accélération à t = 2 s.
= v = 4t + 3 = **11 m/s** ; a = 4 m/s² (constante).

? Dérive y(t) = 5·sin(10t).
= y' = 5 × 10 × cos(10t) = **50·cos(10t)**.

? Avec une tôle de 60 cm, on plie une gouttière à section rectangulaire (rebords de hauteur x). Quelle hauteur maximise la section ?
= Section S = x·(60 − 2x) = 60x − 2x². S' = 60 − 4x = 0 donc **x = 15 cm**, et S max = 15 × 30 = 450 cm².

? Dérive f(x) = x·e^(−x) et trouve son maximum.
= f' = e^(−x) − x·e^(−x) = (1 − x)·e^(−x), nulle en **x = 1**, où f vaut 1/e ≈ 0,37.`
},
{
  id: "bib-ma-integrales", matiere: "Mathématiques", categorie: "Analyse",
  titre: "Intégrales : aires, valeurs moyennes et travail",
  contenu: `## Ce que c'est
L'intégrale de a à b de f est **l'aire sous la courbe** (comptée négative sous l'axe). C'est l'opération inverse de la dérivée.
$$ ∫ de a à b f(x) dx = F(b) − F(a), avec F' = f $$
- F est une **primitive** de f (définie à une constante près).

## Primitives à connaître
| f(x) | F(x) |
| k | k·x |
| x^n (n ≠ −1) | x^(n+1) / (n+1) |
| 1/x | ln x |
| e^(ax) | e^(ax) / a |
| sin(ωx) | −cos(ωx) / ω |
| cos(ωx) | sin(ωx) / ω |

## En pratique
- **Distance parcourue** : x = ∫ v dt (aire sous la courbe de vitesse).
- **Travail** d'une force variable : W = ∫ F dx. Ressort : W = ∫ k·x dx = ½k·x².
- **Énergie** : E = ∫ P dt.
- **Valeur moyenne** : $$ f moy = 1/(b − a) · ∫ de a à b f(x) dx $$
- **Valeur efficace** (élec) : U eff = √(moyenne de u²). Pour une sinusoïde : U eff = U max / √2.
- **Centre de gravité** et **moments quadratiques** se calculent aussi par intégrales (I = ∫ y² dS).

## Quand on ne sait pas calculer : méthode des trapèzes
On découpe en petits intervalles de largeur h et on additionne des trapèzes : aire ≈ h·(f0/2 + f1 + … + f(n−1) + fn/2). C'est ce que fait un tableur ou un code de calcul.

## Exercices
? Calcule ∫ de 0 à 2 de 3x² dx.
= Primitive x³ : 2³ − 0³ = **8**.

? Un ressort de raideur 20 N/mm est comprimé de 15 mm. Quelle énergie stocke-t-il ?
= W = ½·k·x² = ½ × 20 000 N/m × 0,015² m² = **2,25 J**.

? Une voiture accélère uniformément de 0 à 20 m/s en 10 s. Quelle distance parcourt-elle ?
= Aire du triangle sous v(t) : ½ × 10 × 20 = **100 m**.

? Quelle est la valeur moyenne de f(x) = x² entre 0 et 3 ?
= ∫ = 3³/3 = 9, divisé par 3 : **3**.

? Le secteur fait 230 V efficaces. Quelle est sa tension maximale ?
= U max = 230 × √2 ≈ **325 V**.`
},
{
  id: "bib-ma-equadiff", matiere: "Mathématiques", categorie: "Analyse",
  titre: "Équations différentielles : régimes transitoires et vibrations",
  contenu: `## L'idée
Une équation différentielle relie une grandeur et ses dérivées. On la rencontre partout où **quelque chose évolue dans le temps** : charge d'un condensateur, refroidissement, vitesse d'un moteur, vibrations.

## 1er ordre : τ·y' + y = Y∞
$$ y(t) = Y∞ + (y0 − Y∞) · e^(−t/τ) $$
- **τ** (constante de temps) : à τ on a fait 63 % du chemin, à 5τ on considère le régime établi.
- Circuit RC : τ = R·C. Circuit RL : τ = L/R. Refroidissement : τ = m·c / (h·S).
- La tangente à l'origine coupe la valeur finale à t = τ : c'est comme ça qu'on lit τ sur un relevé.
[[tableau {"type":"courbe","titre":"Refroidissement d'une pièce de 200 °C dans un atelier à 20 °C, τ = 10 min","x":{"nom":"t","unite":"min","min":0,"max":50},"y":{"nom":"T","unite":"°C"},"f":"20+180*exp(-x/10)","asymptote":20,"reperes":[{"x":10,"label":"τ : il reste 37 % de l'écart"},{"x":30,"label":"3τ : il reste 5 %"}],"etapes":["Le temps en abscisse, la température en ordonnée.","La pièce tend vers la température de l'atelier, 20 °C.","L'écart à 20 °C est divisé par e ≈ 2,72 à chaque τ."]}]]

## 2e ordre : m·x'' + c·x' + k·x = 0 (masse, amortisseur, ressort)
$$ ω0 = √(k/m) ; ξ = c / (2√(k·m)) $$
- **ξ < 1** (sous-amorti) : ça oscille en s'atténuant. C'est le cas courant des structures (ξ ≈ 0,01 à 0,05).
- **ξ = 1** (critique) : retour le plus rapide sans dépasser (amortisseurs de porte, de voiture ≈ 0,3 à 0,7).
- **ξ > 1** (sur-amorti) : retour lent, sans oscillation.
- Sans amortissement : x(t) = X·cos(ω0·t + φ), fréquence propre f0 = ω0 / 2π.

[[simu:oscillateur]]

## Méthode générale (1er ordre)
1. Mettre l'équation sous la forme τ·y' + y = Y∞ pour lire τ et Y∞.
2. Écrire y(t) = Y∞ + (y0 − Y∞)·e^(−t/τ).
3. Utiliser la condition initiale y0.

## Exercices
? Un circuit RC a R = 10 kΩ et C = 100 µF. Quelle est sa constante de temps, et quand le condensateur est-il chargé ?
= τ = R·C = 10 000 × 100·10⁻⁶ = **1 s** ; chargé à 99 % après 5τ ≈ **5 s**.

? Un moteur suit τ·ω' + ω = 300 rad/s avec τ = 0,5 s, et part de 0. Quelle est sa vitesse à t = 1 s ?
= ω = 300·(1 − e^(−2)) = 300 × 0,865 ≈ **259 rad/s**.

? Une masse de 4 kg sur un ressort de 1 600 N/m : quelle est la fréquence propre ?
= ω0 = √(1600/4) = 20 rad/s, donc f0 = 20 / 2π ≈ **3,2 Hz**.

? Même système, avec un amortisseur de c = 80 N·s/m. Quel est le régime ?
= ξ = 80 / (2√(1600 × 4)) = 80 / 160 = **0,5** : sous-amorti, ça oscille un peu puis s'arrête.

? Une pièce à 200 °C refroidit dans un atelier à 20 °C avec τ = 10 min. Quelle est sa température après 20 min ?
= T = 20 + 180·e^(−2) = 20 + 180 × 0,135 ≈ **44 °C**.`
},
{
  id: "bib-ma-vecteurs", matiere: "Mathématiques", categorie: "Géométrie et trigonométrie",
  titre: "Vecteurs : produit scalaire et produit vectoriel",
  contenu: `## Un vecteur
Une direction, un sens et une norme. En composantes : V = (Vx, Vy, Vz).
$$ ‖V‖ = √(Vx² + Vy² + Vz²) $$
- **Somme** : on additionne composante par composante (c'est la résultante des forces).
- **Vecteur unitaire** : u = V / ‖V‖ (norme 1, donne juste la direction).

## Produit scalaire : un nombre
$$ U · V = Ux·Vx + Uy·Vy + Uz·Vz = ‖U‖·‖V‖·cos θ $$
- Nul si les vecteurs sont **perpendiculaires**.
- Sert à **projeter** : la composante de F selon u (unitaire) vaut F · u.
- En méca : **travail** W = F · d ; **puissance** P = F · v.

## Produit vectoriel : un vecteur
$$ U ∧ V = (Uy·Vz − Uz·Vy ; Uz·Vx − Ux·Vz ; Ux·Vy − Uy·Vx) $$
- Perpendiculaire à U et à V, norme ‖U‖·‖V‖·sin θ, sens donné par la **règle de la main droite** (ou du tire-bouchon).
- Nul si les vecteurs sont **parallèles**.
- En méca : **moment** d'une force M(A) = AB ∧ F (B point d'application) ; vitesse d'un point d'un solide v(B) = v(A) + BA ∧ ω.
> Astuce : le produit vectoriel **n'est pas commutatif** : U ∧ V = −(V ∧ U). Pour les vecteurs de base : x ∧ y = z, y ∧ z = x, z ∧ x = y.

## Exercices
? Calcule la norme de V = (3 ; 4 ; 12).
= √(9 + 16 + 144) = √169 = **13**.

? F = (100 ; 50 ; 0) N déplace son point d'application de d = (2 ; −1 ; 0) m. Quel est le travail ?
= W = 100×2 + 50×(−1) + 0 = **150 J**.

? Une force F = (0 ; −200 ; 0) N s'applique en B, avec AB = (0,3 ; 0 ; 0) m. Calcule le moment en A.
= M = AB ∧ F = (0×0 − 0×(−200) ; 0×0 − 0,3×0 ; 0,3×(−200) − 0×0) = **(0 ; 0 ; −60) N·m** : 60 N·m autour de z, sens horaire.

? Les vecteurs (2 ; 3 ; 0) et (3 ; −2 ; 5) sont-ils perpendiculaires ?
= Produit scalaire : 6 − 6 + 0 = 0, donc **oui**.

? Un câble tire avec 1 000 N dans la direction (3 ; 4 ; 0). Donne les composantes de la force.
= Unitaire : (3 ; 4 ; 0) / 5 = (0,6 ; 0,8 ; 0), donc F = **(600 ; 800 ; 0) N**.`
},
{
  id: "bib-ma-complexes", matiere: "Mathématiques", categorie: "Algèbre",
  titre: "Nombres complexes : calcul et impédances",
  contenu: `## La base
On pose **j² = −1** (en élec on écrit j pour ne pas confondre avec le courant i).
$$ z = a + j·b ; |z| = √(a² + b²) ; arg z = arctan(b/a) $$
- **a** : partie réelle, **b** : partie imaginaire. On le dessine comme un point (a, b) du plan.
- **Forme polaire** : z = r·e^(jθ) = r·(cos θ + j sin θ) ; r = module, θ = argument.
> Piège : arctan(b/a) ne donne le bon angle que si a > 0. Si a < 0, ajoute 180°.

## Les opérations
- **Addition** : en forme algébrique (on additionne parties réelles et imaginaires).
- **Multiplication** : en forme polaire, ==on multiplie les modules et on additionne les arguments==.
- **Division** : on divise les modules et on soustrait les arguments.
- **Conjugué** : z* = a − j·b ; z·z* = |z|².

## Pourquoi en électricité
En régime sinusoïdal, une tension u(t) = U√2·cos(ωt + φ) se représente par le complexe U·e^(jφ) : les dérivées deviennent des multiplications par jω.
| Composant | Impédance Z | Déphasage |
| Résistance R | R | 0° |
| Bobine L | jLω | +90° (u en avance) |
| Condensateur C | 1 / (jCω) = −j/(Cω) | −90° (u en retard) |
- Loi d'Ohm complexe : U = Z·I. En série, les impédances s'additionnent.
- Le même outil sert en **vibrations** (réponse en fréquence) et en **automatique** (Laplace, Bode).

## Exercices
? Calcule (3 + 2j) + (1 − 5j) et (3 + 2j)(1 − 5j).
= Somme : **4 − 3j**. Produit : 3 − 15j + 2j − 10j² = 3 − 13j + 10 = **13 − 13j**.

? Donne le module et l'argument de z = 1 + j.
= |z| = √2 ≈ 1,414 ; arg = arctan 1 = **45°**. Donc z = √2·e^(jπ/4).

? R = 30 Ω en série avec L = 0,127 H, sous 50 Hz. Calcule l'impédance.
= Lω = 0,127 × 2π × 50 ≈ 40 Ω, donc Z = 30 + 40j, |Z| = **50 Ω**, déphasage arctan(40/30) ≈ **53°**.

? Avec ce circuit sous 230 V, quel courant circule ?
= I = U / |Z| = 230 / 50 = **4,6 A**, en retard de 53° sur la tension.

? Calcule 1/j.
= 1/j = j/j² = **−j**. C'est pour ça que 1/(jCω) = −j/(Cω).`
},
{
  id: "bib-ma-systemes", matiere: "Mathématiques", categorie: "Algèbre",
  titre: "Systèmes linéaires et matrices",
  contenu: `## Un système linéaire
Plusieurs équations du 1er degré avec plusieurs inconnues. En statique plane, les 3 équations du PFS forment un système de ce type.
- **Substitution** : on isole une inconnue dans une équation et on la remplace dans les autres.
- **Combinaison** : on additionne des équations multipliées pour faire disparaître une inconnue.

## Écriture matricielle
Le système s'écrit A·X = B, avec A la matrice des coefficients, X les inconnues et B le second membre.
$$ det [a b ; c d] = a·d − b·c $$
- Si det A ≠ 0 : **une seule solution**. Si det A = 0 : aucune ou une infinité (en statique : mécanisme ou hyperstatique).
- **Règle de Cramer** (2×2) : x = det(B remplacé dans la colonne 1) / det A ; y = det(B dans la colonne 2) / det A.

## Le pivot de Gauss
Méthode universelle (c'est ce que font les logiciels) : on élimine une inconnue après l'autre pour obtenir un système en escalier, puis on remonte.

## Produit de matrices
Ligne × colonne : l'élément (i, j) de A·B est la somme des produits de la ligne i de A par la colonne j de B.
- A·B ≠ B·A en général.
- Les **éléments finis** résolvent K·U = F : K matrice de raideur, U déplacements, F efforts. Même principe, avec des milliers d'inconnues.

## Exercices
? Résous : x + y = 10 et 2x − y = 5.
= En additionnant : 3x = 15 donc **x = 5**, puis **y = 5**.

? Calcule le déterminant de [3 2 ; 1 4].
= 3×4 − 2×1 = **10**.

? Une poutre de 3 m porte 600 N à 1 m de A. Écris le système et résous-le.
= RA + RB = 600 et 3·RB = 600 × 1. Donc **RB = 200 N**, **RA = 400 N**.

? Résous avec Cramer : 2x + 3y = 8 et x − y = −1.
= det = 2×(−1) − 3×1 = −5. x = (8×(−1) − 3×(−1)) / −5 = (−8 + 3) / −5 = **1**. y = (2×(−1) − 8×1) / −5 = −10 / −5 = **2**.

? Calcule [1 2 ; 0 1] × [3 ; 4].
= (1×3 + 2×4 ; 0×3 + 1×4) = **(11 ; 4)**.`
},
{
  id: "bib-ma-stats", matiere: "Mathématiques", categorie: "Probabilités et statistiques",
  titre: "Statistiques : moyenne, écart-type, loi normale et capabilité",
  contenu: `## Résumer une série de mesures
$$ moyenne x̄ = (x1 + x2 + … + xn) / n $$
$$ écart-type σ = √( Σ (xi − x̄)² / (n − 1) ) $$
- La **moyenne** dit où on est ; l'**écart-type** dit à quel point ça disperse.
- **Étendue** : max − min. **Médiane** : la valeur du milieu (insensible aux valeurs aberrantes).

## La loi normale (courbe en cloche)
La plupart des cotes usinées en série suivent une loi normale autour de la moyenne :
- **68 %** des pièces entre x̄ ± 1σ ;
- **95 %** entre x̄ ± 2σ ;
- **99,7 %** entre x̄ ± 3σ.
[[tableau {"type":"courbe","titre":"Loi normale centrée réduite","x":{"nom":"écart en σ","min":-4,"max":4},"y":{"nom":"densité"},"f":"exp(-x^2/2)/sqrt(2*pi)","reperes":[{"x":-1,"label":"−1σ"},{"x":1,"label":"+1σ : 68 % entre les deux"},{"x":3,"label":"+3σ"}],"etapes":["En abscisse, l'écart à la moyenne compté en écarts-types.","Entre −1σ et +1σ on trouve 68 % des pièces, entre −3σ et +3σ presque toutes.","La cloche est symétrique et centrée sur la moyenne."]}]]

## Capabilité d'un procédé
$$ Cp = IT / (6σ) $$
$$ Cpk = min(Ts − x̄ ; x̄ − Ti) / (3σ) $$
- **Cp** : la machine est-elle assez précise ? **Cpk** : est-elle aussi bien **centrée** ?
- Exigence courante : Cpk ≥ 1,33 (soit 4σ de chaque côté).

## Cumul de tolérances
- **Au pire des cas** (arithmétique) : IT total = somme des IT. Sûr mais coûteux.
- **Statistique** (quadratique) : IT total = √(somme des IT²). Réaliste pour beaucoup de pièces indépendantes.
> À retenir : ==le cumul statistique permet des tolérances plus larges sur chaque pièce==, au prix d'un tout petit risque de rebut.

## Probabilités de base
- P(A et B) = P(A) × P(B) si indépendants. P(A ou B) = P(A) + P(B) − P(A et B).
- Fiabilité de composants **en série** : R = R1 × R2 × … (tout doit marcher). **En parallèle** (redondance) : 1 − R = (1 − R1)(1 − R2).

## Exercices
? Cinq mesures : 20,02 ; 19,98 ; 20,01 ; 20,00 ; 19,99 mm. Calcule la moyenne.
= Somme 100,00 / 5 = **20,00 mm**.

? Pour cette série, calcule l'écart-type.
= Écarts² : 0,0004 + 0,0004 + 0,0001 + 0 + 0,0001 = 0,001. Divisé par 4 : 0,00025, racine : **σ ≈ 0,016 mm**.

? La cote est 20 ± 0,05 mm. Calcule Cp et Cpk avec x̄ = 20,00 et σ = 0,016.
= Cp = 0,10 / (6 × 0,016) ≈ **1,04**. Centré, donc Cpk = Cp ≈ 1,04 : précision **insuffisante** pour 1,33.

? Quatre pièces empilées ont chacune IT = 0,1 mm. Donne l'IT de l'empilement au pire et en statistique.
= Au pire : **0,4 mm**. Statistique : √(4 × 0,01) = **0,2 mm**.

? Deux pompes de fiabilité 0,9 sont montées en secours l'une de l'autre. Quelle est la fiabilité ?
= 1 − (0,1 × 0,1) = **0,99**.`
},
{
  id: "bib-ma-geometrie", matiere: "Mathématiques", categorie: "Géométrie et trigonométrie",
  titre: "Aires, volumes et centres de gravité",
  contenu: `## Aires
| Forme | Aire |
| Rectangle b × h | b·h |
| Triangle | b·h / 2 |
| Disque de diamètre d | π·d² / 4 |
| Couronne D, d | π·(D² − d²) / 4 |
| Trapèze (bases a et b, hauteur h) | (a + b)·h / 2 |
| Secteur d'angle θ (rad) | θ·R² / 2 |

## Volumes et surfaces
| Solide | Volume | Surface |
| Cylindre (d, h) | π·d²·h / 4 | π·d·h + π·d²/2 |
| Cône (R, h) | π·R²·h / 3 | — |
| Sphère (R) | 4/3·π·R³ | 4·π·R² |
| Prisme | aire de base × h | — |
- **Masse** = volume × masse volumique (acier ≈ 7 850 kg/m³, alu ≈ 2 700, PA6 ≈ 1 140).

## Centre de gravité d'une surface composée
$$ xG = Σ (Ai · xi) / Σ Ai $$
- On découpe en formes simples, on prend le centre de chacune, on fait la moyenne **pondérée par les aires**. Un trou compte avec une aire **négative**.
- Triangle : G aux 2/3 depuis le sommet (1/3 depuis la base).

## Moment quadratique (pour la RDM)
- Rectangle b × h, axe au centre parallèle à b : I = b·h³ / 12.
- Disque plein : I = π·d⁴ / 64 ; tube : π·(D⁴ − d⁴) / 64.
- **Théorème de Huygens** (axe décalé de d) : I = I G + A·d².
> À retenir : ==la hauteur compte au cube==. Une planche posée sur la tranche est bien plus raide qu'à plat.

## Exercices
? Quelle est la section d'un rond de 20 mm de diamètre ?
= π × 20² / 4 ≈ **314 mm²**.

? Quelle est la masse d'une barre d'acier de Ø 40 mm et 1 m de long ?
= V = π × 0,04² / 4 × 1 ≈ 1,257·10⁻³ m³, donc m ≈ 1,257·10⁻³ × 7 850 ≈ **9,9 kg**.

? Une plaque en L : un rectangle 100 × 20 (centre en x = 50) et un rectangle 20 × 80 (centre en x = 10). Calcule xG.
= Aires 2 000 et 1 600. xG = (2 000 × 50 + 1 600 × 10) / 3 600 = 116 000 / 3 600 ≈ **32,2 mm**.

? Compare I d'une planche 100 × 20 mm à plat et sur la tranche.
= À plat : 100 × 20³ / 12 ≈ 66 700 mm⁴. Sur la tranche : 20 × 100³ / 12 ≈ 1 667 000 mm⁴, soit **25 fois plus raide**.

? Volume d'un réservoir cylindrique de Ø 600 mm et 1,2 m de haut, en litres ?
= π × 0,6² / 4 × 1,2 ≈ 0,339 m³, soit **≈ 339 L**.`
},
{
  id: "bib-ma-numerique", matiere: "Mathématiques", categorie: "Analyse",
  titre: "Approximations, ordres de grandeur et méthodes numériques",
  contenu: `## Approximations utiles (x petit devant 1)
- (1 + x)^n ≈ 1 + n·x. Exemple : √1,02 ≈ 1,01.
- **Petits angles** (en radians) : sin x ≈ x, tan x ≈ x, cos x ≈ 1 − x²/2. Valable jusqu'à 10° environ (erreur < 0,5 %).
- e^x ≈ 1 + x ; ln(1 + x) ≈ x.
- **Développement limité** (Taylor) : f(a + h) ≈ f(a) + h·f'(a) + h²/2·f''(a).

## Ordres de grandeur et vérification
- Avant de calculer, estime le résultat à la louche. Après, compare : un facteur 1 000 trahit souvent une erreur d'unité (mm et m, MPa et Pa).
- **Analyse dimensionnelle** : les deux côtés d'une formule ont la même unité. N·m = J ; Pa = N/m² ; W = J/s.
- **Chiffres significatifs** : ne donne pas plus de précision que les données (3 chiffres suffisent presque toujours).

## Résoudre f(x) = 0 quand on ne sait pas isoler x
- **Dichotomie** : on part d'un intervalle où f change de signe, on coupe en deux, on garde la moitié où il y a le changement de signe. Lent mais sûr.
- **Newton** : on suit la tangente. $$ x(n+1) = x(n) − f(x(n)) / f'(x(n)) $$ Très rapide si on part près de la solution.

## Calculer une dérivée ou une intégrale à partir de mesures
- **Dérivée** : f'(x) ≈ (f(x + h) − f(x − h)) / (2h). C'est comme ça qu'on tire une vitesse d'un relevé de position.
- **Intégrale** : méthode des trapèzes (voir la fiche Intégrales).
- **Équation différentielle** (méthode d'Euler) : y(t + Δt) ≈ y(t) + Δt·y'(t). C'est le cœur des simulations.

## Exercices
? Un pendule oscille de 5°. Quelle erreur fait-on en remplaçant sin θ par θ ?
= 5° = 0,0873 rad ; sin = 0,0872. Erreur ≈ **0,13 %**, négligeable.

? Estime √(1,06) sans calculatrice.
= (1 + 0,06)^(1/2) ≈ 1 + 0,03 = **1,03** (la vraie valeur est 1,0296).

? Fais deux itérations de Newton pour x² − 2 = 0 en partant de x = 1.
= f' = 2x. x1 = 1 − (−1)/2 = 1,5. x2 = 1,5 − 0,25/3 ≈ **1,4167** (√2 = 1,4142).

? Une position vaut 1,20 m à t = 2,0 s et 1,50 m à t = 2,2 s. Estime la vitesse à 2,1 s.
= v ≈ (1,50 − 1,20) / 0,2 = **1,5 m/s**.

? Vérifie l'unité de ½·m·v².
= kg × (m/s)² = kg·m²/s² = (kg·m/s²)·m = N·m = **J**. Cohérent avec une énergie.`
},
{
  id: "bib-mg-exos-1", matiere: "Mécanique générale", categorie: "Exercices corrigés",
  titre: "Cahier d'exercices méca (1) : statique et RDM",
  contenu: `## Comment s'en servir
Essaie chaque exercice sur papier avant d'ouvrir la réponse, puis note-le **✓ Réussi** ou **✗ À revoir** : ceux à revoir remontent sur l'accueil. Les rappels de cours sont dans les fiches Statique (Mécanique générale) et Résistance des matériaux.

## Statique
? Une échelle de 3 m et 15 kg est posée contre un mur lisse, avec un angle de 60° par rapport au sol. Quelle est la réaction du mur ?
= Moments au pied : le poids (150 N) agit à 1,5 × cos 60° = 0,75 m ; la réaction du mur (horizontale) agit à 3 × sin 60° ≈ 2,6 m. R mur = 150 × 0,75 / 2,6 ≈ **43 N**.
Le sol doit fournir 43 N de frottement : il faut f ≥ 43/150 ≈ 0,29.

? Une clé de 250 mm serre un écrou avec 80 N au bout. Quel couple de serrage ?
= C = 80 × 0,25 = **20 N·m**.

? Un palan soulève 400 kg avec 4 brins porteurs. Quel effort au bout du câble (frottements négligés) ?
= Poids ≈ 3 924 N, divisé par 4 brins : **≈ 981 N**.

? Un bloc de 50 kg est posé sur un plan incliné à 20°, avec f = 0,3. Glisse-t-il ?
= Il glisse si tan 20° > f. tan 20° ≈ 0,36 > 0,3 : **oui, il glisse**.

## Résistance des matériaux
? Un tirant en acier S235 de Ø 12 mm supporte 15 kN. Quelle contrainte ? Avec un coefficient de sécurité de 2, est-ce bon ?
= S = π × 12²/4 ≈ 113 mm², σ = 15 000 / 113 ≈ **133 MPa**. Admissible : 235 / 2 = 117 MPa. **Non**, il faut passer à Ø 14 (σ ≈ 97 MPa).

? Ce même tirant mesure 2 m. De combien s'allonge-t-il sous 15 kN (Ø 12) ?
= ΔL = σ·L / E = 133 × 2 000 / 210 000 ≈ **1,27 mm**.

? Une poutre rectangulaire 40 × 80 mm (h = 80), 2 m entre appuis, porte 8 kN au milieu. Quelle contrainte maxi ?
= Mf max = F·L/4 = 8 000 × 2 000 / 4 = 4·10⁶ N·mm. I/v = b·h²/6 = 40 × 80² / 6 ≈ 42 667 mm³. σ = 4·10⁶ / 42 667 ≈ **94 MPa**.

? Un arbre plein de Ø 30 mm transmet 150 N·m. Quelle contrainte de torsion ?
= τ = 16·C / (π·d³) = 16 × 150 000 / (π × 27 000) ≈ **28 MPa**.

? Une goupille de Ø 8 mm travaille en double cisaillement sous 10 kN. Quelle contrainte ?
= Deux sections : S = 2 × 50,3 ≈ 100,5 mm², τ = 10 000 / 100,5 ≈ **99,5 MPa**.`
},
{
  id: "bib-mg-exos-2", matiere: "Mécanique générale", categorie: "Exercices corrigés",
  titre: "Cahier d'exercices méca (2) : cinématique, dynamique et énergie",
  contenu: `## Comment s'en servir
Même principe : cherche, ouvre la réponse, puis note **✓ Réussi** ou **✗ À revoir**.

## Cinématique
? Une voiture passe de 0 à 100 km/h en 10 s. Quelle accélération moyenne ?
= 100 km/h ≈ 27,8 m/s, donc a = 27,8 / 10 ≈ **2,8 m/s²**.

? Une meule de Ø 200 mm tourne à 3 000 tr/min. Quelle est la vitesse de coupe en périphérie ?
= ω = 3 000 × 2π / 60 ≈ 314 rad/s ; v = R·ω = 0,1 × 314 ≈ **31,4 m/s**.

? Un objet tombe d'une hauteur de 5 m. Avec quelle vitesse touche-t-il le sol ?
= v = √(2·g·h) = √(2 × 9,81 × 5) ≈ **9,9 m/s**.

? Un réducteur a un pignon de 20 dents qui entraîne une roue de 60 dents. Le moteur tourne à 1 500 tr/min : vitesse de sortie ?
= Rapport 20/60 = 1/3, donc **500 tr/min** (et le couple est multiplié par 3, aux pertes près).

## Dynamique
? Quelle force faut-il pour accélérer un chariot de 200 kg à 1,5 m/s² (frottements négligés) ?
= F = m·a = 200 × 1,5 = **300 N**.

? Un ascenseur de 800 kg monte en accélérant à 1 m/s². Quelle est la tension du câble ?
= T − m·g = m·a, donc T = 800 × (9,81 + 1) ≈ **8 650 N**.

? Un volant d'inertie J = 2 kg·m² doit passer de 0 à 100 rad/s en 5 s. Quel couple moteur ?
= Accélération angulaire 20 rad/s² ; C = J·α = 2 × 20 = **40 N·m**.

## Énergie et puissance
? Un moteur monte 500 kg de 10 m en 20 s. Quelle puissance utile ?
= W = m·g·h = 500 × 9,81 × 10 ≈ 49 050 J ; P = 49 050 / 20 ≈ **2,45 kW**.

? Avec un rendement global de 0,75, quelle puissance électrique absorbe-t-il ?
= P abs = 2,45 / 0,75 ≈ **3,3 kW**.

? Une voiture de 1 200 kg roule à 90 km/h. Quelle énergie les freins doivent-ils dissiper pour l'arrêter ?
= v = 25 m/s ; E = ½ × 1 200 × 25² = **375 kJ**.

? Un moteur donne 15 kW à 1 450 tr/min. Quel couple sur l'arbre ?
= ω ≈ 151,8 rad/s ; C = P / ω = 15 000 / 151,8 ≈ **99 N·m**.`
},
]);
