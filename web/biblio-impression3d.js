/* Bibliothèque Mach 1 : impression 3D (fabrication additive), sur le modèle d'un parcours guidé avec ressources. */
window.SCHEMAS = Object.assign(window.SCHEMAS || {}, {
  "chaine-3d": `<svg viewBox="0 0 340 90" xmlns="http://www.w3.org/2000/svg" font-family="Helvetica,Arial" font-size="11">
  <g stroke-width="2"><rect x="4" y="22" width="60" height="40" rx="8" fill="#eef1fd" stroke="#3a4fb0"/><rect x="72" y="22" width="60" height="40" rx="8" fill="#eef1fd" stroke="#3a4fb0"/>
  <rect x="140" y="22" width="60" height="40" rx="8" fill="#fde8dc" stroke="#e8693a"/><rect x="208" y="22" width="60" height="40" rx="8" fill="#fde8dc" stroke="#e8693a"/><rect x="276" y="22" width="60" height="40" rx="8" fill="#e9f6ee" stroke="#2f8f6b"/></g>
  <g text-anchor="middle" font-weight="700"><text x="34" y="40">CAO</text><text x="102" y="40">STL / 3MF</text><text x="170" y="40">Trancheur</text><text x="238" y="40">G-code</text><text x="306" y="40">Pièce</text></g>
  <g text-anchor="middle" fill="#8a7d73" font-size="9.5"><text x="34" y="54">Fusion, Onshape</text><text x="102" y="54">maillage</text><text x="170" y="54">réglages</text><text x="238" y="54">trajets buse</text><text x="306" y="54">post-traitement</text></g>
  <g fill="#2b2420"><path d="M64 39 l6 3 l-6 3z"/><path d="M132 39 l6 3 l-6 3z"/><path d="M200 39 l6 3 l-6 3z"/><path d="M268 39 l6 3 l-6 3z"/></g>
  <text x="170" y="84" text-anchor="middle" fill="#8a7d73">La chaîne numérique, du modèle à la pièce</text></svg>`,
  "surplomb": `<svg viewBox="0 0 340 130" xmlns="http://www.w3.org/2000/svg" font-family="Helvetica,Arial" font-size="11">
  <line x1="10" y1="110" x2="330" y2="110" stroke="#8a7d73" stroke-width="3"/>
  <path d="M30 110 V30 H70 L50 110 Z" fill="#e9f6ee" stroke="#2f8f6b" stroke-width="2"/><text x="20" y="126" fill="#2f8f6b">30° : sans support</text>
  <path d="M140 110 V30 H220 L160 110 Z" fill="#fff3d6" stroke="#c8902b" stroke-width="2"/><text x="135" y="126" fill="#9a6a12">45° : la limite</text>
  <path d="M250 110 V30 H330 L270 110" fill="#fdecea" stroke="#b0382c" stroke-width="2"/><path d="M276 104 L326 38 V110 H276 Z" fill="none" stroke="#b0382c" stroke-dasharray="3 3"/><text x="248" y="126" fill="#b0382c">60° : supports</text>
  <text x="10" y="16" fill="#8a7d73">angle mesuré depuis la verticale</text></svg>`,
});

window.EXEMPLES = (window.EXEMPLES || []).concat([
{
  id: "bib-fa-commencer", matiere: "Fabrication", categorie: "Fabrication additive",
  titre: "Impression 3D (1) : par où commencer",
  contenu: `## Le parcours conseillé
1. **Comprendre les procédés** : fil fondu, résine, poudre. Ils ne font pas les mêmes pièces.
2. **Comprendre la chaîne** : CAO, fichier STL ou 3MF, trancheur (slicer), G-code, imprimante.
3. **Calibrer sa machine** : plateau à niveau, première couche, température, débit.
4. **Imprimer des modèles connus** (cube de calibration, Benchy) avant ses propres pièces.
5. **Apprendre les réglages** du trancheur un par un (voir le cours 2).
6. **Concevoir pour l'impression** : orientation, surplombs, jeux, épaisseurs.
7. **Passer aux matériaux techniques** : PETG, ASA, nylon, fibres, résines techniques.

> Astuce : ==change un seul réglage à la fois== et note le résultat. C'est la façon la plus rapide d'apprendre.

## Les familles de procédés
| Procédé | Principe | Matières | Pour quoi |
|---|---|---|---|
| FDM / FFF (fil fondu) | Une buse chaude dépose un fil couche par couche | PLA, PETG, ABS, ASA, TPU, nylon, chargés fibres | Prototypes, gabarits, pièces fonctionnelles |
| SLA / MSLA / DLP (résine) | Un laser ou un écran UV durcit une résine liquide | Résines standard, techniques, flexibles, calcinables | Pièces fines et lisses, moules, dentaire, bijoux |
| SLS / MJF (poudre plastique) | Un laser ou de l'encre fusionne une poudre | PA12, PA11, TPU | Petites séries, pièces sans supports |
| LPBF / SLM (poudre métal) | Un laser fond une poudre métallique | Inox, alu, titane, Inconel | Aéro, médical, outillage avec refroidissement intégré |
| Binder jetting | Une colle lie la poudre, puis frittage au four | Métal, sable, céramique | Séries de petites pièces métal, moules de fonderie |
| DED / WAAM (dépôt de fil métal) | Un arc ou un laser fond un fil métallique | Acier, titane, alu | Grosses pièces, réparation |

## La chaîne numérique
[[schema:chaine-3d|De la CAO à la pièce]]
- **STL** : seulement des triangles, sans unité ni couleur. **3MF** : plus récent, garde les unités, couleurs et réglages : à préférer.
- Le **trancheur** découpe le modèle en couches et calcule les trajets de la buse. Il produit le **G-code**, la liste des mouvements (G1 X10 Y20 E0.5…).
- Le **firmware** de l'imprimante (Marlin, Klipper) exécute ce G-code.

## FDM ou résine : que choisir ?
- **FDM** : pièces solides et bon marché, grands volumes, peu de nettoyage. Couches visibles.
- **Résine** : détails au dixième de millimètre et surface lisse, mais pièces plus cassantes (sauf résines techniques), petit volume, et manipulation chimique (gants, alcool, UV).

> À retenir : pour une pièce **mécanique qui travaille**, on part en général sur du FDM en PETG, ASA ou nylon. Pour une pièce **de précision ou d'aspect**, sur la résine.

## Exercices
? Pour un moule de bijou à couler en cire perdue, quel procédé ?
= **Résine** (SLA ou DLP) avec une **résine calcinable** (castable) : elle brûle sans laisser de cendres.

? Pourquoi préférer le 3MF au STL ?
= Le 3MF garde les **unités**, les couleurs et les réglages. Un STL importé en pouces au lieu de millimètres donne une pièce 25,4 fois trop grande ou trop petite.`
},
{
  id: "bib-fa-regler", matiere: "Fabrication", categorie: "Fabrication additive",
  titre: "Impression 3D (2) : réglages, matériaux, conception",
  contenu: `## Les réglages du trancheur qui comptent
- **Hauteur de couche** : 0,2 mm est le bon compromis pour une buse de 0,4 mm. Plus fin, c'est plus beau mais plus long. Pas plus de 75 % du diamètre de buse.
- **Périmètres (parois)** : ==c'est eux qui font la résistance==, bien plus que le remplissage. 3 ou 4 pour une pièce qui travaille.
- **Couches pleines dessus et dessous** : 4 à 6, pour des faces bien fermées.
- **Remplissage** : 15 à 20 % pour un prototype, 40 % et plus pour une pièce mécanique. Motif **gyroïde** : résistant dans toutes les directions.
- **Température** de buse et de plateau : voir le tableau des matériaux.
- **Vitesse** et **ventilation** : beaucoup de ventilation pour le PLA, peu pour l'ABS et l'ASA (sinon ils se fissurent).
- **Supports** : nécessaires au-delà d'environ 45° de surplomb.
- **Bordure (brim)** : quelques tours autour de la première couche pour éviter que les coins se décollent.

[[simu:impression]]

## Les matériaux en fil
| Matière | Buse | Plateau | Points forts | Attention |
|---|---|---|---|---|
| PLA | 200 à 220 °C | 55 à 60 °C | Facile, précis, rigide | Ramollit vers 55 °C : pas dans une voiture au soleil |
| PETG | 230 à 250 °C | 70 à 85 °C | Solide, un peu souple, résiste à l'eau | Fils (stringing), colle trop sur le PEI lisse |
| ABS / ASA | 240 à 260 °C | 95 à 110 °C | Tient la chaleur, ASA résiste aux UV | Se rétracte : enceinte fermée, fumées |
| TPU | 220 à 240 °C | 40 à 60 °C | Souple comme du caoutchouc | Imprimer lentement |
| Nylon (PA) | 250 à 280 °C | 70 à 90 °C | Très résistant à l'usure et aux chocs | Absorbe l'humidité : le sécher avant |
| Chargés fibres de carbone ou de verre | Selon la base | Selon la base | Rigide, stable, bel aspect mat | Use la buse : buse en acier trempé |

## Les résines
- **Standard** : détails et aspect, mais cassante.
- **Tough / ABS-like** : résiste mieux aux chocs, pour les clips et assemblages.
- **Flexible / élastique** : joints, prototypes souples.
- **Haute température** : moules d'injection en petite série, pièces chaudes.
- **Calcinable (castable)** : pour la fonderie à la cire perdue.
- **Dentaire, biocompatible** : usages réglementés.

> Attention : la résine liquide est irritante et sensibilisante. Toujours des **gants nitrile**, un local aéré, et jamais de résine liquide à l'évier.

## Concevoir pour l'impression 3D
[[schema:surplomb|Le surplomb : jusqu'à 45° depuis la verticale, ça passe sans support]]
- **Orientation** : la pièce est plus faible **entre les couches**. Orienter pour que l'effort principal soit dans le plan des couches.
- **Surplombs** de plus de 45° et ponts de plus de 10 mm environ : prévoir des supports, ou changer la forme (chanfrein à 45° plutôt qu'un congé sous une face).
- **Trous horizontaux** : forme en goutte d'eau pour imprimer sans support.
- **Jeux** entre pièces emboîtées : 0,2 à 0,3 mm en FDM, 0,1 mm environ en résine.
- **Trous** : ils sortent souvent un peu petits. Imprimer à la cote puis passer un foret, ou prévoir +0,2 mm.
- **Épaisseur de paroi** : au moins 2 périmètres, soit 0,8 à 1,2 mm avec une buse de 0,4.
- **Filetages** : utiliser des **inserts en laiton** posés au fer à souder plutôt que de visser dans le plastique.
- **Pièces creuses en résine** : prévoir des trous d'évacuation, sinon la résine piégée fait éclater la pièce.

> Astuce : un **chanfrein** sur la première couche évite le « pied d'éléphant » (la base qui s'écrase et déborde).

## Exercices
? Un crochet imprimé debout casse net entre deux couches. Que changer ?
= L'**orientation** : l'imprimer couché, pour que les couches suivent la longueur du crochet. Puis ajouter des périmètres.

? Pièce de 40 mm de haut, couches de 0,2 mm. Combien de couches ?
= 40 / 0,2 = **200 couches**.

? Une pièce en PLA doit aller dans une voiture l'été. Bonne idée ?
= Non : le PLA ramollit vers **55 °C**. Prendre de l'**ASA** ou du PETG.`
},
{
  id: "bib-fa-depanner", matiere: "Fabrication", categorie: "Fabrication additive",
  titre: "Impression 3D (3) : défauts, finitions et ressources",
  contenu: `## Les défauts fréquents
| Défaut | Ce qu'on voit | Solutions |
|---|---|---|
| Première couche qui n'accroche pas | La pièce se décolle, spaghettis | Nettoyer le plateau (alcool, savon), régler la hauteur de buse, plateau plus chaud |
| Warping | Les coins se relèvent | Bordure (brim), enceinte fermée, moins de ventilation, plateau plus chaud |
| Stringing | Fils entre les parties | Rétraction, température plus basse, sécher le fil |
| Sous-extrusion | Trous, couches maigres | Buse bouchée, fil humide, température trop basse, débit à calibrer |
| Délaminage | Les couches se séparent | Température plus haute, moins de ventilation, enceinte |
| Pied d'éléphant | La base déborde | Buse un peu plus haute, plateau moins chaud, chanfrein |
| Décalage de couches | La pièce est « cassée » en escalier | Courroies détendues, vitesse trop haute, buse qui accroche |

> À retenir : ==90 % des problèmes viennent de la première couche ou d'un fil humide==. Commencer par là.

## Finitions et post-traitement
- **FDM** : retirer les supports, poncer (grain 120 puis 400 et plus), apprêt et peinture. L'ABS se lisse aux vapeurs d'acétone.
- **Inserts filetés** en laiton posés à chaud : filetages solides et démontables.
- **Recuit** de certaines matières (PLA spécial, nylon) au four : plus résistant à la chaleur, mais la pièce rétrécit un peu.
- **Résine** : rinçage dans l'**alcool isopropylique** (2 bains), séchage, puis **post-cuisson UV**. Sans cuisson, la pièce reste molle et collante.

## Pour aller plus loin
### Logiciels (trancheurs)
- [PrusaSlicer](https://github.com/prusa3d/PrusaSlicer) : gratuit, très complet, bonne base pour apprendre.
- [OrcaSlicer](https://github.com/SoftFever/OrcaSlicer) : gratuit, avec des tests de calibration intégrés.
- [Cura](https://github.com/Ultimaker/Cura) : gratuit, beaucoup de profils d'imprimantes.

### Piloter et améliorer sa machine
- [Klipper](https://www.klipper3d.org/) : firmware rapide, calcul fait sur un petit ordinateur à côté.
- [Marlin](https://marlinfw.org/) : le firmware le plus répandu.
- [OctoPrint](https://octoprint.org/) : lancer et surveiller ses impressions à distance.

### Imprimantes à construire soi-même
- [Voron Design](https://vorondesign.com/) : imprimantes CoreXY open source, très bonnes pour apprendre la mécanique d'une machine.

### Modèles à télécharger
- [Printables](https://www.printables.com/) et [MyMiniFactory](https://www.myminifactory.com/) : des milliers de pièces, dont beaucoup de pièces fonctionnelles.

### Apprendre et comparer
- [Base de connaissances Prusa](https://help.prusa3d.com/) : matériaux, défauts, réglages, très bien illustrée.
- [Wiki du forum r/3Dprinting](https://www.reddit.com/r/3Dprinting/wiki/index) et [r/functionalprint](https://www.reddit.com/r/functionalprint/) : réponses aux questions courantes, et pièces mécaniques réelles.
- [CNC Kitchen](https://www.youtube.com/@CNCKitchen) : essais de résistance mesurés (remplissage, orientation, inserts). Très utile pour un ingénieur.
- [Le réglage de Jeff Geerling](https://github.com/geerlingguy/3d-printing) : un exemple d'installation documentée.

> Note : pour ajouter tes propres notes sur une machine ou une matière, crée un cours dans l'onglet Ajouter avec la catégorie Fabrication additive : il se rangera à côté de ceux-ci.

## Exercices
? Les coins d'une grande pièce en ABS se relèvent. Trois solutions ?
= **Bordure (brim)**, **enceinte fermée**, ventilation coupée (et plateau à 100 °C ou plus).

? Une pièce en résine reste collante après le rinçage. Pourquoi ?
= Il manque la **post-cuisson UV**.`
},
]);
