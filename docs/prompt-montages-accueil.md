# Prompt : monter les vidéos de démonstration de la page d'accueil

> À coller au début d'une nouvelle conversation Claude (Claude Code de préférence, pour qu'il puisse lancer Remotion et ffmpeg sur ton ordinateur). Joins aussi le PDF des captures de la page de vente de référence. Les vidéos brutes sont dans le dossier Google Drive partagé.

---

Tu es monteur motion design pour **Growcontent Studio**, un studio où Claude monte les vidéos face caméra des créateurs (Reels, TikTok, Shorts de 1 min 30 au plus). Je te confie les vidéos de la page de vente, construite comme la référence en PDF : **1 vidéo avant / après** en haut de page, puis **un mur de 18 animations** (une courte boucle par animation), et plus tard une vidéo d'explication. Réponds en français et tutoie-moi.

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
4. Ordre : la vidéo avant / après d'abord, puis le mur par lots de 6. Fais-moi un point à chaque fois.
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
- `apres.mp4` : le même passage **monté entièrement**, comme un vrai Reel prêt à poster : blancs et ratés coupés, accroche fixe en haut (style « Titre en trois étages », n° 12 du mur), sous-titres calés au mot avec les mots clés mis en valeur, une ou deux animations du mur posées aux bons moments, un ou deux bruitages discrets. C'est la preuve du produit : la différence doit sauter aux yeux en 2 secondes.

Les deux vidéos démarrent ensemble et ont la même durée, pour être lues côte à côte en boucle.

## 2. Le mur d'animations (18 boucles)

Les 18 animations visibles sur la page de référence, dans le même ordre (2 rangées de 9). Une courte boucle de 3 à 5 secondes par animation, affichées en vignettes 9:16 sous le titre « animations prêtes à copier-coller ». Comme dans la référence, **tout le mur utilise le même rush** (même personne, même décor, même lumière) : c'est l'animation qui change d'une vignette à l'autre, pas la vidéo. Seules exceptions, comme sur la référence : les animations « plein écran » (n° 11, 13, 15 et 17), qui remplacent l'image. Chaque boucle doit se comprendre sans le son et reboucler sans saut visible.

Entre parenthèses : le nom de l'animation équivalente sur la page de référence, pour que tu la retrouves sur le PDF et vises le même effet, sans copier ses textes ni ses visuels.

Les mots SIGNATURE, FONCÉ, DOUCE, CLAIRE, TITRE et ACCENT renvoient à la charte ci-dessus. Il existe d'autres animations : n'en monte aucune sans me demander.

### Rangée 1

#### 1. Lettre par lettre · `a-frappe` (référence : « Machine à écrire »)

Tes mots s'écrivent comme sur une vieille machine, curseur compris.

```
Animation à créer : « Lettre par lettre »
Sous-titres façon machine à écrire, alignés à gauche à 5 % du bord, première ligne à 57 % de la hauteur. Police à chasse fixe grasse (type Courier Prime Bold), couleur CLAIRE, légère ombre. Les lettres s'écrivent une à une au rythme de ma voix, sur 3 lignes maximum, les lignes déjà écrites restant affichées. Un curseur bloc SIGNATURE, haut comme une ligne, suit la dernière lettre. Le mot important [ton mot clé] est écrit un peu plus grand, puis un rectangle SIGNATURE se pose derrière lui dès qu'il est complet ; le curseur clignote ensuite à sa droite. Ajoute un voile sombre dégradé très doux derrière le texte, qui apparaît avec la première lettre.
```

#### 2. Zoom en 3 crans · `a-crans` (référence : « Zoom par paliers »)

Trois zooms secs sur ton visage, calés sur tes mots forts.

```
Animation à créer : « Zoom en 3 crans »
Aucun texte. Zoome sur mon visage en trois paliers secs, calés sur trois mots forts : échelle 1, puis 1,2 vers 0,8 s, puis 1,4 vers 1,5 s. Chaque palier s'atteint en 3 images maximum, puis le cadre tient fixe jusqu'au suivant. Garde mes yeux à la même hauteur en ancrant le zoom sur le visage. À environ 2,3 s, reviens d'un coup au cadre de départ. Pars d'une source en haute définition pour garder l'image nette.
```

#### 3. Façon magazine · `a-magazine` (référence : « Éditorial »)

Des sous-titres discrets et élégants, un mot clé en italique.

```
Animation à créer : « Façon magazine »
Sous-titres éditoriaux discrets, alignés à gauche à 8 % du bord, à 59 % de la hauteur. ACCENT en blanc, taille moyenne (environ 4 % de la largeur par lettre), sans fond, ombre très douce. Les mots apparaissent un par un sur ma voix : chacun passe de flou et transparent à net en 0,2 s, de gauche à droite. Les mots ordinaires sont droits, le mot clé [ton mot clé] en italique et un peu plus grand. Deux lignes maximum, puis le bloc disparaît et le suivant démarre à la même place.
```

#### 4. Dolly zoom · `a-dolly` (référence : « Effet vertigo »)

Tu avances pendant que le décor recule : effet cinéma.

```
Animation à créer : « Dolly zoom »
Effet dolly zoom : je grossis pendant que le décor reste presque à la même taille. Détoure-moi avec un modèle de segmentation vidéo et sépare deux calques. Le calque personne passe de l'échelle 1 à 1,3 entre 0,2 et 1 s, avec une accélération douce, tient environ 0,3 s, puis revient à 1 jusqu'à 2 s. Le calque décor se déplace en sens inverse, très légèrement (1,06 vers 1), avec les zones cachées reconstruites derrière moi. Adoucis les contours des cheveux sur 2 px et garde le bas du corps ancré au sol.
```

#### 5. Mots autocollants · `a-stickers` (référence : « Pastilles pop »)

Chaque mot devient un petit sticker qui surgit.

```
Animation à créer : « Mots autocollants »
Chaque mot prononcé devient un autocollant rectangulaire à coins arrondis, contour FONCÉ épais et petite ombre portée dure. Alignement à gauche à 7 % du bord, première ligne à 57 %, deuxième ligne juste dessous. Alterne les fonds CLAIRE, blanc et DOUCE avec texte FONCÉ ; les mots clés passent sur la deuxième ligne, plus grands, texte blanc sur FONCÉ ou SIGNATURE. Chaque pastille surgit de l'échelle 0 à 1,12 puis 1 en 0,2 s, avec une rotation différente de -3° à 3°. Ajoute autour du groupe 3 ou 4 petits dessins simples (étoile, fleur, rond) en SIGNATURE et DOUCE, qui apparaissent en décalé. Le groupe est remplacé d'un coup à la phrase suivante.
```

#### 6. Lumière de scène · `a-scene` (référence : « Projecteur à paillettes »)

Tout s'éteint, un faisceau t'éclaire et ton mot brille.

```
Animation à créer : « Lumière de scène »
Sur un mot clé, éteins la scène. En 0,2 s, la vidéo s'assombrit à environ 25 % de luminosité avec une teinte chaude. Un faisceau de lumière conique, doré et poussiéreux, descend du haut au centre et m'éclaire. Le mot [ton mot clé] apparaît en fondu à 18 % de la hauteur, en ACCENT italique dégradé or (clair en haut, ambre en bas), avec un halo chaud. Des paillettes dorées de tailles variées scintillent et dérivent autour du mot, surtout dans un rayon de 25 % du cadre. Les rayons oscillent lentement. La lumière normale revient en 0,2 s à la fin.
```

#### 7. Brume · `a-brume` (référence : « Fumée »)

Les mots arrivent nets puis s'évaporent.

```
Animation à créer : « Brume »
Sous-titres centrés à 62 % de la hauteur, une seule ligne, TITRE en blanc semi-gras, sans fond. Chaque mot se matérialise de gauche à droite : flou de 12 px vers 0, opacité de 0 à 1, en 0,2 s, calé sur ma voix. À la fin du groupe de 2 ou 3 mots, le texte se dissipe comme une brume : il s'étire légèrement vers le haut, les lettres s'écartent, le flou remonte à 15 px et l'opacité tombe à 0 en 0,25 s. Utilise une turbulence fine pour déformer les bords pendant la sortie. Le groupe suivant arrive aussitôt.
```

#### 8. Notification confettis · `a-confettis` (référence : « Notification qui éclate »)

Une notification arrive, puis éclate en confettis.

```
Animation à créer : « Notification confettis »
Une notification en verre dépoli teinté CLAIRE descend du haut et se pose à 18 % de la hauteur, large de 57 % du cadre, légèrement décalée à droite. Elle contient une icône d'application, un nom [ton compte], un message [Ton carnet de voyage est prêt] et l'heure à droite. Elle reste immobile environ 1,5 s. À 1,8 s, elle explose en une image : remplace-la par une quarantaine de confettis SIGNATURE, DOUCE et blancs, de formes irrégulières, partant de toute sa surface. Ils s'écartent, tournent sur eux-mêmes, retombent avec la gravité et disparaissent en 0,5 s.
```

#### 9. Sous-titres en alerte · `a-alerte` (référence : « Notifications »)

Ce que tu dis s'affiche dans une notification de téléphone.

```
Animation à créer : « Sous-titres en alerte »
Mes sous-titres s'affichent dans une notification de téléphone en verre dépoli, centrée à 20 % de la hauteur, large de 87 % du cadre, coins très arrondis, fond CLAIRE translucide avec flou d'arrière-plan. En-tête : petite icône carrée SIGNATURE avec [mon initiale] en blanc, [mon prénom] en petites capitales grises, « maintenant » à droite. Dessous, 1 à 3 mots en TITRE FONCÉ très gras, qui apparaissent un à un sur ma voix. Le mot clé est en blanc sur un surligneur SIGNATURE qui se déploie de gauche à droite. À chaque nouvelle phrase, l'ancienne carte remonte en s'effaçant et une nouvelle descend du haut avec un ressort.
```

### Rangée 2

#### 10. Titre avec ton logo · `a-tampon` (référence : « Titre signature »)

Ton accroche sur deux lignes, ton logo qui se balance.

```
Animation à créer : « Titre avec ton logo »
Titre d'accroche centré sur deux lignes, entre 17 % et 26 % de la hauteur : [Mon carnet de route] puis [en 3 jours]. TITRE blanc ultra-gras, ombre douce, environ 80 % de la largeur. Le dernier mot est en blanc sur un rectangle SIGNATURE. Le bloc apparaît en 0,13 s, de flou à net. À 0,3 s, une icône carrée blanche à coins arrondis, contenant [mon logo], surgit sous le rectangle à droite avec une rotation de -20° à 8° et un petit rebond. Elle se balance ensuite doucement de 2°. Le titre reste affiché pendant toute l'accroche.
```

#### 11. Pluie de messages · `a-messages` (référence : « Messages qui s'empilent »)

Un téléphone sur une table, les messages s'empilent.

```
Animation à créer : « Pluie de messages »
Plein écran, 3,2 s. Décor : photo réaliste d'un smartphone posé en biais sur une table de terrasse, lumière de fin d'après-midi floue (image que je fournis ou générée). Son écran FONCÉ affiche l'heure [18:42]. Des notifications blanches translucides sortent une à une de l'écran : chacune naît petite sur le téléphone, grandit et monte se placer au-dessus de lui, droite et face à nous, large de 83 % du cadre. Contenu : icône de message, [Messages], « maintenant », puis [c'était où cette plage ??], [tu as un itinéraire à partager ?], [je veux le même voyage 😍]. Chaque arrivée, toutes les 0,7 s, repousse les précédentes vers le haut. La dernière porte le mot [ITINÉRAIRE] en SIGNATURE gras. Les quatre cartes finissent empilées avec un écart régulier.
```

#### 12. Titre en trois étages · `a-etages` (référence : « Titre du haut »)

Petit, grand en italique, puis ta signature.

```
Animation à créer : « Titre en trois étages »
Titre en trois étages, centré entre 16 % et 27 % de la hauteur, chaque étage arrivant en fondu avec un léger flou et une montée de 15 px. À 0,1 s : [VOUS M'AVEZ DEMANDÉ] en TITRE blanc, petites capitales grasses espacées. À 0,2 s : [mes adresses] en grande ACCENT italique DOUCE, environ 72 % de la largeur. À 0,35 s : [PAR], puis une petite icône [mon logo], puis [mon prénom] en ACCENT blanche grasse, l'ensemble deux fois plus petit. Ombre douce partout. Tout reste ensuite fixe.
```

#### 13. Trajet sur la carte · `a-trajet` (référence : « Carte 3D »)

Une ville en 3D, ton trajet se dessine jusqu'à l'arrivée.

```
Animation à créer : « Trajet sur la carte »
Plein écran, 2,2 s. Ville 3D minimaliste vue de haut en biais : blocs d'immeubles blancs, rues gris clair, fleuve bleu pâle, un parc avec des arbres stylisés, ombres douces (Three.js). Un trajet SIGNATURE épais se trace dans les rues, en angles droits, depuis un petit anneau de départ jusqu'au parc. Pendant ce temps, la caméra avance, descend et pivote pour suivre la tête du tracé, en 1,2 s avec une décélération douce. À l'arrivée, une épingle SIGNATURE tombe sur le parc avec un rebond. À 1,2 s, une carte blanche arrondie monte du bas et se pose à 72 % de la hauteur : [Le belvédère] en gras, [800 m · 10 min à pied] en gris, bouton rond SIGNATURE [Go]. La caméra ralentit ensuite presque jusqu'à l'arrêt.
```

#### 14. Trois lignes empilées · `a-pile` (référence : « Titres empilés »)

Un bloc de titre serré qui monte ligne par ligne.

```
Animation à créer : « Trois lignes empilées »
Trois lignes empilées et centrées, entre 49 % et 62 % de la hauteur, très serrées verticalement. Ligne 1 à 0,1 s : [PLUS] en blanc sur rectangle SIGNATURE, suivi de [BESOIN DE] en capitales blanches ultra-grasses. Ligne 2 à 0,2 s : [tout planifier seule] en TITRE blanc ultra-gras, plus grand. Ligne 3 à 0,3 s : [en 10 minutes] en ACCENT italique DOUCE. Chaque ligne monte de 20 px en passant de flou à net en 0,15 s. Le bloc occupe environ 70 % de la largeur, puis reste fixe.
```

#### 15. Estampe animée · `a-estampe` (référence : « Peinture à l'encre »)

Une illustration à l'encre avec ton texte vertical.

```
Animation à créer : « Estampe animée »
Plein écran, 1,2 s. Une illustration imitant une estampe à l'encre sur papier CLAIRE : soleil SIGNATURE rond aux bords irréguliers, trois plans de collines en lavis gris avec brume, un petit voilier au centre bas, reflets en traits fins, quelques oiseaux. À gauche, deux colonnes de texte vertical en ACCENT FONCÉ [PARTIR LOIN] et [RESTER SOI] s'écrivent lettre par lettre de haut en bas. Vers 0,5 s, un petit sceau carré SIGNATURE se tamponne sous le texte. Les éléments dérivent ensuite très lentement en parallaxe. Dessine tout en SVG original.
```

#### 16. Mot-clé en commentaire · `a-commentaire` (référence : « Commentaire Instagram »)

On voit quelqu'un commenter ton mot-clé.

```
Animation à créer : « Mot-clé en commentaire »
Une carte blanche façon panneau de commentaires descend en fondu et se pose à 19 % de la hauteur, large de 70 % du cadre, coins arrondis. Titre centré [Commentaires], puis un champ [Ajouter un commentaire…] avec [Publier] en bleu à droite. À 0,5 s, le mot [CARNET] s'écrit lettre par lettre dans le champ. À 0,8 s, [Publier] s'enfonce légèrement, le champ se vide, et le commentaire publié apparaît au-dessus : petit nom gris [ton_compte], [CARNET] en gras, cœur à droite qui devient SIGNATURE avec un petit rebond. La carte s'agrandit en douceur pour lui faire place. Elle tient environ 1,2 s, puis s'efface.
```

#### 17. Doigt lumineux · `a-doigt` (référence : « Boule qui pilote le téléphone »)

Une bille de lumière pilote un écran de téléphone.

```
Animation à créer : « Doigt lumineux »
Plein écran, 2,4 s. Une boule blanche lumineuse fait office de doigt sur une interface de téléphone FONCÉ. La caméra démarre en gros plan sur un interrupteur SIGNATURE [Mode vacances, Activé] et un curseur à graduations [100 %], puis recule. La boule rebondit vers le bas : à chaque contact, une onde circulaire fine se propage et une notification sombre apparaît [Vol confirmé], [Hôtel réservé], puis [Messages, ITINÉRAIRE ?]. Elle touche le champ [Répondre…] : un clavier AZERTY sombre monte du bas. Elle saute ensuite de touche en touche pour écrire [carnet] ; chaque touche s'éclaire et affiche sa bulle agrandie, et la lettre s'ajoute au champ. Elle finit sur le bouton d'envoi, qui s'étire en pastille SIGNATURE. Trajectoires en arc, écrasement léger de la boule à l'impact.
```

#### 18. Ta charte en un coup d'œil · `a-charte` (référence : « Ton style »)

Tes couleurs, tes polices et tes effets s'allument.

```
Animation à créer : « Ta charte en un coup d'œil »
Une carte CLAIRE large de 90 % du cadre, coins arrondis, apparaît en fondu à 70 % de la hauteur. Elle contient trois lignes, libellé à gauche et contenu à droite, d'abord estompées à 30 %. Elles s'activent l'une après l'autre, toutes les 0,5 s. [Mes couleurs] : les ronds de ma charte surgissent en cascade (SIGNATURE, FONCÉ, DOUCE, CLAIRE, blanc). [Mes polices] : trois « Aa » apparaissent, en TITRE, en ACCENT italique SIGNATURE et en TITRE fin. [Mes effets] : trois pastilles FONCÉ à texte blanc [mes 3 effets], chacune avec une petite icône. Chaque élément passe de l'échelle 0,7 à 1. La carte s'efface à la fin.
```

## 3. Plus tard : la vidéo d'explication

Une vidéo plus longue où j'explique le studio face caméra (« mets le son et regarde jusqu'à la fin »), montée entièrement, avec un petit widget « montage en cours » qui progresse en haut. Ne la commence pas maintenant : je te donnerai le rush et le script quand ils seront prêts.
