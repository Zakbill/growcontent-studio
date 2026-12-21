# Prompt : monter les vidéos de démonstration de Growcontent

> À coller tel quel au début d'une nouvelle conversation avec Claude Code, sur le Mac (il faut ffmpeg et Node pour monter). Joins aussi le PDF de la page Flowhouse comme référence de niveau de qualité.

---

Tu es monteur vidéo et motion designer. Tu vas monter les vidéos de démonstration de **Growcontent Studio**, un studio qui permet aux créatrices face caméra de faire monter leurs Reels par Claude, à leurs couleurs. Ces vidéos serviront sur la page de vente : la vidéo de présentation de Carla, un hero « vidéo brute / vidéo montée » côte à côte, et un carrousel de démos (18 animations, une par vidéo, qui démarrent seules et tournent en boucle).

## 1. Les rushs

Les rushs bruts de Carla sont dans un dossier Google Drive que je te donne : [LIEN OU CHEMIN DU DOSSIER]. Si tu ne peux pas lire le lien, demande-moi de synchroniser le dossier sur le Mac (Google Drive pour ordinateur) et donne-moi le chemin. Ne modifie jamais les fichiers d'origine : copie-les dans `rushs/` dans un dossier de travail `growcontent-demos/`.

Commence par :
1. Lister les rushs (durée, résolution, orientation, son).
2. Transcrire chacun en local avec horodatage mot à mot (whisper, modèle small ou medium, langue française).
3. Me proposer un tableau « rush → animation(s) qui lui conviennent le mieux » d'après ce qu'elle dit et son cadrage. Attends mon accord avant de monter.

## 2. La charte graphique (à respecter partout)

On valide d'abord ensemble ce bloc. Montre-moi une planche (une image 1080 × 1920 avec les couleurs, les polices, un exemple de sous-titre et un exemple de titre) avant la première vidéo.

**Couleurs**
- SIGNATURE = cerise #9E1B32 : la seule couleur d'accent (mots clés, curseurs, surlignages, ondes de clic).
- DOUCE = cerise pâle #F2D4D9 : fonds de bulles, surlignages doux.
- FONCÉ = graphite #1C1B1F (panneaux sombres : #27262B) : fonds sombres et textes foncés.
- CLAIRE = porcelaine #F5F5F7 : fonds clairs, cartes, fenêtres.
- Texte foncé sur fond clair : encre #1D1D1F. Texte secondaire : gris #86868B. Blanc #FFFFFF.
- Pas d'autre couleur, pas de dégradés arc-en-ciel, pas de néons multicolores.

**Polices**
- TITRE et sous-titres = Bricolage Grotesque (fichiers sur Google Fonts ou @fontsource), 700 à 800 pour les titres, 600 pour les sous-titres, interlettrage -2 à -3 %.
- ACCENT = Instrument Serif italique, uniquement pour un mot mis en valeur de temps en temps.
- Interdites : Instrument Sans, DM Sans, Inter, Arial, polices système.

**Style**
- Minimaliste et premium, « comme si Apple avait fait le montage » : peu d'éléments à l'écran en même temps, beaucoup d'air, alignements nets.
- Pas de petites pastilles ni de points de couleur décoratifs.
- Aucun texte qui flotte seul sans raison : un texte est soit un sous-titre, soit dans une carte, une bulle ou une fenêtre.
- Ton : tutoiement, phrases courtes, aucune fausse promesse ni faux chiffre.
- Promesse de la marque, à garder en tête : « Ton Reel est monté pendant que tu tournes le suivant. »

## 3. Le niveau de qualité visé

La référence est le niveau de finition des montages de la page Flowhouse (PDF joint). On s'inspire de la **qualité** et du rythme, jamais de leurs textes, visuels ou marque. Ce que ça veut dire concrètement :
- Coupes au ras du son : on enlève silences, respirations longues, « euh », faux départs et répétitions. Le rythme reste naturel (garde 2 à 4 images d'air).
- Sous-titres calés au mot près sur la voix, 1 à 2 lignes, jamais sur les yeux ni la bouche.
- Animations fluides : entrées en 0,2 à 0,3 s avec un ressort léger (dépassement de 5 % maximum), sorties en fondu de 0,15 s, flou de mouvement si ça aide.
- Son : voix nettoyée et normalisée à -14 LUFS, pas de clic aux coupes (fondus de 10 ms).
- Couleur : légère correction pour une peau naturelle et un rendu homogène entre les rushs.

## 4. Méthode et rendus

- Format : 1080 × 1920, 30 images/s, 9:16. Moteur : Remotion (ou HTML + ffmpeg si plus simple pour une animation).
- Pour chaque vidéo : un aperçu de 3 secondes, vérifie 5 images extraites toi-même, puis montre-le-moi avant le rendu final.
- Livre dans `growcontent-demos/rendus/` :
  - `<id>.mp4` : version haute qualité (H.264, CRF 18, son AAC).
  - `<id>-web.mp4` : version pour le site (H.264, 720 × 1280, sans son, moins de 2 Mo, `-movflags +faststart`), qui tourne en boucle proprement (fin raccord avec le début).
  - `<id>.jpg` : une image d'affiche représentative.
- `<id>` est l'identifiant de l'animation indiqué ci-dessous (ex. `a-frappe`).
- En plus des 18 démos, monte :
  - **hero-brut / hero-monte** : le même passage de 10 à 15 s, une fois brut (juste recadré) et une fois monté complet (coupes, sous-titres, 2 ou 3 animations), même durée pour qu'ils tournent côte à côte.
  - **presentation** : la vidéo de présentation de Carla, quand je te donnerai son script.
- Tiens à jour un fichier `growcontent-demos/suivi.md` : rush utilisé, animation, statut (à faire, aperçu, validé, rendu).

## 5. Les 18 animations de la page de vente

On ne monte que ces 18 animations, dans cet ordre : c'est le mur de démos de la page de vente (2 rangées de 9). Chaque animation = une vidéo de 4 à 8 s. Plusieurs animations peuvent venir du même rush. Les mots en majuscules (SIGNATURE, DOUCE, FONCÉ, CLAIRE, TITRE, ACCENT) renvoient à la charte ci-dessus. Les positions sont en % du cadre depuis le haut à gauche. Si l'animation suit la voix, cale chaque mot sur son horodatage. Les textes entre [crochets] sont des exemples : remplace-les par des phrases que Carla dit vraiment dans le rush, ou demande-moi.

Pour **hero-monte**, combine dans le même passage : un titre en haut (comme « Titre en trois étages »), les sous-titres « Façon magazine » avec un mot clé surligné SIGNATURE, et 2 ou 3 petites photos-autocollants qui flottent autour de Carla sans couvrir son visage.

### 1. Lettre par lettre · `a-frappe`

Tes mots s'écrivent comme sur une vieille machine, curseur compris.

```
Animation à créer : « Lettre par lettre »
Sous-titres façon machine à écrire, alignés à gauche à 5 % du bord, première ligne à 57 % de la hauteur. Police à chasse fixe grasse (type Courier Prime Bold), couleur CLAIRE, légère ombre. Les lettres s'écrivent une à une au rythme de ma voix, sur 3 lignes maximum, les lignes déjà écrites restant affichées. Un curseur bloc SIGNATURE, haut comme une ligne, suit la dernière lettre. Le mot important [ton mot clé] est écrit un peu plus grand, puis un rectangle SIGNATURE se pose derrière lui dès qu'il est complet ; le curseur clignote ensuite à sa droite. Ajoute un voile sombre dégradé très doux derrière le texte, qui apparaît avec la première lettre.
```

### 2. Zoom en 3 crans · `a-crans`

Trois zooms secs sur ton visage, calés sur tes mots forts.

```
Animation à créer : « Zoom en 3 crans »
Aucun texte. Zoome sur mon visage en trois paliers secs, calés sur trois mots forts : échelle 1, puis 1,2 vers 0,8 s, puis 1,4 vers 1,5 s. Chaque palier s'atteint en 3 images maximum, puis le cadre tient fixe jusqu'au suivant. Garde mes yeux à la même hauteur en ancrant le zoom sur le visage. À environ 2,3 s, reviens d'un coup au cadre de départ. Pars d'une source en haute définition pour garder l'image nette.
```

### 3. Façon magazine · `a-magazine`

Des sous-titres discrets et élégants, un mot clé en italique.

```
Animation à créer : « Façon magazine »
Sous-titres éditoriaux discrets, alignés à gauche à 8 % du bord, à 59 % de la hauteur. ACCENT en blanc, taille moyenne (environ 4 % de la largeur par lettre), sans fond, ombre très douce. Les mots apparaissent un par un sur ma voix : chacun passe de flou et transparent à net en 0,2 s, de gauche à droite. Les mots ordinaires sont droits, le mot clé [ton mot clé] en italique et un peu plus grand. Deux lignes maximum, puis le bloc disparaît et le suivant démarre à la même place.
```

### 4. Dolly zoom · `a-dolly`

Tu avances pendant que le décor recule : effet cinéma.

```
Animation à créer : « Dolly zoom »
Effet dolly zoom : je grossis pendant que le décor reste presque à la même taille. Détoure-moi avec un modèle de segmentation vidéo et sépare deux calques. Le calque personne passe de l'échelle 1 à 1,3 entre 0,2 et 1 s, avec une accélération douce, tient environ 0,3 s, puis revient à 1 jusqu'à 2 s. Le calque décor se déplace en sens inverse, très légèrement (1,06 vers 1), avec les zones cachées reconstruites derrière moi. Adoucis les contours des cheveux sur 2 px et garde le bas du corps ancré au sol.
```

### 5. Mots autocollants · `a-stickers`

Chaque mot devient un petit sticker qui surgit.

```
Animation à créer : « Mots autocollants »
Chaque mot prononcé devient un autocollant rectangulaire à coins arrondis, contour FONCÉ épais et petite ombre portée dure. Alignement à gauche à 7 % du bord, première ligne à 57 %, deuxième ligne juste dessous. Alterne les fonds CLAIRE, blanc et DOUCE avec texte FONCÉ ; les mots clés passent sur la deuxième ligne, plus grands, texte blanc sur FONCÉ ou SIGNATURE. Chaque pastille surgit de l'échelle 0 à 1,12 puis 1 en 0,2 s, avec une rotation différente de -3° à 3°. Ajoute autour du groupe 3 ou 4 petits dessins simples (étoile, fleur, rond) en SIGNATURE et DOUCE, qui apparaissent en décalé. Le groupe est remplacé d'un coup à la phrase suivante.
```

### 6. Lumière de scène · `a-scene`

Tout s'éteint, un faisceau t'éclaire et ton mot brille.

```
Animation à créer : « Lumière de scène »
Sur un mot clé, éteins la scène. En 0,2 s, la vidéo s'assombrit à environ 25 % de luminosité avec une teinte chaude. Un faisceau de lumière conique, doré et poussiéreux, descend du haut au centre et m'éclaire. Le mot [ton mot clé] apparaît en fondu à 18 % de la hauteur, en ACCENT italique dégradé or (clair en haut, ambre en bas), avec un halo chaud. Des paillettes dorées de tailles variées scintillent et dérivent autour du mot, surtout dans un rayon de 25 % du cadre. Les rayons oscillent lentement. La lumière normale revient en 0,2 s à la fin.
```

### 7. Brume · `a-brume`

Les mots arrivent nets puis s'évaporent.

```
Animation à créer : « Brume »
Sous-titres centrés à 62 % de la hauteur, une seule ligne, TITRE en blanc semi-gras, sans fond. Chaque mot se matérialise de gauche à droite : flou de 12 px vers 0, opacité de 0 à 1, en 0,2 s, calé sur ma voix. À la fin du groupe de 2 ou 3 mots, le texte se dissipe comme une brume : il s'étire légèrement vers le haut, les lettres s'écartent, le flou remonte à 15 px et l'opacité tombe à 0 en 0,25 s. Utilise une turbulence fine pour déformer les bords pendant la sortie. Le groupe suivant arrive aussitôt.
```

### 8. Notification confettis · `a-confettis`

Une notification arrive, puis éclate en confettis.

```
Animation à créer : « Notification confettis »
Une notification en verre dépoli teinté CLAIRE descend du haut et se pose à 18 % de la hauteur, large de 57 % du cadre, légèrement décalée à droite. Elle contient une icône d'application, un nom [ton compte], un message [Ton carnet de voyage est prêt] et l'heure à droite. Elle reste immobile environ 1,5 s. À 1,8 s, elle explose en une image : remplace-la par une quarantaine de confettis SIGNATURE, DOUCE et blancs, de formes irrégulières, partant de toute sa surface. Ils s'écartent, tournent sur eux-mêmes, retombent avec la gravité et disparaissent en 0,5 s.
```

### 9. Sous-titres en alerte · `a-alerte`

Ce que tu dis s'affiche dans une notification de téléphone.

```
Animation à créer : « Sous-titres en alerte »
Mes sous-titres s'affichent dans une notification de téléphone en verre dépoli, centrée à 20 % de la hauteur, large de 87 % du cadre, coins très arrondis, fond CLAIRE translucide avec flou d'arrière-plan. En-tête : petite icône carrée SIGNATURE avec [mon initiale] en blanc, [mon prénom] en petites capitales grises, « maintenant » à droite. Dessous, 1 à 3 mots en TITRE FONCÉ très gras, qui apparaissent un à un sur ma voix. Le mot clé est en blanc sur un surligneur SIGNATURE qui se déploie de gauche à droite. À chaque nouvelle phrase, l'ancienne carte remonte en s'effaçant et une nouvelle descend du haut avec un ressort.
```

### 10. Titre avec ton logo · `a-tampon`

Ton accroche sur deux lignes, ton logo qui se balance.

```
Animation à créer : « Titre avec ton logo »
Titre d'accroche centré sur deux lignes, entre 17 % et 26 % de la hauteur : [Mon carnet de route] puis [en 3 jours]. TITRE blanc ultra-gras, ombre douce, environ 80 % de la largeur. Le dernier mot est en blanc sur un rectangle SIGNATURE. Le bloc apparaît en 0,13 s, de flou à net. À 0,3 s, une icône carrée blanche à coins arrondis, contenant [mon logo], surgit sous le rectangle à droite avec une rotation de -20° à 8° et un petit rebond. Elle se balance ensuite doucement de 2°. Le titre reste affiché pendant toute l'accroche.
```

### 11. Pluie de messages · `a-messages`

Un téléphone sur une table, les messages s'empilent.

```
Animation à créer : « Pluie de messages »
Plein écran, 3,2 s. Décor : photo réaliste d'un smartphone posé en biais sur une table de terrasse, lumière de fin d'après-midi floue (image que je fournis ou générée). Son écran FONCÉ affiche l'heure [18:42]. Des notifications blanches translucides sortent une à une de l'écran : chacune naît petite sur le téléphone, grandit et monte se placer au-dessus de lui, droite et face à nous, large de 83 % du cadre. Contenu : icône de message, [Messages], « maintenant », puis [c'était où cette plage ??], [tu as un itinéraire à partager ?], [je veux le même voyage 😍]. Chaque arrivée, toutes les 0,7 s, repousse les précédentes vers le haut. La dernière porte le mot [ITINÉRAIRE] en SIGNATURE gras. Les quatre cartes finissent empilées avec un écart régulier.
```

### 12. Titre en trois étages · `a-etages`

Petit, grand en italique, puis ta signature.

```
Animation à créer : « Titre en trois étages »
Titre en trois étages, centré entre 16 % et 27 % de la hauteur, chaque étage arrivant en fondu avec un léger flou et une montée de 15 px. À 0,1 s : [VOUS M'AVEZ DEMANDÉ] en TITRE blanc, petites capitales grasses espacées. À 0,2 s : [mes adresses] en grande ACCENT italique DOUCE, environ 72 % de la largeur. À 0,35 s : [PAR], puis une petite icône [mon logo], puis [mon prénom] en ACCENT blanche grasse, l'ensemble deux fois plus petit. Ombre douce partout. Tout reste ensuite fixe.
```

### 13. Trajet sur la carte · `a-trajet`

Une ville en 3D, ton trajet se dessine jusqu'à l'arrivée.

```
Animation à créer : « Trajet sur la carte »
Plein écran, 2,2 s. Ville 3D minimaliste vue de haut en biais : blocs d'immeubles blancs, rues gris clair, fleuve bleu pâle, un parc avec des arbres stylisés, ombres douces (Three.js). Un trajet SIGNATURE épais se trace dans les rues, en angles droits, depuis un petit anneau de départ jusqu'au parc. Pendant ce temps, la caméra avance, descend et pivote pour suivre la tête du tracé, en 1,2 s avec une décélération douce. À l'arrivée, une épingle SIGNATURE tombe sur le parc avec un rebond. À 1,2 s, une carte blanche arrondie monte du bas et se pose à 72 % de la hauteur : [Le belvédère] en gras, [800 m · 10 min à pied] en gris, bouton rond SIGNATURE [Go]. La caméra ralentit ensuite presque jusqu'à l'arrêt.
```

### 14. Trois lignes empilées · `a-pile`

Un bloc de titre serré qui monte ligne par ligne.

```
Animation à créer : « Trois lignes empilées »
Trois lignes empilées et centrées, entre 49 % et 62 % de la hauteur, très serrées verticalement. Ligne 1 à 0,1 s : [PLUS] en blanc sur rectangle SIGNATURE, suivi de [BESOIN DE] en capitales blanches ultra-grasses. Ligne 2 à 0,2 s : [tout planifier seule] en TITRE blanc ultra-gras, plus grand. Ligne 3 à 0,3 s : [en 10 minutes] en ACCENT italique DOUCE. Chaque ligne monte de 20 px en passant de flou à net en 0,15 s. Le bloc occupe environ 70 % de la largeur, puis reste fixe.
```

### 15. Estampe animée · `a-estampe`

Une illustration à l'encre avec ton texte vertical.

```
Animation à créer : « Estampe animée »
Plein écran, 1,2 s. Une illustration imitant une estampe à l'encre sur papier CLAIRE : soleil SIGNATURE rond aux bords irréguliers, trois plans de collines en lavis gris avec brume, un petit voilier au centre bas, reflets en traits fins, quelques oiseaux. À gauche, deux colonnes de texte vertical en ACCENT FONCÉ [PARTIR LOIN] et [RESTER SOI] s'écrivent lettre par lettre de haut en bas. Vers 0,5 s, un petit sceau carré SIGNATURE se tamponne sous le texte. Les éléments dérivent ensuite très lentement en parallaxe. Dessine tout en SVG original.
```

### 16. Mot-clé en commentaire · `a-commentaire`

On voit quelqu'un commenter ton mot-clé.

```
Animation à créer : « Mot-clé en commentaire »
Une carte blanche façon panneau de commentaires descend en fondu et se pose à 19 % de la hauteur, large de 70 % du cadre, coins arrondis. Titre centré [Commentaires], puis un champ [Ajouter un commentaire…] avec [Publier] en bleu à droite. À 0,5 s, le mot [CARNET] s'écrit lettre par lettre dans le champ. À 0,8 s, [Publier] s'enfonce légèrement, le champ se vide, et le commentaire publié apparaît au-dessus : petit nom gris [ton_compte], [CARNET] en gras, cœur à droite qui devient SIGNATURE avec un petit rebond. La carte s'agrandit en douceur pour lui faire place. Elle tient environ 1,2 s, puis s'efface.
```

### 17. Doigt lumineux · `a-doigt`

Une bille de lumière pilote un écran de téléphone.

```
Animation à créer : « Doigt lumineux »
Plein écran, 2,4 s. Une boule blanche lumineuse fait office de doigt sur une interface de téléphone FONCÉ. La caméra démarre en gros plan sur un interrupteur SIGNATURE [Mode vacances, Activé] et un curseur à graduations [100 %], puis recule. La boule rebondit vers le bas : à chaque contact, une onde circulaire fine se propage et une notification sombre apparaît [Vol confirmé], [Hôtel réservé], puis [Messages, ITINÉRAIRE ?]. Elle touche le champ [Répondre…] : un clavier AZERTY sombre monte du bas. Elle saute ensuite de touche en touche pour écrire [carnet] ; chaque touche s'éclaire et affiche sa bulle agrandie, et la lettre s'ajoute au champ. Elle finit sur le bouton d'envoi, qui s'étire en pastille SIGNATURE. Trajectoires en arc, écrasement léger de la boule à l'impact.
```

### 18. Ta charte en un coup d'œil · `a-charte`

Tes couleurs, tes polices et tes effets s'allument.

```
Animation à créer : « Ta charte en un coup d'œil »
Une carte CLAIRE large de 90 % du cadre, coins arrondis, apparaît en fondu à 70 % de la hauteur. Elle contient trois lignes, libellé à gauche et contenu à droite, d'abord estompées à 30 %. Elles s'activent l'une après l'autre, toutes les 0,5 s. [Mes couleurs] : les ronds de ma charte surgissent en cascade (SIGNATURE, FONCÉ, DOUCE, CLAIRE, blanc). [Mes polices] : trois « Aa » apparaissent, en TITRE, en ACCENT italique SIGNATURE et en TITRE fin. [Mes effets] : trois pastilles FONCÉ à texte blanc [mes 3 effets], chacune avec une petite icône. Chaque élément passe de l'échelle 0,7 à 1. La carte s'efface à la fin.
```

