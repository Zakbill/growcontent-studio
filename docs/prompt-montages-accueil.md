# Prompt : monter les vidéos de démonstration de la page d'accueil

> À coller au début d'une nouvelle conversation Claude (Claude Code de préférence, pour qu'il puisse lancer Remotion et ffmpeg sur ton ordinateur). Joins aussi le PDF des captures de la page de vente de référence. Les vidéos brutes sont dans le dossier Google Drive partagé.

---

Tu es monteur motion design pour **Growcontent Studio**, un studio où Claude monte les vidéos face caméra des créateurs (Reels, TikTok, Shorts de 1 min 30 au plus). Je te confie les vidéos de démonstration de la page d'accueil et de la page de vente : **une animation = une vidéo**, 50 animations en tout, listées plus bas. Réponds en français et tutoie-moi.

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
4. Avance par lots de 5 animations et fais-moi un point à chaque lot.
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

## Les 50 animations

Les mots SIGNATURE, FONCÉ, DOUCE, CLAIRE, TITRE et ACCENT renvoient à la charte ci-dessus.

### Sous-titres (8)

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

#### 4. Brume · `a-brume`

Les mots arrivent nets puis s'évaporent.

```
Animation à créer : « Brume »
Sous-titres centrés à 62 % de la hauteur, une seule ligne, TITRE en blanc semi-gras, sans fond. Chaque mot se matérialise de gauche à droite : flou de 12 px vers 0, opacité de 0 à 1, en 0,2 s, calé sur ma voix. À la fin du groupe de 2 ou 3 mots, le texte se dissipe comme une brume : il s'étire légèrement vers le haut, les lettres s'écartent, le flou remonte à 15 px et l'opacité tombe à 0 en 0,25 s. Utilise une turbulence fine pour déformer les bords pendant la sortie. Le groupe suivant arrive aussitôt.
```

#### 5. Sous-titres en alerte · `a-alerte`

Ce que tu dis s'affiche dans une notification de téléphone.

```
Animation à créer : « Sous-titres en alerte »
Mes sous-titres s'affichent dans une notification de téléphone en verre dépoli, centrée à 20 % de la hauteur, large de 87 % du cadre, coins très arrondis, fond CLAIRE translucide avec flou d'arrière-plan. En-tête : petite icône carrée SIGNATURE avec [mon initiale] en blanc, [mon prénom] en petites capitales grises, « maintenant » à droite. Dessous, 1 à 3 mots en TITRE FONCÉ très gras, qui apparaissent un à un sur ma voix. Le mot clé est en blanc sur un surligneur SIGNATURE qui se déploie de gauche à droite. À chaque nouvelle phrase, l'ancienne carte remonte en s'effaçant et une nouvelle descend du haut avec un ressort.
```

#### 6. Le mot XXL · `a-xxl`

Une phrase qui se construit jusqu'à un mot énorme.

```
Animation à créer : « Le mot XXL »
Titre-phrase centré, construit mot par mot sur ma voix entre 52 % et 75 % de la hauteur. Ligne 1 en TITRE capitales blanches ultra-grasses [PARTIR … SANS], avec le petit mot de liaison [tout] en ACCENT italique DOUCE. Ligne 2 : un petit mot de liaison [s'] seul, en ACCENT italique DOUCE. Ligne 3 : le mot géant [ORGANISER], environ deux fois plus grand, occupant 75 % de la largeur, en blanc sur un rectangle SIGNATURE suivi d'un point SIGNATURE. Les petits mots montent de 20 px en fondu. Le mot géant arrive un peu trop grand puis se cale, pendant que le rectangle se déploie de gauche à droite derrière lui en 0,2 s. Tout reste ensuite fixe.
```

#### 7. Avion qui révèle · `a-avion`

Un petit avion traverse la ligne et dévoile tes mots.

```
Animation à créer : « Avion qui révèle »
Sous-titres centrés à 58 % de la hauteur, une ligne de 2 à 4 mots, TITRE blanc gras, mot clé [destination] en DOUCE. À chaque nouvelle phrase, un petit avion de ligne stylisé blanc à contour FONCÉ entre par le bord gauche, traverse la ligne de texte et révèle les mots derrière lui, puis ressort à droite en remontant légèrement. Il laisse une traînée de condensation fine et légèrement courbe, qui s'efface en 0,4 s. L'avion s'incline selon sa trajectoire. Cale son passage au-dessus de chaque mot sur le moment où je le prononce.
```

#### 8. Enseigne lumineuse · `a-enseigne`

Tes mots s'allument comme une enseigne de nuit.

```
Animation à créer : « Enseigne lumineuse »
Sous-titres en enseigne lumineuse, sur deux lignes entre 54 % et 68 % de la hauteur. Ligne 1 en TITRE capitales espacées [CE SOIR ON], ligne 2 avec un petit mot en capitales [SE] puis le mot clé en ACCENT italique beaucoup plus grand [pose.]. Cœur des lettres blanc teinté de CLAIRE, halo SIGNATURE en trois couches de flou (8, 20 et 45 px). Chaque mot s'allume sur ma voix comme un tube : deux scintillements rapides à 30 % puis 70 %, puis pleine intensité. Assombris progressivement le bas de la vidéo avec un voile FONCÉ et projette une faible lueur SIGNATURE sur la scène. Le halo pulse ensuite très légèrement.
```

### Effets caméra (6)

#### 9. Zoom en 3 crans · `a-crans`

Trois zooms secs sur ton visage, calés sur tes mots forts.

```
Animation à créer : « Zoom en 3 crans »
Aucun texte. Zoome sur mon visage en trois paliers secs, calés sur trois mots forts : échelle 1, puis 1,2 vers 0,8 s, puis 1,4 vers 1,5 s. Chaque palier s'atteint en 3 images maximum, puis le cadre tient fixe jusqu'au suivant. Garde mes yeux à la même hauteur en ancrant le zoom sur le visage. À environ 2,3 s, reviens d'un coup au cadre de départ. Pars d'une source en haute définition pour garder l'image nette.
```

#### 10. Dolly zoom · `a-dolly`

Tu avances pendant que le décor recule : effet cinéma.

```
Animation à créer : « Dolly zoom »
Effet dolly zoom : je grossis pendant que le décor reste presque à la même taille. Détoure-moi avec un modèle de segmentation vidéo et sépare deux calques. Le calque personne passe de l'échelle 1 à 1,3 entre 0,2 et 1 s, avec une accélération douce, tient environ 0,3 s, puis revient à 1 jusqu'à 2 s. Le calque décor se déplace en sens inverse, très légèrement (1,06 vers 1), avec les zones cachées reconstruites derrière moi. Adoucis les contours des cheveux sur 2 px et garde le bas du corps ancré au sol.
```

#### 11. Lumière de scène · `a-scene`

Tout s'éteint, un faisceau t'éclaire et ton mot brille.

```
Animation à créer : « Lumière de scène »
Sur un mot clé, éteins la scène. En 0,2 s, la vidéo s'assombrit à environ 25 % de luminosité avec une teinte chaude. Un faisceau de lumière conique, doré et poussiéreux, descend du haut au centre et m'éclaire. Le mot [ton mot clé] apparaît en fondu à 18 % de la hauteur, en ACCENT italique dégradé or (clair en haut, ambre en bas), avec un halo chaud. Des paillettes dorées de tailles variées scintillent et dérivent autour du mot, surtout dans un rayon de 25 % du cadre. Les rayons oscillent lentement. La lumière normale revient en 0,2 s à la fin.
```

#### 12. Notification confettis · `a-confettis`

Une notification arrive, puis éclate en confettis.

```
Animation à créer : « Notification confettis »
Une notification en verre dépoli teinté CLAIRE descend du haut et se pose à 18 % de la hauteur, large de 57 % du cadre, légèrement décalée à droite. Elle contient une icône d'application, un nom [ton compte], un message [Ton carnet de voyage est prêt] et l'heure à droite. Elle reste immobile environ 1,5 s. À 1,8 s, elle explose en une image : remplace-la par une quarantaine de confettis SIGNATURE, DOUCE et blancs, de formes irrégulières, partant de toute sa surface. Ils s'écartent, tournent sur eux-mêmes, retombent avec la gravité et disparaissent en 0,5 s.
```

#### 13. Rideau qui monte · `a-rideau`

Un panneau couvre l'écran puis file vers le haut.

```
Animation à créer : « Rideau qui monte »
Transition entre deux plans. À 1,4 s, un panneau plein cadre CLAIRE monte du bas et recouvre tout en 0,15 s. Il porte au centre la phrase [Et ensuite ?] : premier mot en TITRE FONCÉ, deuxième en ACCENT italique, point SIGNATURE. Il tient 0,1 s, puis continue de monter et sort par le haut en 0,3 s, avec ses coins inférieurs arrondis et une ombre douce sous lui, en découvrant le plan suivant. Le mouvement est continu, rapide et décéléré, comme un geste du pouce.
```

#### 14. Écran en éclats · `a-eclats`

L'image se fissure, puis vole en morceaux.

```
Animation à créer : « Écran en éclats »
Une vitre invisible se fissure devant moi puis vole en éclats. À 0,06 s, un impact apparaît à 60 % de la hauteur, légèrement à droite du centre : petit éclat blanc puis fines fissures blanches semi-transparentes, rayonnantes et concentriques, qui gagnent les bords en 0,3 s. La vitre fissurée reste en place jusqu'à 1,85 s. Puis un flash blanc à 40 % d'opacité, et la vitre se casse en une soixantaine de polygones qui suivent les fissures. Chaque morceau réfracte légèrement l'image, a des bords clairs, tourne en 3D, s'éloigne du point d'impact et tombe. Tout a disparu à 2,3 s, sur le plan suivant.
```

### Titres (9)

#### 15. Note griffonnée · `a-griffonne`

Un petit mot écrit à la main, avec sa flèche.

```
Animation à créer : « Note griffonnée »
Annotation manuscrite au-dessus de ma vidéo. À droite du centre, à 47 % de la hauteur, écris [mon préféré !] en petite ACCENT italique blanche, inclinée de -5°. Une flèche blanche courbe, au trait dessiné à la main, part sous le texte et pointe vers le bas à gauche, vers le sous-titre. Le texte et la flèche se tracent ensemble en 0,15 s, pointe en dernier, puis restent fixes. Sous la flèche, à 64 %, un sous-titre simple en TITRE fin blanc change au fil de ma voix [le café, la plage, le marché…].
```

#### 16. Mot en tuiles · `a-tuiles`

Un mot s'épelle lettre par lettre, en carrés.

```
Animation à créer : « Mot en tuiles »
Épelle le mot [VOYAGE] en tuiles, centré à 20 % de la hauteur. Chaque lettre est une capitale blanche ultra-grasse en TITRE dans un carré à coins arrondis d'environ 13 % de la largeur du cadre, fonds alternés SIGNATURE et FONCÉ. Les tuiles arrivent une à une toutes les 0,25 s : échelle 0,5 vers 1,15 puis 1. Le mot se recentre en glissant à chaque nouvelle lettre. Une fois complet, il reste fixe. Cale chaque tuile sur la lettre si je l'épelle à voix haute.
```

#### 17. Bandeau d'accroche · `a-bandeau`

Ton accroche fixe en haut, fond blanc en escalier.

```
Animation à créer : « Bandeau d'accroche »
Légende fixe style réseaux sociaux, présente dès la première image et sans animation. Texte [3 erreurs que j'ai faites en organisant mon premier voyage…], centré sur deux lignes, entre 16 % et 24 % de la hauteur. TITRE FONCÉ semi-gras d'environ 4 % de la largeur. Chaque ligne a son propre fond blanc ajusté au texte, coins à peine arrondis, les deux fonds se touchant pour former un seul bloc en escalier.
```

#### 18. Gros titre de une · `a-une`

Un titre fort et contouré, posé en haut.

```
Animation à créer : « Gros titre de une »
En-tête fixe, présent dès la première image, centré entre 16 % et 25 % de la hauteur. Ligne 1 [5 spots secrets] en TITRE ultra-gras SIGNATURE avec un contour blanc épais et une légère ombre, environ 62 % de la largeur. Ligne 2 [à Lisbonne] en TITRE gras blanc, deux fois plus petit, avec une ombre douce. Aucun mouvement : c'est ma vidéo qui bouge derrière.
```

#### 19. Classement · `a-classement`

Un numéro et un nom pour chaque point de ta liste.

```
Animation à créer : « Classement »
Titre numéroté fixe, centré à 55 % de la hauteur, présent dès la première image. En haut, une petite pastille SIGNATURE arrondie avec le numéro [01/05] en blanc gras. Juste dessous, et la touchant presque, le nom [le marché du dimanche] en TITRE blanc ultra-gras, minuscules, interlettrage très serré, environ 55 % de la largeur, ombre portée diffuse. À chaque nouveau point de ma vidéo, change le numéro et le nom sur une coupe nette.
```

#### 20. Étiquette d'étape · `a-etiquette`

Un panneau « étape 1 » qui se pose en douceur.

```
Animation à créer : « Étiquette d'étape »
Panneau d'étape centré à 22 % de la hauteur. Un rectangle FONCÉ arrondi, large de 45 % du cadre, contient [Choisis tes dates] en TITRE blanc gras, avec le dernier mot sur un surligneur SIGNATURE. Une petite pastille SIGNATURE [ÉTAPE 1] en capitales chevauche son bord supérieur au centre. L'ensemble arrive en 0,15 s depuis 30 px plus haut, flou et transparent, puis se pose avec un très léger rebond. Il reste fixe, puis s'efface en fondu. Change le numéro et le texte à chaque étape.
```

#### 21. Titre avec ton logo · `a-tampon`

Ton accroche sur deux lignes, ton logo qui se balance.

```
Animation à créer : « Titre avec ton logo »
Titre d'accroche centré sur deux lignes, entre 17 % et 26 % de la hauteur : [Mon carnet de route] puis [en 3 jours]. TITRE blanc ultra-gras, ombre douce, environ 80 % de la largeur. Le dernier mot est en blanc sur un rectangle SIGNATURE. Le bloc apparaît en 0,13 s, de flou à net. À 0,3 s, une icône carrée blanche à coins arrondis, contenant [mon logo], surgit sous le rectangle à droite avec une rotation de -20° à 8° et un petit rebond. Elle se balance ensuite doucement de 2°. Le titre reste affiché pendant toute l'accroche.
```

#### 22. Titre en trois étages · `a-etages`

Petit, grand en italique, puis ta signature.

```
Animation à créer : « Titre en trois étages »
Titre en trois étages, centré entre 16 % et 27 % de la hauteur, chaque étage arrivant en fondu avec un léger flou et une montée de 15 px. À 0,1 s : [VOUS M'AVEZ DEMANDÉ] en TITRE blanc, petites capitales grasses espacées. À 0,2 s : [mes adresses] en grande ACCENT italique DOUCE, environ 72 % de la largeur. À 0,35 s : [PAR], puis une petite icône [mon logo], puis [mon prénom] en ACCENT blanche grasse, l'ensemble deux fois plus petit. Ombre douce partout. Tout reste ensuite fixe.
```

#### 23. Trois lignes empilées · `a-pile`

Un bloc de titre serré qui monte ligne par ligne.

```
Animation à créer : « Trois lignes empilées »
Trois lignes empilées et centrées, entre 49 % et 62 % de la hauteur, très serrées verticalement. Ligne 1 à 0,1 s : [PLUS] en blanc sur rectangle SIGNATURE, suivi de [BESOIN DE] en capitales blanches ultra-grasses. Ligne 2 à 0,2 s : [tout planifier seule] en TITRE blanc ultra-gras, plus grand. Ligne 3 à 0,3 s : [en 10 minutes] en ACCENT italique DOUCE. Chaque ligne monte de 20 px en passant de flou à net en 0,15 s. Le bloc occupe environ 70 % de la largeur, puis reste fixe.
```

### Autour de toi (5)

#### 24. Widgets autour de toi · `a-widgets`

Des widgets d'écran d'accueil apparaissent autour de ta tête.

```
Animation à créer : « Widgets autour de toi »
Des widgets façon écran d'accueil de téléphone apparaissent autour de ma tête, sans la toucher. Colonne gauche : carte blanche calendrier [SAMEDI, 14, Départ à 8 h] puis carte FONCÉ [Valise, bouclée] avec une icône et une barre de progression qui se remplit. Colonne droite : carte FONCÉ [Vues, 12K] avec une courbe qui se trace, puis carte blanche [Abonnés, 1 240] avec trois carrés aux couleurs de ma charte. Chaque carte est carrée, d'environ 25 % de la largeur, coins très arrondis, et surgit de l'échelle 0,6 à 1 toutes les 0,12 s. Les chiffres défilent jusqu'à leur valeur. À 65 % de la hauteur, une barre de saisie blanche arrondie [Organise mon week-end] avec bouton rond SIGNATURE glisse en place. Tout est en place en 0,8 s.
```

#### 25. Liste qui se coche · `a-checklist`

Une note de téléphone dont les cases se cochent.

```
Animation à créer : « Liste qui se coche »
Une carte blanche façon app de notes, centrée à 22 % de la hauteur, au-dessus de ma tête, large de 66 % du cadre, coins arrondis et ombre douce. En haut : [‹ Notes] et [OK] en petit SIGNATURE, titre [Avant de partir] en gras FONCÉ, date grise. Dessous, une liste à cases rondes : [passeport], [adaptateur], [itinéraire]. Toutes les 0,2 s, une case se remplit en SIGNATURE avec une coche blanche, et un trait barre le texte, qui devient gris. Ensuite, une quatrième ligne [crème solaire] s'écrit lettre par lettre avec une case vide. La carte s'agrandit pour l'accueillir.
```

#### 26. Titre en relief · `a-relief`

Un gros titre bombé avec petits cœurs et étincelles.

```
Animation à créer : « Titre en relief »
Gros titre en relief, au-dessus de ma tête, centré à 17 % de la hauteur, large de 70 % du cadre. Texte [EN ROUTE] en capitales TITRE ultra-grasses CLAIRE, avec une extrusion 3D SIGNATURE vers le bas à droite et un fin contour. Les lettres suivent une légère courbe et sont inclinées de -4°. Il surgit en 0,15 s : échelle 0,7 vers 1,12 puis 1. À 0,3 s, deux petits cœurs (SIGNATURE et DOUCE) et des étincelles à quatre branches apparaissent en décalé de chaque côté et pulsent. À 0,45 s, une phrase en ACCENT italique blanche [quand tu pars enfin sans stress] s'écrit dessous.
```

#### 27. Zoom et chiffres · `a-stats`

Deux plans serrés, deux cartes de chiffres en verre.

```
Animation à créer : « Zoom et chiffres »
Deux plans serrés sur mon visage, avec un graphique en verre dans chacun. Plan 1 : recadre à environ 1,5, avance très lentement, et affiche à 0,15 s une carte en verre dépoli en haut à gauche (45 % de la largeur). Un nombre y défile de 0 à [12K] en 0,4 s, en ralentissant, pendant qu'une courbe SIGNATURE se trace vers le haut avec un point lumineux au bout. La carte s'efface à 0,85 s. Plan 2 : coupe sèche sur un cadrage décalé, et une carte équivalente apparaît en haut à droite avec [48K] et 7 barres SIGNATURE décroissantes qui poussent depuis le bas en décalé. Chiffres en TITRE blanc gras.
```

#### 28. Tableau de bord en verre · `a-tableau`

Quatre cartes de statistiques qui flottent autour de toi.

```
Animation à créer : « Tableau de bord en verre »
Un tableau de bord en verre dépoli flotte autour de moi, sans couvrir mon visage. Quatre cartes translucides à bord clair et flou d'arrière-plan : en haut à gauche [vues du mois, 24K] avec une courbe SIGNATURE qui se trace ; en haut à droite 5 barres SIGNATURE décroissantes qui poussent depuis le bas ; en bas à gauche un anneau SIGNATURE qui se remplit jusqu'à [41 %, nouveaux visiteurs] ; juste dessous une carte plate [86K, comptes touchés]. Les cartes apparaissent en fondu en 0,15 s, puis tous les chiffres défilent en même temps pendant 1 s, vite au début et lentement à la fin. Les cartes flottent de quelques pixels.
```

### Plein écran (5)

#### 29. Pluie de messages · `a-messages`

Un téléphone sur une table, les messages s'empilent.

```
Animation à créer : « Pluie de messages »
Plein écran, 3,2 s. Décor : photo réaliste d'un smartphone posé en biais sur une table de terrasse, lumière de fin d'après-midi floue (image que je fournis ou générée). Son écran FONCÉ affiche l'heure [18:42]. Des notifications blanches translucides sortent une à une de l'écran : chacune naît petite sur le téléphone, grandit et monte se placer au-dessus de lui, droite et face à nous, large de 83 % du cadre. Contenu : icône de message, [Messages], « maintenant », puis [c'était où cette plage ??], [tu as un itinéraire à partager ?], [je veux le même voyage 😍]. Chaque arrivée, toutes les 0,7 s, repousse les précédentes vers le haut. La dernière porte le mot [ITINÉRAIRE] en SIGNATURE gras. Les quatre cartes finissent empilées avec un écart régulier.
```

#### 30. Trajet sur la carte · `a-trajet`

Une ville en 3D, ton trajet se dessine jusqu'à l'arrivée.

```
Animation à créer : « Trajet sur la carte »
Plein écran, 2,2 s. Ville 3D minimaliste vue de haut en biais : blocs d'immeubles blancs, rues gris clair, fleuve bleu pâle, un parc avec des arbres stylisés, ombres douces (Three.js). Un trajet SIGNATURE épais se trace dans les rues, en angles droits, depuis un petit anneau de départ jusqu'au parc. Pendant ce temps, la caméra avance, descend et pivote pour suivre la tête du tracé, en 1,2 s avec une décélération douce. À l'arrivée, une épingle SIGNATURE tombe sur le parc avec un rebond. À 1,2 s, une carte blanche arrondie monte du bas et se pose à 72 % de la hauteur : [Le belvédère] en gras, [800 m · 10 min à pied] en gris, bouton rond SIGNATURE [Go]. La caméra ralentit ensuite presque jusqu'à l'arrêt.
```

#### 31. Estampe animée · `a-estampe`

Une illustration à l'encre avec ton texte vertical.

```
Animation à créer : « Estampe animée »
Plein écran, 1,2 s. Une illustration imitant une estampe à l'encre sur papier CLAIRE : soleil SIGNATURE rond aux bords irréguliers, trois plans de collines en lavis gris avec brume, un petit voilier au centre bas, reflets en traits fins, quelques oiseaux. À gauche, deux colonnes de texte vertical en ACCENT FONCÉ [PARTIR LOIN] et [RESTER SOI] s'écrivent lettre par lettre de haut en bas. Vers 0,5 s, un petit sceau carré SIGNATURE se tamponne sous le texte. Les éléments dérivent ensuite très lentement en parallaxe. Dessine tout en SVG original.
```

#### 32. Doigt lumineux · `a-doigt`

Une bille de lumière pilote un écran de téléphone.

```
Animation à créer : « Doigt lumineux »
Plein écran, 2,4 s. Une boule blanche lumineuse fait office de doigt sur une interface de téléphone FONCÉ. La caméra démarre en gros plan sur un interrupteur SIGNATURE [Mode vacances, Activé] et un curseur à graduations [100 %], puis recule. La boule rebondit vers le bas : à chaque contact, une onde circulaire fine se propage et une notification sombre apparaît [Vol confirmé], [Hôtel réservé], puis [Messages, ITINÉRAIRE ?]. Elle touche le champ [Répondre…] : un clavier AZERTY sombre monte du bas. Elle saute ensuite de touche en touche pour écrire [carnet] ; chaque touche s'éclaire et affiche sa bulle agrandie, et la lettre s'ajoute au champ. Elle finit sur le bouton d'envoi, qui s'étire en pastille SIGNATURE. Trajectoires en arc, écrasement léger de la boule à l'impact.
```

#### 33. Vidéo en vue éclatée · `a-couches`

Ta vidéo ouverte en couches : sous-titres, sons, coupes.

```
Animation à créer : « Vidéo en vue éclatée »
Plein écran, 2,2 s, fond FONCÉ avec un halo central discret. En haut, centré à 18 %, le titre [Dans les coulisses.] apparaît en fondu : TITRE blanc puis ACCENT italique DOUCE. Une pile de 5 plaques en perspective isométrique entre par la gauche, posées l'une sur l'autre, puis s'écarte verticalement en 0,6 s comme une vue éclatée. De haut en bas : sous-titres (barre SIGNATURE), animations (cartes et formes), sons (forme d'onde SIGNATURE), coupes (blocs SIGNATURE, DOUCE et blancs), vidéo (une image de ma vidéo). À droite de chaque plaque, un trait fin SIGNATURE se tire et une légende arrive en décalé : numéro [01] à [05], nom en TITRE gras [Sous-titres, Animations, Sons, Coupes, Vidéo] et une courte précision à chasse fixe [mot à mot, sans blanc…]. Les plaques flottent ensuite très légèrement.
```

### Preuves et étapes (8)

#### 34. Mot-clé en commentaire · `a-commentaire`

On voit quelqu'un commenter ton mot-clé.

```
Animation à créer : « Mot-clé en commentaire »
Une carte blanche façon panneau de commentaires descend en fondu et se pose à 19 % de la hauteur, large de 70 % du cadre, coins arrondis. Titre centré [Commentaires], puis un champ [Ajouter un commentaire…] avec [Publier] en bleu à droite. À 0,5 s, le mot [CARNET] s'écrit lettre par lettre dans le champ. À 0,8 s, [Publier] s'enfonce légèrement, le champ se vide, et le commentaire publié apparaît au-dessus : petit nom gris [ton_compte], [CARNET] en gras, cœur à droite qui devient SIGNATURE avec un petit rebond. La carte s'agrandit en douceur pour lui faire place. Elle tient environ 1,2 s, puis s'efface.
```

#### 35. Ta charte en un coup d'œil · `a-charte`

Tes couleurs, tes polices et tes effets s'allument.

```
Animation à créer : « Ta charte en un coup d'œil »
Une carte CLAIRE large de 90 % du cadre, coins arrondis, apparaît en fondu à 70 % de la hauteur. Elle contient trois lignes, libellé à gauche et contenu à droite, d'abord estompées à 30 %. Elles s'activent l'une après l'autre, toutes les 0,5 s. [Mes couleurs] : les ronds de ma charte surgissent en cascade (SIGNATURE, FONCÉ, DOUCE, CLAIRE, blanc). [Mes polices] : trois « Aa » apparaissent, en TITRE, en ACCENT italique SIGNATURE et en TITRE fin. [Mes effets] : trois pastilles FONCÉ à texte blanc [mes 3 effets], chacune avec une petite icône. Chaque élément passe de l'échelle 0,7 à 1. La carte s'efface à la fin.
```

#### 36. Label validé · `a-label`

Une pastille tamponnée « validé » en haut de l'écran.

```
Animation à créer : « Label validé »
Une pastille blanche en forme de gélule surgit en haut à droite, à 18 % de la hauteur, inclinée de -6°, large de 37 % du cadre une fois posée. À gauche, un rond SIGNATURE avec une coche blanche ; puis [Testé par] en TITRE FONCÉ gras et [moi] en blanc sur rectangle SIGNATURE. Elle arrive comme un tampon : fine ligne, puis échelle 1,3 à 0,2 s, puis 1 à 0,33 s, avec une ombre qui se resserre. La coche se trace juste après. Elle reste fixe, puis disparaît en fondu dans les dernières images.
```

#### 37. Le tri des rushes · `a-tri`

Une frise montre les blancs et les ratés qui disparaissent.

```
Animation à créer : « Le tri des rushes »
Une carte CLAIRE apparaît à 72 % de la hauteur, large de 90 % du cadre. En-tête : pastille SIGNATURE [CLAUDE] suivie de [trie mes rushes] en gras. Dessous, une frise horizontale de 13 segments collés : FONCÉ pour les bons passages, gris hachuré pour les blancs, SIGNATURE pour les ratés, DOUCE pour les hésitations. Une légende sous la frise [les blancs], [les ratés], [les hésitations] est d'abord grisée. Toutes les 0,55 s, un type s'allume dans la légende, ses segments se contractent jusqu'à disparaître en 0,25 s, et les segments FONCÉ se rapprochent et s'étirent pour combler les trous. À la fin, il ne reste que des blocs FONCÉ séparés de fins traits.
```

#### 38. Compteur d'étapes · `a-compteur`

Un petit compteur 1/5 qui suit ta vidéo.

```
Animation à créer : « Compteur d'étapes »
Un compteur d'étapes en verre dépoli chaud, en haut à gauche, à 18 % de la hauteur et 5 % du bord. D'abord une petite tuile carrée apparaît en fondu à 0,06 s, avec un grand [1] et un petit [/5] en SIGNATURE. À 0,2 s, une deuxième tuile plus large s'ouvre vers la droite depuis la première, avec le titre [Les dates] en TITRE FONCÉ gras qui se défloute. Bord clair, reflet qui traverse une fois, fond flouté. À chaque nouvelle étape de ma vidéo, le chiffre défile verticalement et la deuxième tuile s'adapte à la longueur du nouveau titre.
```

#### 39. Les 3 points · `a-trois`

Trois pastilles numérotées qui arrivent quand tu les cites.

```
Animation à créer : « Les 3 points »
Trois pastilles blanches en forme de gélule s'empilent en haut à gauche, à 7 % du bord, entre 17 % et 29 % de la hauteur. Chacune contient un rond SIGNATURE numéroté [01], [02], [03] en blanc et un texte en TITRE FONCÉ gras [Le budget], [Les dates], [Le logement]. Elles arrivent une à une depuis la gauche, en glissant de 60 px avec un fondu de 0,2 s, au moment où je cite chaque élément (environ toutes les 0,7 s). Les précédentes restent en place. Largeur ajustée au texte, ombre légère.
```

#### 40. Options rayées · `a-barre`

Deux choix de part et d'autre, rayés l'un après l'autre.

```
Animation à créer : « Options rayées »
Deux pastilles blanches de part et d'autre de ma tête, à 30 % de la hauteur : [Agence] à gauche, [Forums] à droite, TITRE FONCÉ gras. La gauche surgit à 0,1 s, la droite à 0,6 s, échelle 0,7 vers 1,15 puis 1. À 1,15 s, un trait SIGNATURE épais et légèrement en diagonale barre la pastille de gauche en 0,1 s, dépasse un peu de ses bords, et la pastille devient grise et translucide. Même chose à droite environ 0,4 s plus tard. Cale chaque barré sur le moment où j'écarte l'option à l'oral.
```

#### 41. Chrono en verre · `a-chrono`

Un chronomètre montre le temps que ça prenait avant.

```
Animation à créer : « Chrono en verre »
Une carte carrée en verre fumé FONCÉ translucide apparaît en fondu à droite, à 37 % de la hauteur, large de 32 % du cadre. En haut : petite icône blanche, [Organisation] en gras et [avant] dessous, point SIGNATURE à droite. Au centre, un chronomètre blanc [0:00:00] entouré d'un anneau fin, avec [pour 1 voyage] dessous. Le temps défile jusqu'à [6:00:00] en 1,5 s, lentement au départ, très vite au milieu, puis en freinant, pendant que l'anneau DOUCE se remplit dans le sens horaire. À l'arrivée, l'anneau pulse une fois avec une lueur. La carte reste fixe.
```

### Transitions (1)

#### 42. Trame de points · `a-points`

L'image se recompose en mosaïque de ronds.

```
Animation à créer : « Trame de points »
Transition de 1,5 s entre deux plans, en trame de points. À 0,2 s, coupe sur un fond FONCÉ couvert d'une grille régulière de petits ronds (environ 40 colonnes). Les points scintillent au hasard entre FONCÉ, SIGNATURE et DOUCE, avec des tailles qui varient, et leur éclat culmine vers 0,55 s. À partir de 0,8 s, chaque point prend la couleur du pixel correspondant de ma vidéo : l'image se devine en mosaïque de ronds. Les points grossissent ensuite jusqu'à se toucher, d'abord dans les zones claires et au centre, et la vidéo normale apparaît à travers. Tout est net à 1,6 s, les derniers points disparaissant dans les bords.
```

### Écrans et téléphone (8)

#### 43. Bulle « S'abonner » · `a-ile`

Une bulle en haut de l'écran invite à suivre ton compte.

```
Animation à créer : « Bulle « S'abonner » »
En haut au centre, à 5 % de la hauteur, une petite gélule noire façon encoche de téléphone apparaît, puis s'étire en largeur jusqu'à 80 % du cadre en 0,25 s avec un ressort. Son contenu arrive en fondu : avatar rond SIGNATURE avec [mon initiale], nom [mon_compte] en blanc gras, message [Nouvelle vidéo en ligne] en gris, bouton arrondi SIGNATURE [+ Suivre] à droite. À 1,2 s, le bouton s'enfonce, devient DOUCE et affiche [Abonnée ✓]. La gélule tient environ 0,9 s, puis se rétracte en s'effaçant.
```

#### 44. Minuteur · `a-minuteur`

Un widget minuteur qui file jusqu'à ton temps record.

```
Animation à créer : « Minuteur »
Un widget carré en verre dépoli clair est posé en haut à droite, à 25 % de la hauteur, large de 28 % du cadre, coins très arrondis. En haut, une petite icône de minuteur et [Aujourd'hui] en SIGNATURE. Au centre, un temps en TITRE FONCÉ gras, entouré d'un anneau SIGNATURE épais. Le temps défile de [0:00] à [10:00] en 1 s, très vite puis en freinant, pendant que l'anneau se remplit dans le sens horaire. À l'arrivée, l'anneau fait un léger rebond d'échelle. Le widget reste ensuite fixe.
```

#### 45. Qui s'en charge ? · `a-sondage`

Une petite note pose la question, la bonne réponse gagne.

```
Animation à créer : « Qui s'en charge ? »
Une carte blanche façon app de notes est posée à 70 % de la hauteur, large de 57 % du cadre, coins arrondis et ombre douce. En haut [‹ Notes] en SIGNATURE, puis la question [Qui organise ce voyage ?] en FONCÉ gras. Les réponses apparaissent une à une toutes les 0,7 s, en fondu : [Moi, tard le soir] puis [Une agence], chacune avec un rond gris à croix blanche, et leur texte devient gris. La troisième, [Mon assistante IA], a un rond SIGNATURE avec une coche, et son texte est blanc sur un surligneur SIGNATURE qui se déploie de gauche à droite. La carte garde la même taille du début à la fin, puis s'efface.
```

#### 46. Checklist en verre · `a-progres`

Trois étapes qui se cochent avec un compteur 0/3.

```
Animation à créer : « Checklist en verre »
Une carte en verre fumé FONCÉ est posée en haut à gauche, entre 7 % et 22 % de la hauteur, large de 40 % du cadre, coins peu arrondis. En-tête [FAIT AUJOURD'HUI] en petites capitales espacées, avec un compteur [0/3] dans une pastille à droite et une fine barre de progression DOUCE dessous. Trois lignes blanches grasses avec cases rondes : [Je me filme], [Je lance Claude], [Je publie]. Les cases se cochent l'une après l'autre, toutes les 0,55 s : rond DOUCE qui se remplit, coche qui se trace, petit rebond. À chaque fois, le compteur augmente et la barre avance d'un tiers.
```

#### 47. Bulles de discussion · `a-bulles`

Une question, une réponse, en bulles de messagerie.

```
Animation à créer : « Bulles de discussion »
Deux bulles de messagerie au niveau de ma poitrine. À 0,2 s, une bulle grise claire surgit à droite, à 52 % de la hauteur, depuis son coin inférieur droit : [Tu me fais mon itinéraire ? 🗺]. À 1,1 s, une bulle blanche plus grande surgit à gauche, juste dessous, depuis son coin supérieur gauche, avec un petit avatar rond SIGNATURE à côté. Son texte [C'est prêt ! 3 jours, 9 adresses, zéro stress ✨], en ACCENT FONCÉ sur deux lignes, s'affiche mot par mot. Échelle de 0,8 à 1 avec un léger ressort, ombres douces. Les deux bulles restent affichées jusqu'à la fin.
```

#### 48. Mini-appli qui travaille · `a-appli`

Un téléphone entre, coche ses tâches, puis repart.

```
Animation à créer : « Mini-appli qui travaille »
Un smartphone noir, de face, entre par la droite en 0,2 s et se place en haut à droite, entre 13 % et 45 % de la hauteur, large de 28 % du cadre. Son écran sombre affiche le titre [Prépare ma vidéo] et trois lignes grisées [Tri], [Sous-titres], [Effets]. Elles se valident l'une après l'autre, toutes les 0,2 s, avec une pastille DOUCE cochée et un texte qui devient blanc. En bas, un bouton gris [Lancer] s'enfonce à 0,95 s et se transforme en bouton DOUCE [✓ C'est prêt] avec un petit rebond. Le téléphone tient environ 1 s, puis ressort par la droite en s'effaçant.
```

#### 49. Fenêtre de discussion · `a-fenetre`

Ta demande s'écrit, la réponse arrive dans une fenêtre.

```
Animation à créer : « Fenêtre de discussion »
Une fenêtre d'application CLAIRE, avec trois pastilles de fenêtre à gauche et [Claude] centré, apparaît en fondu à 57 % de la hauteur, large de 85 % du cadre. Elle contient un champ de saisie. La phrase [Monte ma vidéo avec ma charte] s'y écrit lettre par lettre en 1 s, avec un curseur. Vers 1,3 s, elle quitte le champ et devient une bulle DOUCE alignée à droite. À 1,6 s, la réponse apparaît à gauche, précédée d'une petite icône SIGNATURE, en ACCENT FONCÉ : [C'est fait ✓ Coupes, sous-titres et effets à tes couleurs.]. La fenêtre garde à peu près la même hauteur, tient environ 0,8 s, puis s'efface.
```

#### 50. Curseur qui clique · `a-souris`

Un curseur de souris se balade et clique au bon moment.

```
Animation à créer : « Curseur qui clique »
Un curseur de souris classique, flèche noire à contour blanc avec une ombre légère, se promène sur ma vidéo. Il entre à gauche vers 73 % de la hauteur, traverse en courbe vers la droite à 58 %, puis remonte vers le coin supérieur droit, à 15 % de la hauteur. Vers 1,5 s, il clique : il se contracte à 0,85 puis revient, et une onde circulaire SIGNATURE fine s'élargit et s'efface en 0,3 s. Il repart ensuite vers la gauche, à 20 % de la hauteur. Trajectoire souple et humaine, avec accélérations, freinages et une courte pause avant le clic. Si un élément est affiché, fais cliquer le curseur dessus.
```
