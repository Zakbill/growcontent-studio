// Frise multipiste, en temps de la vidéo d'origine : vidéo (vignettes), sous-titres, animations,
// passages retirés et sons. Clique pour te placer ; le zoom change l'échelle.
import { forwardRef, useEffect, useMemo, useRef, useState } from "react";
import { Captions, Eye, EyeOff, Film, Minus, Music, Plus, Scissors, Sparkles } from "lucide-react";
import { ANIMS, SONS } from "@growcontent/catalogue";
import { Copy, Trash2, Type as IcoType } from "lucide-react";
import { Slider } from "./ui/slider";
import { Button } from "./ui/button";
import { Contexte, ContexteContenu, ContexteDeclencheur, ContexteItem, ContexteLabel, ContexteSep } from "./ui/menu";
import { uid } from "./projet";
import { lignes, tc, type Projet, type Segment } from "./projet";

interface P {
  projet: Projet;
  segs: Segment[];
  src: string;
  tOrig: number;
  allerOrigine: (t: number) => void;
  modifier: (fn: (p: Projet) => Projet) => void;
}

const LABEL = 132;

export function Frise({ projet, segs, src, tOrig, allerOrigine, modifier }: P) {
  const [zoom, setZoom] = useState(1);
  const [largeur, setLargeur] = useState(1000);
  const [vignettes, setVignettes] = useState<string[]>([]);
  const zone = useRef<HTMLDivElement>(null);
  const duree = projet.video.duree || 1;
  const pps = Math.max(8, ((largeur - LABEL - 24) / duree) * zoom); // pixels par seconde
  const w = duree * pps;
  const x = (t: number) => t * pps;

  useEffect(() => {
    const el = zone.current;
    if (!el) return;
    const ro = new ResizeObserver(() => setLargeur(el.clientWidth));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Vignettes tirées de la vidéo, une toutes les ~0,7 s (au plus 80).
  useEffect(() => {
    let stop = false;
    const v = document.createElement("video");
    v.src = src;
    v.muted = true;
    v.preload = "auto";
    v.addEventListener("loadedmetadata", async () => {
      const n = Math.min(80, Math.max(8, Math.round(v.duration / 0.7)));
      const c = document.createElement("canvas");
      c.width = 54;
      c.height = 96;
      const g = c.getContext("2d");
      const out: string[] = [];
      for (let i = 0; i < n && !stop; i++) {
        await new Promise<void>((ok) => {
          v.onseeked = () => ok();
          v.currentTime = (v.duration * (i + 0.5)) / n;
        });
        const r = Math.max(c.width / v.videoWidth, c.height / v.videoHeight);
        g?.drawImage(v, (c.width - v.videoWidth * r) / 2, (c.height - v.videoHeight * r) / 2, v.videoWidth * r, v.videoHeight * r);
        out.push(c.toDataURL("image/jpeg", 0.55));
        if (i % 8 === 7 || i === n - 1) setVignettes([...out]);
      }
    });
    return () => {
      stop = true;
      v.removeAttribute("src");
    };
  }, [src]);

  const retires = useMemo(() => {
    const out: [number, number][] = [];
    let pos = 0;
    for (const s of segs) {
      if (s.o0 > pos + 0.02) out.push([pos, s.o0]);
      pos = s.o1;
    }
    if (duree > pos + 0.02) out.push([pos, duree]);
    return out;
  }, [segs, duree]);
  const lgn = lignes(projet);
  const pas = pps > 60 ? 1 : pps > 25 ? 2 : pps > 12 ? 5 : 10;

  const placer = (e: React.MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    allerOrigine(Math.max(0, Math.min(duree, (e.clientX - r.left) / pps)));
  };

  return (
    <div className="shrink-0 text-white">
      <div ref={zone} className="overflow-x-auto pb-1">
        <div className="relative" style={{ width: LABEL + w + 12 }}>
          {/* Règle */}
          <div className="s1 trait sticky top-0 h-6 border-b" style={{ marginLeft: LABEL }} onClick={placer}>
            {Array.from({ length: Math.floor(duree / pas) + 1 }, (_, i) => i * pas).map((t) => (
              <span key={t} className="tnum absolute top-1 border-l border-white/20 pl-1 text-[10px] text-white/45" style={{ left: x(t) }}>
                {tcCourt(t)}
              </span>
            ))}
          </div>
          <Piste nom="Vidéo" icone={<Film />} haut={46}>
            <div className="relative h-[46px] cursor-pointer overflow-hidden rounded-[4px] bg-black ring-1 ring-white/10" style={{ width: w }} onClick={placer}>
              <div className="flex h-full">
                {vignettes.map((u, i) => (
                  <img key={i} src={u} alt="" className="h-full min-w-0 flex-1 object-cover" />
                ))}
              </div>
              {retires.map(([a, b], i) => (
                <span key={i} className="hachures absolute inset-y-0" style={{ left: x(a), width: Math.max(2, x(b - a)) }} />
              ))}
            </div>
          </Piste>
          <Piste nom="Sous-titres" icone={<Captions />} action={<Oeil on={projet.sousTitres.actifs} onClick={() => modifier((p) => ({ ...p, sousTitres: { ...p.sousTitres, actifs: !p.sousTitres.actifs } }))} />}>
            {lgn.map((l) => {
              const mots = projet.mots.slice(l.debut, l.fin + 1);
              if (mots.every((m) => m.coupe)) return null;
              const toutCoupe = (v: boolean) => modifier((p) => ({ ...p, mots: p.mots.map((m, i) => (i >= l.debut && i <= l.fin ? { ...m, coupe: v } : m)) }));
              return (
                <Contexte key={l.debut}>
                  <ContexteDeclencheur asChild>
                    <Puce gauche={x(l.t0)} largeur={x(l.t1 - l.t0)} onClick={() => allerOrigine(l.t0)} titre={mots.map((m) => m.texte).join(" ")}>
                      {mots.map((m) => m.texte).join(" ")}
                    </Puce>
                  </ContexteDeclencheur>
                  <ContexteContenu className="max-w-[280px]">
                    <ContexteLabel>« {mots.map((m) => m.texte).join(" ")} »</ContexteLabel>
                    <ContexteItem onSelect={() => allerOrigine(l.t0)}>
                      <IcoType /> Aller à cette phrase
                    </ContexteItem>
                    <ContexteSep />
                    <ContexteItem destructif onSelect={() => toutCoupe(true)}>
                      <Scissors /> Couper toute la phrase
                    </ContexteItem>
                  </ContexteContenu>
                </Contexte>
              );
            })}
          </Piste>
          <Piste nom="Animations" icone={<Sparkles />}>
            {projet.animations.map((a) => {
              const n = ANIMS.find((z) => z.id === a.anim)?.n;
              return (
                <Contexte key={a.id}>
                  <ContexteDeclencheur asChild>
                    <Puce gauche={x(a.t0)} largeur={x(a.duree)} onClick={() => allerOrigine(a.t0)} ton="rose" titre={n}>
                      {n}
                    </Puce>
                  </ContexteDeclencheur>
                  <ContexteContenu>
                    <ContexteLabel>{n} · {tc(a.t0)}</ContexteLabel>
                    <ContexteItem onSelect={() => modifier((p) => ({ ...p, animations: [...p.animations, { ...a, id: uid(), t0: a.t0 + a.duree }] }))}>
                      <Copy /> Dupliquer à la suite
                    </ContexteItem>
                    <ContexteItem onSelect={() => modifier((p) => ({ ...p, animations: p.animations.map((z) => (z.id === a.id ? { ...z, duree: z.duree + 1 } : z)) }))}>
                      <Plus /> Allonger d'une seconde
                    </ContexteItem>
                    <ContexteItem disabled={a.duree <= 1} onSelect={() => modifier((p) => ({ ...p, animations: p.animations.map((z) => (z.id === a.id ? { ...z, duree: Math.max(1, z.duree - 1) } : z)) }))}>
                      <Minus /> Raccourcir d'une seconde
                    </ContexteItem>
                    <ContexteSep />
                    <ContexteItem destructif onSelect={() => modifier((p) => ({ ...p, animations: p.animations.filter((z) => z.id !== a.id) }))}>
                      <Trash2 /> Supprimer
                    </ContexteItem>
                  </ContexteContenu>
                </Contexte>
              );
            })}
          </Piste>
          <Piste nom="Coupes" icone={<Scissors />}>
            {retires.map(([a, b], i) => (
              <span key={i} className="hachures absolute top-1 h-5 rounded-[3px] ring-1 ring-rose/50" style={{ left: x(a), width: Math.max(2, x(b - a)) }} title={`${tc(a)} → ${tc(b)}`} />
            ))}
          </Piste>
          <Piste nom="Sons" icone={<Music />}>
            {projet.sons.map((s) => {
              const son = SONS.find((z) => z.id === s.son);
              return (
                <Contexte key={s.id}>
                  <ContexteDeclencheur asChild>
                    <Puce gauche={x(s.t)} largeur={Math.max(x(son?.duree ?? 0.3), 34)} onClick={() => allerOrigine(s.t)} ton="clair" titre={son?.n}>
                      {son?.n}
                    </Puce>
                  </ContexteDeclencheur>
                  <ContexteContenu>
                    <ContexteLabel>{son?.n} · {tc(s.t)}</ContexteLabel>
                    <ContexteItem onSelect={() => new Audio(`${import.meta.env.BASE_URL}sons/${s.son}.mp3`).play()}>
                      <Music /> Écouter
                    </ContexteItem>
                    <ContexteSep />
                    <ContexteItem destructif onSelect={() => modifier((p) => ({ ...p, sons: p.sons.filter((z) => z.id !== s.id) }))}>
                      <Trash2 /> Supprimer
                    </ContexteItem>
                  </ContexteContenu>
                </Contexte>
              );
            })}
          </Piste>
          {/* Tête de lecture */}
          <div className="pointer-events-none absolute top-0 bottom-0 w-px bg-tete" style={{ left: LABEL + x(tOrig) }}>
            <span className="tnum absolute top-0 left-1/2 -translate-x-1/2 rounded-[3px] bg-tete px-1 text-[10px] font-semibold text-white">{tc(tOrig)}</span>
          </div>
        </div>
      </div>
      <div className="trait flex items-center justify-end gap-2 border-t px-3 py-1 text-[11.5px] text-white/45">
        Zoom
        <Button variant="ghost" size="icon-sm" aria-label="Dézoomer" onClick={() => setZoom((z) => Math.max(1, z / 1.5))} className="size-5 [&_svg]:size-3">
          <Minus />
        </Button>
        <Slider min={1} max={8} step={0.1} value={[zoom]} onValueChange={(v) => setZoom(v[0])} className="w-28" aria-label="Zoom" />
        <Button variant="ghost" size="icon-sm" aria-label="Zoomer" onClick={() => setZoom((z) => Math.min(8, z * 1.5))} className="size-5 [&_svg]:size-3">
          <Plus />
        </Button>
      </div>
    </div>
  );
}

function Piste({ nom, icone, action, children, haut = 24 }: { nom: string; icone: React.ReactNode; action?: React.ReactNode; children: React.ReactNode; haut?: number }) {
  return (
    <div className="trait flex items-center border-b" style={{ height: haut + 8 }}>
      <span className="s1 trait sticky left-0 z-10 flex h-full shrink-0 items-center gap-2 border-r px-3 text-[11.5px] text-white/65 [&_svg]:size-3.5 [&_svg]:text-white/45" style={{ width: LABEL }}>
        {icone}
        <span className="flex-1 truncate whitespace-nowrap">{nom}</span>
        {action}
      </span>
      <div className="relative ml-0 flex-1" style={{ height: haut }}>{children}</div>
    </div>
  );
}

function Oeil({ on, onClick }: { on: boolean; onClick: () => void }) {
  return (
    <button aria-label={on ? "Masquer" : "Afficher"} title={on ? "Masquer" : "Afficher"} onClick={onClick} className="rounded p-0.5 hover:bg-white/10">
      {on ? <Eye /> : <EyeOff />}
    </button>
  );
}

const TONS = {
  encre: "bg-[#4a3a8c] text-[#fff] ring-[#6f5fc0]",
  rose: "bg-[#a8424f] text-[#fff] ring-[#d0707c]",
  clair: "bg-[#2c6e68] text-[#fff] ring-[#4b9d95]",
};

const Puce = forwardRef<HTMLButtonElement, { gauche: number; largeur: number; children: React.ReactNode; onClick: () => void; titre?: string; ton?: keyof typeof TONS } & Omit<React.ComponentProps<"button">, "onClick">>(
  function Puce({ gauche, largeur, children, onClick, titre, ton = "encre", ...rest }, ref) {
    return (
      <button
        ref={ref}
        {...rest}
        title={titre}
        onClick={(e) => (e.stopPropagation(), onClick())}
        className={`absolute top-0.5 h-5 truncate rounded-[3px] px-1.5 text-left text-[10.5px] leading-5 font-medium ring-1 ring-inset data-[state=open]:ring-2 data-[state=open]:ring-white ${TONS[ton]}`}
        style={{ left: gauche, width: Math.max(10, largeur - 2) }}
      >
        {children}
      </button>
    );
  },
);

/** 65 → « 1:05 » */
function tcCourt(t: number) {
  return `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, "0")}`;
}
