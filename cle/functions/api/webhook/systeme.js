import {J,now,normEmail,validEmail,safeEq,cleanName,normProducts,mergeProducts,cleDe,envoyerCle} from "../../_lib.js";
// Systeme.io : cherche e-mail et prénom où qu'ils soient dans le message reçu
function find(o,keys,d=0){if(!o||typeof o!=="object"||d>6)return null;for(const k of Object.keys(o)){const v=o[k];
 if(keys.includes(k.toLowerCase())&&typeof v==="string"&&v.trim())return v;}
 for(const k of Object.keys(o)){const r=find(o[k],keys,d+1);if(r)return r}
 if(Array.isArray(o.fields))for(const f of o.fields){if(f&&keys.includes(String(f.slug||f.field||"").toLowerCase())&&f.value)return f.value}return null}
export async function onRequestPost({request,env}){
 const q=new URL(request.url).searchParams,k=q.get("k"),prod=normProducts(q.get("p"));if(!env.WEBHOOK_KEY||!safeEq(k,env.WEBHOOK_KEY))return J({ok:false},401);
 let b={};const raw=await request.text();try{b=JSON.parse(raw)}catch(e){b=Object.fromEntries(new URLSearchParams(raw))}
 const email=normEmail(find(b,["email","email_address"]));const prenom=cleanName(find(b,["first_name","firstname","prenom","prénom"]));
 if(!validEmail(email)){console.log("webhook sans email",raw.slice(0,500));return J({ok:false,error:"no email"},400)}
 const old=await env.DB.prepare("SELECT products FROM users WHERE email=?").bind(email).first();
 await env.DB.prepare("INSERT INTO users(email,prenom,created,source,products) VALUES(?,?,?,?,?) ON CONFLICT(email) DO UPDATE SET prenom=COALESCE(NULLIF(excluded.prenom,''),users.prenom),products=excluded.products").bind(email,prenom,now(),"systeme",old?mergeProducts(old.products,prod):prod).run();
 // Studio installé : une clé de licence par acheteuse, envoyée par e-mail à sa création
 if(prod.split(",").includes("studio")){const {cle,nouvelle}=await cleDe(env,email);if(nouvelle)await envoyerCle(env,email,prenom,cle)}
 return J({ok:true})}
