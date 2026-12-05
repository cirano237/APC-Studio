/* APC-Studio v13 — intégration F3, classes, stage et visuels */
(function () {
  'use strict';
  const $ = id => document.getElementById(id);
  const norm = s => String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const levelOf = s => {
    s = norm(s);
    if (/\b(2nde|seconde|2de)\b/.test(s)) return '2nde';
    if (/\b(1ere|premiere)\b/.test(s)) return '1ere';
    if (/\b(tle|terminale)\b/.test(s)) return 'tle';
    if (/\b(3eme|3e|troisieme)\b/.test(s)) return '3e';
    if (/\b(4eme|4e|quatrieme)\b/.test(s)) return '4e';
    return '';
  };
  const classOptions = [
    ['Seconde F2 (Électronique)', 'Seconde F2'],
    ['Première F2 (Électronique)', 'Première F2'],
    ['Terminale F2 (Électronique)', 'Terminale F2'],
    ['2nde F3 (Électrotechnique)', 'Seconde F3'],
    ['1ère F3 (Électrotechnique)', 'Première F3'],
    ['Tle F3 (Électrotechnique)', 'Terminale F3']
  ];
  const examOptions = [
    ['Seconde F2 (Sur 20 points - 2h)', 'Seconde F2'],
    ['Première F2 (Sur 20 points - 2h)', 'Première F2'],
    ['Terminale F2 (Sur 20 points - 3h)', 'Terminale F2'],
    ['2nde F3 (Sur 20 points - 2h)', 'Seconde F3'],
    ['1ère F3 (Sur 20 points - 2h)', 'Première F3'],
    ['Tle F3 (Sur 20 points - 3h)', 'Terminale F3']
  ];
  function addOptions(id, opts) {
    const s = $(id); if (!s) return;
    const previous = s.value;
    const keep = [...s.options].filter(o => !/F3|Électrotechnique/i.test(o.textContent));
    s.innerHTML = '';
    keep.forEach(o => s.appendChild(o.cloneNode(true)));
    opts.filter(o => /F3/.test(o[0])).forEach(([v,t]) => {
      const o = document.createElement('option'); o.value = v; o.textContent = t; s.appendChild(o);
    });
    if ([...s.options].some(o => o.value === previous)) s.value = previous;
  }
  function ensureStageModules() {
    if (typeof appState === 'undefined' || !Array.isArray(appState.modules)) return;
    ['1ere','tle'].forEach((lvl, i) => {
      const cls = i === 0 ? '1ère F3' : 'Tle F3';
      const id = 'f3-' + lvl + '-c17';
      if (appState.modules.some(m => m.id === id || (m.code === 'C17' && /F3/.test(m.group || '')) && levelOf(m.group) === lvl)) return;
      appState.modules.push({
        id, code:'C17', shortName:'Stage en entreprise', title:'Stage en entreprise',
        competence:'Intégration et mise en situation professionnelle en entreprise',
        vh:150, credits:0, complexity:'—', trimesters:['T2','T3'],
        source:'Référentiel F3 – organisation pédagogique : stage en entreprise',
        isCustom:true, f3:false, group:cls+' – Stage professionnel',
        teacherExpectations:['Réaliser le stage en entreprise prévu au parcours de formation.'],
        context:[], ueas:[{code:'UEA C17',title:'Stage en entreprise',vh:150,trimester:'T2/T3',criteria:['Réalisation des activités confiées en milieu professionnel','Respect des règles QHSE et des consignes de l’entreprise','Rendre compte des activités réalisées']}]
      });
    });
    try { if (typeof saveStateToStorage === 'function') saveStateToStorage(); } catch(e) {}
  }
  function moduleLevel(m) { return levelOf((m.group||'')+' '+(m.cls||'')); }
  function eligible(m, wanted) {
    if (!m || !wanted) return false;
    const lev = moduleLevel(m);
    if (lev) return lev === wanted;
    const specText = norm((m.group||'')+' '+(m.cls||'')+' '+(m.source||''));
    if (/\bf3\b|electrotechnique/.test(specText)) return false;
    if (/\bf2\b|electronique|cu_f2/.test(specText)) {
      const code = String(m.code||'').toUpperCase().replace(/[^A-Z0-9]/g,'').match(/C\d{1,2}/);
      const map = {C1:['2nde'],C2:['2nde'],C3:['2nde','1ere'],C4:['2nde','1ere'],C5:['tle'],C6:['2nde','1ere'],C7:['2nde','1ere'],C8:['2nde','1ere'],C9:['2nde','1ere'],C10:['2nde','1ere'],C11:['tle'],C12:['tle'],C13:['tle'],C14:['tle'],C15:['1ere','tle'],C16:['tle']};
      return !!(code && map[code[0]] && map[code[0]].includes(wanted));
    }
    return false;
  }
  function rebuild(id, wanted, all) {
    const s=$(id); if(!s) return;
    const prev=s.value;
    const mods=(window.appState && Array.isArray(appState.modules) ? appState.modules : []).filter(m=>eligible(m,wanted));
    s.innerHTML=(all?'<option value="ALL">Tous les modules de cette classe ('+mods.length+')</option>':'')+
      mods.map(m=>'<option value="'+String(m.id).replace(/"/g,'&quot;')+'">'+String(m.code||'')+' — '+String(m.title||'')+(id==='plan-module'?' ('+(Number(m.vh)||0)+' h)':'')+'</option>').join('');
    if([...s.options].some(o=>o.value===prev)) s.value=prev;
    else if(!all && mods.length) s.value=mods[0].id;
    if(!mods.length) s.innerHTML='<option value="">Aucun module référencé pour cette classe</option>';
    s.disabled=!mods.length;
    s.dataset.classFiltered=wanted||'';
  }
  function refreshCourse() {
    const s=$('course-class-select'); rebuild('course-module-select',levelOf(s&&s.value),false);
    if(typeof window.updateCourseUeaOptions==='function') window.updateCourseUeaOptions();
  }
  function refreshExam() {
    const s=$('exam-level-select'); rebuild('exam-module-select',levelOf(s&&s.value),false);
    if(typeof window.updateExamUeaOptions==='function') window.updateExamUeaOptions();
  }
  function refreshPlan() {
    const s=$('plan-class'); rebuild('plan-module',levelOf(s&&s.value),false);
  }
  function decorateDrawer() {
    const box=$('drawer-modules'); if(!box) return;
    [...box.querySelectorAll('.dr-lbl')].forEach(el=>{
      if(el.querySelector('img')) return;
      const t=norm(el.textContent);
      let src='';
      if(t.includes('f3') && /2nde|seconde/.test(t)) src='images/f3-seconde.jpg';
      else if(t.includes('f3') && /1ere|premiere/.test(t)) src='images/f3-premiere.jpg';
      else if(t.includes('f3') && /tle|terminale/.test(t)) src='images/f3-terminale.jpg';
      else if(t.includes('f2') && /2nde|seconde/.test(t)) src='images/f2-seconde.jpg';
      else if(t.includes('f2') && /1ere|premiere/.test(t)) src='images/f2-premiere.jpg';
      else if(t.includes('f2') && /tle|terminale/.test(t)) src='images/f2-terminale.jpg';
      if(src) {
        const im=document.createElement('img'); im.src=src; im.alt='Illustration de la classe'; im.loading='lazy';
        im.style.cssText='width:34px;height:26px;object-fit:cover;border-radius:6px;margin-right:8px;vertical-align:middle';
        el.prepend(im);
      }
    });
  }
  function bind() {
    ensureStageModules();
    addOptions('course-class-select',classOptions);
    addOptions('exam-level-select',examOptions);
    const cc=$('course-class-select'), ec=$('exam-level-select'), pc=$('plan-class');
    if(cc && !cc.dataset.v13bound){cc.addEventListener('change',refreshCourse);cc.dataset.v13bound='1';}
    if(ec && !ec.dataset.v13bound){ec.addEventListener('change',refreshExam);ec.dataset.v13bound='1';}
    if(pc && !pc.dataset.v13bound){pc.addEventListener('change',refreshPlan);pc.dataset.v13bound='1';}
    refreshCourse(); refreshExam(); refreshPlan(); decorateDrawer();
  }
  const oldPopulate=window.populateSelectDropdowns;
  if(typeof oldPopulate==='function' && !oldPopulate.__v13wrapped) {
    const wrapped=function(){const r=oldPopulate.apply(this,arguments);setTimeout(bind,0);return r;};
    wrapped.__v13wrapped=true; window.populateSelectDropdowns=wrapped;
  }
  const oldDrawer=window.renderQuickModuleBar;
  if(typeof oldDrawer==='function' && !oldDrawer.__v13wrapped) {
    const wrapped=function(){const r=oldDrawer.apply(this,arguments);decorateDrawer();return r;};
    wrapped.__v13wrapped=true; window.renderQuickModuleBar=wrapped;
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',bind); else bind();
  window.addEventListener('load',bind);
  const style=document.createElement('style');
  style.textContent='.dr-lbl{display:flex;align-items:center;gap:4px}.dr-lbl img{flex:0 0 34px}';
  document.head.appendChild(style);
})();
