// Panneaux de droite : Script (mot à mot), Animations, Sous-titres, Son, Publier.
import { useRef, useState } from "react";
import { Copy, Eraser, Plus, Search, Trash2, Upload, Volume2, Wand2 } from "lucide-react";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Champ } from "./ui/input";
import { Choix } from "./ui/select";
import { ANIMS, ANIM_CATS, SONS, SUBS, type AnimCat } from "@growcontent/catalogue";
import type { Da } from "./da";
import { Segments } from "./ui/toggle-group";
import { toast } from "./ui/toaster";
import { couperBafouillages, lignes, lireTranscription, tc, uid, type Mot, type Projet } from "./projet";

/** Coupe les « euh », les mots abandonnés et les reprises, puis dit combien de mots ont été retirés. */
export function retirerBafouillages(modifier: P["modifier"], mots: Mot[], silencieux = false) {
  const r = couperBafouillages(mots);
  if (r.nombre) {
    modifier((p) => ({ ...p, mots: couperBafouillages(p.mots).mots }));
    toast(`${r.nombre} mot${r.nombre > 1 ? "s" : ""} bafouillé${r.nombre > 1 ? "s" : ""} coupé${r.nombre > 1 ? "s" : ""}. Ils sont barrés dans le script : clique sur un mot pour le remettre.`);
  } else if (!silencieux) toast("Aucun bafouillage trouvé dans ton script.");
}

export type Onglet = "script" | "animations" | "sousTitres" | "son" | "publier";
export const ONGLETS: { k: Onglet; label: string }[] = [
  { k: "script", label: "Script" },
  { k: "animations", label: "Animations" },
  { k: "sousTitres", label: "Sous-titres" },
  { k: "son", label: "Son" },
  { k: "publier", label: "Publier" },
];

interface P {
  onglet: Onglet;
  projet: Projet;
  modifier: (fn: (p: Projet) => Projet) => void;
  tOrig: number;
  allerOrigine: (t: number) => void;
  da: Da;
  compact?: boolean;
}

export function Panneaux(p: P) {
  return (
    <div className="flex h-full flex-col">
      {p.onglet === "script" && <Script {...p} />}
      {p.onglet === "animations" && <Animations {...p} />}
      {p.onglet === "sousTitres" && <SousTitres {...p} />}
      {p.onglet === "son" && <Sons {...p} />}
      {p.onglet === "publier" && <Publier {...p} />}
    </div>
  );
}

function Outils<T extends string>({ items, valeur, onChange }: { items: { k: T; label: string }[]; valeur: T; onChange: (k: T) => void }) {
  return <Segments items={items} valeur={valeur} onChange={onChange} className="flex-wrap" />;
}

type Outil = "fort" | "surligne" | "ligne" | "corriger" | "couper";
const OUTILS: { k: Outil; label: string; aide: string }[] = [
  { k: "fort", label: "Mot fort", aide: "Clique sur un mot pour le passer en mot fort, affiché en grand sous la ligne. Re-clique pour l'enlever." },
  { k: "surligne", label: "Surligner", aide: "Clique sur un mot pour le surligner dans ta couleur douce." },
  { k: "ligne", label: "Ligne", aide: "Clique sur un mot pour revenir à la ligne juste après lui dans les sous-titres." },
  { k: "corriger", label: "Corriger", aide: "Clique sur un mot mal entendu pour le corriger. Le minutage ne change pas." },
  { k: "couper", label: "Couper", aide: "Clique sur un mot (ou un passage, en gardant Maj enfoncée) pour le retirer du montage." },
];

function Script({ projet, modifier, tOrig, allerOrigine }: P) {
  const [outil, setOutil] = useState<Outil>("fort");
  const [edition, setEdition] = useState<number | null>(null);
  const dernier = useRef<number | null>(null);
  const lgn = lignes(projet);
  const active = lgn.findLastIndex((l) => l.t0 <= tOrig + 0.02);

  if (!projet.mots.length) return <Transcrire projet={projet} modifier={modifier} />;

  const changer = (i: number, maj: boolean) => {
    if (outil === "corriger") return setEdition(i);
    const plage = maj && dernier.current !== null ? [Math.min(dernier.current, i), Math.max(dernier.current, i)] : [i, i];
    dernier.current = i;
    modifier((p) => {
      const mots = p.mots.slice();
      const cle: keyof Mot = outil === "fort" ? "fort" : outil === "surligne" ? "surligne" : outil === "ligne" ? "finLigne" : "coupe";
      const val = !mots[i][cle];
      for (let k = plage[0]; k <= plage[1]; k++) mots[k] = { ...mots[k], [cle]: val };
      return { ...p, mots };
    });
  };

  return (
    <>
      <div className="border-b border-white/10 px-3 pt-3 pb-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Outils items={OUTILS} valeur={outil} onChange={setOutil} />
          <Button variant="secondary" size="sm" onClick={() => retirerBafouillages(modifier, projet.mots)} title="Retire les « euh », les mots abandonnés et les reprises">
            <Eraser /> Couper les bafouillages
          </Button>
        </div>
        <p className="mt-2 text-[11.5px] leading-snug text-white/50">{OUTILS.find((o) => o.k === outil)!.aide}</p>
      </div>
      <ol className="min-h-0 flex-1 overflow-auto px-3 py-2">
        {lgn.map((l, li) => (
          <li key={l.debut} className={`flex gap-3 rounded-[4px] border-b border-white/[.05] px-2 py-2 ${li === active ? "bg-rose/25" : ""}`}>
            <button onClick={() => allerOrigine(l.t0)} className={`tnum w-12 shrink-0 pt-0.5 text-left text-[12px] ${li === active ? "font-bold text-white" : "text-white/60"} hover:text-tete`}>
              {tc(l.t0)}
            </button>
            <p className="text-[13.5px] leading-relaxed">
              {projet.mots.slice(l.debut, l.fin + 1).map((m, k) => {
                const i = l.debut + k;
                if (edition === i)
                  return (
                    <input
                      key={i}
                      autoFocus
                      defaultValue={m.texte}
                      className="mx-0.5 w-28 rounded border border-rose px-1 text-[14px] outline-none"
                      onBlur={(e) => {
                        const v = e.target.value.trim();
                        if (v && v !== m.texte) modifier((p) => ({ ...p, mots: p.mots.map((x, j) => (j === i ? { ...x, texte: v } : x)) }));
                        setEdition(null);
                      }}
                      onKeyDown={(e) => (e.key === "Enter" || e.key === "Escape") && (e.target as HTMLInputElement).blur()}
                    />
                  );
                return (
                  <span key={i}>
                    <span
                      onClick={(e) => changer(i, e.shiftKey)}
                      className={`cursor-pointer rounded-[3px] px-[1px] transition hover:bg-white/10 ${m.fort ? "font-extrabold" : ""} ${m.surligne ? "bg-poudre text-sur-poudre" : ""} ${m.coupe ? "text-white/35 line-through decoration-rose decoration-2" : ""}`}
                    >
                      {m.texte}
                    </span>
                    {m.finLigne && <span className="ml-0.5 text-[11px] text-white/45">↵</span>}{" "}
                  </span>
                );
              })}
            </p>
          </li>
        ))}
      </ol>
    </>
  );
}

const MSG_TRANSCRIPTION = `Transcris cette vidéo mot à mot, en français, sans rien corriger.
Réponds uniquement avec un fichier JSON de cette forme, enregistré à côté de la vidéo sous le nom <nom de la vidéo>.mots.json :
{ "mots": [ { "t0": 0.00, "t1": 0.32, "texte": "Personne" }, ... ] }
t0 et t1 sont le début et la fin de chaque mot, en secondes, avec 2 décimales.`;

function Transcrire({ projet, modifier }: Pick<P, "projet" | "modifier">) {
  const [msg, setMsg] = useState("");
  const importer = async (f?: File) => {
    if (!f) return;
    try {
      const mots = lireTranscription(JSON.parse(await f.text()));
      if (!mots.length) return setMsg("Ce fichier ne contient pas de mots minutés.");
      await fetch(`/api/transcription?fichier=${encodeURIComponent(projet.video.fichier)}`, { method: "PUT", body: JSON.stringify({ mots }) });
      modifier((p) => ({ ...p, mots }));
      retirerBafouillages(modifier, mots, true);
    } catch {
      setMsg("Impossible de lire ce fichier. Il doit être au format JSON.");
    }
  };
  const auto = async () => {
    setMsg("Transcription en cours…");
    const r = await fetch(`/api/transcription?fichier=${encodeURIComponent(projet.video.fichier)}`, { method: "POST" });
    const j = await r.json();
    if (!r.ok) return setMsg(j.erreur);
    modifier((p) => ({ ...p, mots: j.mots }));
    retirerBafouillages(modifier, j.mots, true);
    setMsg("");
  };
  return (
    <div className="grid h-full place-items-center p-8">
      <div className="max-w-[440px] text-center">
        <p className="text-[17px] font-semibold tracking-[-0.01em]">
          D&apos;abord, ton script.
        </p>
        <p className="mt-2 text-[13.5px] text-white/65">L&apos;éditeur a besoin de chaque mot et de son minutage pour les sous-titres, les coupes et les mots forts.</p>
        <div className="mt-5 flex flex-col gap-2">
          <Button onClick={auto} className="h-9">
            <Wand2 /> Transcrire automatiquement
          </Button>
          <Button variant="secondary" asChild className="h-9 cursor-pointer">
            <label>
              <Upload /> Importer la transcription de Claude
              <input type="file" accept=".json,application/json" className="hidden" onChange={(e) => importer(e.target.files?.[0])} />
            </label>
          </Button>
          <Button variant="ghost" onClick={() => (navigator.clipboard.writeText(MSG_TRANSCRIPTION), toast("Message copié : donne-le à Claude avec ta vidéo."))}>
            <Copy className="size-3.5" /> Copier le message à donner à Claude
          </Button>
        </div>
        {msg && <p className="mt-4 text-[13px] text-tete">{msg}</p>}
      </div>
    </div>
  );
}

function Animations({ projet, modifier, tOrig, allerOrigine, compact }: P) {
  const [cat, setCat] = useState<AnimCat | "Posées" | "Toutes">(projet.animations.length ? "Posées" : "Toutes");
  const [q, setQ] = useState("");
  const norm = (t: string) => t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
  const recherche = norm(q.trim());
  const liste = ANIMS.filter((a) => (cat === "Toutes" || cat === "Posées" || a.c === cat) && (!recherche || norm(`${a.n} ${a.d}`).includes(recherche)));
  const posees = cat === "Posées" && !recherche;
  const ajouter = (id: string) => {
    modifier((p) => ({ ...p, animations: [...p.animations, { id: uid(), anim: id, t0: tOrig, duree: 2.5 }] }));
    toast(`Animation « ${ANIMS.find((a) => a.id === id)?.n} » ajoutée à ${tc(tOrig)}`);
  };
  return (
    <>
      <div className="flex flex-col gap-2 border-b border-border px-2 pt-1 pb-2.5">
        <div className="relative">
          <Search className="pointer-events-none absolute top-1/2 left-2.5 size-3.5 -translate-y-1/2 text-white/35" />
          <Champ value={q} onChange={(e) => setQ(e.target.value)} placeholder="Rechercher une animation" className="pl-8" />
        </div>
        <Choix
          label="Catégorie"
          valeur={cat}
          onChange={setCat}
          items={[
            { k: "Posées", label: "Posées dans la vidéo", compte: projet.animations.length },
            { k: "Toutes", label: "Toutes les animations", compte: ANIMS.length },
            ...ANIM_CATS.map((c) => ({ k: c, label: c, compte: ANIMS.filter((a) => a.c === c).length })),
          ]}
        />
      </div>
      <div className="min-h-0 flex-1 overflow-auto px-2 py-2">
        {posees ? (
          projet.animations.length ? (
            <ul className="space-y-1">
              {[...projet.animations]
                .sort((a, b) => a.t0 - b.t0)
                .map((a) => {
                  const anim = ANIMS.find((x) => x.id === a.anim);
                  return (
                    <li key={a.id} className="group rounded-md p-2 transition hover:bg-white/[.04]">
                      <div className="flex items-center gap-2">
                        <Badge role="button" onClick={() => allerOrigine(a.t0)} className="cursor-pointer hover:ring-primary/50">
                          {tc(a.t0)}
                        </Badge>
                        <p className="min-w-0 flex-1 truncate text-[12.5px] font-medium">{anim?.n}</p>
                        <Button
                          variant="ghost"
                          size="icon-sm"
                          aria-label="Retirer"
                          onClick={() => modifier((p) => ({ ...p, animations: p.animations.filter((x) => x.id !== a.id) }))}
                          className="opacity-0 group-hover:opacity-100 focus-visible:opacity-100 [&_svg]:size-3.5"
                        >
                          <Trash2 />
                        </Button>
                      </div>
                      <Champ
                        className="mt-1.5 h-7 text-[12px]"
                        placeholder={anim?.v.replace(/\*/g, "")}
                        defaultValue={a.texte}
                        onBlur={(e) => modifier((p) => ({ ...p, animations: p.animations.map((x) => (x.id === a.id ? { ...x, texte: e.target.value || undefined } : x)) }))}
                      />
                    </li>
                  );
                })}
            </ul>
          ) : (
            <p className="px-4 pt-6 text-center text-[12.5px] text-white/50">Aucune animation pour l&apos;instant. Choisis une catégorie et ajoute-en une à la tête de lecture.</p>
          )
        ) : liste.length ? (
          <ul className={`grid gap-1.5 ${compact ? "" : "sm:grid-cols-2"}`}>
            {liste.map((a) => (
              <li key={a.id} className="group flex items-start gap-2 rounded-md p-2 ring-1 ring-inset ring-border transition hover:bg-white/[.04]">
                <div className="min-w-0 flex-1">
                  <p className="text-[12.5px] font-medium">{a.n}</p>
                  <p className="mt-0.5 text-[11.5px] leading-snug text-white/50">{a.d}</p>
                </div>
                <Button variant="secondary" size="icon-sm" aria-label={`Ajouter à ${tc(tOrig)}`} title={`Ajouter à ${tc(tOrig)}`} onClick={() => ajouter(a.id)} className="[&_svg]:size-3.5">
                  <Plus />
                </Button>
              </li>
            ))}
          </ul>
        ) : (
          <p className="pt-6 text-center text-[12.5px] text-white/50">Rien trouvé pour « {q} ».</p>
        )}
      </div>
    </>
  );
}

function SousTitres({ projet, modifier }: P) {
  const st = projet.sousTitres;
  return (
    <div className="min-h-0 flex-1 overflow-auto px-3 py-3">
      <label className="flex items-center gap-3 text-[14px] font-semibold">
        <input type="checkbox" checked={st.actifs} onChange={(e) => modifier((p) => ({ ...p, sousTitres: { ...p.sousTitres, actifs: e.target.checked } }))} className="size-4 accent-[var(--accent)]" />
        Afficher les sous-titres
      </label>
      <p className="mt-5 text-[11px] font-semibold tracking-[0.12em] text-white/50 uppercase">Style</p>
      <div className="mt-2 grid gap-2 sm:grid-cols-3">
        {SUBS.slice(0, 3).map((s, i) => (
          <Button
            key={s}
            variant={st.style === i ? "default" : "outline"}
            onClick={() => modifier((p) => ({ ...p, sousTitres: { ...p.sousTitres, style: i } }))}
            className="h-auto justify-start py-2.5 text-left whitespace-normal"
          >
            {s}
          </Button>
        ))}
      </div>
      <p className="mt-6 text-[11px] font-semibold tracking-[0.12em] text-white/50 uppercase">Couper les blancs</p>
      <div className="mt-2">
        <Outils
          items={[
            { k: "0", label: "Jamais" },
            { k: "1", label: "Au-delà de 1 s" },
            { k: "0.6", label: "Au-delà de 0,6 s" },
            { k: "0.35", label: "Tous (rapide)" },
          ]}
          valeur={String(projet.blancsMax)}
          onChange={(k) => modifier((p) => ({ ...p, blancsMax: Number(k) }))}
        />
      </div>
      <p className="mt-2 text-[12.5px] text-white/60">Les silences plus longs sont retirés du montage. Le script n&apos;est pas modifié.</p>
    </div>
  );
}

function Sons({ projet, modifier, tOrig, allerOrigine, compact }: P) {
  const ecoute = useRef<HTMLAudioElement | null>(null);
  const jouer = (id: string) => {
    ecoute.current?.pause();
    ecoute.current = new Audio(`${import.meta.env.BASE_URL}sons/${id}.mp3`);
    ecoute.current.play();
  };
  return (
    <div className="min-h-0 flex-1 overflow-auto px-3 py-3">
      <ul className={`grid gap-2 ${compact ? "" : "sm:grid-cols-2"}`}>
        {SONS.map((s) => (
          <li key={s.id} className="flex items-center gap-2.5 rounded-md p-2 ring-1 ring-inset ring-border transition hover:bg-white/[.04]">
            <Button variant="secondary" size="icon" aria-label={`Écouter ${s.n}`} onClick={() => jouer(s.id)} className="size-8">
              <Volume2 />
            </Button>
            <div className="min-w-0 flex-1">
              <p className="text-[12.5px] font-medium">{s.n}</p>
              <p className="truncate text-[11.5px] text-white/50">{s.d}</p>
            </div>
            <Button variant="secondary" size="icon-sm" aria-label={`Ajouter à ${tc(tOrig)}`} title={`Ajouter à ${tc(tOrig)}`} onClick={() => modifier((p) => ({ ...p, sons: [...p.sons, { id: uid(), son: s.id, t: tOrig }] }))} className="[&_svg]:size-3.5">
              <Plus />
            </Button>
          </li>
        ))}
      </ul>
      {projet.sons.length > 0 && (
        <ul className="mt-4 divide-y divide-border rounded-md ring-1 ring-inset ring-border">
          {[...projet.sons]
            .sort((a, b) => a.t - b.t)
            .map((s) => (
              <li key={s.id} className="flex items-center gap-3 px-3 py-2 text-[13px]">
                <Badge role="button" onClick={() => allerOrigine(s.t)} className="cursor-pointer">
                  {tc(s.t)}
                </Badge>
                <span className="flex-1">{SONS.find((x) => x.id === s.son)?.n}</span>
                <Button variant="ghost" size="icon-sm" aria-label="Retirer" onClick={() => modifier((p) => ({ ...p, sons: p.sons.filter((x) => x.id !== s.id) }))} className="[&_svg]:size-3.5">
                  <Trash2 />
                </Button>
              </li>
            ))}
        </ul>
      )}
    </div>
  );
}

function Publier({ projet }: P) {
  const msg = `Rends mon montage « ${projet.nom} » en MP4 avec mon studio Growcontent (projet ${projet.id}), en 1080 × 1920, et range la vidéo dans videos-montees.`;
  return (
    <div className="min-h-0 flex-1 overflow-auto px-4 py-4">
      <p className="text-[17px] font-semibold tracking-[-0.01em]">
        Ta vidéo, prête à poster.
      </p>
      <p className="mt-2 max-w-[520px] text-[13.5px] text-white/65">
        Ton montage est enregistré dans ton dossier. Le rendu MP4 se fait sur ton ordinateur, exactement comme dans l&apos;aperçu. Il arrive dans la prochaine version de l&apos;éditeur : en attendant, tu peux demander le rendu à Claude Code.
      </p>
      <pre className="mt-4 max-w-[560px] rounded-lg bg-white/[.05] p-3 font-sans text-[12.5px] whitespace-pre-wrap ring-1 ring-white/10">{msg}</pre>
      <Button onClick={() => (navigator.clipboard.writeText(msg), toast("Message copié."))} className="mt-3">
        <Copy /> Copier le message
      </Button>
    </div>
  );
}
