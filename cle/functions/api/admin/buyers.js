import {J,now,normEmail,validEmail,safeEq,cleanName,normProducts,cleDe} from "../../_lib.js";
const ok=(r,env)=>env.ADMIN_KEY&&safeEq(r.headers.get("x-admin-key"),env.ADMIN_KEY);
export async function onRequestGet({request,env}){if(!ok(request,env))return J({ok:false},401);
 const {results}=await env.DB.prepare("SELECT u.email,u.prenom,u.created,u.source,u.products,(SELECT cle FROM licences l WHERE l.email=u.email AND l.revoquee=0 ORDER BY cree DESC LIMIT 1) AS cle,(SELECT COUNT(*) FROM activations a JOIN licences l ON l.cle=a.cle WHERE l.email=u.email AND l.revoquee=0) AS ordinateurs FROM users u ORDER BY u.created DESC LIMIT 500").all();return J({ok:true,buyers:results})}
export async function onRequestPost({request,env}){if(!ok(request,env))return J({ok:false},401);
 let b={};try{b=await request.json()}catch(e){}const email=normEmail(b.email);if(!validEmail(email))return J({ok:false,error:"E-mail invalide"},400);
 await env.DB.prepare("INSERT INTO users(email,prenom,created,source,products) VALUES(?,?,?,?,?) ON CONFLICT(email) DO UPDATE SET prenom=excluded.prenom,products=excluded.products").bind(email,cleanName(b.prenom),now(),"admin",normProducts(b.p)).run();
 if(normProducts(b.p).split(",").includes("studio"))await cleDe(env,email);return J({ok:true})}
export async function onRequestDelete({request,env}){if(!ok(request,env))return J({ok:false},401);
 let b={};try{b=await request.json()}catch(e){}const email=normEmail(b.email);
 await env.DB.prepare("DELETE FROM sessions WHERE email=?").bind(email).run();await env.DB.prepare("DELETE FROM users WHERE email=?").bind(email).run();return J({ok:true})}
