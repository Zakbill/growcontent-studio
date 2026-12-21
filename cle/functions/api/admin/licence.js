import {J,now,normEmail,safeEq,cleDe,nouvelleCle,envoyerCle} from "../../_lib.js";
// Admin des clés : POST {email, action} avec action = renvoyer | revoquer | nouvelle (révoque l'ancienne et en crée une autre).
const ok=(r,env)=>env.ADMIN_KEY&&safeEq(r.headers.get("x-admin-key"),env.ADMIN_KEY);
export async function onRequestPost({request,env}){if(!ok(request,env))return J({ok:false},401);
 let b={};try{b=await request.json()}catch(e){}const email=normEmail(b.email);
 const u=await env.DB.prepare("SELECT prenom FROM users WHERE email=?").bind(email).first();if(!u)return J({ok:false,error:"Acheteuse introuvable"},404);
 if(b.action==="revoquer"){await env.DB.prepare("UPDATE licences SET revoquee=1 WHERE email=?").bind(email).run();return J({ok:true})}
 if(b.action==="nouvelle"){await env.DB.prepare("UPDATE licences SET revoquee=1 WHERE email=?").bind(email).run();const cle=nouvelleCle();
  await env.DB.prepare("INSERT INTO licences(cle,email,cree,revoquee) VALUES(?,?,?,0)").bind(cle,email,now()).run();await envoyerCle(env,email,u.prenom,cle);return J({ok:true,cle})}
 if(b.action==="renvoyer"){const {cle}=await cleDe(env,email);await envoyerCle(env,email,u.prenom,cle);return J({ok:true,cle})}
 return J({ok:false,error:"action inconnue"},400)}
