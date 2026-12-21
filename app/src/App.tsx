// Studio Growcontent : vidéo originale et vidéo éditée côte à côte, script mot à mot,
// bibliothèques (animations, sous-titres, sons), frise multipiste. Tout tourne sur l'ordinateur.
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Player, type PlayerRef } from "@remotion/player";
import { Captions, Check, ChevronDown, ChevronRight, FileText, Search, Copy, Download, Film, Highlighter, Music, Palette as IcoTheme, Pause, Play, Redo2, Scissors, SkipBack, SkipForward, Sparkles, StepBack, StepForward, Type, Undo2 } from "lucide-react";
import { ANIMS, SONS } from "@growcontent/catalogue";
import { Button } from "./ui/button";
import { Bulle, TooltipProvider } from "./ui/tooltip";
import { Menu, MenuContenu, MenuDeclencheur, MenuItem, MenuLabel, MenuRaccourci, MenuSep } from "./ui/menu";
import { Segments } from "./ui/toggle-group";
import { Onglets } from "./ui/tabs";
import { Zone, Zones, Poignee } from "./ui/resizable";
import { Fenetre, FenetreContenu } from "./ui/dialog";
import { Palette, PaletteGroupe, PaletteItem } from "./ui/command";
import { Notifications, toast } from "./ui/toaster";
import { Kbd } from "./ui/kbd";
import { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle } from "./ui/empty";
import { THEMES, useTheme } from "./theme";
import { Montage } from "./Montage";
import { useProjet } from "./historique";
import { urlVideo, useDirect } from "./direct";
import { DA_CERISE, daDepuisContrat, type Da } from "./da";
import type { Da as DaFichier } from "@growcontent/contrat";
import { FPS, dureeMontee, nouveauProjet, segments, tc, uid, versMontee, versOrigine, type Mot, type Projet } from "./projet";
import { Panneaux, retirerBafouillages, type Onglet } from "./panneaux";
import { Frise } from "./frise";
import { Bienvenue, Nuancier } from "./accueil/Bienvenue";
import { MUSIQUES, RYTHMES, SOUS_TITRES } from "./accueil/modele";

interface Etat {
  dossier: string;
  rushes: string;
  videos: { nom: string; taille: number }[];
  projets: { id: string; nom: string; fichier: string }[];
  da: DaFichier | null;
  daErreur?: string;
  /** Version de chaque vidéo (date de modification), pour recharger celles qui changent. Rempli en direct. */
  versions?: Record<string, number>;
}

export function App() {
  const [etat, setEtat] = useState<Etat | null>(null);
  const [erreur, setErreur] = useState("");
  const pr = useProjet();
  const da: Da = useMemo(() => (etat?.da ? daDepuisContrat(etat.da) : DA_CERISE), [etat?.da]);

  const charger = useCallback(() => {
    fetch("/api/etat")
      .then((r) => r.json())
      .then((e: Etat) => setEtat((avant) => ({ ...e, versions: avant?.versions })))
      .catch(() => setErreur("Le serveur local ne répond pas. Relance l'éditeur."));
  }, []);
  useEffect(charger, [charger]);

  // En direct : quand Claude modifie un fichier du dossier, le studio se met à jour sans recharger la page.
  const projetOuvert = pr.projet?.id;
  useDirect((ev) => {
    if (ev.type === "etat" || ev.type === "demande") return;
    if (ev.type === "projet" && ev.donnees.id === projetOuvert) {
      pr.modifier(() => ev.donnees);
      toast("Ton montage vient d'être mis à jour.");
    }
    if (ev.type === "reponse") {
      if (ev.donnees.statut === "termine") toast.success(ev.donnees.message || "C'est prêt.");
      else if (ev.donnees.erreur) toast.error(ev.donnees.erreur);
    }
    if (ev.type === "video") {
      setEtat((e) => (e ? { ...e, versions: { ...e.versions, [ev.chemin]: ev.modifie } } : e));
      if (ev.chemin.startsWith("videos-montees/")) return;
    }
    charger();
  });

  const ouvrirProjet = async (id: string) => {
    const p = (await (await fetch(`/api/projets/${id}`)).json()) as Projet;
    pr.ouvrir(p);
  };
  const creer = async (fichier: string) => {
    const duree = await new Promise<number>((ok) => {
      const v = document.createElement("video");
      v.preload = "metadata";
      v.src = `/media/${encodeURIComponent(fichier)}`;
      v.onloadedmetadata = () => ok(v.duration);
      v.onerror = () => ok(0);
    });
    const p = nouveauProjet(fichier, duree);
    const t = await fetch(`/api/transcription?fichier=${encodeURIComponent(fichier)}`);
    if (t.ok) p.mots = (await t.json()).mots ?? [];
    pr.ouvrir(p);
  };

  const [theme, setTheme] = useTheme();
  const [modifierDa, setModifierDa] = useState(false);
  const daEnregistree = (d: DaFichier) => {
    setEtat((e) => (e ? { ...e, da: d, daErreur: undefined } : e));
    setModifierDa(false);
  };
  const rush = etat?.videos[0] ? urlVideo("/media/", etat.videos[0].nom) : undefined;
  let vue: React.ReactNode;
  if (erreur) vue = <Plein>{erreur}</Plein>;
  else if (!etat) vue = <Plein>Ouverture de ton studio…</Plein>;
  // Première ouverture (pas encore de DA) : l'accueil avec Cerise.
  else if (!etat.da) vue = <Bienvenue mode="accueil" daExistante={null} rush={rush} onFini={daEnregistree} />;
  else if (modifierDa) vue = <Bienvenue mode="modifier" daExistante={etat.da} rush={rush} onFini={daEnregistree} onAnnuler={() => setModifierDa(false)} />;
  else if (!pr.projet) vue = <Accueil etat={etat} da={etat.da} onModifierDa={() => setModifierDa(true)} onOuvrir={ouvrirProjet} onCreer={creer} onRecharger={charger} />;
  else vue = <Editeur key={pr.projet.id} pr={pr} da={da} etat={etat} onFermer={() => (pr.ouvrir(null), charger())} onOuvrir={ouvrirProjet} onCreer={creer} theme={{ valeur: theme, changer: setTheme }} />;
  return (
    <TooltipProvider>
      {vue}
      <Notifications />
    </TooltipProvider>
  );
}

function Plein({ children }: { children: React.ReactNode }) {
  return <div className="cadre grid h-full place-items-center p-6 text-center text-[15px] text-white/80">{children}</div>;
}

function Marque({ taille = 28 }: { taille?: number }) {
  return <img src="/mascotte-cerise.webp" alt="" width={taille} height={taille} className="block shrink-0 object-contain" style={{ width: taille, height: taille }} />;
}

function Logo() {
  return (
    <span className="flex items-center gap-2.5 leading-none">
      <Marque />
      <span className="text-[18px] font-semibold tracking-[-0.01em]">Growcontent</span>
    </span>
  );
}

/** Résumé de la charte du créateur, depuis l'en-tête, avec « Modifier ma DA ». Ses couleurs sont montrées, jamais appliquées à l'interface. */
function MaCharte({ da, onModifier }: { da: DaFichier; onModifier: () => void }) {
  const c = da.couleurs;
  const st = SOUS_TITRES.find((s) => s.k === da.sousTitres.choix);
  const lignes: [string, string][] = [
    ["Couleurs", c.choix === "perso" ? "Mes couleurs" : c.choix],
    ["Polices", da.polices.titre.famille === da.polices.corps.famille ? da.polices.titre.famille : `${da.polices.titre.famille} et ${da.polices.corps.famille}`],
    ["Sous-titres", st?.k === "aucun" ? st.label : `${st?.label ?? ""}, en ${da.sousTitres.position}`],
    ["Rythme", RYTHMES.find((r) => r.k === da.rythme.choix)?.label ?? ""],
    ["Musique", MUSIQUES.find((m) => m.k === da.musique.choix)?.label ?? ""],
  ];
  return (
    <Menu>
      <MenuDeclencheur asChild>
        <Button variant="ghost" className="h-9 rounded-full px-3.5 text-[13.5px]">
          <IcoTheme /> Ma charte
        </Button>
      </MenuDeclencheur>
      <MenuContenu align="end" className="w-[300px] rounded-[16px] p-2">
        <div className="flex flex-col gap-3 px-2 pt-2 pb-1">
          <Nuancier couleurs={[c.signature, c.douce, c.claire, c.fonce]} className="h-8" />
          <dl className="grid grid-cols-[auto_1fr] gap-x-4 gap-y-1.5 text-[13px]">
            {lignes.map(([k, v]) => (
              <div key={k} className="contents">
                <dt className="text-white/45">{k}</dt>
                <dd className="text-white/85">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
        <MenuSep />
        <MenuItem onSelect={onModifier} className="px-2 py-2 text-[13.5px]">
          Modifier ma DA
        </MenuItem>
      </MenuContenu>
    </Menu>
  );
}

/** Copie des vidéos déposées dans rushs/, une par une. Renvoie le nombre de vidéos copiées. */
async function deposerVideos(fichiers: File[]): Promise<number> {
  let n = 0;
  for (const f of fichiers) {
    if (!/\.(mp4|mov|m4v|webm)$/i.test(f.name)) continue;
    const r = await fetch(`/api/rushs?nom=${encodeURIComponent(f.name)}`, { method: "POST", body: f });
    if (!r.ok) throw new Error((await r.json().catch(() => ({}))).erreur || "copie impossible");
    n++;
  }
  return n;
}

function Accueil({
  etat,
  da,
  onModifierDa,
  onOuvrir,
  onCreer,
  onRecharger,
}: {
  etat: Etat;
  da: DaFichier;
  onModifierDa: () => void;
  onOuvrir: (id: string) => void;
  onCreer: (f: string) => void;
  onRecharger: () => void;
}) {
  const [survol, setSurvol] = useState(false);
  const [copie, setCopie] = useState(false);
  const vide = !etat.videos.length && !etat.projets.length;

  const deposer = async (e: React.DragEvent) => {
    e.preventDefault();
    setSurvol(false);
    const fichiers = [...e.dataTransfer.files];
    setCopie(true);
    try {
      const n = await deposerVideos(fichiers);
      if (n) toast.success(n > 1 ? `${n} vidéos ajoutées à tes rushs` : "Vidéo ajoutée à tes rushs");
      else toast.error("Glisse une vidéo (mp4, mov, m4v ou webm).");
      onRecharger();
    } catch (err) {
      toast.error(`La vidéo n'a pas pu être copiée : ${(err as Error).message}`);
    } finally {
      setCopie(false);
    }
  };
  const ouvrirDossier = () => fetch("/api/ouvrir?dossier=rushs", { method: "POST" }).catch(() => toast.error("Impossible d'ouvrir le dossier."));

  return (
    <div className="cadre flex min-h-full flex-col">
      <header className="s1 trait flex h-14 shrink-0 items-center border-b px-4">
        <a href="/" aria-label="Accueil" className="flex items-center rounded-md outline-none focus-visible:ring-2 focus-visible:ring-ring/60">
          <Logo />
        </a>
        <div className="ml-auto">
          <MaCharte da={da} onModifier={onModifierDa} />
        </div>
      </header>
      <div className="mx-auto flex w-full max-w-[880px] flex-1 flex-col px-6 py-10">
        <h1 className="text-[28px] font-semibold tracking-[-0.02em]">{da.prenom ? `Tes vidéos, ${da.prenom}` : "Tes vidéos"}</h1>
        {vide ? (
          <Empty
            onDragOver={(e) => (e.preventDefault(), setSurvol(true))}
            onDragLeave={() => setSurvol(false)}
            onDrop={deposer}
            className={`s1 mt-6 transition-colors ${survol ? "ring-2 ring-[var(--accent)] ring-inset" : ""}`}
          >
            <EmptyHeader>
              <EmptyMedia>
                <Marque taille={120} />
              </EmptyMedia>
              <EmptyTitle>Dépose ton premier rush</EmptyTitle>
              <EmptyDescription>Glisse une vidéo ici, ou ajoute-la dans ton dossier rushs. Claude la montera à tes couleurs.</EmptyDescription>
            </EmptyHeader>
            <EmptyContent>
              <Button size="default" onClick={ouvrirDossier} disabled={copie} className="h-10 rounded-full px-5 text-[14px]">
                {copie ? "Copie en cours…" : "Ouvrir le dossier rushs"}
              </Button>
            </EmptyContent>
          </Empty>
        ) : (
          <div onDragOver={(e) => e.preventDefault()} onDrop={deposer}>
            {etat.projets.length > 0 && (
              <>
                <Rubrique>Tes montages</Rubrique>
                <div className="grid gap-2 sm:grid-cols-2">
                  {etat.projets.map((p) => (
                    <Button key={p.id} variant="secondary" onClick={() => onOuvrir(p.id)} className="h-auto flex-col items-start gap-0.5 rounded-lg px-3.5 py-3 text-left">
                      <span className="block text-[13px] font-medium">{p.nom}</span>
                      <span className="text-[11.5px] font-normal text-white/45">{p.fichier}</span>
                    </Button>
                  ))}
                </div>
              </>
            )}
            {etat.videos.length > 0 && (
              <>
                <Rubrique>À monter</Rubrique>
                <div className="grid gap-2 sm:grid-cols-2">
                  {etat.videos.map((v) => (
                    <Button key={v.nom} variant="secondary" onClick={() => onCreer(v.nom)} className="h-auto justify-start gap-3 rounded-lg px-3.5 py-3 text-left">
                      <Film className="size-4 shrink-0 text-poudre" />
                      <span className="min-w-0 flex-1 truncate text-[13px] font-medium">{v.nom}</span>
                      <span className="tnum text-[11.5px] font-normal text-white/40">{(v.taille / 1e6).toFixed(0)} Mo</span>
                    </Button>
                  ))}
                </div>
              </>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

function Rubrique({ children }: { children: React.ReactNode }) {
  return <h2 className="mt-8 mb-3 text-[15px] font-semibold text-white/80">{children}</h2>;
}

type PR = ReturnType<typeof useProjet>;
type Vue = "edite" | "original";
type Biblio = "medias" | "animations" | "son";
type Inspecteur = "script" | "sousTitres" | "publier";

function Editeur({ pr, da, etat, onFermer, onOuvrir, onCreer, theme }: { pr: PR; da: Da; etat: Etat; onFermer: () => void; onOuvrir: (id: string) => void; onCreer: (f: string) => void; theme: { valeur: string; changer: (t: (typeof THEMES)[number]["k"]) => void } }) {
  const projet = pr.projet!;
  const src = urlVideo("/media/", projet.video.fichier, etat.versions?.[`rushs/${projet.video.fichier}`]);
  const segs = useMemo(() => segments(projet), [projet]);
  const duree = Math.max(1 / FPS, dureeMontee(segs));
  const total = Math.max(1, Math.round(duree * FPS));
  const player = useRef<PlayerRef>(null);
  const orig = useRef<HTMLVideoElement>(null);
  const [frame, setFrame] = useState(0);
  const [lecture, setLecture] = useState(false);
  const [vue, setVue] = useState<Vue>("edite");
  const [biblio, setBiblio] = useState<Biblio>("animations");
  const [insp, setInsp] = useState<Inspecteur>("script");
  const [exporter, setExporter] = useState(false);
  const [recherche, setRecherche] = useState(false);
  const tMontee = frame / FPS;
  const tOrig = versOrigine(segs, tMontee);

  useEffect(() => {
    const p = player.current;
    if (!p) return;
    const f = (e: { detail: { frame: number } }) => setFrame(e.detail.frame);
    const on = () => setLecture(true);
    const off = () => setLecture(false);
    p.addEventListener("frameupdate", f);
    p.addEventListener("seeked", f as never);
    p.addEventListener("play", on);
    p.addEventListener("pause", off);
    p.addEventListener("ended", off);
    return () => {
      p.removeEventListener("frameupdate", f);
      p.removeEventListener("seeked", f as never);
      p.removeEventListener("play", on);
      p.removeEventListener("pause", off);
      p.removeEventListener("ended", off);
    };
  }, []);

  // La vidéo originale suit la vidéo éditée (même quand elle est cachée).
  useEffect(() => {
    const v = orig.current;
    if (!v) return;
    if (lecture) {
      if (v.paused) v.play().catch(() => {});
      if (Math.abs(v.currentTime - tOrig) > 0.3) v.currentTime = tOrig;
    } else {
      v.pause();
      if (Math.abs(v.currentTime - tOrig) > 0.04) v.currentTime = tOrig;
    }
  }, [tOrig, lecture]);

  const aller = (f: number) => player.current?.seekTo(Math.max(0, Math.min(total - 1, f)));
  const allerOrigine = useCallback(
    (o: number) => {
      const m = versMontee(segs, o) ?? versMontee(segs, segs.find((s) => s.o0 >= o)?.o0 ?? 0) ?? 0;
      player.current?.seekTo(Math.round(m * FPS));
    },
    [segs],
  );

  useEffect(() => {
    const on = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") return (e.preventDefault(), setRecherche((v) => !v));
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key === "c") raccourci.current("coupe");
      if (e.key === "f") raccourci.current("fort");
      if (e.key === "s") raccourci.current("surligne");
      if (e.code === "Space") (e.preventDefault(), player.current?.toggle());
      if (e.code === "ArrowLeft") player.current?.seekTo(Math.max(0, (player.current.getCurrentFrame() ?? 0) - (e.shiftKey ? FPS : 1)));
      if (e.code === "ArrowRight") player.current?.seekTo((player.current.getCurrentFrame() ?? 0) + (e.shiftKey ? FPS : 1));
    };
    window.addEventListener("keydown", on);
    return () => window.removeEventListener("keydown", on);
  }, []);

  /** Mot sous la tête de lecture (vidéo d'origine). */
  const motCourant = projet.mots.findIndex((m) => tOrig >= m.t0 - 0.05 && tOrig <= m.t1 + 0.05);
  const basculerMot = (cle: keyof Pick<Mot, "fort" | "surligne" | "coupe">) => {
    if (motCourant < 0) return;
    pr.modifier((p) => ({ ...p, mots: p.mots.map((m, i) => (i === motCourant ? { ...m, [cle]: !m[cle] } : m)) }));
  };
  const raccourci = useRef(basculerMot);
  raccourci.current = basculerMot;
  const ajouterAnim = (id: string) => {
    pr.modifier((p) => ({ ...p, animations: [...p.animations, { id: uid(), anim: id, t0: tOrig, duree: 2.5 }] }));
    toast(`Animation « ${ANIMS.find((a) => a.id === id)?.n} » ajoutée à ${tc(tOrig)}`);
  };
  const ajouterSon = (id: string) => {
    pr.modifier((p) => ({ ...p, sons: [...p.sons, { id: uid(), son: id, t: tOrig }] }));
    toast(`Son « ${SONS.find((x) => x.id === id)?.n} » ajouté à ${tc(tOrig)}`);
  };
  useEffect(() => {
    if (pr.sauve === "erreur") toast.error("Ton montage n'a pas pu être enregistré. Vérifie que l'éditeur tourne toujours.");
  }, [pr.sauve]);

  const projets = [{ id: projet.id, nom: projet.nom }, ...etat.projets.filter((p) => p.id !== projet.id)];
  const dansBiblio =
    biblio === "medias" ? (
      <ul className="space-y-0.5 overflow-auto p-2">
        {etat.videos.map((v) => {
          const actif = v.nom === projet.video.fichier;
          return (
            <li key={v.nom}>
              <Button
                variant="ghost"
                onClick={() => !actif && onCreer(v.nom)}
                className={`h-auto w-full justify-start gap-2.5 px-2 py-1.5 text-left font-normal ${actif ? "bg-accent text-white" : ""}`}
              >
                <span className="grid h-9 w-[22px] shrink-0 place-items-center rounded-[3px] bg-white/10">
                  <Film className="size-3 text-white/60" />
                </span>
                <span className="min-w-0 flex-1 truncate">{v.nom}</span>
              </Button>
            </li>
          );
        })}
      </ul>
    ) : (
      <Panneaux onglet={biblio as Onglet} projet={projet} modifier={pr.modifier} tOrig={tOrig} allerOrigine={allerOrigine} da={da} compact />
    );

  return (
    <div className="cadre flex h-full min-h-[720px] flex-col overflow-hidden">
      {/* Barre du haut */}
      <header className="s1 trait grid h-12 shrink-0 grid-cols-[1fr_minmax(0,340px)_1fr] items-center gap-4 border-b px-3">
        <div className="flex min-w-0 items-center gap-1 justify-self-start">
          <Bulle texte="Retour au studio" cote="bottom">
            <Button variant="ghost" size="sm" asChild className="gap-2 px-1.5">
              <a href="/" aria-label="Retour au studio">
                <Marque taille={22} />
                <span className="text-[13px] font-semibold text-white">Growcontent</span>
              </a>
            </Button>
          </Bulle>
          <ChevronRight className="size-3.5 shrink-0 text-white/25" />
          <Button variant="ghost" size="sm" onClick={onFermer} className="px-1.5 text-white/60 hover:text-white">
            Montage
          </Button>
          <ChevronRight className="size-3.5 shrink-0 text-white/25" />
          <Menu>
            <MenuDeclencheur asChild>
              <Button variant="ghost" size="sm" className="min-w-0 text-[13px] font-medium text-white">
                <span className="truncate">{projet.nom}</span> <ChevronDown className="size-3.5 opacity-50" />
              </Button>
            </MenuDeclencheur>
            <MenuContenu align="start" className="min-w-[260px]">
              <MenuLabel>Mes montages</MenuLabel>
              {projets.map((p) => (
                <MenuItem key={p.id} onSelect={() => p.id !== projet.id && onOuvrir(p.id)}>
                  {p.id === projet.id ? <Check /> : <span className="size-3.5" />}
                  {p.nom}
                </MenuItem>
              ))}
              <MenuSep />
              <MenuItem onSelect={onFermer}>
                <Film /> Nouveau montage…
              </MenuItem>
            </MenuContenu>
          </Menu>
          <span className="hidden truncate rounded-[5px] px-1.5 py-0.5 text-[11px] text-white/40 ring-1 ring-inset ring-border xl:inline">9:16 · {FPS} i/s</span>
        </div>
        <Button variant="outline" onClick={() => setRecherche(true)} className="w-full justify-start bg-white/[.03] px-2.5 font-normal text-white/40 ring-border hover:text-white/60">
          <Search className="size-3.5" />
          <span className="flex-1 truncate text-left">Rechercher une animation, un son…</span>
          <Kbd>⌘K</Kbd>
        </Button>
        <div className="flex items-center gap-1 justify-self-end">
          <span className="mr-2 hidden items-center gap-1.5 text-[11.5px] text-white/45 lg:inline-flex">
            <span className={`size-1.5 rounded-full ${pr.sauve === "ok" ? "bg-emerald-400" : pr.sauve === "en cours" ? "bg-amber-400" : "bg-white/30"}`} />
            {pr.sauve === "ok" ? "Enregistré" : pr.sauve === "en cours" ? "Enregistrement…" : "Pas enregistré"}
          </span>
          <Menu>
            <Bulle texte="Thème de l'éditeur" cote="bottom">
              <MenuDeclencheur asChild>
                <Button variant="ghost" size="icon" aria-label="Thème">
                  <IcoTheme />
                </Button>
              </MenuDeclencheur>
            </Bulle>
            <MenuContenu align="end">
              <MenuLabel>Thème</MenuLabel>
              {THEMES.map((t) => (
                <MenuItem key={t.k} onSelect={() => theme.changer(t.k)}>
                  {theme.valeur === t.k ? <Check /> : <span className="size-3.5" />}
                  <span className="flex-1">{t.label}</span>
                  <span className="text-[11px] text-white/40">{t.aide}</span>
                </MenuItem>
              ))}
            </MenuContenu>
          </Menu>
          <div className="mx-1 h-5 w-px bg-border" />
          <Button size="sm" onClick={() => setExporter(true)}>
            <Download className="size-3.5" /> Exporter
          </Button>
        </div>
      </header>

      <Zones orientation="vertical" className="min-h-0 flex-1">
        <Zone defaultSize="70" minSize={320}>
          <Zones orientation="horizontal">
            {/* Bibliothèque */}
            <Zone defaultSize={260} minSize={200} maxSize={420}>
              <aside className="s1 flex h-full min-h-0 flex-col">
                <Onglets
                  items={[
                    { k: "medias", label: "Médias", icone: <Film /> },
                    { k: "animations", label: "Animations", icone: <Sparkles /> },
                    { k: "son", label: "Sons", icone: <Music /> },
                  ]}
                  valeur={biblio}
                  onChange={setBiblio}
                />
                <div className="min-h-0 flex-1 overflow-hidden">{dansBiblio}</div>
              </aside>
            </Zone>
            <Poignee />
            {/* Moniteur */}
            <Zone minSize={300}>
              <section className="s0 flex h-full min-h-0 flex-col">
                <div className="flex h-10 shrink-0 items-center justify-center">
                  <Segments
                    valeur={vue}
                    onChange={setVue}
                    items={[
                      { k: "original", label: "Original" },
                      { k: "edite", label: "Édité" },
                    ]}
                  />
                </div>
                <div className="relative min-h-0 flex-1 px-4">
                  <div className="relative mx-auto aspect-[9/16] h-full max-w-full overflow-hidden rounded-[4px] bg-black shadow-[0_0_0_1px_rgba(255,255,255,.06),0_20px_50px_-20px_rgba(0,0,0,.6)]">
                    <video ref={orig} src={src} muted playsInline className={`absolute inset-0 h-full w-full object-cover ${vue === "original" ? "" : "invisible"}`} />
                    <div className={`absolute inset-0 ${vue === "edite" ? "" : "invisible"}`}>
                      <Player
                        ref={player}
                        component={Montage}
                        inputProps={{ projet, da, src }}
                        durationInFrames={total}
                        fps={FPS}
                        compositionWidth={1080}
                        compositionHeight={1920}
                        style={{ width: "100%", height: "100%" }}
                        clickToPlay
                        acknowledgeRemotionLicense
                      />
                    </div>
                  </div>
                </div>
                {/* Transport */}
                <div className="grid h-12 shrink-0 grid-cols-[1fr_auto_1fr] items-center px-4">
                  <span className="tnum text-[12px] text-white/85">
                    {tc(tMontee)} <span className="text-white/35">/ {tc(duree)}</span>
                  </span>
                  <div className="flex items-center gap-0.5">
                    <Outil titre="Début" onClick={() => aller(0)}>
                      <SkipBack />
                    </Outil>
                    <Outil titre="Image précédente" raccourci="←" onClick={() => aller(frame - 1)}>
                      <StepBack />
                    </Outil>
                    <Bulle texte={lecture ? "Pause" : "Lecture"} raccourci="Espace">
                      <Button variant="clair" size="icon" onClick={() => player.current?.toggle()} aria-label={lecture ? "Pause" : "Lecture"} className="mx-1.5 size-8 rounded-full">
                        {lecture ? <Pause className="size-4" /> : <Play className="ml-0.5 size-4" />}
                      </Button>
                    </Bulle>
                    <Outil titre="Image suivante" raccourci="→" onClick={() => aller(frame + 1)}>
                      <StepForward />
                    </Outil>
                    <Outil titre="Fin" onClick={() => aller(total - 1)}>
                      <SkipForward />
                    </Outil>
                  </div>
                  <span className="tnum justify-self-end text-[11.5px] text-white/35">origine {tc(tOrig)}</span>
                </div>
              </section>
            </Zone>
            <Poignee />
            {/* Inspecteur */}
            <Zone defaultSize={380} minSize={300} maxSize={560}>
              <aside className="s1 flex h-full min-h-0 flex-col">
                <Onglets
                  items={[
                    { k: "script", label: "Script", icone: <FileText /> },
                    { k: "sousTitres", label: "Sous-titres", icone: <Captions /> },
                    { k: "publier", label: "Exporter", icone: <Download /> },
                  ]}
                  valeur={insp}
                  onChange={setInsp}
                />
                <div className="min-h-0 flex-1 overflow-hidden">
                  <Panneaux onglet={insp} projet={projet} modifier={pr.modifier} tOrig={tOrig} allerOrigine={allerOrigine} da={da} />
                </div>
              </aside>
            </Zone>
          </Zones>
        </Zone>
        <Poignee />
        {/* Outils + frise */}
        <Zone defaultSize={252} minSize={150}>
          <div className="s1 flex h-full min-h-0 flex-col">
            <div className="trait flex h-9 shrink-0 items-center gap-0.5 border-b px-2">
              <Outil titre="Annuler" raccourci="⌘Z" onClick={pr.annuler} off={!pr.peutAnnuler}>
                <Undo2 />
              </Outil>
              <Outil titre="Rétablir" raccourci="⇧⌘Z" onClick={pr.retablir} off={!pr.peutRetablir}>
                <Redo2 />
              </Outil>
              <span className="mx-1.5 h-4 w-px bg-white/10" />
              <Outil titre="Couper le mot" raccourci="C" onClick={() => basculerMot("coupe")} off={motCourant < 0}>
                <Scissors />
              </Outil>
              <Outil titre="Mot fort" raccourci="F" onClick={() => basculerMot("fort")} off={motCourant < 0}>
                <Type />
              </Outil>
              <Outil titre="Surligner" raccourci="S" onClick={() => basculerMot("surligne")} off={motCourant < 0}>
                <Highlighter />
              </Outil>
              <span className="mx-1.5 h-4 w-px bg-white/10" />
              <Outil titre="Ajouter une animation" raccourci="⌘K" onClick={() => setRecherche(true)}>
                <Sparkles />
              </Outil>
              <Outil titre="Ajouter un son" onClick={() => setBiblio("son")}>
                <Music />
              </Outil>
              {motCourant >= 0 && (
                <span className="ml-3 truncate text-[11.5px] text-white/40">
                  Sous la tête de lecture : <span className="text-white/80">{projet.mots[motCourant].texte}</span>
                </span>
              )}
            </div>
            <div className="min-h-0 flex-1 overflow-auto">
              <Frise projet={projet} segs={segs} src={src} tOrig={tOrig} allerOrigine={allerOrigine} modifier={pr.modifier} />
            </div>
          </div>
        </Zone>
      </Zones>

      <Palette ouvert={recherche} onOuvert={setRecherche} placeholder="Chercher une animation, un son ou une action…">
        <PaletteGroupe titre="Actions">
          <PaletteItem onSelect={() => (setRecherche(false), player.current?.toggle())}>
            <Play /> Lecture / pause <Kbd className="ml-auto">Espace</Kbd>
          </PaletteItem>
          <PaletteItem onSelect={() => (setRecherche(false), basculerMot("coupe"))} disabled={motCourant < 0}>
            <Scissors /> Couper le mot sous la tête de lecture <Kbd className="ml-auto">C</Kbd>
          </PaletteItem>
          <PaletteItem onSelect={() => (setRecherche(false), retirerBafouillages(pr.modifier, projet.mots))} disabled={!projet.mots.length}>
            <Scissors /> Couper les bafouillages
          </PaletteItem>
          <PaletteItem onSelect={() => (setRecherche(false), basculerMot("fort"))} disabled={motCourant < 0}>
            <Type /> Mot fort <Kbd className="ml-auto">F</Kbd>
          </PaletteItem>
          <PaletteItem onSelect={() => (setRecherche(false), setExporter(true))}>
            <Download /> Exporter
          </PaletteItem>
        </PaletteGroupe>
        <PaletteGroupe titre={`Animations · à ${tc(tOrig)}`}>
          {ANIMS.map((a) => (
            <PaletteItem key={a.id} value={`${a.n} ${a.c} ${a.d}`} onSelect={() => (setRecherche(false), ajouterAnim(a.id))}>
              <Sparkles /> {a.n} <span className="ml-auto text-[11px] text-white/40">{a.c}</span>
            </PaletteItem>
          ))}
        </PaletteGroupe>
        <PaletteGroupe titre={`Sons · à ${tc(tOrig)}`}>
          {SONS.map((x) => (
            <PaletteItem key={x.id} value={`son ${x.n} ${x.d}`} onSelect={() => (setRecherche(false), ajouterSon(x.id))}>
              <Music /> {x.n}
            </PaletteItem>
          ))}
        </PaletteGroupe>
      </Palette>

      <Fenetre open={exporter} onOpenChange={setExporter}>
        <FenetreContenu titre="Exporter ta vidéo" description="Le rendu se fait sur ton ordinateur, exactement comme dans l'aperçu.">
          <dl className="grid grid-cols-[110px_1fr] gap-y-2 text-[12.5px]">
            <dt className="text-white/50">Format</dt>
            <dd>MP4 vertical, 1080 × 1920, {FPS} images/s</dd>
            <dt className="text-white/50">Durée</dt>
            <dd className="tnum">{tc(duree)}</dd>
            <dt className="text-white/50">Contenu</dt>
            <dd>
              {projet.animations.length} animation{projet.animations.length > 1 ? "s" : ""}, {projet.sons.length} son{projet.sons.length > 1 ? "s" : ""}, sous-titres {projet.sousTitres.actifs ? "activés" : "désactivés"}
            </dd>
            <dt className="text-white/50">Destination</dt>
            <dd className="truncate">{etat.dossier}/videos-montees</dd>
          </dl>
          <div className="mt-4 rounded-md bg-white/[.05] p-3 text-[12px] text-white/65 ring-1 ring-border">
            Le bouton de rendu arrive dans la prochaine version. En attendant, copie le message et donne-le à Claude Code.
          </div>
          <div className="mt-4 flex justify-end gap-2">
            <Button
              variant="secondary"
              onClick={() => {
                navigator.clipboard.writeText(`Rends mon montage « ${projet.nom} » en MP4 avec mon studio Growcontent (projet ${projet.id}), en 1080 × 1920, et range la vidéo dans videos-montees.`);
                toast("Message copié : colle-le dans Claude Code.");
              }}
            >
              <Copy className="size-3.5" /> Copier le message
            </Button>
            <Button disabled>
              <Download className="size-3.5" /> Lancer le rendu
            </Button>
          </div>
        </FenetreContenu>
      </Fenetre>
    </div>
  );
}

function Outil({ titre, raccourci, onClick, off, children }: { titre: string; raccourci?: string; onClick: () => void; off?: boolean; children: React.ReactNode }) {
  return (
    <Bulle texte={titre} raccourci={raccourci}>
      <span className="inline-flex">
        <Button variant="ghost" size="icon" aria-label={titre} disabled={off} onClick={onClick}>
          {children}
        </Button>
      </span>
    </Bulle>
  );
}
