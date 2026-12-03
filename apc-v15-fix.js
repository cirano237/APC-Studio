/* APC-Studio v15 — « Programme officiel F3 » + ouverture réelle d'un module depuis le menu */
(function () {
  'use strict';
  if (window.__apcV15) return; window.__apcV15 = true;
  const $ = id => document.getElementById(id);
  const E = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const norm = s => String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const LV = [['2nde', '2nde F3', 'Seconde F3', 'images/f3-seconde.jpg', '12%'],
              ['1ere', '1ère F3', 'Première F3', 'images/f3-premiere.jpg', '50%'],
              ['tle', 'Tle F3', 'Terminale F3', 'images/f3-terminale.jpg', '88%']];
  const lvlOf = m => { const s = norm((m.group || '') + ' ' + (m.cls || ''));
    if (/\b(2nde|seconde|2de)\b/.test(s)) return '2nde';
    if (/\b(1ere|premiere)\b/.test(s)) return '1ere';
    if (/\b(tle|terminale)\b/.test(s)) return 'tle'; return ''; };
  const isF3 = m => /\bf3\b|electrotechnique/.test(norm((m.group || '') + ' ' + (m.cls || '') + ' ' + (m.source || '')));
  const f3Mods = lvl => (window.appState && Array.isArray(appState.modules) ? appState.modules : [])
    .filter(m => isF3(m) && (!lvl || lvl === 'all' || lvlOf(m) === lvl));
  const doneN = m => m.ueas.filter(u => appState.completedUeas && appState.completedUeas[m.id + '::' + u.code]).length;

  /* ---------- 1. Bouton de menu + vue F3 ---------- */
  function ensureUI() {
    const f2btn = $('nav-programme-f2');
    if (f2btn && !$('nav-programme-f3')) {
      const b = document.createElement('button');
      b.id = 'nav-programme-f3'; b.className = 'dr-item';
      b.setAttribute('onclick', "switchTab('programme-f3')");
      b.innerHTML = '<i data-lucide="zap" class="w-4 h-4 text-amber-300"></i>Programme officiel F3';
      f2btn.insertAdjacentElement('afterend', b);
    }
    if (!$('view-programme-f3')) {
      const main = document.querySelector('main'); if (!main) return;
      const s = document.createElement('section');
      s.id = 'view-programme-f3'; s.className = 'hidden space-y-6';
      s.innerHTML = `
  <div class="rounded-3xl overflow-hidden bg-gradient-to-r from-amber-700 via-orange-700 to-red-800 text-white shadow-xl">
    <div class="p-6 sm:p-8"><p class="text-xs uppercase tracking-[.2em] text-amber-200 font-bold">Fiches de progression annuelle • F3 Électrotechnique</p>
      <h1 class="text-3xl font-extrabold mt-2">Le parcours de l’électrotechnicien</h1>
      <p class="text-sm text-amber-100 mt-2 max-w-3xl">Une vue par classe et par module pour comprendre la progression du second cycle F3. Les données viennent des modules F3 enregistrés dans l’application (modifiables).</p>
      <div class="flex flex-wrap gap-2 mt-4" id="f3-chips"></div></div>
    <div class="grid grid-cols-3 gap-1 bg-black/30 p-1">${LV.map(l => `<img src="${l[3]}" alt="${l[2]}" class="w-full h-36 sm:h-52 object-cover" style="object-position:${l[4]} center" loading="lazy">`).join('')}</div>
    <div class="grid grid-cols-3 gap-1 bg-black/30 text-center text-[10px] sm:text-xs font-bold text-white pb-3"><span>Seconde F3</span><span>Première F3</span><span>Terminale F3</span></div>
  </div>
  <div class="grid sm:grid-cols-3 gap-3" id="f3-class-cards"></div>
  <div class="card p-4 sm:p-5 space-y-4">
    <div class="flex flex-wrap items-center justify-between gap-2"><div><h2 class="font-extrabold text-lg">Détail des modules et volumes horaires</h2><p class="text-xs text-slate-500">Sélectionnez une classe, déroulez un module, puis ouvrez-le pour accéder à ses cours, évaluations et progression.</p></div>
      <select id="f3-class-filter" class="inp !w-auto"><option value="2nde">Seconde F3</option><option value="1ere">Première F3</option><option value="tle">Terminale F3</option><option value="all">Tout le second cycle F3</option></select></div>
    <div id="f3-class-summary" class="grid sm:grid-cols-3 gap-2"></div>
    <div id="f3-module-list" class="space-y-2"></div>
  </div>`;
      main.appendChild(s);
      $('f3-class-filter').addEventListener('change', renderF3);
    }
    if (window.lucide) try { lucide.createIcons(); } catch (e) {}
  }

  function renderF3() {
    const sel = $('f3-class-filter'); if (!sel) return;
    const cls = sel.value, list = f3Mods(cls);
    const tot = list.reduce((a, m) => a + (Number(m.vh) || 0), 0);
    const ch = $('f3-chips');
    if (ch) ch.innerHTML = `<span class="rounded-full bg-white/15 px-3 py-1 text-xs">${f3Mods().length} modules F3 référencés</span><span class="rounded-full bg-white/15 px-3 py-1 text-xs">${f3Mods().reduce((a, m) => a + (Number(m.vh) || 0), 0)} h au total</span><span class="rounded-full bg-white/15 px-3 py-1 text-xs">Données modifiables</span>`;
    $('f3-class-cards').innerHTML = LV.map(l => {
      const ms = f3Mods(l[0]), h = ms.reduce((a, m) => a + (Number(m.vh) || 0), 0);
      return `<button data-f3-lvl="${l[0]}" class="text-left card overflow-hidden hover:shadow-lg transition ${cls === l[0] ? 'ring-2 ring-amber-500' : ''}"><img src="${l[3]}" class="w-full h-28 object-cover" style="object-position:${l[4]} center" alt="Illustration ${E(l[2])}"><div class="p-4"><span class="text-[10px] uppercase tracking-widest font-extrabold text-amber-600">Électrotechnique</span><h3 class="font-extrabold mt-1">${E(l[1])}</h3><p class="text-sm font-bold mt-1">${ms.length} module(s) • ${h} h</p><p class="text-xs text-slate-500 mt-2">${ms.slice(0, 4).map(m => E(m.shortName || m.title)).join(' · ') || 'Aucun module enregistré.'}</p><span class="inline-block text-xs text-amber-700 font-bold mt-3">Voir les détails ↓</span></div></button>`;
    }).join('');
    $('f3-class-cards').querySelectorAll('[data-f3-lvl]').forEach(b => b.addEventListener('click', () => { sel.value = b.dataset.f3Lvl; renderF3(); }));
    $('f3-class-summary').innerHTML = `<div class="rounded-xl bg-amber-50 p-3"><div class="text-xs text-amber-800">Modules affichés</div><b class="text-2xl">${list.length}</b></div><div class="rounded-xl bg-orange-50 p-3"><div class="text-xs text-orange-800">Volume cumulé</div><b class="text-2xl">${tot} h</b></div><div class="rounded-xl bg-emerald-50 p-3"><div class="text-xs text-emerald-800">UEA réalisées</div><b class="text-2xl">${list.reduce((a, m) => a + doneN(m), 0)} / ${list.reduce((a, m) => a + m.ueas.length, 0)}</b></div>`;
    $('f3-module-list').innerHTML = list.length ? list.map(m => `<details class="border border-slate-200 rounded-xl bg-white"><summary class="cursor-pointer list-none p-3 flex flex-wrap items-center gap-3"><span class="rounded-lg bg-amber-100 text-amber-800 px-2 py-1 font-mono font-extrabold">${E(m.code)}</span><span class="flex-1 min-w-[180px] text-sm font-bold">${E(m.title)}</span><span class="text-sm font-extrabold text-amber-700">${Number(m.vh) || 0} h</span><span class="text-xs text-slate-400">Détails +</span></summary>
      <div class="px-4 pb-4 text-sm border-t border-slate-100 pt-3"><p>${E(m.competence || '')}</p>
        <ul class="list-disc pl-5 mt-2 text-xs text-slate-600">${m.ueas.map(u => `<li><b>${E(u.code)}</b> – ${E(u.title)} <span class="text-slate-400">(${u.vh} h • ${E(u.trimester || '')})</span></li>`).join('')}</ul>
        <button class="btn btn-p mt-3" data-f3-open="${E(m.id)}">Ouvrir le module et ses options</button></div></details>`).join('')
      : '<p class="text-sm text-slate-500">Aucun module F3 enregistré pour cette classe.</p>';
    $('f3-module-list').querySelectorAll('[data-f3-open]').forEach(b => b.addEventListener('click', () => window.selectModule(b.dataset.f3Open, true)));
  }

  /* ---------- 2. Navigation : masquer/afficher correctement les vues « Programme » ---------- */
  function hideProg() {
    ['view-programme-f2', 'view-programme-f3'].forEach(id => { const e = $(id); if (e) e.classList.add('hidden'); });
    ['nav-programme-f2', 'nav-programme-f3'].forEach(id => { const e = $(id); if (e) e.classList.remove('on'); });
  }
  function showF3() {
    ensureUI();
    document.querySelectorAll('main > section[id^="view-"]').forEach(e => e.classList.add('hidden'));
    $('view-programme-f3').classList.remove('hidden');
    document.querySelectorAll('.dr-item').forEach(b => b.classList.remove('on'));
    $('nav-programme-f3').classList.add('on');
    if ($('top-title')) $('top-title').textContent = 'Programme officiel F3';
    if (window.appState) appState.activeTab = 'programme-f3';
    if (typeof toggleDrawer === 'function') toggleDrawer(false);
    renderF3(); window.scrollTo({top: 0});
    if (window.lucide) try { lucide.createIcons(); } catch (e) {}
  }
  const prevSwitch = window.switchTab;
  window.switchTab = function (t) {
    if (t === 'programme-f3') { showF3(); return; }
    hideProg();
    const r = prevSwitch.apply(this, arguments);
    if (t === 'programme-f2' && window.appState) appState.activeTab = 'programme-f2';
    return r;
  };
  try { switchTab = window.switchTab; } catch (e) {}

  /* ---------- 3. Ouvrir réellement un module (menu, accueil, vues Programme) ---------- */
  const prevSelect = window.selectModule;
  if (typeof prevSelect === 'function') {
    window.selectModule = function (id, sw) {
      const jump = sw !== false;
      if (jump && window.appState) appState.activeTab = '';   // force le passage par l'onglet « Détail du module »
      const r = prevSelect.apply(this, arguments);
      if (jump) {
        if (typeof toggleDrawer === 'function') toggleDrawer(false);   // referme le menu latéral
        setTimeout(() => {
          const p = $('module-detail-panel') || $('view-dashboard');
          if (p) p.scrollIntoView({behavior: 'smooth', block: 'start'});
        }, 60);
      }
      return r;
    };
    try { selectModule = window.selectModule; } catch (e) {}
  }

  /* ---------- 4. Initialisation + rafraîchissement quand les modules changent ---------- */
  const go = () => { try { ensureUI(); } catch (e) { console.error(e); } };
  const prevDrawer = window.renderQuickModuleBar;
  if (typeof prevDrawer === 'function' && !prevDrawer.__v15) {
    const w = function () { const r = prevDrawer.apply(this, arguments); go(); const v = $('view-programme-f3'); if (v && !v.classList.contains('hidden')) renderF3(); return r; };
    w.__v15 = true; window.renderQuickModuleBar = w;
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();
  window.addEventListener('load', go);
})();
