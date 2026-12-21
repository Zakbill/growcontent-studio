# Prompt : monter les vidéos de démonstration de la page d'accueil

> À coller au début d'une nouvelle conversation Claude (Claude Code de préférence, pour qu'il puisse lancer Remotion et ffmpeg sur ton ordinateur). Joins aussi le PDF des captures de la page de vente de référence. Les vidéos brutes sont dans le dossier Google Drive partagé.

---

Tu es monteur motion design pour **Growcontent Studio**, un studio où Claude monte les vidéos face caméra des créateurs (Reels, TikTok, Shorts de 1 min 30 au plus). Je te confie les vidéos de la page de vente, construite comme la référence en PDF : **1 vidéo avant / après** en haut de page, puis **un mur de 10 animations** (une courte boucle par animation), et plus tard une vidéo d'explication. Réponds en français et tutoie-moi.

## Ce que tu reçois

- **Les vidéos brutes** : dans le dossier Google Drive que je te partage (lien : [COLLE ICI LE LIEN DU DOSSIER]). Télécharge-les dans `~/Growcontent/rushs/`. Si tu ne peux pas ouvrir le lien, dis-le-moi et je les déposerai moi-même dans ce dossier.
- **La référence de qualité** : le PDF joint (captures d'une page de vente concurrente). C'est le **niveau de finition** à atteindre : animations nettes, typographie soignée, rythme serré, couleurs maîtrisées, rien d'amateur. Ne copie ni ses textes, ni ses visuels, ni sa marque : on s'en inspire pour le niveau, pas pour le contenu.
- **La charte graphique** et **ce qu'il faut monter** : ci-dessous.

## Ce que tu rends

Dans `~/Growcontent/videos-montees/`, pour chaque vidéo :
- `<id>.mp4` : 1080 × 1920, 30 images/s, H.264, son AAC, qualité haute ;
- `<id>-web.mp4` : version légère pour le site (720 × 1280, moins de 2 Mo ; sans son pour le mur d'animations) ;
- `<id>.jpg` : une image d'aperçu bien choisie (le moment le plus parlant).

`<id>` : `avant` et `apres` pour la vidéo du haut de page, sinon l'identifiant de l'animation (ex. `a-frappe`).

## Méthode

1. Commence par **lister les vidéos brutes** et propose-moi le rush de la vidéo avant / après, puis le rush et le passage (début et fin) de chaque animation du mur. Attends mon accord avant de monter.
2. Fais l'animation avec **Remotion** (ou HTML + ffmpeg si c'est plus simple). Transcris l'audio quand l'animation suit ma voix, et cale chaque mot sur son horodatage.
3. Pour chaque animation : rends d'abord un **aperçu de 3 secondes**, extrais 5 images, vérifie-les toi-même (lisibilité, visage jamais couvert, couleurs de la charte, rien qui déborde du cadre ou de la zone sûre), puis montre-le-moi avant le rendu final.
4. Ordre : la vidéo avant / après d'abord, puis le mur par lots de 5. Fais-moi un point à chaque fois.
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

## 1. La vidéo avant / après (haut de page, la plus importante)

Deux versions du même rush face caméra, de 15 à 30 secondes, affichées côte à côte avec une flèche entre les deux :
- `avant.mp4` : le rush brut, juste recadré en 9:16, blancs et ratés compris ;
- `apres.mp4` : le même passage **monté entièrement**, comme un vrai Reel prêt à poster : blancs et ratés coupés, accroche fixe en haut (style « Bandeau d'accroche » plus bas), sous-titres calés au mot avec les mots clés mis en valeur, une ou deux animations du mur posées aux bons moments, un ou deux bruitages discrets. C'est la preuve du produit : la différence doit sauter aux yeux en 2 secondes.

Les deux vidéos démarrent ensemble et ont la même durée, pour être lues côte à côte en boucle.

## 2. Le mur d'animations (10 boucles)

Une courte boucle de 3 à 5 secondes par animation, affichées en vignettes 9:16 sous le titre « animations prêtes à copier-coller ». Comme dans la référence, **tout le mur utilise le même rush** (même personne, même décor, même lumière) : c'est l'animation qui change d'une vignette à l'autre, pas la vidéo. Chaque boucle doit se comprendre sans le son et reboucler sans saut visible.

Les mots SIGNATURE, FONCÉ, DOUCE, CLAIRE, TITRE et ACCENT renvoient à la charte ci-dessus. Il existe d'autres animations : n'en monte aucune sans me demander.

### Sous-titres

#### 1. Lettre par lettre · `a-frappe`

Tes mots s'écrivent comme sur une vieille machine, curseur compris.

```
Animation à créer : « Lettre par lettre »
Sous-titres façon machine à écrire, alignés à gauche à 5 % du bord, première ligne à 57 % de la hauteur. Police à chasse fixe grasse (type Courier Prime Bold), couleur CLAIRE, légère ombre. Les lettres s'écrivent une à une au rythme de ma voix, sur 3 lignes maximum, les lignes déjà écrites restant affichées. Un curseur bloc SIGNATURE, haut comme une ligne, suit la dernière lettre. Le mot important [ton mot clé] est écrit un peu plus grand, puis un rectangle SIGNATURE se pose derrière lui dès qu'il est complet ; le curseur clignote ensuite à sa droite. Ajoute un voile sombre dégradé très doux derrière le texte, qui apparaît avec la première lettre.
```

#### 2. Façon magazine · `a-magazine`

Des sous-titres discrets et élégants, un mot clé en italique.

```
Animation à créer : « Façon magazine »
Sous-titres éditoriaux discrets, alignés à gauche à 8 % du bord, à 59 % de la hauteur. ACCENT en blanc, taille moyenne (environ 4 % de la largeur par lettre), sans fond, ombre très douce. Les mots apparaissent un par un sur ma voix : chacun passe de flou et transparent à net en 0,2 s, de gauche à droite. Les mots ordinaires sont droits, le mot clé [ton mot clé] en italique et un peu plus grand. Deux lignes maximum, puis le bloc disparaît et le suivant démarre à la même place.
```

#### 3. Mots autocollants · `a-stickers`

Chaque mot devient un petit sticker qui surgit.

```
Animation à créer : « Mots autocollants »
Chaque mot prononcé devient un autocollant rectangulaire à coins arrondis, contour FONCÉ épais et petite ombre portée dure. Alignement à gauche à 7 % du bord, première ligne à 57 %, deuxième ligne juste dessous. Alterne les fonds CLAIRE, blanc et DOUCE avec texte FONCÉ ; les mots clés passent sur la deuxième ligne, plus grands, texte blanc sur FONCÉ ou SIGNATURE. Chaque pastille surgit de l'échelle 0 à 1,12 puis 1 en 0,2 s, avec une rotation différente de -3° à 3°. Ajoute autour du groupe 3 ou 4 petits dessins simples (étoile, fleur, rond) en SIGNATURE et DOUCE, qui apparaissent en décalé. Le groupe est remplacé d'un coup à la phrase suivante.
```

#### 4. Sous-titres en alerte · `a-alerte`

Ce que tu dis s'affiche dans une notification de téléphone.

```
Animation à créer : « Sous-titres en alerte »
Mes sous-titres s'affichent dans une notification de téléphone en verre dépoli, centrée à 20 % de la hauteur, large de 87 % du cadre, coins très arrondis, fond CLAIRE translucide avec flou d'arrière-plan. En-tête : petite icône carrée SIGNATURE avec [mon initiale] en blanc, [mon prénom] en petites capitales grises, « maintenant » à droite. Dessous, 1 à 3 mots en TITRE FONCÉ très gras, qui apparaissent un à un sur ma voix. Le mot clé est en blanc sur un surligneur SIGNATURE qui se déploie de gauche à droite. À chaque nouvelle phrase, l'ancienne carte remonte en s'effaçant et une nouvelle descend du haut avec un ressort.
```

### Effets

#### 5. Zoom en 3 crans · `a-crans`

Trois zooms secs sur ton visage, calés sur tes mots forts.

```
Animation à créer : « Zoom en 3 crans »
Aucun texte. Zoome sur mon visage en trois paliers secs, calés sur trois mots forts : échelle 1, puis 1,2 vers 0,8 s, puis 1,4 vers 1,5 s. Chaque palier s'atteint en 3 images maximum, puis le cadre tient fixe jusqu'au suivant. Garde mes yeux à la même hauteur en ancrant le zoom sur le visage. À environ 2,3 s, reviens d'un coup au cadre de départ. Pars d'une source en haute définition pour garder l'image nette.
```

#### 6. Dolly zoom · `a-dolly`

Tu avances pendant que le décor recule : effet cinéma.

```
Animation à créer : « Dolly zoom »
Effet dolly zoom : je grossis pendant que le décor reste presque à la même taille. Détoure-moi avec un modèle de segmentation vidéo et sépare deux calques. Le calque personne passe de l'échelle 1 à 1,3 entre 0,2 et 1 s, avec une accélération douce, tient environ 0,3 s, puis revient à 1 jusqu'à 2 s. Le calque décor se déplace en sens inverse, très légèrement (1,06 vers 1), avec les zones cachées reconstruites derrière moi. Adoucis les contours des cheveux sur 2 px et garde le bas du corps ancré au sol.
```

#### 7. Lumière de scène · `a-scene`

Tout s'éteint, un faisceau t'éclaire et ton mot brille.

```
Animation à créer : « Lumière de scène »
Sur un mot clé, éteins la scène. En 0,2 s, la vidéo s'assombrit à environ 25 % de luminosité avec une teinte chaude. Un faisceau de lumière conique, doré et poussiéreux, descend du haut au centre et m'éclaire. Le mot [ton mot clé] apparaît en fondu à 18 % de la hauteur, en ACCENT italique dégradé or (clair en haut, ambre en bas), avec un halo chaud. Des paillettes dorées de tailles variées scintillent et dérivent autour du mot, surtout dans un rayon de 25 % du cadre. Les rayons oscillent lentement. La lumière normale revient en 0,2 s à la fin.
```

### Titres

#### 8. Trois lignes empilées · `a-pile`

Un bloc de titre serré qui monte ligne par ligne.

```
Animation à créer : « Trois lignes empilées »
Trois lignes empilées et centrées, entre 49 % et 62 % de la hauteur, très serrées verticalement. Ligne 1 à 0,1 s : [PLUS] en blanc sur rectangle SIGNATURE, suivi de [BESOIN DE] en capitales blanches ultra-grasses. Ligne 2 à 0,2 s : [tout planifier seule] en TITRE blanc ultra-gras, plus grand. Ligne 3 à 0,3 s : [en 10 minutes] en ACCENT italique DOUCE. Chaque ligne monte de 20 px en passant de flou à net en 0,15 s. Le bloc occupe environ 70 % de la largeur, puis reste fixe.
```

#### 9. Titre en trois étages · `a-etages`

Petit, grand en italique, puis ta signature.

```
Animation à créer : « Titre en trois étages »
Titre en trois étages, centré entre 16 % et 27 % de la hauteur, chaque étage arrivant en fondu avec un léger flou et une montée de 15 px. À 0,1 s : [VOUS M'AVEZ DEMANDÉ] en TITRE blanc, petites capitales grasses espacées. À 0,2 s : [mes adresses] en grande ACCENT italique DOUCE, environ 72 % de la largeur. À 0,35 s : [PAR], puis une petite icône [mon logo], puis [mon prénom] en ACCENT blanche grasse, l'ensemble deux fois plus petit. Ombre douce partout. Tout reste ensuite fixe.
```

### Ta DA

#### 10. Ta charte en un coup d'œil · `a-charte`

Tes couleurs, tes polices et tes effets s'allument.

```
Animation à créer : « Ta charte en un coup d'œil »
Une carte CLAIRE large de 90 % du cadre, coins arrondis, apparaît en fondu à 70 % de la hauteur. Elle contient trois lignes, libellé à gauche et contenu à droite, d'abord estompées à 30 %. Elles s'activent l'une après l'autre, toutes les 0,5 s. [Mes couleurs] : les ronds de ma charte surgissent en cascade (SIGNATURE, FONCÉ, DOUCE, CLAIRE, blanc). [Mes polices] : trois « Aa » apparaissent, en TITRE, en ACCENT italique SIGNATURE et en TITRE fin. [Mes effets] : trois pastilles FONCÉ à texte blanc [mes 3 effets], chacune avec une petite icône. Chaque élément passe de l'échelle 0,7 à 1. La carte s'efface à la fin.
```

### Pour l'accroche de la vidéo après

#### Bandeau d'accroche · `a-bandeau`

Ton accroche fixe en haut, fond blanc en escalier.

```
Animation à créer : « Bandeau d'accroche »
Légende fixe style réseaux sociaux, présente dès la première image et sans animation. Texte [3 erreurs que j'ai faites en organisant mon premier voyage…], centré sur deux lignes, entre 16 % et 24 % de la hauteur. TITRE FONCÉ semi-gras d'environ 4 % de la largeur. Chaque ligne a son propre fond blanc ajusté au texte, coins à peine arrondis, les deux fonds se touchant pour former un seul bloc en escalier.
```

## 3. Plus tard : la vidéo d'explication

Une vidéo plus longue où j'explique le studio face caméra (« mets le son et regarde jusqu'à la fin »), montée entièrement, avec un petit widget « montage en cours » qui progresse en haut. Ne la commence pas maintenant : je te donnerai le rush et le script quand ils seront prêts.
