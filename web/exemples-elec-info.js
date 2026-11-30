/* Parties Électricité / Électronique et Informatique des cours d'exemple. */
window.SCHEMAS = Object.assign(window.SCHEMAS || {}, {
  "led": `<svg viewBox="0 0 340 150" xmlns="http://www.w3.org/2000/svg" font-family="Helvetica,Arial" font-size="12">
  <path d="M40 30 H120 M160 30 H220 M250 30 H300 V120 H40 V30" fill="none" stroke="#2b2420" stroke-width="2"/>
  <rect x="120" y="22" width="40" height="16" fill="#fde8dc" stroke="#e8693a" stroke-width="2"/><text x="122" y="56" fill="#e8693a">R = 150 Ω</text>
  <path d="M220 18 L220 42 L250 30 Z" fill="#eef1fd" stroke="#3a4fb0" stroke-width="2"/><line x1="250" y1="18" x2="250" y2="42" stroke="#3a4fb0" stroke-width="2.5"/>
  <path d="M238 12 l8 -8 M246 14 l8 -8" stroke="#3a4fb0" stroke-width="1.5"/><text x="206" y="62" fill="#3a4fb0">LED (≈ 2 V)</text>
  <line x1="28" y1="62" x2="52" y2="62" stroke="#2b2420" stroke-width="2.5"/><line x1="33" y1="70" x2="47" y2="70" stroke="#2b2420" stroke-width="2.5"/>
  <text x="56" y="70">5 V</text><text x="246" y="142" fill="#8a7d73">I = 20 mA</text></svg>`,
  "resistances": `<svg viewBox="0 0 340 150" xmlns="http://www.w3.org/2000/svg" font-family="Helvetica,Arial" font-size="12">
  <text x="10" y="20" font-weight="700">Série</text>
  <path d="M10 45 H50 M90 45 H120 M160 45 H200" stroke="#2b2420" stroke-width="2"/>
  <rect x="50" y="37" width="40" height="16" fill="#fde8dc" stroke="#e8693a" stroke-width="2"/><rect x="120" y="37" width="40" height="16" fill="#fde8dc" stroke="#e8693a" stroke-width="2"/>
  <text x="60" y="72">R1</text><text x="130" y="72">R2</text><text x="210" y="49" fill="#e8693a">R = R1 + R2</text>
  <text x="10" y="96" font-weight="700">Parallèle</text>
  <path d="M10 125 H40 V108 H60 M100 108 H120 V125 H150 M40 125 V142 H60 M100 142 H120 V125" fill="none" stroke="#2b2420" stroke-width="2"/>
  <rect x="60" y="100" width="40" height="16" fill="#eef1fd" stroke="#3a4fb0" stroke-width="2"/><rect x="60" y="134" width="40" height="16" fill="#eef1fd" stroke="#3a4fb0" stroke-width="2"/>
  <text x="170" y="129" fill="#3a4fb0">1/R = 1/R1 + 1/R2</text></svg>`
});

window.EXEMPLES = (window.EXEMPLES || []).concat([
{
  id: "ex-elec-bases", matiere: "Électricité et électronique", categorie: "Bases",
  titre: "Les lois de base : tension, courant, puissance",
  contenu: `## Les trois grandeurs
- **Tension U** en volts (V) : la « pression » électrique entre deux points. Se mesure **en parallèle**.
- **Courant I** en ampères (A) : le débit d'électrons qui traverse un fil. Se mesure **en série**.
- **Résistance R** en ohms (Ω) : ce qui s'oppose au passage du courant.

> Astuce : pense à un circuit d'eau. La tension, c'est la pression ; le courant, c'est le débit ; la résistance, c'est un tuyau étroit.

## Loi d'Ohm
$$ U = R · I $$
Elle donne les deux autres : I = U / R et R = U / I.

## Puissance
$$ P = U · I $$
En la combinant avec la loi d'Ohm : P = R · I² = U² / R.

> À retenir : ==une résistance qui dissipe trop de puissance chauffe et brûle==. On choisit sa puissance (1/4 W, 1/2 W, 1 W…) au-dessus de R · I².

## Associer des résistances
[[schema:resistances|En série les résistances s'ajoutent, en parallèle ce sont leurs inverses]]

- **Série** : R = R1 + R2 (le même courant les traverse)
- **Parallèle** : 1/R = 1/R1 + 1/R2 (la même tension à leurs bornes). Pour deux résistances : R = R1·R2 / (R1 + R2).

## Les lois de Kirchhoff
- **Loi des nœuds** : la somme des courants qui arrivent à un nœud = la somme de ceux qui en partent.
- **Loi des mailles** : dans une boucle fermée, la somme des tensions est nulle.

## Continu et alternatif
- **Continu (DC)** : piles, batteries, alimentations de cartes (3,3 V, 5 V, 12 V, 24 V).
- **Alternatif (AC)** : le secteur, 230 V à 50 Hz en France.

> Attention : le 230 V secteur est **mortel**. On ne touche jamais une carte alimentée par le secteur sans l'avoir débranchée et avoir attendu la décharge des condensateurs.

## Exercices
? Une résistance de 220 Ω est sous 5 V. Quel courant la traverse ?
= I = U / R = 5 / 220 ≈ **0,023 A**, soit 23 mA.

? Quelle puissance dissipe-t-elle ?
= P = U · I = 5 × 0,023 ≈ **0,11 W**. Une résistance de 1/4 W suffit.

? Deux résistances de 1 kΩ en parallèle valent combien ?
= R = 1000 × 1000 / 2000 = **500 Ω**.`
},
{
  id: "ex-elec-composants", matiere: "Électricité et électronique", categorie: "Composants",
  titre: "Reconnaître les composants d'une carte",
  contenu: `## Résistance
Limite le courant ou divise une tension. Non polarisée (sens indifférent).

**Code couleur** (2 ou 3 anneaux de chiffres, puis le multiplicateur, puis la tolérance) :
| Couleur | Chiffre |
|---|---|
| Noir | 0 |
| Marron | 1 |
| Rouge | 2 |
| Orange | 3 |
| Jaune | 4 |
| Vert | 5 |
| Bleu | 6 |
| Violet | 7 |
| Gris | 8 |
| Blanc | 9 |
Tolérance : or = ±5 %, argent = ±10 %.

> Astuce : pour retenir l'ordre, « **N**e **M**angez **R**ien **O**u **J**e **V**ous **B**rûle **V**otre **G**rande **B**arbe ».

Sur les cartes modernes (CMS), la valeur est écrite : **472** = 47 × 10² = 4,7 kΩ.

## Condensateur
Stocke de l'énergie, filtre les parasites, lisse une tension. Unité : farad (souvent µF, nF, pF).
- **Céramique** : petit, non polarisé.
- **Électrochimique** : gros cylindre, **polarisé**. Le trait clair sur le boîtier marque le **moins**.

> Attention : ==un condensateur électrochimique branché à l'envers peut gonfler ou exploser==. Un condensateur gonflé sur une carte est une panne classique.

### Au tableau : la charge d'un condensateur (circuit RC)
Quand on branche un condensateur derrière une résistance, il ne se charge pas d'un coup. La vitesse dépend de la **constante de temps** :
$$ τ = R · C $$
Au bout de τ, il est chargé à **63 %**. Au bout de 3τ, à **95 %**. Au bout de 5τ, on le considère plein.
[[tableau {"type":"circuit","titre":"Circuit RC sous 12 V","source":{"v":"12 V"},"elements":[{"t":"R","v":"1 kΩ"},{"t":"C","v":"100 µF"}],"courant":"Au départ I = 12 V / 1 kΩ = 12 mA, puis il diminue","etapes":["Une pile de 12 V, une résistance et un condensateur en série : une seule boucle.","R = 1 kΩ freine le courant, C = 100 µF stocke les charges. τ = R·C = 1000 × 0,0001 = 0,1 s.","Au branchement, le condensateur est vide : tout le 12 V est sur R, donc I = 12 mA. Puis le courant baisse à mesure que C se charge."]}]]
[[tableau {"type":"courbe","titre":"Tension aux bornes du condensateur","x":{"nom":"t","unite":"s","min":0,"max":0.5},"y":{"nom":"Uc","unite":"V"},"f":"12*(1-exp(-x/0.1))","asymptote":12,"reperes":[{"x":0.1,"label":"τ : 7,6 V (63 %)"},{"x":0.3,"label":"3τ : 11,4 V (95 %)"}],"etapes":["Le temps en secondes à l'horizontale, la tension Uc du condensateur à la verticale.","Uc va tendre vers 12 V sans jamais l'atteindre tout à fait. À τ = 0,1 s elle vaut 63 %, à 3τ elle vaut 95 %.","La courbe monte vite puis ralentit : Uc = 12 × (1 − e^(−t/τ)). Elle est pratiquement à 12 V après 5τ = 0,5 s."]}]]

## Diode et LED
Laisse passer le courant dans un seul sens. Le **trait** sur le composant marque la **cathode** (le côté moins).
- **LED** : la patte la plus **longue** est l'anode (+). Il faut **toujours** une résistance en série.

[[schema:led|Une LED sur 5 V avec sa résistance de protection]]
$$ R = (Ualim − ULED) / I $$

## Transistor
Interrupteur ou amplificateur commandé par un petit courant (bipolaire NPN/PNP) ou une tension (MOSFET). Permet à un microcontrôleur de piloter un moteur, un relais, une bande de LED.

## Circuit intégré
La « puce » noire à plusieurs pattes : microcontrôleur, régulateur, ampli… Un **point** ou une **encoche** marque la **patte 1**.

## Régulateur de tension
Transforme une tension en une autre, stable (exemple : 12 V vers 5 V). Le 7805 donne 5 V. Il chauffe si l'écart est grand.

## Relais et fusible
- **Relais** : interrupteur commandé électriquement, isole le circuit de commande de la puissance.
- **Fusible** : fond quand le courant dépasse sa valeur. On le remplace **par la même valeur**, jamais plus fort.

## Exercices
? Lis la résistance marron, noir, rouge, or.
= 1, 0, × 10² : **1 000 Ω = 1 kΩ**, ±5 %.

? Quelle résistance pour une LED (2 V, 20 mA) sur 5 V ?
= R = (5 − 2) / 0,02 = **150 Ω**.

? Une résistance CMS porte « 103 ». Quelle valeur ?
= 10 × 10³ = **10 kΩ**.`
},
{
  id: "ex-elec-mesures", matiere: "Électricité et électronique", categorie: "Mesures et dépannage",
  titre: "Mesurer et dépanner une carte",
  contenu: `## Le multimètre
| Mesure | Réglage | Branchement |
|---|---|---|
| Tension | V⎓ (continu) ou V~ (alternatif) | en **parallèle**, circuit alimenté |
| Courant | A | en **série** (on ouvre le circuit), fil rouge dans la borne A ou mA |
| Résistance | Ω | **circuit hors tension** |
| Continuité | bip | circuit hors tension, sonne si le fil n'est pas coupé |
| Diode | symbole diode | lit la tension de seuil (≈ 0,6 V pour une diode silicium) |

> Attention : ==ne jamais mesurer une tension avec le fil rouge resté dans la borne A== : c'est un court-circuit qui fait sauter le fusible du multimètre, ou pire.

> Astuce : avant une mesure, vérifie ton multimètre sur une source connue (une pile, par exemple).

## Méthode de dépannage
1. **Regarder** : composant brûlé, condensateur gonflé, piste coupée, soudure fissurée, trace de liquide.
2. **Sentir** : une odeur de brûlé indique souvent la zone.
3. **Vérifier l'alimentation** : la bonne tension arrive-t-elle sur la carte ? Après le fusible ? Après le régulateur ?
4. **Suivre le signal** de l'entrée vers la sortie, étage par étage.
5. **Comparer** avec une carte qui fonctionne si tu en as une.

## Bien souder
- Fer à **330 à 370 °C** pour l'étain sans plomb, panne propre et étamée.
- Chauffer **la pastille et la patte en même temps**, puis apporter l'étain : il doit couler tout seul.
- Une bonne soudure est **brillante et en petit volcan**. Une soudure terne et en boule est une **soudure froide** : elle fera des faux contacts.
- Le **flux** aide l'étain à bien mouiller ; nettoyer les résidus à l'alcool isopropylique.

> Astuce : pour dessouder, utilise une **pompe à dessouder** ou de la **tresse**. Ajouter un peu d'étain frais aide à refaire fondre une vieille soudure.

## Électricité statique (ESD)
Une décharge que tu ne sens même pas peut détruire une puce. Bracelet antistatique relié à la terre, tapis antistatique, et on tient les cartes par les bords.

## Exercices
? Comment vérifier qu'un fil n'est pas coupé dans un faisceau ?
= Au multimètre en mode **continuité**, circuit **hors tension** : il doit biper d'un bout à l'autre.

? La carte ne s'allume pas. Que mesures-tu en premier ?
= La **tension d'alimentation** à l'entrée de la carte, puis après le fusible et après le régulateur.`
},
{
  id: "ex-elec-microcontroleur", matiere: "Électricité et électronique", categorie: "Microcontrôleurs",
  titre: "Microcontrôleurs : Arduino et ESP32",
  contenu: `## C'est quoi ?
Un **microcontrôleur** est un petit ordinateur sur une seule puce : processeur, mémoire, et des **broches** (pins) pour lire des capteurs et commander des actionneurs. Arduino et ESP32 sont les plus utilisés pour apprendre et prototyper.

## Les broches
- **Sorties numériques** : 0 ou 1 (0 V ou 3,3/5 V). Allumer une LED, commander un relais.
- **Entrées numériques** : lire un bouton, un capteur de fin de course.
- **Entrées analogiques** : lire une tension variable (potentiomètre, capteur de température). Valeur de 0 à 1023 sur un Arduino Uno.
- **PWM** : sortie qui clignote très vite pour simuler une tension moyenne. Régler la vitesse d'un moteur ou la luminosité d'une LED.

> Attention : ==une broche ne fournit que quelques dizaines de mA==. Pour un moteur, un relais ou une bande de LED, il faut passer par un transistor ou un module de puissance.

> Attention : l'**ESP32 fonctionne en 3,3 V**. Lui envoyer du 5 V sur une broche peut le détruire.

## Le programme
Un programme Arduino a deux parties :
- **setup()** : exécuté une seule fois au démarrage (configurer les broches).
- **loop()** : répété à l'infini (lire, décider, agir).

Exemple, faire clignoter une LED sur la broche 13 :
\`pinMode(13, OUTPUT);\` dans setup, puis dans loop : \`digitalWrite(13, HIGH); delay(500); digitalWrite(13, LOW); delay(500);\`

## Capteurs et protocoles courants
- **I2C** : 2 fils (SDA, SCL), plusieurs capteurs sur le même bus, chacun avec une adresse.
- **SPI** : plus rapide, plus de fils. Écrans, cartes SD.
- **UART (série)** : 2 fils (TX, RX), communication avec le PC ou un module GPS. Penser à **croiser** TX vers RX.

> Astuce : l'ESP32 a le **Wi-Fi et le Bluetooth** intégrés : idéal pour envoyer des mesures sur ton téléphone ou dans une base comme Supabase.

## Exercices
? Pourquoi ne pas brancher un moteur directement sur une broche ?
= La broche ne fournit que quelques **dizaines de mA** : il faut un **transistor** ou un driver de moteur.

? Que fait la fonction loop() ?
= Elle se **répète à l'infini** tant que la carte est alimentée.`
},
{
  id: "ex-info-lire-code", matiere: "Informatique", categorie: "Comprendre le code",
  titre: "Lire du code : les 6 briques de base",
  contenu: `## Le principe
Un programme est une suite d'instructions exécutées **dans l'ordre**, de haut en bas. Presque tout le code du monde est fait des mêmes 6 briques. Les exemples ci-dessous sont en **JavaScript**, le langage de tes applis web.

## 1. Les variables : des boîtes avec un nom
\`let prix = 12;\` crée une boîte « prix » qui contient 12.
\`const nom = "Mach 1";\` : **const** = la boîte ne changera plus.

## 2. Les types de données
- **Nombre** : \`42\`, \`3.14\` (le point remplace la virgule)
- **Texte** (chaîne) : \`"Bonjour"\`, toujours entre guillemets
- **Booléen** : \`true\` (vrai) ou \`false\` (faux)
- **Liste** (tableau) : \`["acier", "alu", "titane"]\`. Le premier élément est le numéro **0**.
- **Objet** : une fiche avec des champs, \`{ titre: "Engrenages", matiere: "Construction" }\`

## 3. Les conditions : si… sinon…
\`if (temperature > 80) { alerte(); } else { continuer(); }\`
Comparaisons : \`===\` égal, \`!==\` différent, \`>\` \`<\` \`>=\` \`<=\`. Combiner : \`&&\` (et), \`||\` (ou), \`!\` (non).

> Attention : ==un seul signe égal range une valeur, trois signes égal comparent==. \`x = 5\` met 5 dans x ; \`x === 5\` demande si x vaut 5.

## 4. Les boucles : répéter
\`for (const cours of mesCours) { afficher(cours); }\` : pour chaque cours de la liste, on l'affiche.

## 5. Les fonctions : des recettes réutilisables
\`function aire(d) { return Math.PI * d * d / 4; }\`
On l'appelle avec \`aire(12)\`, elle **renvoie** (return) le résultat.

## 6. Les commentaires
\`// texte\` ou \`/* texte */\` : ignorés par l'ordinateur, écrits pour les humains. C'est la première chose à lire dans un code inconnu.

> Astuce : pour comprendre un code, lis d'abord les **noms** (des variables et des fonctions) et les **commentaires**. Un code bien écrit se lit presque comme une phrase.

## Lire une erreur
Le message dit **quoi** et **où** : « TypeError: x is undefined at app.js:42 » veut dire : à la ligne 42 du fichier app.js, on utilise x alors qu'il est vide.

## Exercices
? Que contient \`liste[0]\` si \`liste = ["vis", "écrou", "rondelle"]\` ?
= **"vis"** : on compte à partir de 0.

? Que fait ce code ? \`if (stock < 10) { commander(); }\`
= Si le stock est **inférieur à 10**, on lance la commande. Sinon, rien.

? Quelle différence entre \`let\` et \`const\` ?
= \`let\` : la valeur peut **changer**. \`const\` : elle reste **fixe**.`
},
{
  id: "ex-info-web", matiere: "Informatique", categorie: "Comprendre le code",
  titre: "Comment marche une appli web (comme Mach 1)",
  contenu: `## Trois langages, trois rôles
- **HTML** : la **structure**, ce qu'il y a sur la page (titres, boutons, champs).
- **CSS** : l'**apparence** (couleurs, tailles, arrondis, disposition).
- **JavaScript** : le **comportement** (ce qui se passe quand on touche un bouton, la recherche, les calculs).

> Astuce : comme une maison. HTML = les murs, CSS = la déco, JavaScript = l'électricité.

## Le navigateur et le serveur
- **Front-end** (côté client) : ce qui tourne **dans ton téléphone**, dans le navigateur. Les fichiers index.html, app.css, app.js de Mach 1.
- **Back-end** (côté serveur) : ce qui tourne **sur un ordinateur distant** : la base de données, les fonctions qui gardent les clés secrètes (comme l'IA).
- **API** : la « porte » par laquelle le front-end demande des choses au back-end, par des requêtes sur internet.

## Ton organisation type
- **GitHub** : stocke le code et son historique.
- **GitHub Pages** : publie gratuitement le site à une adresse web.
- **Supabase** : la base de données et les comptes utilisateurs.
- **Fonction Edge « ia »** : un petit programme côté serveur qui appelle l'IA sans montrer la clé.

## PWA : une page web qui devient une appli
Avec un **manifest** (nom, icône, couleurs) et un **service worker** (sw.js, qui garde les fichiers en cache pour marcher hors ligne), un site s'installe sur l'écran d'accueil comme une vraie appli.

> À retenir : ==tout ce qui est dans le front-end est visible par n'importe qui==. On n'y met jamais de mot de passe ni de clé secrète. La clé « publishable » de Supabase est faite pour être publique : ce sont les règles de la base qui protègent les données.

## Exercices
? Tu veux changer la couleur d'un bouton. Quel fichier ?
= Le **CSS** (app.css), qui gère l'apparence.

? Pourquoi la clé de l'IA est-elle dans une fonction côté serveur ?
= Parce que tout le code du front-end est **visible** : la clé y serait volée.`
},
{
  id: "ex-info-donnees", matiere: "Informatique", categorie: "Données",
  titre: "Bases de données et SQL",
  contenu: `## Une base, c'est des tableaux
Une **table** ressemble à un tableau Excel :
- chaque **colonne** est un champ (titre, matière, date…) avec un **type** (texte, nombre, date, vrai/faux) ;
- chaque **ligne** est un enregistrement (un cours).
- La **clé primaire** (souvent \`id\`) identifie chaque ligne de façon unique.

## Les 4 ordres SQL à reconnaître
| Ordre | Rôle | Exemple |
|---|---|---|
| SELECT | lire | \`select titre from rc_cours where matiere = 'Matériaux';\` |
| INSERT | ajouter | \`insert into rc_cours (titre) values ('Flexion');\` |
| UPDATE | modifier | \`update rc_cours set titre = 'Torsion' where id = '…';\` |
| DELETE | supprimer | \`delete from rc_cours where id = '…';\` |

> Attention : ==un UPDATE ou un DELETE sans WHERE touche TOUTES les lignes de la table==. Toujours relire la condition avant de lancer.

## Les autres mots courants
- \`create table\` : créer une table ; \`alter table\` : la modifier.
- \`order by\` : trier ; \`limit 10\` : les 10 premiers.
- \`join\` : relier deux tables (par exemple un cours et son auteur).

## La sécurité : RLS
Dans Supabase, la **Row Level Security** (sécurité ligne par ligne) dit **qui a le droit de voir ou modifier chaque ligne**. Pour Mach 1 : « chacun ne voit que les cours dont il est l'auteur ».

> À retenir : sans RLS, n'importe qui avec l'adresse de la base pourrait tout lire. C'est **la** règle à vérifier sur chaque nouvelle table.

## Exercices
? Que fait \`select * from rc_cours order by updated_at desc limit 5;\` ?
= Il affiche **les 5 cours modifiés le plus récemment** (* = toutes les colonnes, desc = du plus récent au plus ancien).

? Pourquoi est-ce dangereux : \`delete from rc_cours;\` ?
= Il n'y a **pas de WHERE** : ça supprime **tous** les cours.`
},
{
  id: "ex-info-git", matiere: "Informatique", categorie: "Outils",
  titre: "Git et GitHub sans se perdre",
  contenu: `## Le vocabulaire
- **Dépôt** (repository, « repo ») : le dossier du projet et tout son historique.
- **Commit** : une photo enregistrée du code, avec un message qui dit ce qui a changé.
- **Branche** : une version parallèle du code pour travailler sans casser la version principale (\`main\`).
- **Push** : envoyer ses commits sur GitHub. **Pull** : récupérer ceux des autres.
- **Pull request (PR)** : une demande pour intégrer une branche dans \`main\`, avec la liste des changements à relire.
- **Merge** : fusionner la branche dans \`main\`.

> Astuce : vois les commits comme des **points de sauvegarde** d'un jeu vidéo. On peut toujours revenir à un point précédent.

## Lire un « diff »
Quand Claude modifie du code, la PR montre les différences :
- les lignes en **rouge** avec un **−** sont retirées ;
- les lignes en **vert** avec un **+** sont ajoutées.

> À retenir : ==tu n'as pas besoin de tout comprendre pour relire une PR==. Lis le résumé, regarde quels fichiers changent, et vérifie qu'aucun mot de passe ni clé secrète n'y apparaît.

## GitHub Actions
Des petits robots qui se lancent à chaque push : pour Mach 1, l'action « Deploy to GitHub Pages » remet le site en ligne automatiquement. Une croix rouge = l'action a échoué, il faut lire le message.

## Exercices
? Quelle différence entre un commit et un push ?
= Le **commit** enregistre le changement sur l'ordinateur ; le **push** l'envoie sur **GitHub**.

? À quoi sert une branche ?
= À travailler sur une modification **sans toucher à la version principale** tant qu'elle n'est pas prête.`
},
{
  id: "ex-info-claude", matiere: "Informatique", categorie: "Outils",
  titre: "Travailler avec Claude sur du code",
  contenu: `## Bien demander
- Dire **le but**, pas seulement la tâche : « je veux retrouver mes cours au travail » plutôt que « fais une barre de recherche ».
- Donner un **exemple** de ce que tu attends, ou une capture d'écran.
- Préciser **les contraintes** : sur téléphone, gratuit, sans compte, en français…

## Comprendre ce qu'il a écrit
Demande-lui :
- « Explique-moi ce fichier comme à un débutant. »
- « Que fait cette fonction, ligne par ligne ? »
- « Qu'est-ce qui se passe quand je touche ce bouton ? »
- « Quels fichiers as-tu modifiés et pourquoi ? »

> Astuce : ==demande toujours le « pourquoi » d'un choix==. Tu apprends plus vite en comprenant les décisions qu'en lisant le code ligne par ligne.

## Vérifier avant de valider
- L'appli **marche-t-elle** vraiment sur ton téléphone ?
- Rien de **secret** dans le code (mot de passe, clé) ?
- Une modification de la **base de données** est-elle réversible ? Sinon, demande une sauvegarde avant.

> Attention : Claude peut se tromper. S'il affirme qu'une chose marche, demande-lui **comment il l'a vérifié**.

## Exercices
? Tu ne comprends pas une fonction. Que demandes-tu ?
= « Explique-moi cette fonction **ligne par ligne**, avec un exemple concret de ce qu'elle reçoit et de ce qu'elle renvoie. »

? Quelle est la première chose à vérifier dans une modification de code ?
= Qu'elle **marche vraiment** sur l'appareil, et qu'**aucune clé secrète** n'apparaît dans le code.`
}
]);
