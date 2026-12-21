// Bibliothèque d'effets (PRD §6.2). La règle `p` est le texte exact inséré dans la DA.
// Les descriptions courtes `d` de l'original n'étaient pas dans le PRD : réécrites ici (à remplacer par les vraies).

export type EffectCat = "Texte" | "Transitions" | "Rythme" | "Mise en valeur" | "Ambiance" | "Sons" | "Mes trouvailles";
export type EffectLevel = "Facile" | "Moyen" | "Avancé" | "Perso";

export interface Effect {
  id: string;
  n: string;
  c: EffectCat;
  t: string;
  lv: EffectLevel;
  d: string;
  p: string;
}

export const FILTERS: (EffectCat | "Tous")[] = ["Tous", "Texte", "Transitions", "Rythme", "Mise en valeur", "Ambiance", "Sons", "Mes trouvailles"];

export const EMOJIS = ["🍒", "✨", "🔥", "💡", "❤️", "🌸", "✈️", "☕️", "🎬", "💸"];

const SON = "(le fichier que je t'envoie, ou dans 08_sons)";
const son = (nom: string, quand: string) =>
  `Ajoute le bruitage « ${nom} » ${SON} ${quand} Volume discret, sous ma voix.`;

export const EFFECTS: Effect[] = [
  { id: "zoom", n: "Zoom sur le mot-clé", c: "Texte", t: "Face cam, faceless", lv: "Facile", d: "Le mot important grossit d'un coup. Idéal pour que le message reste en tête.", p: "Dans les sous-titres, choisis le mot le plus important de chaque phrase et fais-le apparaître en plus grand, avec un petit zoom rapide." },
  { id: "type", n: "Machine à écrire", c: "Texte", t: "Tous types", lv: "Facile", d: "L'accroche s'écrit lettre par lettre. On a envie de lire jusqu'au bout.", p: "Fais apparaître l'accroche du début lettre par lettre, comme une machine à écrire, avec un léger bruit de clavier." },
  { id: "word", n: "Mot par mot", c: "Texte", t: "Face cam", lv: "Facile", d: "Les mots arrivent au rythme de ta voix. Très dynamique.", p: "Affiche les sous-titres mot par mot, synchronisés avec ma voix." },
  { id: "hl", n: "Surligneur", c: "Texte", t: "Face cam, faceless", lv: "Facile", d: "Un trait de couleur souligne le mot qui compte.", p: "Souligne le mot-clé de chaque phrase avec un trait de surligneur de ma couleur principale qui apparaît de gauche à droite." },
  { id: "behind", n: "Texte derrière la tête", c: "Texte", t: "Face cam", lv: "Avancé", d: "Un grand mot derrière toi, comme une couverture de magazine.", p: "Ajoute un grand mot derrière moi (entre l'arrière-plan et moi), style couverture de magazine. Si ce n'est pas possible, place-le au-dessus de ma tête et dis-le-moi." },
  { id: "whoosh", n: "Whoosh", c: "Transitions", t: "Tous types", lv: "Facile", d: "Le texte entre en glissant vite, avec un petit souffle.", p: "Fais entrer les textes importants en glissant rapidement, avec un bruitage « whoosh » discret." },
  { id: "flash", n: "Flash de lumière", c: "Transitions", t: "Lifestyle, face cam", lv: "Facile", d: "Un éclair blanc très court entre deux moments forts.", p: "Ajoute un flash blanc très court (quelques images) aux changements de moment importants. Maximum 2 ou 3 par vidéo." },
  { id: "zin", n: "Zoom avant entre deux plans", c: "Transitions", t: "Lifestyle", lv: "Facile", d: "On plonge dans l'image pour arriver au plan suivant.", p: "Entre deux plans, fais un zoom avant rapide qui enchaîne sur le plan suivant." },
  { id: "swipe", n: "Glissé", c: "Transitions", t: "Lifestyle, faceless", lv: "Facile", d: "Les plans s'enchaînent en glissant de droite à gauche.", p: "Enchaîne les plans avec une transition glissée de droite à gauche." },
  { id: "jump", n: "Coupes serrées", c: "Rythme", t: "Face cam", lv: "Facile", d: "Aucun blanc, un léger zoom à chaque coupe : ça avance.", p: "Coupe tous les silences et hésitations, et alterne un léger zoom à chaque coupe pour garder du rythme." },
  { id: "broll", n: "B-roll par-dessus ta voix", c: "Rythme", t: "Face cam", lv: "Moyen", d: "Des petits plans illustrent ce que tu dis.", p: "Pendant que je parle, glisse 2 ou 3 plans de ma banque de B-roll par-dessus ma voix, quand ils illustrent ce que je dis (2 à 3 secondes chacun)." },
  { id: "slow", n: "Ralenti sur un beau moment", c: "Rythme", t: "Lifestyle", lv: "Facile", d: "Le plus beau moment passe au ralenti.", p: "Choisis le plus beau moment de mes plans et passe-le au ralenti (environ 2 secondes)." },
  { id: "freeze", n: "Arrêt sur image + cercle", c: "Rythme", t: "Faceless, face cam", lv: "Moyen", d: "L'image se fige et un cercle montre le détail.", p: "Au moment où je montre un détail, fige l'image une seconde et entoure le détail d'un cercle de ma couleur." },
  { id: "panel", n: "Panneau d'écran animé", c: "Mise en valeur", t: "Face cam", lv: "Avancé", d: "Un panneau à tes couleurs descend avec le titre de l'étape.", p: "Ajoute un panneau aux coins arrondis en haut de la vidéo, à mes couleurs, qui descend quand je parle d'une étape et affiche le titre de l'étape." },
  { id: "cursor", n: "Souris qui se déplace", c: "Mise en valeur", t: "Face cam, faceless", lv: "Avancé", d: "Une souris animée clique pour montrer chaque étape.", p: "Dans un panneau d'écran à mes couleurs, au-dessus de moi, anime une souris qui se déplace et clique pour illustrer chaque étape dont je parle." },
  { id: "list", n: "Liste qui se coche", c: "Mise en valeur", t: "Face cam, faceless", lv: "Moyen", d: "Tes étapes à l'écran, cochées une à une.", p: "Affiche mes étapes sous forme de liste à l'écran, et coche chaque étape au moment où j'en parle." },
  { id: "zscreen", n: "Zoom sur l'écran", c: "Mise en valeur", t: "Faceless", lv: "Moyen", d: "On zoome sur la partie de l'écran dont tu parles.", p: "Quand je montre mon écran, zoome sur la partie dont je parle, puis reviens à l'écran entier." },
  { id: "emoji", n: "Emoji qui pop", c: "Mise en valeur", t: "Tous types", lv: "Facile", d: "Ton emoji rebondit sur les mots forts.", p: "Ajoute l'emoji {x} qui apparaît en rebondissant sur 2 ou 3 mots forts de la vidéo, pas plus." },
  { id: "bar", n: "Barre de progression", c: "Mise en valeur", t: "Tous types", lv: "Moyen", d: "Une fine barre avance jusqu'à la fin : on reste.", p: "Ajoute une fine barre de progression de ma couleur en haut de la vidéo, qui avance jusqu'à la fin." },
  { id: "split", n: "Avant / après", c: "Mise en valeur", t: "Faceless, lifestyle", lv: "Moyen", d: "L'écran coupé en deux : avant d'un côté, après de l'autre.", p: "Montre l'avant et l'après côte à côte, écran coupé en deux, avec les mots « avant » et « après »." },
  { id: "bw", n: "Noir et blanc puis couleur", c: "Ambiance", t: "Lifestyle", lv: "Facile", d: "La couleur revient au moment le plus fort.", p: "Commence la vidéo en noir et blanc, puis fais revenir la couleur au moment le plus fort." },
  { id: "polaroid", n: "Cadre photo souvenir", c: "Ambiance", t: "Lifestyle", lv: "Moyen", d: "La fin devient une photo souvenir, un peu penchée.", p: "À la fin, fige le plus beau plan et transforme-le en photo souvenir avec un cadre blanc, légèrement penchée." },
  { id: "ken", n: "Zoom lent", c: "Ambiance", t: "Lifestyle, faceless", lv: "Facile", d: "Un zoom très doux donne vie aux plans fixes.", p: "Sur les plans fixes, ajoute un zoom très lent et doux pour donner du mouvement." },
  { id: "shake", n: "Texte qui tremble", c: "Texte", t: "Face cam", lv: "Facile", d: "Le mot de la surprise tremble une seconde.", p: "Fais trembler brièvement le mot qui exprime la surprise, une ou deux fois dans la vidéo." },
  { id: "count", n: "Chiffre qui défile", c: "Texte", t: "Tous types", lv: "Moyen", d: "Ton chiffre défile de 0 jusqu'à sa valeur.", p: "Quand je donne un chiffre, fais-le défiler rapidement de 0 jusqu'à sa valeur, en grand, à mes couleurs." },
  { id: "neon", n: "Texte néon", c: "Texte", t: "Lifestyle", lv: "Facile", d: "L'accroche brille comme une enseigne.", p: "Écris l'accroche en style néon lumineux, qui scintille légèrement." },
  { id: "bubble", n: "Bulle de dialogue", c: "Texte", t: "Face cam, lifestyle", lv: "Facile", d: "Tes phrases clés dans une bulle qui rebondit.", p: "Affiche les phrases clés dans une bulle de dialogue blanche qui apparaît en rebondissant." },
  { id: "kara", n: "Sous-titre karaoké", c: "Texte", t: "Face cam", lv: "Moyen", d: "Chaque mot prend ta couleur quand tu le dis.", p: "Affiche la phrase entière en sous-titre et colorie chaque mot de ma couleur principale au moment où je le prononce." },
  { id: "fade", n: "Fondu doux", c: "Transitions", t: "Lifestyle", lv: "Facile", d: "Les plans se fondent doucement l'un dans l'autre.", p: "Enchaîne les plans avec des fondus doux d'une demi-seconde." },
  { id: "blur", n: "Flou puis net", c: "Transitions", t: "Lifestyle, faceless", lv: "Facile", d: "L'image arrive floue puis devient nette.", p: "Fais commencer la vidéo (ou un plan fort) flou, puis net en une seconde." },
  { id: "wipe", n: "Balayage à tes couleurs", c: "Transitions", t: "Tous types", lv: "Moyen", d: "Un aplat de ta couleur traverse l'écran.", p: "Pour passer d'une partie à l'autre, fais traverser l'écran par un aplat de ma couleur principale." },
  { id: "fast", n: "Accéléré", c: "Rythme", t: "Lifestyle, faceless", lv: "Facile", d: "Les passages longs durent 2 secondes.", p: "Accélère les passages longs (préparation, rangement, trajet) pour qu'ils durent 2 à 3 secondes." },
  { id: "rewind", n: "Retour en arrière", c: "Rythme", t: "Face cam, lifestyle", lv: "Moyen", d: "On rembobine une seconde, puis ça repart.", p: "À un moment clé, rembobine rapidement 1 seconde (effet retour en arrière), puis reprends." },
  { id: "loop", n: "Boucle parfaite", c: "Rythme", t: "Lifestyle", lv: "Moyen", d: "La fin rejoint le début : on la regarde deux fois.", p: "Fais en sorte que la dernière image rejoigne la première, pour que la vidéo boucle sans coupure visible." },
  { id: "arrow", n: "Flèche qui pointe", c: "Mise en valeur", t: "Faceless, face cam", lv: "Facile", d: "Une flèche dessinée montre le détail.", p: "Ajoute une flèche dessinée à la main, de ma couleur, qui pointe le détail dont je parle." },
  { id: "loupe", n: "Loupe", c: "Mise en valeur", t: "Faceless", lv: "Avancé", d: "Un cercle grossissant sur le détail.", p: "Ajoute un effet loupe (cercle grossissant) sur le détail que je montre." },
  { id: "drop", n: "Capture qui tombe", c: "Mise en valeur", t: "Face cam", lv: "Moyen", d: "Ta capture tombe à l'écran, un peu penchée.", p: "Quand je parle de la capture que je t'envoie, fais-la tomber à l'écran, légèrement penchée, avec une ombre." },
  { id: "postit", n: "Post-it", c: "Mise en valeur", t: "Tous types", lv: "Facile", d: "Ton conseil principal sur un post-it jaune.", p: "Ajoute un post-it jaune légèrement penché avec le conseil principal de la vidéo." },
  { id: "count3", n: "Compte à rebours", c: "Mise en valeur", t: "Tous types", lv: "Facile", d: "3, 2, 1… avant la révélation.", p: "Avant la révélation, affiche un compte à rebours 3, 2, 1 en grand, à mes couleurs." },
  { id: "grain", n: "Grain vintage", c: "Ambiance", t: "Lifestyle", lv: "Facile", d: "Un léger grain de film, des couleurs d'antan.", p: "Ajoute un léger grain de film et des couleurs un peu vintage." },
  { id: "gold", n: "Lumière dorée", c: "Ambiance", t: "Lifestyle, face cam", lv: "Facile", d: "Des couleurs réchauffées, comme en fin de journée.", p: "Réchauffe légèrement les couleurs, ambiance lumière dorée, sans changer la couleur de ma peau." },
  { id: "frame", n: "Cadre à tes couleurs", c: "Ambiance", t: "Tous types", lv: "Facile", d: "Une fine bordure à tes couleurs.", p: "Ajoute une fine bordure de mes couleurs autour de la vidéo." },
  { id: "spark", n: "Petites étincelles", c: "Ambiance", t: "Lifestyle", lv: "Facile", d: "Quelques étincelles sur le plus beau moment.", p: "Ajoute quelques petites étincelles qui scintillent sur le plus beau moment, avec discrétion." },
  { id: "swhoosh", n: "Whoosh", c: "Sons", t: "Bruitage", lv: "Moyen", d: "Un souffle quand un texte ou un plan arrive.", p: son("whoosh", "quand un texte important ou un nouveau plan arrive.") },
  { id: "sclav", n: "Clavier", c: "Sons", t: "Bruitage", lv: "Moyen", d: "Des touches de clavier pendant que l'accroche s'écrit.", p: son("clavier", "pendant que l'accroche s'écrit lettre par lettre.") },
  { id: "spop", n: "Pop", c: "Sons", t: "Bruitage", lv: "Moyen", d: "Un petit pop quand quelque chose apparaît.", p: son("pop", "quand un emoji, un post-it ou un mot apparaît.") },
  { id: "sclic", n: "Clic de souris", c: "Sons", t: "Bruitage", lv: "Moyen", d: "Un clic à chaque clic à l'écran.", p: son("clic de souris", "à chaque clic de la souris animée ou de mon écran.") },
  { id: "sding", n: "Ding", c: "Sons", t: "Bruitage", lv: "Moyen", d: "Un ding sur la bonne nouvelle.", p: son("ding", "sur le moment clé ou la bonne nouvelle, une seule fois.") },
  { id: "sphoto", n: "Déclic photo", c: "Sons", t: "Bruitage", lv: "Moyen", d: "Un déclic sur les arrêts sur image.", p: son("déclic photo", "sur les arrêts sur image et les photos souvenir.") },
  { id: "spage", n: "Page qui tourne", c: "Sons", t: "Bruitage", lv: "Moyen", d: "Une page qui tourne à chaque nouvelle partie.", p: son("page qui tourne", "à chaque changement de partie.") },
  { id: "sboom", n: "Boum grave", c: "Sons", t: "Bruitage", lv: "Moyen", d: "Un boum grave sur le mot le plus fort.", p: son("boum grave", "sur la révélation ou le mot le plus fort, une seule fois.") },
];
