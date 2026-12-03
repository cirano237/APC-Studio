
(()=>{'use strict';

const $=id=>document.getElementById(id);

try{
 if(!sessionStorage.getItem('apc_firebase_session_tab')){
  localStorage.clear();
  sessionStorage.setItem('apc_firebase_session_tab','1');
 }
}catch(e){}

let current=null,db=null,auth=null,ready=false;

const config=window.APC_FIREBASE_CONFIG||{};
const adminEmail=String(window.APC_ADMIN_EMAIL||'').trim().toLowerCase();

const validConfig=
 !!config.apiKey&&
 !config.apiKey.startsWith('REMPLACER_')&&
 !!config.projectId&&
 !config.projectId.startsWith('REMPLACER_')&&
 !!config.appId&&
 !config.appId.startsWith('REMPLACER_');

const css=document.createElement('style');
css.textContent=`#apc-auth-shade{position:fixed;inset:0;z-index:100000;background:#07142bef;display:flex;align-items:center;justify-content:center;padding:16px;font-family:system-ui}#apc-auth-card{background:white;color:#172033;width:min(430px,100%);padding:24px;border-radius:20px;box-shadow:0 20px 70px #0005}#apc-auth-card input{width:100%;padding:12px;border:1px solid #cbd5e1;border-radius:9px;margin:5px 0 13px}#apc-auth-card button{padding:11px 14px;border-radius:9px;background:#1d4ed8;color:white;font-weight:700;margin:3px}#apc-auth-msg{font-size:13px;color:#b91c1c;min-height:20px}#apc-logout{position:fixed;right:12px;top:12px;z-index:99990;background:#172554;color:white;border:0;border-radius:20px;padding:9px 13px;font-weight:700;font-size:12px}#apc-admin-users{position:fixed;right:12px;top:58px;z-index:99990;background:#047857;color:white;border:0;border-radius:20px;padding:9px 13px;font-weight:700;font-size:12px}#apc-admin-panel{position:fixed;inset:0;z-index:99999;background:#0009;display:none;align-items:center;justify-content:center;padding:16px}#apc-admin-panel>div{background:white;border-radius:16px;padding:20px;width:min(560px,100%);max-height:85vh;overflow:auto;color:#172033}`;
document.head.append(css);

const shade=document.createElement('div');
shade.id='apc-auth-shade';
shade.innerHTML=`<div id="apc-auth-card"><div style="font-size:25px;font-weight:900;color:#172554">APC-Studio</div><p style="font-size:13px;color:#64748b;margin:4px 0 18px">Espace pédagogique — connexion requise</p><label style="font-size:12px;font-weight:700">Adresse e-mail</label><input id="apc-email" type="email" autocomplete="username" placeholder="enseignant@exemple.cm"><label style="font-size:12px;font-weight:700">Mot de passe</label><input id="apc-pass" type="password" autocomplete="current-password" placeholder="10 caractères minimum"><div><button id="apc-login">Se connecter</button><button id="apc-register" style="background:#047857">Créer un compte</button></div><p id="apc-auth-msg" role="status"></p><p style="font-size:11px;color:#64748b">Les travaux sont temporaires et restent sur cet appareil pendant la session. Télécharge tes documents avant de te déconnecter.</p></div>`;
document.body.append(shade);

const logout=document.createElement('button');
logout.id='apc-logout';
logout.textContent='Déconnexion';
logout.hidden=true;
document.body.append(logout);

const adminBtn=document.createElement('button');
adminBtn.id='apc-admin-users';
adminBtn.textContent='Administration';
adminBtn.hidden=true;
document.body.append(adminBtn);

const panel=document.createElement('div');
panel.id='apc-admin-panel';
panel.innerHTML='<div><div style="display:flex;justify-content:space-between;align-items:center"><b>Gestion des comptes</b><button id="apc-admin-close">Fermer</button></div><p style="font-size:12px;color:#64748b">Attribue ou retire le rôle administrateur. Seuls les administrateurs peuvent modifier les modules officiels.</p><div id="apc-admin-list">Chargement…</div></div>';
document.body.append(panel);

function message(s){
 $('apc-auth-msg').textContent=s;
}

function resetWork(){
 try{
  localStorage.clear();
  sessionStorage.clear();
 }catch(e){}
}

function applyRole(){
 const isAdmin=current?.role==='admin';

 document.querySelectorAll('[onclick*="openImportModal"], [onclick*="saveManualModule"], [onclick*="saveEditModule"], [onclick*="deleteCurrentModuleIfCustom"], [onclick*="openEditModule"], [onclick*="deleteModule"], [onclick*="apcCreateSelected"]').forEach(e=>{
  if(!isAdmin)e.style.display='none';
 });

 document.querySelectorAll('button').forEach(b=>{
  if(!isAdmin&&/Ajouter un module/.test(b.textContent))b.style.display='none';
 });

 adminBtn.hidden=!isAdmin;
}

function friendly(e){
 const c=e?.code||'';

 return ({
  'auth/email-already-in-use':'Cette adresse e-mail possède déjà un compte.',
  'auth/invalid-email':'Adresse e-mail invalide.',
  'auth/weak-password':'Le mot de passe doit contenir au moins 6 caractères.',
  'auth/invalid-credential':'Adresse e-mail ou mot de passe incorrect.',
  'auth/too-many-requests':'Trop de tentatives. Réessaie plus tard.',
  'permission-denied':'Accès refusé par les règles de sécurité Firebase. Vérifie leur configuration.'
 })[c]||e.message||'Une erreur est survenue.';
}

async function profileFor(user){
 const ref=db.collection('users').doc(user.uid);
 let snap=await ref.get();

 if(!snap.exists){
  if(!user.emailVerified){
   throw Error('Vérifie ton adresse e-mail à partir du message envoyé avant de te connecter.');
  }

  const role=(user.email||'').toLowerCase()===adminEmail?'admin':'teacher';

  await ref.set({
   email:user.email,
   role,
   createdAt:firebase.firestore.FieldValue.serverTimestamp()
  });

  snap=await ref.get();
 }

 const p=snap.data();

 if(!p||!['admin','teacher'].includes(p.role)){
  throw Error('Profil utilisateur invalide.');
 }

 return {
  uid:user.uid,
  email:user.email,
  role:p.role
 };
}

async function enter(user){
 current=await profileFor(user);
 ready=true;
 shade.style.display='none';
 logout.hidden=false;
 applyRole();
 await loadOfficialModules();
}

async function loadOfficialModules(){
 const ref=db.collection('official').doc('reference');
 const snap=await ref.get();

 if(snap.exists&&Array.isArray(snap.data().modules)){
  const a=typeof appState!=='undefined'?appState:null;

  if(a){
   a.modules=snap.data().modules;
   a.activeModuleId=a.modules[0]?.id||'';

   if(typeof renderAll==='function')renderAll();
  }

 }else if(current?.role==='admin'&&(typeof appState!=='undefined'?appState:null)?.modules?.length){

  await ref.set({
   modules:appState.modules,
   updatedAt:firebase.firestore.FieldValue.serverTimestamp(),
   updatedBy:current.uid
  });
 }
}

async function submit(which){
 try{
  const email=$('apc-email').value.trim();
  const password=$('apc-pass').value;

  if(!email||!password){
   throw Error('Renseigne ton adresse e-mail et ton mot de passe.');
  }

  if(which==='register'){
   if(password.length<10){
    throw Error('Le mot de passe doit contenir au moins 10 caractères.');
   }

   const cred=await auth.createUserWithEmailAndPassword(email,password);

   await cred.user.sendEmailVerification();
   await auth.signOut();

   message('Compte créé. Consulte ta boîte e-mail et confirme ton adresse, puis connecte-toi.');
   return;
  }

  const cred=await auth.signInWithEmailAndPassword(email,password);

  if(!cred.user.emailVerified){
   await auth.signOut();
   throw Error('Ton adresse e-mail n’est pas encore vérifiée. Ouvre le message de confirmation envoyé par Firebase.');
  }

  await enter(cred.user);

 }catch(e){
  message(friendly(e));
 }
}

$('apc-login').onclick=()=>submit('login');
$('apc-register').onclick=()=>submit('register');

$('apc-pass').addEventListener('keydown',e=>{
 if(e.key==='Enter')submit('login');
});

logout.onclick=async()=>{
 try{
  await auth.signOut();
 }finally{
  current=null;
  ready=false;
  resetWork();
  location.reload();
 }
};

adminBtn.onclick=async()=>{
 panel.style.display='flex';
 const host=$('apc-admin-list');

 try{
  const snap=await db.collection('users').orderBy('email').get();

  host.innerHTML=snap.docs.map(d=>{
   const u=d.data();

   return `<div style="display:flex;justify-content:space-between;gap:12px;align-items:center;border-bottom:1px solid #e2e8f0;padding:10px 0"><span style="font-size:13px;overflow-wrap:anywhere">${String(u.email||'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}<br><small style="color:#64748b">${u.role==='admin'?'Administrateur':'Enseignant'}</small></span><button data-id="${d.id}" data-role="${u.role==='admin'?'teacher':'admin'}" style="background:${u.role==='admin'?'#64748b':'#047857'};color:white;padding:7px 10px;border-radius:8px">${u.role==='admin'?'Rétrograder':'Promouvoir'}</button></div>`;
  }).join('');

  host.querySelectorAll('button[data-id]').forEach(b=>{
   b.onclick=async()=>{
    try{
     if(b.dataset.id===current.uid&&b.dataset.role!=='admin'){
      throw Error('Tu ne peux pas retirer ton propre rôle administrateur.');
     }

     await db.collection('users').doc(b.dataset.id).update({
      role:b.dataset.role
     });

     adminBtn.click();

    }catch(e){
     alert(friendly(e));
    }
   };
  });

 }catch(e){
  host.textContent=friendly(e);
 }
};

$('apc-admin-close').onclick=()=>{
 panel.style.display='none';
};

const originalSave=window.saveStateToStorage;

if(typeof originalSave==='function'){
 window.saveStateToStorage=function(...args){
  const result=originalSave.apply(this,args);

  if(current?.role==='admin'&&(typeof appState!=='undefined'?appState:null)?.modules){
   db.collection('official').doc('reference').set({
    modules:appState.modules,
    updatedAt:firebase.firestore.FieldValue.serverTimestamp(),
    updatedBy:current.uid
   }).catch(e=>console.warn('Publication du référentiel impossible',e));
  }

  return result;
 };
}

for(const name of ['openImportModal','saveManualModule','saveEditModule','deleteCurrentModuleIfCustom','openEditModule','deleteModule','apcCreateSelected']){
 const old=window[name];

 if(typeof old==='function'){
  window[name]=function(...args){
   if(current?.role!=='admin'){
    alert('Cette opération est réservée aux administrateurs APC-Studio.');
    return;
   }

   return old.apply(this,args);
  };
 }
}

async function boot(){

 if(!validConfig||!adminEmail||adminEmail==='administrateur@exemple.cm'){
  shade.style.display='flex';
  message('Configuration Firebase incomplète : vérifie firebase-config.js et l’adresse du premier administrateur.');
  return;
 }

 if(!window.firebase){
  shade.style.display='flex';
  message('Les bibliothèques Firebase ne sont pas chargées. Vérifie la connexion Internet.');
  return;
 }

 try{

  // CORRECTION : initialiser Firebase seulement si nécessaire.
  if(!firebase.apps.length){
   firebase.initializeApp(config);
  }

  auth=firebase.auth();
  db=firebase.firestore();

  await auth.setPersistence(firebase.auth.Auth.Persistence.SESSION);

  auth.onAuthStateChanged(async user=>{

   if(!user){
    current=null;
    shade.style.display='flex';
    logout.hidden=true;
    return;
   }

   if(!user.emailVerified){
    current=null;
    shade.style.display='flex';
    logout.hidden=true;
    return;
   }

   try{
    await enter(user);
   }catch(e){
    message(friendly(e));
    await auth.signOut();
   }
  });

 }catch(e){
  console.error('Erreur de démarrage Firebase APC-Studio :',e);
  message(friendly(e));
 }
}

if(document.readyState==='loading'){
 document.addEventListener('DOMContentLoaded',boot);
}else{
 boot();
}

})();
