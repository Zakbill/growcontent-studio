import {J,now,normCle,signer,MAX_ORDINATEURS,VALIDITE_JOURS} from "../_lib.js";
// Activation et vérification quotidienne d'un studio installé. Appelé par le serveur local, pas par un navigateur.
// POST {cle, appareil, nom} → {ok, jeton, exp} ; le jeton est signé et vérifié hors ligne par le studio.
export async function onRequestPost({request,env}){
 let b={};try{b=await request.json()}catch(e){}
 const cle=normCle(b.cle),appareil=String(b.appareil||"").slice(0,64),nom=String(b.nom||"").replace(/[<>"]/g,"").slice(0,60);
 if(!/^GWC(-[A-Z0-9]{4}){3}$/.test(cle)||!/^[a-z0-9-]{8,64}$/i.test(appareil))return J({ok:false,error:"Cette clé ne ressemble pas à une clé GrowContent."},400);
 const l=await env.DB.prepare("SELECT l.email,l.revoquee,u.prenom FROM licences l LEFT JOIN users u ON u.email=l.email WHERE l.cle=?").bind(cle).first();
 if(!l)return J({ok:false,error:"Cette clé n'existe pas. Vérifie-la dans l'e-mail reçu après ton achat."},404);
 if(l.revoquee)return J({ok:false,revoquee:true,error:"Cette clé n'est plus active. Écris-moi sur Instagram @growithcarlita."},403);
 const deja=await env.DB.prepare("SELECT appareil FROM activations WHERE cle=? AND appareil=?").bind(cle,appareil).first();
 if(!deja){const n=await env.DB.prepare("SELECT COUNT(*) AS n FROM activations WHERE cle=?").bind(cle).first();
  if((n?.n||0)>=MAX_ORDINATEURS)return J({ok:false,limite:true,error:`Ta clé est déjà activée sur ${MAX_ORDINATEURS} ordinateurs. Libère-en un depuis ton compte en ligne (Mon studio).`},403)}
 await env.DB.prepare("INSERT INTO activations(cle,appareil,nom,premiere,derniere) VALUES(?,?,?,?,?) ON CONFLICT(cle,appareil) DO UPDATE SET derniere=excluded.derniere,nom=excluded.nom").bind(cle,appareil,nom,now(),now()).run();
 const exp=now()+VALIDITE_JOURS*86400;
 const jeton=await signer(env,{v:1,cle,appareil,email:l.email,prenom:l.prenom||"",exp});
 return J({ok:true,jeton,exp,prenom:l.prenom||""})}
