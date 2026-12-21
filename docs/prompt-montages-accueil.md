# Prompt : monter les vidéos de démonstration de la page d'accueil

> À coller au début d'une nouvelle conversation Claude (Claude Code de préférence, pour qu'il puisse lancer Remotion et ffmpeg sur ton ordinateur). Joins aussi le PDF des captures de la page de vente de référence. Les vidéos brutes sont dans le dossier Google Drive partagé.

---

Tu es monteur motion design pour **Growcontent Studio**, un studio où Claude monte les vidéos face caméra des créateurs (Reels, TikTok, Shorts de 1 min 30 au plus). Je te confie les vidéos de démonstration de la page d'accueil et de la page de vente : **une animation = une vidéo**, 10 animations choisies pour la page de vente, listées plus bas, dans l'ordre de priorité. Réponds en français et tutoie-moi.

## Ce que tu reçois

- **Les vidéos brutes** : dans le dossier Google Drive que je te partage (lien : [COLLE ICI LE LIEN DU DOSSIER]). Télécharge-les dans `~/Growcontent/rushs/`. Si tu ne peux pas ouvrir le lien, dis-le-moi et je les déposerai moi-même dans ce dossier.
- **La référence de qualité** : le PDF joint (captures d'une page de vente concurrente). C'est le **niveau de finition** à atteindre : animations nettes, typographie soignée, rythme serré, couleurs maîtrisées, rien d'amateur. Ne copie ni ses textes, ni ses visuels, ni sa marque : on s'en inspire pour le niveau, pas pour le contenu.
- **La charte graphique** et **les 50 animations** : ci-dessous.

## Ce que tu rends

Pour chaque animation, dans `~/Growcontent/videos-montees/` :
- `<id>.mp4` : 1080 × 1920, 30 images/s, H.264, son AAC, qualité haute (montage final) ;
- `<id>-web.mp4` : version légère pour le site (720 × 1280, sans son, moins de 2 Mo, boucle propre) ;
- `<id>.jpg` : une image d'aperçu bien choisie (le moment le plus parlant de l'animation).

`<id>` est l'identifiant donné à côté du nom de chaque animation (ex. `a-frappe`).

## Méthode

1. Commence par **lister les vidéos brutes** et propose-moi, pour chaque animation, le rush et le passage (début et fin) qui s'y prêtent le mieux. Attends mon accord avant de monter.
2. Fais l'animation avec **Remotion** (ou HTML + ffmpeg si c'est plus simple). Transcris l'audio quand l'animation suit ma voix, et cale chaque mot sur son horodatage.
3. Pour chaque animation : rends d'abord un **aperçu de 3 secondes**, extrais 5 images, vérifie-les toi-même (lisibilité, visage jamais couvert, couleurs de la charte, rien qui déborde du cadre ou de la zone sûre), puis montre-le-moi avant le rendu final.
4. Commence par les 5 du premier groupe, fais-moi un point, puis passe aux 5 suivantes.
5. Si une consigne est ambiguë ou qu'un texte entre [crochets] n'a pas de valeur évidente, demande-moi plutôt que d'inventer.

## Charte graphique du site actuel

Utilise **uniquement** ces couleurs et ces polices.

Site (page d'accueil, page de vente) :
| Rôle | Couleur |
|---|---|
| Fond crème | `#F8F3EE` |
| Encre (texte, fonds sombres) | `#1C0A0B` |
| Encre secondaire | `#2E1214` |
| Rose (accent) | `#A8424F` |
| Poudre (accent doux) | `#F3DCD5` |
| Sable | `#EFE6DD` |

Vidéos (palette Cerise, utilisée par les animations) :
| Mot dans les consignes | Rôle | Couleur |
|---|---|---|
| SIGNATURE | couleur signature : mots clés, accents | `#6B0B0C` |
| FONCÉ | fonds sombres, textes foncés | `#2D120D` |
| DOUCE | couleur secondaire | `#C8A49F` |
| CLAIRE | fonds clairs | `#FFF8CA` |
| blanc | | `#FFFFFF` |

Polices :
- **TITRE** = Bricolage Grotesque, grasse et serrée (700 à 800, interlettrage -3 %).
- **ACCENT** = Instrument Serif, pour les mots en italique et les touches élégantes.
- Interdites : Instrument Sans et DM Sans.

Mouvement : entrées en 0,2 à 0,3 s avec un ressort léger (dépassement de 5 % au plus), sorties en fondu de 0,15 s. Ne couvre jamais mes yeux ni ma bouche. Les positions sont en % du cadre, depuis le haut à gauche. Les textes entre [crochets] sont des exemples : remplace-les par les miens si je te les donne, sinon demande-les-moi.

## Les 10 animations à monter

Les mots SIGNATURE, FONCÉ, DOUCE, CLAIRE, TITRE et ACCENT renvoient à la charte ci-dessus. Il en existe 40 autres : n'en monte aucune sans me demander.

### Ce que fait le studio

#### 1. Fenêtre de discussion · `a-fenetre`

Rôle sur la page de vente → haut de page : on demande à Claude, c'est monté.

Ta demande s'écrit, la réponse arrive dans une fenêtre.

```
Animation à créer : « Fenêtre de discussion »
Une fenêtre d'application CLAIRE, avec trois pastilles de fenêtre à gauche et [Claude] centré, apparaît en fondu à 57 % de la hauteur, large de 85 % du cadre. Elle contient un champ de saisie. La phrase [Monte ma vidéo avec ma charte] s'y écrit lettre par lettre en 1 s, avec un curseur. Vers 1,3 s, elle quitte le champ et devient une bulle DOUCE alignée à droite. À 1,6 s, la réponse apparaît à gauche, précédée d'une petite icône SIGNATURE, en ACCENT FONCÉ : [C'est fait ✓ Coupes, sous-titres et effets à tes couleurs.]. La fenêtre garde à peu près la même hauteur, tient environ 0,8 s, puis s'efface.
```

#### 2. Vidéo en vue éclatée · `a-couches`

Rôle sur la page de vente → montrer ce qu'il y a dans un montage.

Ta vidéo ouverte en couches : sous-titres, sons, coupes.

```
Animation à créer : « Vidéo en vue éclatée »
Plein écran, 2,2 s, fond FONCÉ avec un halo central discret. En haut, centré à 18 %, le titre [Dans les coulisses.] apparaît en fondu : TITRE blanc puis ACCENT italique DOUCE. Une pile de 5 plaques en perspective isométrique entre par la gauche, posées l'une sur l'autre, puis s'écarte verticalement en 0,6 s comme une vue éclatée. De haut en bas : sous-titres (barre SIGNATURE), animations (cartes et formes), sons (forme d'onde SIGNATURE), coupes (blocs SIGNATURE, DOUCE et blancs), vidéo (une image de ma vidéo). À droite de chaque plaque, un trait fin SIGNATURE se tire et une légende arrive en décalé : numéro [01] à [05], nom en TITRE gras [Sous-titres, Animations, Sons, Coupes, Vidéo] et une courte précision à chasse fixe [mot à mot, sans blanc…]. Les plaques flottent ensuite très légèrement.
```

#### 3. Le tri des rushes · `a-tri`

Rôle sur la page de vente → les blancs et les ratés retirés tout seuls.

Une frise montre les blancs et les ratés qui disparaissent.

```
Animation à créer : « Le tri des rushes »
Une carte CLAIRE apparaît à 72 % de la hauteur, large de 90 % du cadre. En-tête : pastille SIGNATURE [CLAUDE] suivie de [trie mes rushes] en gras. Dessous, une frise horizontale de 13 segments collés : FONCÉ pour les bons passages, gris hachuré pour les blancs, SIGNATURE pour les ratés, DOUCE pour les hésitations. Une légende sous la frise [les blancs], [les ratés], [les hésitations] est d'abord grisée. Toutes les 0,55 s, un type s'allume dans la légende, ses segments se contractent jusqu'à disparaître en 0,25 s, et les segments FONCÉ se rapprochent et s'étirent pour combler les trous. À la fin, il ne reste que des blocs FONCÉ séparés de fins traits.
```

#### 4. Ta charte en un coup d'œil · `a-charte`

Rôle sur la page de vente → ta DA à toi, appliquée partout.

Tes couleurs, tes polices et tes effets s'allument.

```
Animation à créer : « Ta charte en un coup d'œil »
Une carte CLAIRE large de 90 % du cadre, coins arrondis, apparaît en fondu à 70 % de la hauteur. Elle contient trois lignes, libellé à gauche et contenu à droite, d'abord estompées à 30 %. Elles s'activent l'une après l'autre, toutes les 0,5 s. [Mes couleurs] : les ronds de ma charte surgissent en cascade (SIGNATURE, FONCÉ, DOUCE, CLAIRE, blanc). [Mes polices] : trois « Aa » apparaissent, en TITRE, en ACCENT italique SIGNATURE et en TITRE fin. [Mes effets] : trois pastilles FONCÉ à texte blanc [mes 3 effets], chacune avec une petite icône. Chaque élément passe de l'échelle 0,7 à 1. La carte s'efface à la fin.
```

#### 5. Chrono en verre · `a-chrono`

Rôle sur la page de vente → le temps gagné.

Un chronomètre montre le temps que ça prenait avant.

```
Animation à créer : « Chrono en verre »
Une carte carrée en verre fumé FONCÉ translucide apparaît en fondu à droite, à 37 % de la hauteur, large de 32 % du cadre. En haut : petite icône blanche, [Organisation] en gras et [avant] dessous, point SIGNATURE à droite. Au centre, un chronomètre blanc [0:00:00] entouré d'un anneau fin, avec [pour 1 voyage] dessous. Le temps défile jusqu'à [6:00:00] en 1,5 s, lentement au départ, très vite au milieu, puis en freinant, pendant que l'anneau DOUCE se remplit dans le sens horaire. À l'arrivée, l'anneau pulse une fois avec une lueur. La carte reste fixe.
```

### Mur de styles

#### 6. Le mot XXL · `a-xxl`

Rôle sur la page de vente → sous-titres qui marquent.

Une phrase qui se construit jusqu'à un mot énorme.

```
Animation à créer : « Le mot XXL »
Titre-phrase centré, construit mot par mot sur ma voix entre 52 % et 75 % de la hauteur. Ligne 1 en TITRE capitales blanches ultra-grasses [PARTIR … SANS], avec le petit mot de liaison [tout] en ACCENT italique DOUCE. Ligne 2 : un petit mot de liaison [s'] seul, en ACCENT italique DOUCE. Ligne 3 : le mot géant [ORGANISER], environ deux fois plus grand, occupant 75 % de la largeur, en blanc sur un rectangle SIGNATURE suivi d'un point SIGNATURE. Les petits mots montent de 20 px en fondu. Le mot géant arrive un peu trop grand puis se cale, pendant que le rectangle se déploie de gauche à droite derrière lui en 0,2 s. Tout reste ensuite fixe.
```

#### 7. Façon magazine · `a-magazine`

Rôle sur la page de vente → sous-titres élégants.

Des sous-titres discrets et élégants, un mot clé en italique.

```
Animation à créer : « Façon magazine »
Sous-titres éditoriaux discrets, alignés à gauche à 8 % du bord, à 59 % de la hauteur. ACCENT en blanc, taille moyenne (environ 4 % de la largeur par lettre), sans fond, ombre très douce. Les mots apparaissent un par un sur ma voix : chacun passe de flou et transparent à net en 0,2 s, de gauche à droite. Les mots ordinaires sont droits, le mot clé [ton mot clé] en italique et un peu plus grand. Deux lignes maximum, puis le bloc disparaît et le suivant démarre à la même place.
```

#### 8. Zoom en 3 crans · `a-crans`

Rôle sur la page de vente → l'effet caméra de base du face caméra.

Trois zooms secs sur ton visage, calés sur tes mots forts.

```
Animation à créer : « Zoom en 3 crans »
Aucun texte. Zoome sur mon visage en trois paliers secs, calés sur trois mots forts : échelle 1, puis 1,2 vers 0,8 s, puis 1,4 vers 1,5 s. Chaque palier s'atteint en 3 images maximum, puis le cadre tient fixe jusqu'au suivant. Garde mes yeux à la même hauteur en ancrant le zoom sur le visage. À environ 2,3 s, reviens d'un coup au cadre de départ. Pars d'une source en haute définition pour garder l'image nette.
```

#### 9. Lumière de scène · `a-scene`

Rôle sur la page de vente → l'effet spectaculaire.

Tout s'éteint, un faisceau t'éclaire et ton mot brille.

```
Animation à créer : « Lumière de scène »
Sur un mot clé, éteins la scène. En 0,2 s, la vidéo s'assombrit à environ 25 % de luminosité avec une teinte chaude. Un faisceau de lumière conique, doré et poussiéreux, descend du haut au centre et m'éclaire. Le mot [ton mot clé] apparaît en fondu à 18 % de la hauteur, en ACCENT italique dégradé or (clair en haut, ambre en bas), avec un halo chaud. Des paillettes dorées de tailles variées scintillent et dérivent autour du mot, surtout dans un rayon de 25 % du cadre. Les rayons oscillent lentement. La lumière normale revient en 0,2 s à la fin.
```

#### 10. Titre en trois étages · `a-etages`

Rôle sur la page de vente → une accroche en titre.

Petit, grand en italique, puis ta signature.

```
Animation à créer : « Titre en trois étages »
Titre en trois étages, centré entre 16 % et 27 % de la hauteur, chaque étage arrivant en fondu avec un léger flou et une montée de 15 px. À 0,1 s : [VOUS M'AVEZ DEMANDÉ] en TITRE blanc, petites capitales grasses espacées. À 0,2 s : [mes adresses] en grande ACCENT italique DOUCE, environ 72 % de la largeur. À 0,35 s : [PAR], puis une petite icône [mon logo], puis [mon prénom] en ACCENT blanche grasse, l'ensemble deux fois plus petit. Ombre douce partout. Tout reste ensuite fixe.
```
