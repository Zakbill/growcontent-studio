// Accueil avec Cerise : une conversation, une bulle à la fois. D'abord quelques questions sur le créateur, puis
// sa DA en 6 blocs (couleurs et polices, sous-titres, rythme, effets, ton et cible, musique) avec un aperçu
// téléphone qui change en direct. À la fin, Cerise prépare le studio et écrit ma-da/da.json et ma-da/DA.md.
// Le même écran sert à « Modifier ma DA », sans les questions de départ.
import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowLeft, Check, Loader2 } from "lucide-react";
import { FONT_CHOICES, PAL } from "@growcontent/catalogue";
import type { Da as DaFichier } from "@growcontent/contrat";
import { Button } from "../ui/button";
import { Champ } from "../ui/input";
import { Segments } from "../ui/toggle-group";
import { Slider } from "../ui/slider";
import { cn } from "../ui/utils";
import { toast } from "../ui/toaster";
import { DA_CERISE, daDepuisContrat } from "../da";
import { ApercuDa } from "./ApercuDa";
import {
  CHOIX_PAR_DEFAUT,
  DUOS_VIDEO,
  EFFETS_PROPOSES,
  MUSIQUES,
  QUESTIONS_PROFIL,
  RYTHMES,
  SOUS_TITRES,
  TONS,
  choixDepuisDa,
  construireDa,
  couleurs,
  profilVide,
  styleSousTitres,
  type ChoixDa,
  type CleProfil,
  type Profil,
} from "./modele";

type Etape = "prenom" | CleProfil | "couleurs" | "polices" | "sousTitres" | "rythme" | "effets" | "ton" | "musique";
const ETAPES_PROFIL: Etape[] = ["prenom", "objectif", "plateformes", "niveau", "temps"];
const ETAPES_DA: Etape[] = ["couleurs", "polices", "sousTitres", "rythme", "effets", "ton", "musique"];

export interface BienvenueProps {
  mode: "accueil" | "modifier";
  /** DA existante (pour « Modifier ma DA »). */
  daExistante: DaFichier | null;
  /** Un rush pour l'aperçu, s'il y en a un. */
  rush?: string;
  onFini: (da: DaFichier) => void;
  onAnnuler?: () => void;
}

export function Bienvenue({ mode, daExistante, rush, onFini, onAnnuler }: BienvenueProps) {
  const etapes = mode === "accueil" ? [...ETAPES_PROFIL, ...ETAPES_DA] : ETAPES_DA;
  const [n, setN] = useState(0);
  const [prenom, setPrenom] = useState(daExistante?.prenom ?? "");
  const [profil, setProfil] = useState<Profil>(profilVide);
  const [choix, setChoix] = useState<ChoixDa>(() => (daExistante ? choixDepuisDa(daExistante) : CHOIX_PAR_DEFAUT));
  const [historique, setHistorique] = useState<{ cerise: string; reponse: string }[]>([]);
  const [prepare, setPrepare] = useState(false);
  const etape = etapes[n];
  const dansDa = ETAPES_DA.includes(etape) || prepare;

  const maj = (m: Partial<ChoixDa>) => setChoix((c) => ({ ...c, ...m }));
  const daApercu = useMemo(() => {
    try {
      return daDepuisContrat(construireDa(prenom || "Toi", choix));
    } catch {
      return DA_CERISE;
    }
  }, [prenom, choix]);

  const question = questionDe(etape, prenom, mode);
  const suivant = () => {
    setHistorique((h) => [...h, { cerise: question, reponse: resume(etape, prenom, profil, choix) }]);
    if (n + 1 < etapes.length) setN(n + 1);
    else setPrepare(true);
  };
  const precedent = () => {
    if (n === 0) return onAnnuler?.();
    setHistorique((h) => h.slice(0, -1));
    setN(n - 1);
  };

  // Le fil descend tout seul à chaque nouvelle bulle.
  const fil = useRef<HTMLDivElement>(null);
  useEffect(() => {
    // Accolades : scrollTo renvoie une promesse dans les navigateurs récents, un effet ne doit rien renvoyer.
    void fil.current?.scrollTo({ top: fil.current.scrollHeight, behavior: "smooth" });
  }, [n, historique.length]);

  if (prepare)
    return (
      <Preparation
        mode={mode}
        enregistrer={async () => {
          const da = construireDa(prenom, choix, mode === "accueil" ? profil : undefined);
          // En modification, le profil de l'accueil est gardé tel quel.
          const corps = mode === "modifier" && daExistante?.profil ? { ...da, profil: daExistante.profil } : da;
          const r = await fetch("/api/da", { method: "PUT", headers: { "content-type": "application/json" }, body: JSON.stringify(corps) });
          if (!r.ok) throw new Error((await r.json().catch(() => ({}))).erreur || "enregistrement impossible");
          return (await r.json()).da as DaFichier;
        }}
        onFini={onFini}
        onErreur={(m) => {
          toast.error(`Ta DA n'a pas pu être enregistrée : ${m}`);
          setHistorique((h) => h.slice(0, -1));
          setPrepare(false);
        }}
      />
    );

  return (
    <div className="cadre flex h-full min-h-0">
      <div className={cn("flex min-h-0 flex-1 flex-col", dansDa ? "" : "items-center")}>
        <div ref={fil} className="min-h-0 w-full flex-1 overflow-y-auto">
          <div className={cn("mx-auto flex w-full max-w-[620px] flex-col gap-5 px-6 pt-14 pb-8")}>
            {mode === "modifier" && (
              <Button variant="ghost" onClick={onAnnuler} className="-ml-2 self-start text-[13px]">
                <ArrowLeft /> Retour au studio
              </Button>
            )}
            {historique.map((h, i) => (
              <div key={i} className="flex flex-col gap-3">
                <BulleCerise texte={h.cerise} />
                <BulleReponse texte={h.reponse} />
              </div>
            ))}
            <div
              key={etape}
              className="flex flex-col gap-4"
              onKeyDown={(e) => {
                if (e.key === "Enter" && (e.target as HTMLElement).tagName === "INPUT" && pret(etape, prenom, profil)) suivant();
              }}
            >
              <BulleCerise texte={question} active />
              <div className="apparait flex flex-col gap-4" style={{ animationDelay: "180ms" }}>
                <Controles etape={etape} prenom={prenom} setPrenom={setPrenom} profil={profil} setProfil={setProfil} choix={choix} maj={maj} />
                <div className="flex items-center gap-2">
                  <Button onClick={suivant} disabled={!pret(etape, prenom, profil)} className="h-10 rounded-full px-5 text-[14px]">
                    {n + 1 < etapes.length ? "Continuer" : mode === "accueil" ? "Créer mon studio" : "Enregistrer ma DA"}
                  </Button>
                  {(n > 0 || mode === "modifier") && (
                    <Button variant="ghost" onClick={precedent} className="h-10 rounded-full px-4 text-[13px]">
                      Revenir
                    </Button>
                  )}
                  <span className="ml-auto text-[12.5px] text-white/40">
                    {n + 1} sur {etapes.length}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {dansDa && (
        <aside className="s1 trait hidden w-[400px] shrink-0 flex-col items-center justify-center gap-4 border-l px-10 lg:flex">
          <div className="w-full max-w-[290px]">
            <ApercuDa da={daApercu} style={styleSousTitres(choix.sousTitres)} src={rush} />
          </div>
          <p className="text-center text-[12.5px] text-white/45">Ta vidéo, à tes couleurs. L'aperçu suit tes choix.</p>
        </aside>
      )}
    </div>
  );
}

// ---------- Bulles ----------

function BulleCerise({ texte, active }: { texte: string; active?: boolean }) {
  return (
    <div className={cn("flex items-end gap-3", active && "apparait")}>
      <img src="/mascotte-cerise.webp" alt="Cerise" width={44} height={44} className={cn("size-11 shrink-0 object-contain", active && "flotte")} />
      <div className={cn("s1 max-w-[460px] rounded-[20px] rounded-bl-[6px] px-4 py-3 text-[15px] leading-snug", active ? "text-white" : "text-white/60")}>{texte}</div>
    </div>
  );
}

function BulleReponse({ texte }: { texte: string }) {
  return <div className="max-w-[420px] self-end rounded-[20px] rounded-br-[6px] bg-white/[.08] px-4 py-2.5 text-[14px] text-white/80">{texte}</div>;
}

// ---------- Questions et réponses ----------

function questionDe(e: Etape, prenom: string, mode: "accueil" | "modifier"): string {
  if (e === "prenom") return "Coucou, moi c'est Cerise ! Avant de commencer, je prépare ton studio rien que pour toi. Ça prend deux minutes. Comment tu t'appelles ?";
  const q = QUESTIONS_PROFIL.find((x) => x.cle === e);
  if (q) return q.question(prenom);
  switch (e) {
    case "couleurs":
      return mode === "accueil"
        ? `Merci ${prenom}, je te connais un peu mieux. Maintenant, on crée ta DA : l'allure de tes vidéos. On commence par tes couleurs.`
        : `On retouche ta DA, ${prenom}. Tes couleurs d'abord : garde-les ou change-les.`;
    case "polices":
      return "Et pour l'écriture de tes vidéos ? Choisis un duo : une police pour les titres, une pour les sous-titres.";
    case "sousTitres":
      return "Tes sous-titres, tu les vois comment ?";
    case "rythme":
      return "Quel rythme pour tes montages ?";
    case "effets":
      return "Quelles animations te ressemblent ? Choisis celles que tu aimes, Claude s'en servira en priorité.";
    case "ton":
      return "Parle-moi de ton ton, et de la personne à qui tu t'adresses.";
    case "musique":
      return "Dernière chose : la musique sous ta voix.";
  }
  return "";
}

const libreOuRien = (t: string) => (t.trim() ? ` · ${t.trim()}` : "");

function resume(e: Etape, prenom: string, p: Profil, c: ChoixDa): string {
  if (e === "prenom") return prenom.trim();
  if (e === "objectif" || e === "plateformes" || e === "niveau" || e === "temps") return [...p[e].choix, p[e].libre.trim()].filter(Boolean).join(", ");
  switch (e) {
    case "couleurs":
      return (c.palette >= 0 ? PAL[c.palette].name : "Mes couleurs") + libreOuRien(c.couleursTexte);
    case "polices":
      return DUOS_VIDEO[c.duo].name + libreOuRien(c.policesTexte);
    case "sousTitres": {
      const s = SOUS_TITRES.find((x) => x.k === c.sousTitres)!;
      return s.k === "aucun" ? s.label : `${s.label}, en ${c.position}${c.majuscules ? ", en majuscules" : ""}` + libreOuRien(c.sousTitresTexte);
    }
    case "rythme":
      return RYTHMES.find((r) => r.k === c.rythme)!.label + libreOuRien(c.rythmeTexte);
    case "effets":
      return (EFFETS_PROPOSES.filter((a) => c.effets.includes(a.id)).map((a) => a.n).join(", ") || "Je laisse Claude choisir") + libreOuRien(c.effetsTexte);
    case "ton":
      return [c.ton.join(", "), c.cible.trim() && `pour ${c.cible.trim()}`, c.tutoiement ? "je tutoie" : "je vouvoie"].filter(Boolean).join(", ") + libreOuRien(c.tonTexte);
    case "musique": {
      const m = MUSIQUES.find((x) => x.k === c.musique)!;
      return (m.k === "aucune" ? m.label : `${m.label}, volume ${Math.round(c.volume * 100)} %`) + libreOuRien(c.musiqueTexte);
    }
  }
  return "";
}

function pret(e: Etape, prenom: string, p: Profil): boolean {
  if (e === "prenom") return prenom.trim().length > 0;
  if (e === "objectif" || e === "plateformes" || e === "niveau" || e === "temps") return p[e].choix.length > 0 || p[e].libre.trim().length > 0;
  return true;
}

// ---------- Contrôles ----------

function Carte({ actif, onClick, children, className }: { actif: boolean; onClick: () => void; children: React.ReactNode; className?: string }) {
  return (
    <button
      type="button"
      aria-pressed={actif}
      onClick={onClick}
      className={cn(
        "s1 flex flex-col items-start gap-1 rounded-[16px] px-4 py-3 text-left ring-1 ring-inset transition outline-none focus-visible:ring-2 focus-visible:ring-ring/60",
        actif ? "bg-white/[.09] ring-white/70" : "ring-white/[.06] hover:ring-white/20",
        className,
      )}
    >
      {children}
    </button>
  );
}

function Libre({ valeur, onChange, aide = "Précise avec tes mots (facultatif)" }: { valeur: string; onChange: (v: string) => void; aide?: string }) {
  return <Champ value={valeur} onChange={(e) => onChange(e.target.value)} placeholder={aide} maxLength={2000} className="h-10 rounded-[12px] px-3.5 text-[14px]" />;
}

const basculer = (liste: string[], v: string, max = 20) => (liste.includes(v) ? liste.filter((x) => x !== v) : liste.length < max ? [...liste, v] : liste);

function Controles({
  etape,
  prenom,
  setPrenom,
  profil,
  setProfil,
  choix: c,
  maj,
}: {
  etape: Etape;
  prenom: string;
  setPrenom: (v: string) => void;
  profil: Profil;
  setProfil: (f: (p: Profil) => Profil) => void;
  choix: ChoixDa;
  maj: (m: Partial<ChoixDa>) => void;
}) {
  if (etape === "prenom")
    return <Champ autoFocus value={prenom} onChange={(e) => setPrenom(e.target.value)} placeholder="Ton prénom" maxLength={80} className="h-11 rounded-[12px] px-3.5 text-[15px]" />;

  const q = QUESTIONS_PROFIL.find((x) => x.cle === etape);
  if (q) {
    const r = profil[q.cle];
    const set = (m: Partial<typeof r>) => setProfil((p) => ({ ...p, [q.cle]: { ...p[q.cle], ...m } }));
    return (
      <>
        <div className="grid grid-cols-2 gap-2">
          {q.choix.map((x) => (
            <Carte key={x} actif={r.choix.includes(x)} onClick={() => set({ choix: q.multiple ? basculer(r.choix, x) : r.choix[0] === x ? [] : [x] })}>
              <span className="text-[14px] font-medium">{x}</span>
            </Carte>
          ))}
        </div>
        <Libre valeur={r.libre} onChange={(libre) => set({ libre })} aide="Ou dis-le avec tes mots" />
      </>
    );
  }

  switch (etape) {
    case "couleurs": {
      const perso = couleurs({ ...c, palette: -1 });
      return (
        <>
          <div className="grid grid-cols-3 gap-2">
            {PAL.map((p, i) => (
              <Carte key={p.name} actif={c.palette === i} onClick={() => maj({ palette: i })} className="gap-2 px-3">
                <Nuancier couleurs={[p.colors[0], p.accents[0], p.colors[1], p.colors[2]]} />
                <span className="text-[13px] font-medium">{p.name}</span>
              </Carte>
            ))}
            <Carte actif={c.palette === -1} onClick={() => maj({ palette: -1 })} className="gap-2 px-3">
              <Nuancier couleurs={[perso.signature, perso.douce, perso.claire, perso.fonce]} />
              <span className="text-[13px] font-medium">Mes couleurs</span>
            </Carte>
          </div>
          {c.palette === -1 && (
            <div className="s1 grid grid-cols-3 gap-3 rounded-[16px] p-4">
              {(
                [
                  ["signature", "Signature"],
                  ["claire", "Claire"],
                  ["fonce", "Foncée"],
                ] as const
              ).map(([k, label]) => (
                <label key={k} className="flex items-center gap-2.5 text-[13px] text-white/75">
                  <input type="color" value={c.perso[k]} onChange={(e) => maj({ perso: { ...c.perso, [k]: e.target.value } })} className="size-9 cursor-pointer rounded-[10px] border-0 bg-transparent p-0" />
                  {label}
                </label>
              ))}
            </div>
          )}
          <Libre valeur={c.couleursTexte} onChange={(couleursTexte) => maj({ couleursTexte })} aide="Ex. : le bordeaux seulement pour les mots clés" />
        </>
      );
    }
    case "polices":
      return (
        <>
          <div className="grid grid-cols-2 gap-2">
            {DUOS_VIDEO.map((d, i) => {
              const t = FONT_CHOICES[d.t];
              const b = FONT_CHOICES[d.b];
              return (
                <Carte key={d.name} actif={c.duo === i} onClick={() => maj({ duo: i })} className="gap-1.5 py-3.5">
                  <span style={{ fontFamily: t.css, fontWeight: t.weight }} className="text-[22px] leading-none">
                    {d.name}
                  </span>
                  <span style={{ fontFamily: b.css }} className="text-[13px] text-white/70">
                    {d.vibe}
                  </span>
                  <span className="text-[11.5px] text-white/40">
                    {t.family}
                    {b.family !== t.family ? ` et ${b.family}` : ""}
                  </span>
                </Carte>
              );
            })}
          </div>
          <Libre valeur={c.policesTexte} onChange={(policesTexte) => maj({ policesTexte })} />
        </>
      );
    case "sousTitres":
      return (
        <>
          <div className="grid grid-cols-2 gap-2">
            {SOUS_TITRES.map((s) => (
              <Carte key={s.k} actif={c.sousTitres === s.k} onClick={() => maj({ sousTitres: s.k })}>
                <span className="text-[14px] font-medium">{s.label}</span>
                <span className="text-[12.5px] text-white/50">{s.aide}</span>
              </Carte>
            ))}
          </div>
          {c.sousTitres !== "aucun" && (
            <div className="s1 flex flex-wrap items-center gap-x-6 gap-y-3 rounded-[16px] px-4 py-3">
              <Reglage label="Place">
                <Segments valeur={c.position} onChange={(position) => maj({ position })} items={[{ k: "haut", label: "En haut" }, { k: "milieu", label: "Au milieu" }, { k: "bas", label: "En bas" }]} />
              </Reglage>
              <Reglage label="Écriture">
                <Segments valeur={c.majuscules ? "maj" : "normal"} onChange={(v) => maj({ majuscules: v === "maj" })} items={[{ k: "normal", label: "Normale" }, { k: "maj", label: "Majuscules" }]} />
              </Reglage>
            </div>
          )}
          <Libre valeur={c.sousTitresTexte} onChange={(sousTitresTexte) => maj({ sousTitresTexte })} />
        </>
      );
    case "rythme":
      return (
        <>
          <div className="grid grid-cols-3 gap-2">
            {RYTHMES.map((r) => (
              <Carte key={r.k} actif={c.rythme === r.k} onClick={() => maj({ rythme: r.k })}>
                <span className="text-[14px] font-medium">{r.label}</span>
                <span className="text-[12.5px] text-white/50">{r.aide}</span>
              </Carte>
            ))}
          </div>
          <Libre valeur={c.rythmeTexte} onChange={(rythmeTexte) => maj({ rythmeTexte })} />
        </>
      );
    case "effets":
      return (
        <>
          <div className="grid grid-cols-2 gap-2">
            {EFFETS_PROPOSES.map((a) => (
              <Carte key={a.id} actif={c.effets.includes(a.id)} onClick={() => maj({ effets: basculer(c.effets, a.id) })}>
                <span className="text-[14px] font-medium">{a.n}</span>
                <span className="text-[12.5px] text-white/50">{a.d}</span>
              </Carte>
            ))}
          </div>
          <Libre valeur={c.effetsTexte} onChange={(effetsTexte) => maj({ effetsTexte })} aide="Ex. : pas plus de deux effets par vidéo" />
        </>
      );
    case "ton":
      return (
        <>
          <div className="flex flex-wrap gap-2">
            {TONS.map((t) => (
              <Carte key={t} actif={c.ton.includes(t)} onClick={() => maj({ ton: basculer(c.ton, t, 5) })} className="px-4 py-2.5">
                <span className="text-[14px] font-medium">{t}</span>
              </Carte>
            ))}
          </div>
          <Champ value={c.cible} onChange={(e) => maj({ cible: e.target.value })} placeholder="À qui tu parles ? Ex. : des mamans qui veulent reprendre le sport" maxLength={300} className="h-10 rounded-[12px] px-3.5 text-[14px]" />
          <div className="s1 flex items-center rounded-[16px] px-4 py-3">
            <Reglage label="Avec ton audience">
              <Segments valeur={c.tutoiement ? "tu" : "vous"} onChange={(v) => maj({ tutoiement: v === "tu" })} items={[{ k: "tu", label: "Je tutoie" }, { k: "vous", label: "Je vouvoie" }]} />
            </Reglage>
          </div>
          <Libre valeur={c.tonTexte} onChange={(tonTexte) => maj({ tonTexte })} />
        </>
      );
    case "musique":
      return (
        <>
          <div className="grid grid-cols-2 gap-2">
            {MUSIQUES.map((m) => (
              <Carte key={m.k} actif={c.musique === m.k} onClick={() => maj({ musique: m.k })}>
                <span className="text-[14px] font-medium">{m.label}</span>
                <span className="text-[12.5px] text-white/50">{m.aide}</span>
              </Carte>
            ))}
          </div>
          {c.musique !== "aucune" && (
            <div className="s1 flex items-center gap-4 rounded-[16px] px-4 py-3">
              <span className="text-[13px] text-white/70">Volume sous ta voix</span>
              <Slider className="flex-1" min={0} max={50} step={1} value={[Math.round(c.volume * 100)]} onValueChange={([v]) => maj({ volume: v / 100 })} />
              <span className="w-10 text-right text-[13px] text-white/70">{Math.round(c.volume * 100)} %</span>
            </div>
          )}
          <Libre valeur={c.musiqueTexte} onChange={(musiqueTexte) => maj({ musiqueTexte })} aide="Ex. : jamais de musique pendant les conseils" />
        </>
      );
  }
  return null;
}

function Reglage({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-3">
      <span className="text-[13px] text-white/60">{label}</span>
      {children}
    </div>
  );
}

/** Les couleurs d'une palette, en bande. */
export function Nuancier({ couleurs, className }: { couleurs: string[]; className?: string }) {
  return (
    <span className={cn("flex h-7 w-full overflow-hidden rounded-[8px] ring-1 ring-white/10", className)}>
      {couleurs.map((x, i) => (
        <span key={i} className="flex-1" style={{ background: x }} />
      ))}
    </span>
  );
}

// ---------- Préparation ----------

const LIGNES_ACCUEIL = ["Je regarde tes réponses", "Je prépare ton studio", "Je configure ta charte graphique", "J'installe tes effets", "Ton studio est prêt"];
const LIGNES_MODIF = ["Je reprends tes choix", "Je mets à jour ta charte graphique", "Ta DA est prête"];

function Preparation({ mode, enregistrer, onFini, onErreur }: { mode: "accueil" | "modifier"; enregistrer: () => Promise<DaFichier>; onFini: (da: DaFichier) => void; onErreur: (m: string) => void }) {
  const lignes = mode === "accueil" ? LIGNES_ACCUEIL : LIGNES_MODIF;
  const [faites, setFaites] = useState(0);
  const lance = useRef(false);
  useEffect(() => {
    if (lance.current) return;
    lance.current = true;
    const attendre = (ms: number) => new Promise((ok) => setTimeout(ok, ms));
    (async () => {
      try {
        const ecriture = enregistrer();
        for (let i = 1; i < lignes.length - 1; i++) {
          await attendre(900);
          setFaites(i);
        }
        const da = await ecriture; // la charte est écrite avant d'annoncer « prêt »
        await attendre(900);
        setFaites(lignes.length);
        await attendre(800);
        onFini(da);
      } catch (e) {
        onErreur((e as Error).message);
      }
    })();
  }, [enregistrer, lignes.length, onErreur, onFini]);

  return (
    <div className="cadre grid h-full place-items-center p-6">
      <div className="flex w-full max-w-[440px] flex-col items-center gap-6">
        <img src="/mascotte-cerise.webp" alt="Cerise" width={110} height={110} className="flotte size-[110px] object-contain" />
        <div className="s1 flex w-full flex-col gap-3.5 rounded-[28px] px-7 py-6">
          {lignes.map((l, i) => {
            const fait = i < faites;
            const enCours = !fait && i === faites;
            return (
              <div key={l} className={cn("flex items-center gap-3 text-[15px] transition-colors", fait ? "text-white" : enCours ? "text-white/80" : "text-white/30")}>
                <span className="grid size-5 shrink-0 place-items-center">
                  {fait ? <Check className="size-4.5 text-white" strokeWidth={2.5} /> : enCours ? <Loader2 className="size-4 animate-spin text-white/70" /> : null}
                </span>
                {l}
                {enCours && i < lignes.length - 1 ? "…" : ""}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
