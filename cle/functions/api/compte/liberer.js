import {J,sessionUser,cleDe} from "../../_lib.js";
// Libère un ordinateur (ou tous si appareil est absent) pour activer la clé ailleurs.
export async function onRequestPost({request,env}){const u=await sessionUser(request,env);if(!u)return J({ok:false},401);
 let b={};try{b=await request.json()}catch(e){}
 const {cle}=await cleDe(env,u.email);
 if(b.appareil)await env.DB.prepare("DELETE FROM activations WHERE cle=? AND appareil=?").bind(cle,String(b.appareil)).run();
 else await env.DB.prepare("DELETE FROM activations WHERE cle=?").bind(cle).run();
 return J({ok:true})}
