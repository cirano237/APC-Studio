/* APC-Studio v12 — suppression du bloc générique F2 et filtrage strict par classe */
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
  const specOf = m => /\bf3\b|electrotechnique/.test(norm((m.group||'')+' '+(m.cls||'')+' '+(m.source||''))) ? 'F3' :
    (/\bf2\b|electronique|cu_f2/.test(norm((m.group||'')+' '+(m.cls||'')+' '+(m.source||''))) ? 'F2' : '');
  // Affectations de classe reprises de la synthèse F2 déjà intégrée à l'application.
  // Les modules dont l'affectation n'est pas établie sont volontairement masqués des générateurs.
  const F2_CLASS = {
    C1:['2nde'], C2:['2nde'], C3:['2nde','1ere'], C4:['2nde','1ere'],
    C5:['2nde','1ere'], C6:['tle'], C7:['2nde','1ere'], C8:['2nde','1ere'],
    C9:['2nde','1ere'], C10:['2nde','1ere'], C11:['tle'], C12:['tle'],
    C13:['tle'], C14:['tle'], C15:['1ere','tle'], C16:['tle']
  };
  function eligible(m, wanted) {
    if (!m || !wanted) return false;
    const spec = specOf(m), ownLevel = levelOf((m.group||'')+' '+(m.cls||''));
    if (ownLevel) return ownLevel === wanted;
    if (spec === 'F2') {
      const code = String(m.code || '').toUpperCase().replace(/[^A-Z0-9]/g,'');
      const canonical = code.match(/C\d{1,2}/);
      const allowed = canonical && F2_CLASS[canonical[0]];
      return !!(allowed && allowed.includes(wanted));
    }
    // Les modules non classés ne sont pas proposés : aucune classe ne doit recevoir
    // par défaut un module dont l'affectation n'est pas documentée.
    return false;
  }
  function classFromCourse() { return levelOf(($('course-class-select')||{}).value); }
  function classFromExam() { return levelOf(($('exam-level-select')||{}).value); }
  function classFromPlan() { return levelOf(($('plan-class')||{}).value); }
  function rebuild(selectId, wanted, includeAll) {
    const sel = $(selectId); if (!sel) return;
    const previous = sel.value;
    const mods = (typeof appState !== 'undefined' ? appState.modules : []).filter(m => eligible(m, wanted));
    sel.innerHTML = (includeAll ? '<option value="ALL">Tous les modules de cette classe ('+mods.length+')</option>' : '') +
      mods.map(m => '<option value="'+String(m.id).replace(/"/g,'&quot;')+'">'+String(m.code||'').replace(/</g,'&lt;')+' — '+String(m.title||'').replace(/</g,'&lt;')+(selectId==='plan-module'?' ('+(Number(m.vh)||0)+'h)':'')+'</option>').join('');
    if ([...sel.options].some(o => o.value === previous)) sel.value = previous;
    else if (!includeAll && mods.length) sel.value = mods[0].id;
    if (!mods.length) sel.innerHTML = '<option value="">Aucun module référencé pour cette classe</option>';
    sel.disabled = !mods.length;
    sel.dataset.classFiltered = wanted || '';
  }
  function updateCourse() {
    rebuild('course-module-select', classFromCourse(), false);
    if (typeof window.updateCourseUeaOptions === 'function') window.updateCourseUeaOptions();
    if (!$('course-module-select')?.value && $('course-uea-select')) $('course-uea-select').innerHTML = '<option value="">Aucune UEA disponible</option>';
  }
  function updateExam() {
    rebuild('exam-module-select', classFromExam(), false);
    if (typeof window.updateExamUeaOptions === 'function') window.updateExamUeaOptions();
    if (!$('exam-module-select')?.value && $('exam-uea-select')) $('exam-uea-select').innerHTML = '<option value="">Aucune UEA disponible</option>';
  }
  function updatePlan() { rebuild('plan-module', classFromPlan(), false); }
  function removeGenericDrawerBlock() {
    const drawer = $('drawer-modules');
    if (drawer) [...drawer.children].forEach(node => {
      const label = norm(node.innerText || '');
      if (label.includes('referentiel electronique f2') && !label.includes('2nde') && !label.includes('1ere') && !label.includes('terminale')) node.remove();
    });
  }
  function applyAll() { updateCourse(); updateExam(); updatePlan(); removeGenericDrawerBlock(); }
  function init() {
    const cc = $('course-class-select'), ec = $('exam-level-select'), pc = $('plan-class');
    if (cc) cc.addEventListener('change', updateCourse);
    if (ec) ec.addEventListener('change', updateExam);
    if (pc) {
      const old = pc.value || 'Première F2';
      const s = document.createElement('select'); s.id = 'plan-class'; s.className = pc.className;
      s.innerHTML = '<option value="Seconde F2">Seconde F2</option><option value="Première F2">Première F2</option><option value="Terminale F2">Terminale F2</option><option value="Seconde F3">Seconde F3</option><option value="Première F3">Première F3</option><option value="Terminale F3">Terminale F3</option>';
      s.value = [...s.options].some(o => o.value === old) ? old : 'Première F2';
      pc.replaceWith(s); s.addEventListener('change', updatePlan);
    }
    applyAll();
    // Refiltrer après les initialisations/réinitialisations natives.
    const originalDrawer = window.renderQuickModuleBar;
    if (typeof originalDrawer === 'function' && !originalDrawer.__v12wrapped) {
      const wrappedDrawer = function () { const r = originalDrawer.apply(this, arguments); removeGenericDrawerBlock(); return r; };
      wrappedDrawer.__v12wrapped = true; window.renderQuickModuleBar = wrappedDrawer;
    }
    const originalAnnual = window.openProgrammeAnnuel;
    if (typeof originalAnnual === 'function' && !originalAnnual.__v12wrapped) {
      const wrappedAnnual = function () { const r = originalAnnual.apply(this, arguments); setTimeout(() => {
        const cls = $('pa-cls'), mod = $('pa-mod'); if (!cls || !mod) return;
        const filter = () => { const wanted = levelOf(cls.value); const previous = mod.value; const list = (typeof appState !== 'undefined' ? appState.modules : []).filter(m => eligible(m, wanted));
          mod.innerHTML = list.map(m => '<option value="'+String(m.id).replace(/"/g,'&quot;')+'">'+String(m.code||'')+' — '+String(m.title||'')+' ('+(Number(m.vh)||0)+' h)</option>').join('') || '<option value="">Aucun module référencé pour cette classe</option>';
          if ([...mod.options].some(o => o.value === previous)) mod.value = previous;
        }; cls.addEventListener('change', filter); filter();
      }, 0); return r; };
      wrappedAnnual.__v12wrapped = true; window.openProgrammeAnnuel = wrappedAnnual;
    }
    const originalPopulate = window.populateSelectDropdowns;
    if (typeof originalPopulate === 'function' && !originalPopulate.__v12wrapped) {
      const wrapped = function () { const r = originalPopulate.apply(this, arguments); applyAll(); return r; };
      wrapped.__v12wrapped = true; window.populateSelectDropdowns = wrapped;
    }
    // Un changement de module dans les sélecteurs rafraîchit les UEA sans changer la classe.
    if (window.lucide) lucide.createIcons();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
  window.addEventListener('load', applyAll);
})();
