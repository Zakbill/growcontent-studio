import {J,sessionUser,hasApp,cleDe,MAX_ORDINATEURS} from "../../_lib.js";
// Page « Mon studio » : clé de licence, ordinateurs activés, lien de téléchargement.
export async function onRequestGet({request,env}){const u=await sessionUser(request,env);if(!u)return J({ok:false},401);
 if(!hasApp(u,"studio"))return J({ok:true,prenom:u.prenom||"",email:u.email,cle:null,ordinateurs:[],max:MAX_ORDINATEURS,telechargement:null});
 const {cle}=await cleDe(env,u.email);
 const {results}=await env.DB.prepare("SELECT appareil,nom,premiere,derniere FROM activations WHERE cle=? ORDER BY premiere").bind(cle).all();
 return J({ok:true,prenom:u.prenom||"",email:u.email,cle,ordinateurs:results,max:MAX_ORDINATEURS,telechargement:env.DOWNLOAD_URL||null,version:env.STUDIO_VERSION||null})}
