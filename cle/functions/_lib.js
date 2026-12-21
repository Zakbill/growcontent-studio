export const J=(d,s=200,h={})=>new Response(JSON.stringify(d),{status:s,headers:{"content-type":"application/json; charset=utf-8","cache-control":"no-store",...h}});
export const now=()=>Math.floor(Date.now()/1000);
export const normEmail=e=>String(e||"").trim().toLowerCase();
export const validEmail=e=>/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e)&&e.length<200;
export async function sha(t){const b=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(t));return [...new Uint8Array(b)].map(x=>x.toString(16).padStart(2,"0")).join("")}
export function rnd(n=32){const a=new Uint8Array(n);crypto.getRandomValues(a);return [...a].map(x=>x.toString(16).padStart(2,"0")).join("")}
export function code6(){const a=new Uint32Array(1);crypto.getRandomValues(a);return String(a[0]%1000000).padStart(6,"0")}
export function cookie(req,name){const m=(req.headers.get("Cookie")||"").match(new RegExp("(?:^|;\\s*)"+name+"=([^;]+)"));return m?m[1]:null}
export async function sessionUser(req,env){const t=cookie(req,"gwc_s");if(!t||!env.DB)return null;
 const r=await env.DB.prepare("SELECT u.email,u.prenom,u.state,u.products FROM sessions s JOIN users u ON u.email=s.email WHERE s.token=? AND s.expires>?").bind(await sha(t),now()).first();return r||null}
export const safeEq=(a,b)=>{a=String(a||"");b=String(b||"");if(!a||a.length!==b.length)return false;let r=0;for(let i=0;i<a.length;i++)r|=a.charCodeAt(i)^b.charCodeAt(i);return r===0};
export const hasApp=(u,app)=>String((u&&u.products)||"studio").split(",").includes(app);
export const normProducts=p=>{p=String(p||"").toLowerCase();const a=[];if(/studio|both|pack|deux/.test(p))a.push("studio");if(/planner|both|pack|deux/.test(p))a.push("planner");return a.length?a.join(","):"studio,planner"};
export const mergeProducts=(a,b)=>[...new Set([...String(a||"").split(","),...String(b||"").split(",")].filter(Boolean))].join(",");
export const COOKIE_DOMAIN=req=>new URL(req.url).hostname.endsWith("growithcarlita.fr")?"; Domain=growithcarlita.fr":"";
export const cleanName=p=>String(p||"").replace(/[<>"]/g,"").trim().slice(0,40);

// ---------- Licences du studio installé ----------
export const MAX_ORDINATEURS=2;
export const VALIDITE_JOURS=30; // durée pendant laquelle le studio marche sans Internet
const ALPHA="ABCDEFGHJKLMNPQRSTUVWXYZ23456789"; // sans 0/O ni 1/I
export function nouvelleCle(){const a=new Uint8Array(12);crypto.getRandomValues(a);const c=[...a].map(x=>ALPHA[x%ALPHA.length]).join("");return `GWC-${c.slice(0,4)}-${c.slice(4,8)}-${c.slice(8)}`}
export const normCle=c=>String(c||"").trim().toUpperCase();
/** Clé de l'acheteuse ; créée si elle n'en a pas. Renvoie {cle, nouvelle}. */
export async function cleDe(env,email){
 const r=await env.DB.prepare("SELECT cle FROM licences WHERE email=? AND revoquee=0 ORDER BY cree DESC LIMIT 1").bind(email).first();
 if(r)return {cle:r.cle,nouvelle:false};
 const cle=nouvelleCle();await env.DB.prepare("INSERT INTO licences(cle,email,cree,revoquee) VALUES(?,?,?,0)").bind(cle,email,now()).run();return {cle,nouvelle:true}}
const b64u=buf=>btoa(String.fromCharCode(...new Uint8Array(buf))).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"");
const deB64=s=>Uint8Array.from(atob(s.replace(/\s+/g,"")),c=>c.charCodeAt(0));
/** Autorisation signée (Ed25519) que le studio installé vérifie avec la clé publique embarquée. */
export async function signer(env,data){
 if(!env.LICENCE_PRIVATE_KEY)throw new Error("LICENCE_PRIVATE_KEY manquante");
 const k=await crypto.subtle.importKey("pkcs8",deB64(env.LICENCE_PRIVATE_KEY),{name:"Ed25519"},false,["sign"]);
 const corps=b64u(new TextEncoder().encode(JSON.stringify(data)));
 const sig=await crypto.subtle.sign({name:"Ed25519"},k,new TextEncoder().encode(corps));return corps+"."+b64u(sig)}
export async function envoyerCle(env,email,prenom,cle){
 const lien=(env.SITE_URL||"https://studio.growithcarlita.fr")+"/connexion";
 if(env.DEV_LOG)console.log("[dev] clé",email,cle);
 if(!env.RESEND_KEY||env.DEV_LOG)return;
 const hi=prenom?`Hello ${prenom},`:"Hello,";
 const text=`${hi}\n\nMerci pour ton achat ! Voici ta clé pour activer ton GrowContent Studio :\n\n${cle}\n\nTélécharge ton studio depuis ton compte : ${lien}\nAu premier lancement, colle cette clé. Elle marche sur ${MAX_ORDINATEURS} ordinateurs.\n\nCarla, GroWithCarlita`;
 const html=`<div style="font-family:Arial,sans-serif;color:#2D120D;max-width:460px;margin:auto;padding:24px"><p>${hi}</p><p>Merci pour ton achat ! Voici ta clé pour activer ton <b>GrowContent Studio</b> :</p><p style="font-size:22px;letter-spacing:3px;font-weight:700;color:#6B0B0C;margin:18px 0;font-family:monospace">${cle}</p><p><a href="${lien}" style="display:inline-block;background:#1C0A0B;color:#fff;padding:12px 18px;border-radius:8px;text-decoration:none">Télécharger mon studio</a></p><p style="color:#7a6a66">Au premier lancement, colle cette clé. Elle marche sur ${MAX_ORDINATEURS} ordinateurs.</p><p>Carla, GroWithCarlita 🍒</p></div>`;
 await fetch("https://api.resend.com/emails",{method:"POST",headers:{Authorization:"Bearer "+env.RESEND_KEY,"content-type":"application/json"},
  body:JSON.stringify({from:env.MAIL_FROM||"GrowContent Studio <studio@growithcarlita.fr>",to:[email],subject:"Ta clé GrowContent Studio",text,html})})}
