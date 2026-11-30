/* Partie Matériaux des cours d'exemple (ajoutée à la liste de exemples.js). */
window.SCHEMAS = Object.assign(window.SCHEMAS || {}, {
  "wohler": `<svg viewBox="0 0 340 200" xmlns="http://www.w3.org/2000/svg" font-family="Helvetica,Arial" font-size="12">
  <line x1="44" y1="170" x2="325" y2="170" stroke="#2b2420" stroke-width="1.5"/><line x1="44" y1="170" x2="44" y2="14" stroke="#2b2420" stroke-width="1.5"/>
  <path d="M50 34 Q120 50 170 104 Q200 124 230 126 L320 126" fill="none" stroke="#e8693a" stroke-width="3"/>
  <line x1="44" y1="126" x2="320" y2="126" stroke="#8a7d73" stroke-dasharray="4 4"/>
  <text x="6" y="130">σD</text><text x="236" y="118" fill="#23704a">limite d'endurance</text>
  <text x="70" y="160" fill="#b0382c">rupture</text><text x="248" y="160" fill="#23704a">pas de rupture</text>
  <text x="322" y="190" text-anchor="end">N cycles (échelle log)</text><text x="20" y="14">σ</text></svg>`,
  "galvanique": `<svg viewBox="0 0 340 120" xmlns="http://www.w3.org/2000/svg" font-family="Helvetica,Arial" font-size="12">
  <defs><linearGradient id="gg" x1="0" x2="1"><stop offset="0" stop-color="#d6455d"/><stop offset="1" stop-color="#2f8f6b"/></linearGradient></defs>
  <rect x="20" y="40" width="300" height="16" rx="8" fill="url(#gg)"/>
  <text x="20" y="30" fill="#d6455d">moins noble (se corrode)</text><text x="320" y="30" text-anchor="end" fill="#2f8f6b">plus noble (protégé)</text>
  <text x="20" y="80">Mg</text><text x="56" y="80">Zn</text><text x="92" y="80">Al</text><text x="128" y="80">Acier</text><text x="178" y="80">Pb</text><text x="210" y="80">Cu</text><text x="246" y="80">Inox</text><text x="290" y="80">Au</text>
  <text x="20" y="108" fill="#8a7d73">ordre indicatif dans l'eau de mer</text></svg>`
});

window.EXEMPLES = (window.EXEMPLES || []).concat([
{
  id: "ex-mat-familles", matiere: "Matériaux", categorie: "Généralités",
  titre: "Les grandes familles de matériaux",
  contenu: `## Quatre familles
- **Métaux** : liaison métallique. Bons conducteurs, ductiles, tenaces, usinables. Aciers, fontes, aluminium, cuivre, titane.
- **Polymères** : longues chaînes carbonées. Légers, isolants, faciles à mouler, mais peu rigides et sensibles à la chaleur.
- **Céramiques et verres** : liaisons ioniques ou covalentes. Très durs, résistent à la chaleur et à l'usure, mais **fragiles**.
- **Composites** : association de deux matériaux, souvent des fibres dans une résine. Légers et très performants dans le sens des fibres.

## Ordres de grandeur à connaître
| Matériau | Masse volumique (g/cm³) | Module E (GPa) |
|---|---|---|
| Acier | 7,85 | 210 |
| Fonte grise | 7,2 | 90 à 130 |
| Aluminium | 2,7 | 70 |
| Titane | 4,5 | 110 |
| Cuivre | 8,9 | 120 |
| Polyamide (PA6) | 1,1 | 2 à 3 |
| Résine époxy | 1,2 | 3 |
| Verre | 2,5 | 70 |
| Alumine (céramique) | 3,9 | 380 |
| Carbone/époxy (sens des fibres) | 1,6 | 120 à 140 |
| Bois (sens du fil) | 0,5 | 10 |

> À retenir : ==l'acier est 3 fois plus rigide que l'aluminium, mais aussi 3 fois plus lourd==. À masse égale, leur rigidité est presque la même.

> Astuce : pour retenir les masses volumiques, pense « alu 2,7 · titane 4,5 · acier 7,8 » : environ 1, 2 et 3 fois celle de l'alu.

## Exercices
? Pourquoi une céramique casse-t-elle net au lieu de se tordre ?
= Ses liaisons ne permettent presque pas de **déformation plastique** : une fissure se propage sans être freinée. C'est un matériau **fragile**.

? Une barre d'acier et une barre d'alu ont la même section et la même charge. Laquelle s'allonge le plus ?
= L'**aluminium**, environ 3 fois plus, car son module E est 3 fois plus faible (70 contre 210 GPa).`
},
{
  id: "ex-mat-essais", matiere: "Matériaux", categorie: "Propriétés et essais",
  titre: "Essais mécaniques : traction, dureté, résilience, fatigue",
  contenu: `## Essai de traction
On tire sur une éprouvette normalisée jusqu'à la rupture. On en tire :
- **E** : module d'Young (rigidité), pente de la partie droite
- **Re** (ou Rp0,2) : limite d'élasticité, début de la déformation permanente
- **Rm** : résistance maximale à la traction
- **A %** : allongement après rupture, mesure la **ductilité**

[[schema:courbe-traction|Courbe contrainte-déformation d'un acier]]

> À retenir : Rp0,2 est la contrainte qui laisse **0,2 % de déformation permanente**. On l'utilise quand il n'y a pas de palier net (aluminium, inox).

[[simu:traction]]

## Essais de dureté
On enfonce un pénétrateur et on mesure l'empreinte.
| Essai | Pénétrateur | Usage |
|---|---|---|
| Brinell (HB) | bille | matériaux tendres et moyens, fontes |
| Vickers (HV) | pyramide en diamant | tous matériaux, couches minces |
| Rockwell C (HRC) | cône en diamant | aciers trempés, contrôle rapide en atelier |

> Astuce : pour un acier, ==Rm (MPa) ≈ 3,3 × HB==. Pratique pour estimer la résistance d'une pièce avec un simple duromètre.

## Essai de résilience (Charpy)
Un mouton-pendule casse une éprouvette entaillée. L'énergie absorbée **KV** (en joules) mesure la **ténacité** au choc.

> Attention : beaucoup d'aciers deviennent **fragiles à froid** (transition ductile-fragile). C'est pour ça qu'on précise la température d'essai : S355**J2** garantit 27 J à −20 °C.

## Fatigue
Une pièce soumise à des efforts répétés peut casser **bien en dessous de Re**. La courbe de Wöhler donne le nombre de cycles avant rupture selon la contrainte.

[[schema:wohler|Courbe de Wöhler : sous la limite d'endurance σD, l'acier ne casse plus]]

> Attention : les **entailles**, gorges, filetages et rayures concentrent les contraintes et font démarrer les fissures de fatigue. Un bon rayon de raccordement et un bon état de surface allongent la vie de la pièce.

## Fluage
À chaud et sous charge constante, un matériau s'allonge lentement avec le temps. Critique pour les aubes de turbine, les chaudières, et les plastiques même à température ambiante.

## Exercices
? Un acier mesure 200 HB. Estime sa résistance Rm.
= Rm ≈ 3,3 × 200 ≈ **660 MPa**.

? Que garantit la désignation S275JR ?
= Re ≥ **275 MPa** et une résilience de **27 J à +20 °C** (JR).

? Pourquoi un arbre casse-t-elle souvent au niveau d'un épaulement ?
= L'angle vif concentre les contraintes : c'est là que démarre la **fissure de fatigue**. Il faut un rayon de raccordement.`
},
{
  id: "ex-mat-fer-carbone", matiere: "Matériaux", categorie: "Métaux ferreux",
  titre: "Aciers et fontes : structure et traitements",
  contenu: `## Acier ou fonte ?
- **Acier** : fer + moins de **2,1 %** de carbone. Se forge, se soude (si peu de carbone), se trempe.
- **Fonte** : fer + plus de **2,1 %** de carbone. Se moule très bien, amortit les vibrations, mais se soude mal.

## Les constituants à connaître
- **Ferrite** : fer presque pur, douce et ductile.
- **Cémentite** (Fe₃C) : très dure et fragile.
- **Perlite** : lamelles de ferrite et de cémentite. Un acier à ==0,77 % de carbone== est 100 % perlitique (point eutectoïde, 727 °C).
- **Austénite** : forme du fer à haute température, c'est elle qu'on obtient avant une trempe.
- **Martensite** : obtenue par refroidissement rapide de l'austénite. **Très dure**, c'est le but de la trempe.

## Traitements dans la masse
- **Trempe** : chauffage dans le domaine austénitique (environ 30 à 50 °C au-dessus de la transformation), puis refroidissement rapide (eau, huile, air selon l'acier).
- **Revenu** : réchauffage entre 150 et 650 °C après trempe. Plus il est chaud, plus on gagne en ténacité et plus on perd en dureté.
- **Recuit** : chauffage puis refroidissement très lent. L'acier redevient doux, usinable, sans contraintes internes.
- **Normalisation** : chauffage puis refroidissement à l'air. Affine le grain après forgeage ou soudage.

> À retenir : ==trempe + revenu = « traitement d'amélioration »==. C'est le duo classique des arbres et pignons en 42CrMo4.

## Traitements de surface
On durcit la peau en gardant un cœur tenace : idéal contre l'usure et la fatigue.
- **Cémentation** : on enrichit la surface en carbone, puis on trempe. Pour des aciers à bas carbone (16NiCr6, 20MnCr5). Engrenages de boîte de vitesses.
- **Nitruration** : diffusion d'azote vers 500 à 570 °C, **sans trempe**, donc très peu de déformation. Couche très dure mais fine.
- **Trempe superficielle par induction** : on chauffe seulement la surface puis on refroidit. Aciers à 0,35 à 0,55 % C (C45, 42CrMo4).

> Astuce : « cémentation = carbone + trempe, nitruration = azote sans trempe ». Si la pièce ne doit pas bouger d'un micron, pense nitruration.

## Les fontes
- **EN-GJL** : fonte à graphite **lamellaire** (fonte grise). Amortit bien, fragile en traction. Bâtis de machines. EN-GJL-250 : Rm = 250 MPa.
- **EN-GJS** : fonte à graphite **sphéroïdal**. Presque aussi tenace qu'un acier. Vilebrequins, pièces de suspension. EN-GJS-400-15 : Rm = 400 MPa, A = 15 %.

> Attention : la fonte grise casse sans prévenir en traction ou au choc. On la fait travailler en **compression**.

## Exercices
? Pourquoi cémente-t-on un 20MnCr5 plutôt que de le tremper directement ?
= Avec 0,20 % de carbone, il ne prend presque pas la trempe. La cémentation apporte le carbone **en surface** : peau dure, cœur tenace.

? Une pièce de précision ne doit pas se déformer au traitement. Lequel choisir ?
= La **nitruration**, car il n'y a pas de trempe donc très peu de déformation.

? Que signifie EN-GJS-500-7 ?
= Fonte à graphite sphéroïdal, Rm = **500 MPa**, allongement A = **7 %**.`
},
{
  id: "ex-mat-non-ferreux", matiere: "Matériaux", categorie: "Métaux non ferreux",
  titre: "Aluminium, titane, cuivre et superalliages",
  contenu: `## Alliages d'aluminium
Légers (2,7 g/cm³), ne rouillent pas, faciles à usiner. Désignés par 4 chiffres, le premier donne l'élément d'alliage principal.
| Série | Élément principal | Exemple et usage |
|---|---|---|
| 1000 | aluminium pur | 1050 : tôlerie, conduction |
| 2000 | cuivre | 2017 (duralumin), 2024 : aéronautique, visserie |
| 5000 | magnésium | 5083 : naval, soudable, très bonne tenue en mer |
| 6000 | magnésium + silicium | 6060, 6061 : profilés, pièces usinées courantes |
| 7000 | zinc | 7075 : le plus résistant, aéronautique |

L'état suit la désignation :
- **T6** : mise en solution + trempe + **vieillissement artificiel**. L'état le plus résistant pour 2000, 6000 et 7000.
- **H** : durci par **écrouissage** (laminage à froid), pour les séries 1000, 3000 et 5000 qui ne se trempent pas.
- **O** : recuit, l'état le plus doux.

> À retenir : ==2000 et 7000 se soudent mal== (fissuration). Pour une structure soudée, on prend du 5000 ou du 6000.

> Astuce : le 7075-T6 atteint environ 500 MPa de Re, autant qu'un bon acier, pour 3 fois moins de masse. C'est pour ça qu'on le trouve dans les avions.

## Titane
- **Ti-6Al-4V** (TA6V) : l'alliage de l'aéronautique. Environ 4,4 g/cm³ et Rm ≈ 900 à 1 000 MPa.
- Excellente tenue à la corrosion et jusqu'à environ 400 °C. Biocompatible (prothèses).

> Attention : le titane s'usine mal : il chauffe, colle à l'outil et peut s'enflammer en copeaux fins. Vitesses de coupe faibles et beaucoup de lubrification.

## Cuivre et ses alliages
- **Cuivre pur** : conducteur électrique et thermique.
- **Laiton** = cuivre + **zinc**. S'usine très bien (raccords, robinetterie, décolletage).
- **Bronze** = cuivre + **étain**. Bon frottement : coussinets, bagues de friction.

> Astuce : « laiton = zinc, bronze = étain ». Le laiton est jaune et le bronze plus brun.

## Superalliages base nickel
Inconel 718, Waspaloy… Gardent leur résistance au-delà de **650 °C**. Disques et aubes des turbines de réacteurs, là où l'aluminium et le titane ne tiennent plus.

## Exercices
? Pour un cadre soudé en aluminium, tu prends du 7075 ou du 6061 ?
= Du **6061**. Le 7075 fissure au soudage.

? Que veut dire l'état T6 ?
= Mise en solution, trempe, puis **vieillissement artificiel** (revenu) : l'état de résistance maximale.

? Quelle différence entre laiton et bronze ?
= Laiton : cuivre + **zinc**. Bronze : cuivre + **étain**.`
},
{
  id: "ex-mat-polymeres", matiere: "Matériaux", categorie: "Polymères",
  titre: "Polymères et résines",
  contenu: `## Trois familles
- **Thermoplastiques** : chaînes non liées entre elles. On peut les **refondre** et les recycler. Injection, extrusion, impression 3D.
- **Thermodurcissables** : chaînes **réticulées** par une réaction chimique (durcissement). Une fois durcis, on ne peut plus les refondre. Ce sont les **résines**.
- **Élastomères** : chaînes faiblement réticulées, très grande déformation élastique. Joints, silentblocs, pneus.

## Thermoplastiques courants
| Polymère | Points forts | Exemples |
|---|---|---|
| PE, PP | pas chers, résistent aux produits chimiques | bidons, pièces de carrosserie |
| PA (nylon) | tenace, bon frottement | engrenages, bagues |
| POM (Delrin) | rigide, stable, très bon frottement | pièces de précision, cames |
| PC | transparent, très résistant au choc | visières, carters |
| PMMA (plexiglas) | transparent, rigide mais fragile | vitrages, enseignes |
| PEEK | tient 250 °C, très résistant | aéronautique, médical |

> Attention : le **PA reprend l'humidité** (jusqu'à quelques %) : il gonfle et ses cotes changent. À prévoir sur les pièces précises.

## La transition vitreuse Tg
En dessous de **Tg**, le polymère est rigide (vitreux). Au-dessus, il devient souple (caoutchouteux). C'est la température d'usage à ne pas dépasser pour une pièce rigide.

## Les résines thermodurcissables
- **Polyester** : la moins chère. Retrait important au durcissement, contient du styrène (odeur). Bateaux, pièces de carrosserie.
- **Vinylester** : intermédiaire, très bonne tenue à l'eau et aux produits chimiques. Cuves, coques.
- **Époxy** : la plus performante. Faible retrait, excellente adhérence. Composites aéronautiques, collages structuraux.
- **Phénolique** : tient au feu et dégage peu de fumée. Intérieurs d'avions et de trains.

## Bien mettre en œuvre une époxy
- Résine + **durcisseur** : respecter **exactement le rapport de mélange** (souvent en masse). Un excès ne durcit pas plus vite, il empêche un durcissement complet.
- **Vie en pot** : temps pendant lequel le mélange reste utilisable. Plus la quantité et la température sont grandes, plus elle est courte.
- La réaction est **exothermique** : un gros pot peut chauffer jusqu'à fumer.
- Une **post-cuisson** (chauffage contrôlé après durcissement) augmente la Tg et la résistance.

> À retenir : ==époxy = rapport de mélange précis, pesé à la balance==. C'est l'erreur n° 1 en atelier.

> Astuce : par temps froid, l'époxy durcit beaucoup plus lentement. Tiède la pièce et la résine (20 à 25 °C) plutôt que d'ajouter du durcisseur.

## Exercices
? Peut-on refondre une pièce en résine époxy pour la recycler ?
= **Non** : c'est un thermodurcissable, ses chaînes sont réticulées.

? Pourquoi un engrenage en PA peut-il gripper dans un endroit humide ?
= Le PA **absorbe l'eau et gonfle** : le jeu de fonctionnement disparaît.

? Pourquoi ne prépare-t-on pas 1 kg d'époxy d'un coup ?
= La réaction est **exothermique** : un gros volume chauffe, la vie en pot chute et le mélange peut s'emballer.`
},
{
  id: "ex-mat-composites", matiere: "Matériaux", categorie: "Composites",
  titre: "Matériaux composites",
  contenu: `## Principe
Un composite associe des **fibres** (le renfort, qui porte les efforts) et une **matrice** (souvent une résine, qui tient les fibres en place et transmet les efforts).

## Les fibres
| Fibre | Module E | Points forts | Points faibles |
|---|---|---|---|
| Verre E | ≈ 72 GPa | pas chère, isolante | lourde (2,6 g/cm³) |
| Carbone (HR) | ≈ 230 GPa | très rigide et légère (1,8 g/cm³) | chère, conductrice, fragile au choc |
| Aramide (Kevlar) | ≈ 70 à 130 GPa | absorbe les chocs, anti-coupure | tient mal en compression, craint les UV, difficile à découper |

## Loi des mélanges
Dans le **sens des fibres**, le module du composite vaut :
$$ Ec = Vf · Ef + (1 − Vf) · Em $$
- **Vf** : taux volumique de fibres (≈ 0,3 au contact, 0,5 à 0,6 en infusion ou en préimprégné)
- **Ef**, **Em** : modules de la fibre et de la matrice

> Attention : ==un composite est anisotrope==. Perpendiculairement aux fibres, c'est presque la résine seule qui travaille : le module chute fortement.

## Le drapage
On empile des plis orientés pour reprendre les efforts dans toutes les directions : 0°, ±45° (cisaillement, torsion), 90°.
- Stratifié **symétrique** par rapport au plan moyen : sinon la pièce se vrille en refroidissant.
- Stratifié **équilibré** : autant de +45° que de −45°.

> Astuce : « les fibres là où passent les efforts ». Pour un tube en torsion, plis à ±45°. Pour une poutre en flexion, plis à 0° sur les peaux.

## Procédés
- **Moulage au contact** : tissu + résine au pinceau ou au rouleau. Simple, peu cher, taux de fibres faible.
- **Infusion sous vide** : la résine est aspirée à travers les tissus sous bâche. Meilleur taux de fibres, moins d'émanations.
- **RTM** : résine injectée dans un moule fermé. Grandes séries, deux faces lisses.
- **Préimprégnés + autoclave** : tissus déjà imprégnés, cuits sous pression. La meilleure qualité : aéronautique, F1.
- **Enroulement filamentaire** : fibre enroulée sur un mandrin. Tubes, réservoirs sous pression.

## Structures sandwich
Deux peaux minces et rigides collées sur une âme légère (nid d'abeille, mousse, balsa). Comme une poutre en I : énorme rigidité en flexion pour un poids minimal.

## Exercices
? Calcule le module d'un carbone/époxy à Vf = 0,6 (Ef = 230 GPa, Em = 3 GPa) dans le sens des fibres.
= Ec = 0,6 × 230 + 0,4 × 3 = 138 + 1,2 ≈ **139 GPa**.

? Pourquoi un stratifié doit-il être symétrique ?
= Sinon, au refroidissement après cuisson, les plis se rétractent différemment et la pièce **se vrille ou se cintre**.

? Quelle fibre pour une protection contre les impacts ?
= L'**aramide** (Kevlar), qui absorbe très bien l'énergie de choc.`
},
{
  id: "ex-mat-corrosion", matiere: "Matériaux", categorie: "Corrosion",
  titre: "Corrosion et protection",
  contenu: `## Le principe
La corrosion d'un métal est une réaction **électrochimique** : en présence d'eau (électrolyte), le métal s'oxyde et perd de la matière.

## Corrosion galvanique
Quand deux métaux différents se touchent dans un milieu humide, le **moins noble** se corrode à la place de l'autre.

[[schema:galvanique|Échelle galvanique : à gauche les métaux qui se sacrifient]]

> Attention : ==une vis inox dans une pièce en aluminium, en milieu humide, fait corroder l'aluminium== autour de la vis. Isoler avec une rondelle nylon, une pâte isolante ou un revêtement.

> Astuce : plus la pièce qui se corrode est **petite** par rapport à l'autre, plus elle s'attaque vite. Une petite vis en acier dans une grande tôle en cuivre disparaît vite ; l'inverse est beaucoup moins grave.

## Autres formes
- **Uniforme** : la rouille classique, prévisible.
- **Par piqûres** : petits trous profonds, typique des inox en présence de chlorures (eau de mer, sel de déneigement).
- **Caverneuse** : dans les interstices où l'eau stagne (sous un joint, une rondelle).
- **Sous contrainte** : fissures qui combinent corrosion et traction. Rupture soudaine.

## Se protéger
- **Bien concevoir** : éviter les zones de rétention d'eau, prévoir des trous d'écoulement, éviter les couples galvaniques.
- **Revêtements** : peinture, poudre époxy, chromage, nickelage.
- **Galvanisation** : couche de **zinc** sur l'acier. Le zinc, moins noble, se sacrifie même si la couche est rayée.
- **Anodisation** de l'aluminium : épaissit la couche d'oxyde protectrice, peut être colorée.
- **Anode sacrificielle** : bloc de zinc ou de magnésium sur les coques de bateaux et les chauffe-eau.
- **Inox** : au moins **10,5 % de chrome**, qui forme une couche passive invisible qui se reforme seule.

> À retenir : l'inox n'est pas « inoxydable » partout. Le 304 (X5CrNi18-10) craint le sel ; en milieu marin on prend du **316** (avec du molybdène).

## Exercices
? Une coque de bateau en acier porte des blocs de zinc. Pourquoi ?
= Le zinc est **moins noble** que l'acier : il se corrode à sa place. C'est une **anode sacrificielle**.

? Quel inox choisir pour une pièce au bord de la mer ?
= Du **316**, qui contient du molybdène et résiste mieux aux chlorures que le 304.`
},
{
  id: "ex-mat-choix", matiere: "Matériaux", categorie: "Choix des matériaux",
  titre: "Choisir un matériau : indices de performance",
  contenu: `## La démarche
1. Lister les **fonctions** de la pièce (porter, guider, isoler…).
2. Écrire les **contraintes** : efforts, température, milieu, prix, procédé, quantité.
3. Définir l'**objectif** : le plus léger ? le moins cher ?
4. Comparer les matériaux avec un **indice de performance**, puis vérifier les autres critères.

## Les indices les plus utiles (à maximiser)
| Pièce | Objectif | Indice |
|---|---|---|
| Tirant rigide | le plus léger | E / ρ |
| Tirant résistant | le plus léger | Re / ρ |
| Poutre rigide en flexion | la plus légère | √E / ρ |
| Plaque rigide en flexion | la plus légère | ∛E / ρ |

> À retenir : ==en traction, E/ρ est presque le même pour l'acier, l'alu et le titane== (environ 25). Changer de métal ne fait pas gagner de masse sur un tirant dimensionné en rigidité. Seuls les composites font beaucoup mieux.

## Exemple : E / ρ (GPa par g/cm³)
- Acier : 210 / 7,85 ≈ **27**
- Aluminium : 70 / 2,7 ≈ **26**
- Titane : 110 / 4,5 ≈ **24**
- Carbone/époxy (sens des fibres) : 135 / 1,6 ≈ **84**

## En flexion, la légèreté paie
Avec √E / ρ : acier ≈ 1,8 ; aluminium ≈ 3,1 ; bois ≈ 6,3. C'est pourquoi les avions sont en aluminium et en composite, et les planchers légers en bois ou en sandwich : en flexion, un matériau peu dense permet d'**épaissir** la pièce, ce qui augmente énormément sa rigidité.

> Astuce : les **cartes d'Ashby** placent tous les matériaux sur un graphique (par exemple E en fonction de ρ). Une droite de pente donnée correspond à un indice : on garde les matériaux au-dessus de la droite.

## Ne pas oublier
- Le **prix** au kilo et le prix de mise en forme
- La **température** d'utilisation
- La **corrosion** et le milieu
- La **fabrication** : se soude ? s'usine ? se moule ?
- La **fatigue** si les efforts sont répétés

## Exercices
? Pour une poutre légère et rigide en flexion, l'alu ou l'acier ?
= √E / ρ : alu ≈ √70 / 2,7 ≈ **3,1** ; acier ≈ √210 / 7,85 ≈ **1,8**. L'**aluminium** gagne nettement.

? Pourquoi un câble d'acier et un câble d'aluminium de même rigidité ont-ils presque la même masse ?
= En traction, l'indice est **E / ρ**, et il vaut environ 26 pour les deux métaux.`
}
]);
