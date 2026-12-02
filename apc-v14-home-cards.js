/* APC-Studio v14 — accueil : cartes de classe (titre, heures, image, objectifs) */
(function () {
  'use strict';
  if (window.__apcV14) return; window.__apcV14 = true;
  const $ = id => document.getElementById(id);
  const E = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const norm = s => String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const LV = {'2nde': {n: 'SECONDE', o: 1}, '1ere': {n: 'PREMIÈRE', o: 2}, 'tle': {n: 'TERMINALE', o: 3}};
  const SP = {
    F2: {name: 'Électronique', c: '#7c3aed', soft: '#f3e8ff', bar: '#a855f7', chip: 'Électronique'},
    F3: {name: 'Électrotechnique', c: '#d97706', soft: '#fef3c7', bar: '#f59e0b', chip: 'Électrotechnique'}
  };
  const IMG = {
    'F2-2nde': 'images/f2-seconde.jpg', 'F2-1ere': 'images/f2-premiere.jpg', 'F2-tle': 'images/f2-terminale.jpg',
    'F3-2nde': 'images/f3-seconde.jpg', 'F3-1ere': 'images/f3-premiere.jpg', 'F3-tle': 'images/f3-terminale.jpg',
    'F2-ref': 'images/f2-parcours-electronique.png'
  };
  /* Objectifs : textes connus ; à défaut, déduits des titres des modules (rien d'inventé). */
  const OBJ = {
    'F2-1ere': {t: 'approfondir et réaliser des systèmes.', l: [
      'Approfondir la mécatronique.', 'Développer les installations électriques, électroniques et solaires.',
      'Approfondir les systèmes électroniques embarqués.', 'Produire des cartes électroniques.',
      'Réaliser des systèmes embarqués programmables.', 'Développer les compétences en maintenance électrique et électronique.',
      'Effectuer le stage professionnel de 150 heures.']},
    'F2-2nde': {t: 'découvrir, mesurer et construire les premiers circuits.', l: [
      'Culture du métier et QHSE.', 'Mesures électriques et électroniques.', 'Circuits simples et énergie solaire.', 'Premiers kits et systèmes embarqués.']},
    'F2-tle': {t: 'maîtriser les systèmes complexes et préparer l’insertion.', l: [
      'Systèmes électroniques complexes.', 'Réseaux et communications.', 'Automatisation et production.', 'Automobile, développement et insertion.']}
  };
  const specOf = m => { const s = norm((m.group || '') + ' ' + (m.cls || '') + ' ' + (m.source || ''));
    return /\bf3\b|electrotechnique/.test(s) ? 'F3' : (/\bf2\b|electronique|cu_f2/.test(s) ? 'F2' : ''); };
  const lvlOf = m => { const s = norm((m.group || '') + ' ' + (m.cls || ''));
    if (/\b(2nde|seconde|2de)\b/.test(s)) return '2nde'; if (/\b(1ere|premiere)\b/.test(s)) return '1ere';
    if (/\b(tle|terminale)\b/.test(s)) return 'tle'; return ''; };
  function build() {
    const gs = {};
    (typeof appState !== 'undefined' && appState.modules || []).forEach(m => {
      const sp = specOf(m), lv = lvlOf(m);
      const k = sp ? sp + '-' + (lv || 'ref') : 'autres';
      (gs[k] = gs[k] || {k, sp, lv, l: []}).l.push(m);
    });
    const ord = g => g.sp === 'F2' ? (g.lv ? LV[g.lv].o : 0) : g.sp === 'F3' ? 10 + (g.lv ? LV[g.lv].o : 0) : 99;
    return Object.values(gs).sort((a, b) => ord(a) - ord(b));
  }
  const done = (m, u) => !!(appState.completedUeas && appState.completedUeas[m.id + '::' + u.code]);
  function card(g) {
    const sp = SP[g.sp] || {name: 'Autres modules', c: '#0284c7', soft: '#e0f2fe', bar: '#38bdf8', chip: 'Modules'};
    const label = g.lv ? LV[g.lv].n + ' ' + g.sp : g.sp ? 'RÉFÉRENTIEL ' + g.sp : 'AUTRES MODULES';
    const vh = g.l.reduce((a, m) => a + (Number(m.vh) || 0), 0);
    const tot = g.l.reduce((a, m) => a + m.ueas.length, 0), dn = g.l.reduce((a, m) => a + m.ueas.filter(u => done(m, u)).length, 0);
    const p = tot ? Math.round(dn / tot * 100) : 0;
    const img = IMG[g.k];
    const o = OBJ[g.k];
    const bullets = o ? o.l : g.l.filter(m => m.code !== 'C17').slice(0, 6).map(m => m.shortName || m.title);
    const lead = o ? o.t : 'réaliser les modules du parcours.';
    const rows = g.l.map(m => { const d = m.ueas.filter(u => done(m, u)).length, q = m.ueas.length ? Math.round(d / m.ueas.length * 100) : 0;
      return `<div style="border:1px solid ${sp.soft};border-radius:16px;padding:10px 12px;background:#fff">
        <div style="display:flex;justify-content:space-between;gap:8px;align-items:baseline"><b style="font-family:monospace;color:${sp.c}">${E(m.code)}</b><span style="font-size:11px;font-weight:700;color:#64748b">${Number(m.vh) || 0} h • ${m.ueas.length} UEA</span></div>
        <div style="font-size:13px;font-weight:700;color:#0f172a;margin:2px 0 6px">${E(m.title)}</div>
        <details style="font-size:11px;color:#475569"><summary style="cursor:pointer;font-weight:700">Détails des UEA</summary><ul style="margin:4px 0 0 16px;list-style:disc">${m.ueas.map(u => `<li><b>${E(u.code)}</b> – ${E(u.title)} <span style="color:#94a3b8">(${u.vh} h)</span></li>`).join('')}</ul></details>
        <div style="height:6px;border-radius:9px;background:#e2e8f0;margin:8px 0;overflow:hidden"><div style="height:100%;width:${q}%;background:#10b981"></div></div>
        <div style="display:flex;gap:8px"><button class="btn btn-p" style="flex:1;justify-content:center" onclick="selectModule('${m.id}',true)">Ouvrir</button><button class="btn" onclick="openEditModule('${m.id}')" title="Modifier"><i data-lucide="pencil" class="w-4 h-4"></i></button></div></div>`; }).join('');
    return `<article class="card" style="padding:18px 16px;border-radius:24px">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:10px">
        <h3 style="margin:0;font-size:18px;font-weight:800;letter-spacing:.01em;color:#0f172a">${E(label)}</h3>
        <span style="white-space:nowrap;font-size:13px;font-weight:700;color:${sp.c};background:${sp.soft};border-radius:999px;padding:5px 12px">${vh} heures</span></div>
      ${img ? `<div style="position:relative;margin-top:12px;border-radius:22px;overflow:hidden;background:${sp.soft}"><img src="${img}" alt="${E(label)}" loading="lazy" style="display:block;width:100%;height:210px;object-fit:cover;object-position:${g.lv === '1ere' ? '50%' : g.lv === 'tle' ? '85%' : '15%'} 30%">
        <span style="position:absolute;left:12px;bottom:12px;background:rgba(15,23,42,.65);color:#fff;font-size:12px;font-weight:700;border-radius:999px;padding:6px 14px;backdrop-filter:blur(6px)">${E(sp.chip)}</span></div>` : ''}
      <p style="margin:16px 0 6px;font-size:16px;font-weight:800;color:#0f172a">Objectif : ${E(lead)}</p>
      <ul style="margin:0;padding-left:20px;list-style:disc;font-size:15px;line-height:1.55;color:#1e293b">${bullets.map(b => `<li>${E(b)}</li>`).join('')}</ul>
      <div style="margin-top:14px;display:flex;justify-content:space-between;font-size:12px;font-weight:700;color:#64748b"><span>${g.l.length} module(s) • ${tot} UEA</span><span>${p} % réalisé</span></div>
      <div style="height:7px;border-radius:9px;background:#e2e8f0;margin-top:5px;overflow:hidden"><div style="height:100%;width:${p}%;background:#10b981"></div></div>
      <details style="margin-top:14px"><summary style="cursor:pointer;list-style:none;text-align:center;font-weight:800;font-size:14px;color:${sp.c};background:${sp.soft};border-radius:14px;padding:10px">Voir les modules ▾</summary>
        <div style="display:grid;gap:10px;margin-top:10px">${rows}</div></details>
    </article>`;
  }
  function render() {
    const box = $('home-modules'); if (!box || typeof appState === 'undefined') return;
    box.className = 'grid gap-4 md:grid-cols-2 xl:grid-cols-3';
    box.innerHTML = build().map(card).join('');
    if (window.lucide) try { lucide.createIcons(); } catch (e) {}
  }
  const prev = window.renderHome;
  if (typeof prev === 'function') {
    window.renderHome = function () { const r = prev.apply(this, arguments); try { render(); } catch (e) { console.error(e); } return r; };
    try { renderHome = window.renderHome; } catch (e) {}
  }
  const go = () => { try { render(); } catch (e) {} };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();
  window.addEventListener('load', go);
})();
