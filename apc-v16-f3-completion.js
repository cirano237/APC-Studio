/* APC-Studio v16 — restauration exhaustive du parcours officiel F3
   Source de référence : organisation pédagogique F3 (MINESEC, 2026),
   référentiel de formation, guide pédagogique et guide d'évaluation formative.
   Les volumes par classe sont officiels. La synthèse UEA ci-dessous n'invente
   pas de ventilation horaire UEA lorsque celle-ci n'est pas donnée dans l'OP. */
(function(){
 'use strict';
 if(window.__apcV16)return; window.__apcV16=true;
 const DATA = [{"code":"C1","title":"Métier et formation","competence":"S’informer sur le métier et la formation","vh":30,"alloc":{"2nde":30},"description":"Découvrir les réalités du métier d’électrotechnicien, les fonctions, les conditions d’exercice, les exigences professionnelles et le parcours de formation.","units":["Connaissance du métier et de ses spécificités","Connaissance de la démarche et du programme de formation","Confirmation de son orientation professionnelle"],"activities":["Recherche documentaire et enquête métier","Analyse des tâches, responsabilités et conditions de travail","Découverte du référentiel et des modalités de formation"],"criteria":["Pertinence des informations recueillies","Compréhension des exigences du métier","Cohérence du projet personnel de formation"]},{"code":"C2","title":"Qualité, Hygiène, Sécurité et Environnement (QHSE)","competence":"Respecter les règles de qualité, hygiène, sécurité et environnement","vh":60,"alloc":{"2nde":60},"description":"Appliquer les règles QHSE, identifier les risques électriques et professionnels, utiliser les EPI/EPC et adopter des pratiques respectueuses de l’environnement.","units":["Identification des risques et dangers","Prévention des risques professionnels et électriques","Gestion de l’environnement et des déchets","Qualité et amélioration des pratiques"],"activities":["Analyse d’une situation de travail et repérage des dangers","Choix et port des équipements de protection","Application des procédures de sécurité et de consignation","Tri et gestion des déchets"],"criteria":["Identification correcte des risques","Choix adapté des protections","Respect des consignes et procédures","Maintien d’un poste de travail propre et sécurisé"]},{"code":"C3","title":"Dessin technique","competence":"Représenter des objets et systèmes techniques","vh":75,"alloc":{"2nde":75},"description":"Lire et produire des dessins techniques normalisés pour représenter des pièces, des équipements et des installations.","units":["Généralités et mise en forme du dessin technique","Constructions géométriques et cotation","Représentation en vues et en perspective","Coupes, sections et intersections de surfaces","Vocabulaire des formes techniques"],"activities":["Utilisation des instruments et formats normalisés","Construction des droites, angles et polygones","Projection orthogonale et perspectives","Représentation des coupes et sections","Cotation et interprétation des dessins"],"criteria":["Exactitude des constructions","Respect des normes et conventions","Lisibilité et précision des représentations"]},{"code":"C4","title":"Circuits électriques et électroniques","competence":"Analyser les circuits électriques et électroniques","vh":120,"alloc":{"2nde":45,"1ère":75},"description":"Analyser les grandeurs électriques, les lois fondamentales et le comportement des circuits en courant continu et alternatif.","units":["Grandeurs et lois fondamentales des circuits","Circuits en courant continu","Circuits en courant alternatif monophasé et triphasé","Circuits électroniques de base et composants","Mesures et analyse des circuits"],"activities":["Calcul des tensions, courants, résistances et puissances","Étude des associations de dipôles et des lois de Kirchhoff","Analyse des circuits RLC et des régimes alternatifs","Identification et test des composants électroniques"],"criteria":["Exactitude des calculs","Choix correct des méthodes d’analyse","Utilisation appropriée des appareils de mesure","Interprétation cohérente des résultats"]},{"code":"C5","title":"Technologie des équipements d’une installation électrique","competence":"Utiliser les équipements d’une installation électrique basse tension","vh":150,"alloc":{"2nde":60,"1ère":90},"description":"Identifier, caractériser et choisir les appareillages, conducteurs et équipements d’une installation électrique basse tension.","units":["Conducteurs, câbles et canalisations","Appareillage de commande et de protection","Tableaux et équipements de distribution","Mise à la terre et protection contre les surtensions","Choix technologique des équipements"],"activities":["Identification des caractéristiques et domaines d’emploi","Lecture des plaques signalétiques et notices","Choix des protections et sections adaptées","Comparaison des équipements selon les contraintes d’installation"],"criteria":["Identification exacte des équipements","Adéquation du choix aux caractéristiques électriques","Respect des normes et prescriptions constructeurs"]},{"code":"C6","title":"Schéma électrique","competence":"Établir et lire les schémas d’une installation électrique","vh":135,"alloc":{"2nde":60,"1ère":75},"description":"Lire, interpréter et réaliser les schémas architecturaux, développés, multifilaires et de puissance/commande d’installations électriques.","units":["Symboles et conventions normalisés","Schémas architecturaux et d’implantation","Schémas développés et multifilaires","Schémas de puissance, commande et signalisation","Lecture et réalisation de dossiers techniques"],"activities":["Reconnaissance des symboles","Lecture et interprétation de schémas","Établissement de schémas à partir d’un cahier des charges","Repérage des conducteurs et appareillages"],"criteria":["Conformité des symboles","Exactitude des connexions et repérages","Lisibilité et cohérence du schéma"]},{"code":"C7","title":"Installations électriques résidentielle et commerciale","competence":"Réaliser les installations électriques résidentielle et commerciale","vh":135,"alloc":{"2nde":90,"1ère":45},"description":"Réaliser des installations électriques de locaux résidentiels et commerciaux conformément aux schémas, aux normes et aux consignes de sécurité.","units":["Circuits d’éclairage de base et prises de courant","Circuits avec télérupteur et minuterie","Circuits de signalisation sonore et visuelle","Tableau de répartition, prise de terre et parafoudre","Installation électrique d’un local commercial"],"activities":["Montage simple allumage, double allumage et va-et-vient","Câblage des télérupteurs et minuteries","Installation de sonnerie, interphone et signalisation","Réalisation du tableau de répartition et mise à la terre","Pose du TGBT, chemins de câbles et coffrets commerciaux"],"criteria":["Conformité du montage au schéma","Qualité du câblage et des connexions","Respect des normes, de la sécurité et du cahier des charges"]},{"code":"C8","title":"Mise en service d’une installation électrique","competence":"Assurer la mise en service d’une installation électrique","vh":90,"alloc":{"2nde":45,"1ère":15,"Terminale":30},"description":"Contrôler, mesurer, essayer et mettre en service une installation électrique en appliquant les procédures de sécurité.","units":["Préparation et vérifications avant mise sous tension","Utilisation des appareils de mesure","Essais et contrôles de réception","Mise en service et compte rendu"],"activities":["Vérification visuelle et contrôle de conformité","Mesures de continuité, isolement et grandeurs électriques","Essais fonctionnels des installations et machines","Rédaction du procès-verbal ou compte rendu"],"criteria":["Respect des procédures de consignation et de sécurité","Fiabilité des mesures et essais","Interprétation correcte des résultats","Qualité du compte rendu"]},{"code":"C9","title":"Maintenance d’une installation électrique","competence":"Assurer la maintenance d’une installation électrique","vh":75,"alloc":{"2nde":45,"1ère":30},"description":"Diagnostiquer les dysfonctionnements, effectuer les opérations de maintenance préventive et corrective et rendre compte des interventions.","units":["Organisation et préparation des interventions","Diagnostic et localisation des pannes","Maintenance préventive","Maintenance corrective et remise en état","Compte rendu d’intervention"],"activities":["Lecture des documents techniques et historiques","Recherche méthodique de défauts","Remplacement ou réparation des éléments défectueux","Essais après intervention et traçabilité"],"criteria":["Diagnostic pertinent","Choix approprié de l’intervention","Remise en fonctionnement sûre et conforme","Traçabilité de la maintenance"]},{"code":"C10","title":"Systèmes automatisés","competence":"Exploiter les systèmes automatisés","vh":120,"alloc":{"2nde":0,"1ère":45,"Terminale":75},"description":"Analyser et exploiter les systèmes automatisés, des circuits logiques au GRAFCET et à la commande des systèmes automatisés de production.","units":["Techniques numériques et algèbre de Boole","Circuits logiques combinatoires et séquentiels","GRAFCET et description d’un SAP","Commande et exploitation d’un système automatisé"],"activities":["Systèmes de numération et algèbre de Boole","Fonctions logiques, tables de vérité et logigrammes","Bascules, compteurs et circuits séquentiels","Établissement et interprétation du GRAFCET","Analyse des points de vue système, PO et PC"],"criteria":["Exactitude des équations et logigrammes","Cohérence du GRAFCET","Réponse du système aux sollicitations","Respect des séquences et du cahier des charges"]},{"code":"C11","title":"Machines électriques","competence":"Utiliser les machines électriques","vh":120,"alloc":{"2nde":30,"1ère":90},"description":"Identifier, exploiter et caractériser les machines électriques statiques et tournantes en respectant leurs conditions d’utilisation.","units":["Notions fondamentales d’électromagnétisme","Machines à courant continu","Machines à courant alternatif","Machines statiques et transformateurs","Essais et caractéristiques des machines"],"activities":["Détermination des grandeurs électromagnétiques","Étude et utilisation des machines à courant continu","Étude des machines asynchrones et synchrones","Essais, mesures et détermination des caractéristiques","Utilisation des transformateurs"],"criteria":["Identification correcte des machines","Réalisation correcte des essais","Exploitation des caractéristiques","Respect des règles de sécurité"]},{"code":"C12","title":"Installations électriques et automatismes industriels","competence":"Réaliser les installations électriques et les automatismes industriels","vh":150,"alloc":{"Terminale":150},"description":"Réaliser une installation électrique industrielle, câbler les circuits de puissance et de commande, démarrer les moteurs et mettre en œuvre les automatismes.","units":["Installation électrique d’un local industriel","Démarrage des moteurs asynchrones","Réalisation et exploitation des systèmes automatisés"],"activities":["Installation du TGBT, chemins de câbles et coffrets","Câblage des circuits de puissance, commande et signalisation","Démarrages directs et procédés de démarrage des moteurs","Mise en œuvre d’automates et de microcontrôleurs","Essais et mise en service de l’installation industrielle"],"criteria":["Conformité de l’installation au plan","Câblage correct des circuits de puissance et commande","Fonctionnement correct du démarrage moteur","Exécution conforme du cycle automatisé","Respect des normes et de la sécurité"]},{"code":"C13","title":"Installation électrique","competence":"Dimensionner une installation électrique","vh":75,"alloc":{"Terminale":75},"description":"Étudier et dimensionner une installation électrique en déterminant les besoins, les puissances, les conducteurs et les protections.","units":["Conception d’un projet d’éclairage","Bilan énergétique d’une installation","Dimensionnement des conducteurs et choix des appareillages","Sélectivité et coordination des protections"],"activities":["Établissement d’un cahier des charges d’éclairage","Calcul des puissances installées, appelées et à souscrire","Calcul des courants, sections, chutes de tension et courts-circuits","Choix des protections et compensation de l’énergie réactive"],"criteria":["Exactitude des calculs de dimensionnement","Cohérence du choix des équipements","Respect des normes et du cahier des charges"]},{"code":"C14","title":"Électronique de puissance","competence":"Appliquer les notions d’électronique de puissance","vh":105,"alloc":{"Terminale":105},"description":"Analyser les composants et convertisseurs de puissance, dimensionner leur commande et exploiter les variateurs de vitesse.","units":["Caractéristiques des composants de puissance","Commande des convertisseurs","Analyse des convertisseurs et alimentations à découpage","Variateurs de vitesse des machines électriques"],"activities":["Étude des thyristors, DIAC et TRIAC","Dimensionnement de circuits de commande","Analyse des redresseurs et convertisseurs","Étude et exploitation des variateurs de vitesse"],"criteria":["Identification et interprétation des composants","Dimensionnement correct de la commande","Analyse correcte du fonctionnement des convertisseurs","Paramétrage et exploitation adaptés des variateurs"]},{"code":"C15","title":"Production, transport et distribution de l’énergie électrique","competence":"Interpréter les processus de production, de transport et de distribution de l’énergie électrique","vh":45,"alloc":{"Terminale":45},"description":"Comprendre les installations et équipements de production, de transport et de distribution de l’énergie électrique.","units":["Production de l’énergie électrique","Transport de l’énergie électrique","Distribution de l’énergie électrique"],"activities":["Étude des centrales hydroélectriques, thermiques et solaires","Équipements et réseaux de transport","Équipements, réseaux et structures de distribution"],"criteria":["Identification des équipements et de leurs fonctions","Interprétation des schémas et structures de réseaux","Compréhension des étapes de production et d’acheminement"]},{"code":"C16","title":"Entrepreneuriat","competence":"Rechercher un emploi et s’auto-employer","vh":30,"alloc":{"Terminale":30},"description":"Préparer l’insertion professionnelle et développer une démarche de création et de gestion d’une activité entrepreneuriale.","units":["Exploration des opportunités professionnelles","Élaboration et maturation d’une idée de projet","Préparation et simulation de gestion d’un projet"],"activities":["Collecte et analyse d’informations sur le marché","Échanges avec des professionnels","Élaboration d’un projet et de ses éléments de gestion"],"criteria":["Pertinence de l’idée et de l’étude de marché","Cohérence du projet","Qualité de la présentation et de la simulation"]},{"code":"C17","title":"Stage en entreprise","competence":"S’intégrer en milieu professionnel","vh":300,"alloc":{"1ère":150,"Terminale":150},"description":"Mobiliser en entreprise les compétences acquises, s’intégrer à une équipe, exercer des tâches en respectant le règlement intérieur et les règles de sécurité.","units":["Préparation au séjour en milieu de travail","Exécution d’activités en entreprise","Comparaison des perceptions aux réalités du métier"],"activities":["Préparation administrative et comportementale du stage","Réalisation des tâches confiées sous encadrement","Tenue du journal de bord et collecte des preuves","Bilan et rapport de stage"],"criteria":["Respect du règlement intérieur et des consignes QHSE","Qualité des tâches réalisées","Capacité à rendre compte des activités","Analyse réflexive de l’expérience professionnelle"]}];
 const $=id=>document.getElementById(id);
 const classMap={
   '2nde':{label:'Seconde F3',order:1},
   '1ère':{label:'Première F3',order:2},
   'Terminale':{label:'Terminale F3',order:3}
 };
 const norm=s=>String(s||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
 function makeModule(d,cls){
   const label=classMap[cls].label, vh=d.alloc[cls]||0;
   const id='f3-official-'+cls.toLowerCase().replace('è','e')+'-'+d.code.toLowerCase();
   const topics=d.units.map((x,i)=>`${i+1}. ${x}`).join('\n');
   return {
     id,code:d.code,shortName:d.title,title:d.title,
     competence:d.competence,
     vh,credits:0,complexity:'Selon référentiel',
     trimesters:[],source:'Référentiel officiel F3 MINESEC 2026 — Organisation pédagogique + Référentiel de formation',
     sourceDetail:'Volumes par classe issus du tableau Organisation pédagogique F3. Les objectifs, axes de contenu et critères sont synthétisés à partir du Référentiel de formation, du Guide pédagogique et du Guide d’évaluation formative.',
     isCustom:false,f3:true,group:label+' – Électrotechnique',cls:label,
     classes:[cls],description:d.description,
     teacherExpectations:d.activities,
     context:[
       'Contexte professionnel : travaux d’électrotechnique réalisés à partir d’un cahier des charges, de plans et de consignes techniques.',
       'Ressources : outillage et appareils de mesure adaptés, équipements de protection individuelle et collective, documentation et notices constructeurs.',
       'Exigences : respect des normes et règlements applicables, de la sécurité, de la qualité et de l’environnement.'
     ],
     contentOutline:d.units,
     assessmentCriteria:d.criteria,
     officialUeaNote:'La ventilation horaire détaillée des UEA n’est pas reproduite ici lorsqu’elle n’est pas explicitement fournie par le tableau d’organisation pédagogique. Consulter le Référentiel de formation pour les UEA détaillées.',
     ueas:[{
       code:'Synthèse '+d.code,
       title:'Synthèse des apprentissages — '+d.title,
       element:d.competence,
       vh:vh,
       trimester:'À planifier selon la progression de classe',
       objectives:[d.description],
       content:d.units,
       activities:d.activities,
       criteria:d.criteria,
       sourceNote:'UEA de synthèse pour la navigation et les générateurs ; ne remplace pas le découpage officiel détaillé des UEA du référentiel.'
     }]
   };
 }
 function migrate(){
   if(typeof appState==='undefined' || !Array.isArray(appState.modules))return;
   // appState is declared with top-level let in the original application; expose it
   // for the F3 dashboard scripts that intentionally read window.appState.
   window.appState=appState;
   const officialCodes=new Set(DATA.map(d=>d.code));
   // Remove earlier incomplete/partial F3 copies of official codes; preserve user-created
   // F3 modules with other codes and every F2 module.
   const keep=appState.modules.filter(m=>{
     const txt=norm((m.group||'')+' '+(m.cls||'')+' '+(m.source||''));
     const f3=/\bf3\b|electrotechnique/.test(txt);
     const raw=String(m.code||'').toUpperCase().replace(/\s/g,'');
     const match=raw.match(/^C0*(\d+)$/); const code=match?'C'+Number(match[1]):raw;
     return !(f3 && officialCodes.has(code));
   });
   const complete=[];
   DATA.forEach(d=>{
     Object.keys(d.alloc).forEach(cls=>{
       if((d.alloc[cls]||0)>0) complete.push(makeModule(d,cls));
     });
   });
   // Keep non-official custom F3 modules, then insert the canonical official class modules.
   appState.modules=keep.concat(complete);
   if(!appState.activeModuleId || !appState.modules.some(m=>m.id===appState.activeModuleId)){
     appState.activeModuleId=appState.modules[0]?.id||null;
   }
   if(typeof window.saveStateToStorage==='function')window.saveStateToStorage();
 }
 function audit(){
   const expected={'2nde':540,'1ère':615,'Terminale':660};
   const rows=Object.keys(classMap).map(cls=>{
     const list=DATA.filter(d=>(d.alloc[cls]||0)>0);
     return {cls:classMap[cls].label,count:list.length,hours:list.reduce((a,d)=>a+d.alloc[cls],0),expected:expected[cls]};
   });
   return rows;
 }
 function ensureBanner(){
   syncF3Chips();
   const page=$('view-programme-f3');
   if(!page || $('f3-v16-audit'))return;
   const box=document.createElement('div');
   box.id='f3-v16-audit';
   box.className='rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-950 space-y-2';
   box.innerHTML='<div class="font-extrabold">Référentiel F3 — contrôle de complétude</div><p class="text-xs">La liste est reconstruite à partir de l’organisation pédagogique officielle. Les volumes par classe sont distincts. Les contenus détaillés sont synthétisés à partir des documents F3 ; les UEA doivent être consultées dans le référentiel lorsqu’une ventilation précise est nécessaire.</p><div class="grid grid-cols-3 gap-2" id="f3-v16-audit-grid"></div>';
   const cards=$('f3-class-cards');
   if(cards)cards.insertAdjacentElement('afterend',box); else page.prepend(box);
   $('f3-v16-audit-grid').innerHTML=audit().map(r=>`<div class="rounded-xl bg-white p-2"><b class="block">${r.cls}</b><span class="text-lg font-black">${r.count} modules</span><span class="block text-xs">${r.hours} h / ${r.expected} h</span></div>`).join('');
 }
 const oldRender=window.renderF3;
 if(typeof oldRender==='function'&&!oldRender.__v16){
   const wrapped=function(){const r=oldRender.apply(this,arguments);ensureBanner();return r;};
   wrapped.__v16=true;window.renderF3=wrapped;
 }
 function enrichModuleDetail(){
   if(typeof appState==='undefined')return;
   const mod=appState.modules.find(m=>m.id===appState.activeModuleId);
   if(!mod || !/F3|electrotechnique/i.test((mod.group||'')+' '+(mod.source||'')))return;
   const ctx=$('detail-context');
   if(ctx && !ctx.querySelector('[data-f3-v16-description]')){
     const card=document.createElement('div');
     card.dataset.f3V16Description='1';
     card.className='rounded-xl border border-amber-200 bg-amber-50 p-3 text-sm text-slate-800';
     const title=document.createElement('b'); title.textContent='Objectif et contenu du module';
     const p=document.createElement('p'); p.className='mt-1'; p.textContent=mod.description||mod.competence||'';
     card.append(title,p);
     if(Array.isArray(mod.contentOutline)){
       const ul=document.createElement('ul');ul.className='list-disc pl-5 mt-2 text-xs space-y-1';
       mod.contentOutline.forEach(x=>{const li=document.createElement('li');li.textContent=x;ul.appendChild(li);});
       card.appendChild(ul);
     }
     if(mod.officialUeaNote){const note=document.createElement('p');note.className='mt-2 text-xs text-amber-900';note.textContent=mod.officialUeaNote;card.appendChild(note);}
     ctx.prepend(card);
   }
   const list=$('detail-uea-list');
   if(list){delete list.dataset.f3V16Enhanced;}
   if(list && !list.dataset.f3V16Enhanced){
     list.dataset.f3V16Enhanced='1';
     list.querySelectorAll(':scope > div').forEach((card,i)=>{
       const u=(mod.ueas||[])[i]; if(!u)return;
       const extra=document.createElement('div');
       extra.className='mt-3 rounded-lg border border-slate-200 bg-slate-50 p-3 text-xs space-y-2';
       const addList=(heading,items)=>{
         if(!Array.isArray(items)||!items.length)return;
         const h=document.createElement('b');h.className='block text-slate-800';h.textContent=heading;extra.appendChild(h);
         const ul=document.createElement('ul');ul.className='list-disc pl-5 space-y-1';
         items.forEach(x=>{const li=document.createElement('li');li.textContent=x;ul.appendChild(li);});
         extra.appendChild(ul);
       };
       addList('Contenus à traiter',u.content);
       addList('Activités pédagogiques suggérées',u.activities);
       if(u.sourceNote){const p=document.createElement('p');p.className='text-amber-800';p.textContent=u.sourceNote;extra.appendChild(p);}
       card.appendChild(extra);
     });
   }
 }
 const oldDetail=window.renderModuleDetail;
 if(typeof oldDetail==='function'&&!oldDetail.__v16){
   const wrapped=function(){const r=oldDetail.apply(this,arguments);setTimeout(enrichModuleDetail,0);return r;};
   wrapped.__v16=true;window.renderModuleDetail=wrapped;
 }
 function syncF3Chips(){
   const el=$('f3-chips'); if(!el)return;
   el.innerHTML='<span class="rounded-full bg-white/15 px-3 py-1 text-xs">17 modules officiels F3</span><span class="rounded-full bg-white/15 px-3 py-1 text-xs">27 affectations de classe</span><span class="rounded-full bg-white/15 px-3 py-1 text-xs">1 815 h au cycle</span>';
 }
 function run(){
   if(typeof appState!=='undefined')window.appState=appState;
   migrate();
   if(typeof window.populateSelectDropdowns==='function')window.populateSelectDropdowns();
   if(typeof window.renderAll==='function')window.renderAll();
   if(typeof window.renderF3==='function')window.renderF3();
   ensureBanner();
   const filter=$('f3-class-filter'); if(filter&&!filter.dataset.v16bound){filter.addEventListener('change',()=>setTimeout(syncF3Chips,0));filter.dataset.v16bound='1';}
   const cards=$('f3-class-cards'); if(cards&&!cards.dataset.v16bound){cards.addEventListener('click',()=>setTimeout(syncF3Chips,0));cards.dataset.v16bound='1';}
   if(typeof window.renderModuleDetail==='function')setTimeout(enrichModuleDetail,0);
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run);else run();
 window.addEventListener('load',()=>{if(typeof window.renderF3==='function')window.renderF3();ensureBanner();});
 window.APC_F3_AUDIT=audit;
})();
