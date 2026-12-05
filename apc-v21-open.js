/* APC-Studio v21 — accès libre (sans compte), base documentaire partagée (Firestore),
   balayage du menu, recherche web sans clé, boutons « Voir les détails ». */
(function () {
  'use strict';
  if (window.__apcV21) return; window.__apcV21 = true;
  const $ = id => document.getElementById(id);
  const E = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
  const toast = (m, t) => { try { showToast(m, t || 'info'); } catch (e) {} };
  const CH = 700000, MAXFILE = 9e6, MAXTEXT = 150000;

  /* ---------- 1. Firebase : session anonyme silencieuse (aucun compte à créer) ---------- */
  let db = null, authP = Promise.resolve(null);
  try {
    if (window.firebase && window.APC_FIREBASE_CONFIG) {
      if (!firebase.apps.length) firebase.initializeApp(window.APC_FIREBASE_CONFIG);
      db = firebase.firestore();
      const a = firebase.auth();
      authP = new Promise(res => {
        let done = false; const fin = u => { if (!done) { done = true; res(u); } };
        a.onAuthStateChanged(u => { if (u) fin(u); else a.signInAnonymously().catch(() => fin(null)); });
        setTimeout(() => fin(null), 12000);
      });
    }
  } catch (e) { console.warn('Firebase indisponible', e); }

  /* ---------- 2. Base documentaire partagée ---------- */
  const L = {put: KB.put.bind(KB), all: KB.all.bind(KB)};
  const inflight = new Set();
  const toB64 = blob => new Promise((res, rej) => { const r = new FileReader(); r.onload = () => res(String(r.result).split(',')[1] || ''); r.onerror = rej; r.readAsDataURL(blob); });
  const plain = d => { const c = Object.assign({}, d); delete c.originalFile; delete c.remote; delete c.createdAt; delete c.synced; if (typeof c.text === 'string') c.text = c.text.slice(0, MAXTEXT); return JSON.parse(JSON.stringify(c)); };

  async function sync(d) {
    if (!db || d.remote || inflight.has(d.id)) return;
    inflight.add(d.id);
    try {
      const u = await authP;
      if (!u) { toast('Base en ligne injoignable : document gardé sur cet appareil, envoi au prochain chargement.', 'warning'); return; }
      let b64 = '';
      const f = d.originalFile;
      if (f instanceof Blob) { if (f.size > MAXFILE) toast('Fichier > 9 Mo : seul le texte est partagé.', 'warning'); else b64 = await toB64(f); }
      const parts = []; for (let i = 0; i < b64.length; i += CH) parts.push(b64.slice(i, i + CH));
      const meta = plain(d); meta.nparts = parts.length; meta.mime = (f && f.type) || ''; meta.size = (f && f.size) || 0; meta.filename = d.filename || '';
      meta.createdAt = firebase.firestore.FieldValue.serverTimestamp();
      const ref = db.collection('kb').doc(d.id);
      try { await ref.set(meta); } catch (e) { if (!/permission/i.test(String(e.code || e.message))) throw e; }
      for (let i = 0; i < parts.length; i++) await ref.collection('parts').doc(String(i)).set({n: i, d: parts[i]}).catch(() => {});
      await L.put(Object.assign({}, d, {remote: true, synced: true}));
      toast('Document enregistré dans la base partagée.', 'success');
    } catch (e) { console.warn('sync', e); toast('Envoi vers la base en ligne impossible (réseau ou règles Firebase).', 'warning'); }
    finally { inflight.delete(d.id); }
  }

  let last = 0, remCache = [];
  KB.put = async function (d) { const r = await L.put(d); sync(d); return r; };
  KB.del = async function () { toast('Les documents importés sont conservés dans la base et ne peuvent pas être supprimés.', 'info'); };
  KB.all = async function () {
    const loc = await L.all();
    if (db && Date.now() - last > 15000) {
      try {
        const snap = await Promise.race([db.collection('kb').get(), new Promise((_, rj) => setTimeout(() => rj(new Error('timeout')), 9000))]);
        remCache = snap.docs.map(x => Object.assign({}, x.data(), {remote: true})); last = Date.now();
        for (const r of remCache) { if (!loc.find(x => x.id === r.id)) { const c = Object.assign({}, r); delete c.createdAt; if (r.nparts > 0) c.originalFile = new Blob([''], {type: r.mime || ''}); try { await L.put(c); loc.push(c); } catch (e) {} } }
        loc.filter(x => !x.remote && !remCache.find(r => r.id === x.id)).forEach(x => sync(x));
      } catch (e) { /* hors ligne : on garde la copie locale */ }
    }
    const map = new Map();
    remCache.forEach(r => { const c = Object.assign({}, r); delete c.createdAt; if (r.nparts > 0) c.originalFile = new Blob([''], {type: r.mime || ''}); c.filename = r.filename || r.title; map.set(r.id, c); });
    loc.forEach(l => { const m = map.get(l.id); if (!m || (l.originalFile && l.originalFile.size > 0)) map.set(l.id, Object.assign({}, m || {}, l, m ? {remote: true} : {})); });
    return Array.from(map.values());
  };
  window.delDoc = async function () { toast('Les documents importés sont conservés dans la base et ne peuvent pas être supprimés.', 'info'); };

  const od = window.apcDownloadLocal;
  window.apcDownloadLocal = async function (id) {
    const d = (await KB.all()).find(x => x.id === id);
    if (d && d.remote && d.nparts > 0 && db) {
      try {
        toast('Téléchargement en cours…', 'info');
        let s = ''; for (let i = 0; i < d.nparts; i++) { const sn = await db.collection('kb').doc(id).collection('parts').doc(String(i)).get(); s += sn.data().d; }
        const blob = await (await fetch('data:' + (d.mime || 'application/octet-stream') + ';base64,' + s)).blob();
        const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = String(d.filename || d.title || 'document').replace(/[\\/:*?"<>|]/g, '_');
        document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 30000); return;
      } catch (e) { toast('Téléchargement impossible : ' + e.message, 'error'); return; }
    }
    if (od) return od(id);
  };

  /* ---------- 3. Balayage : glisser de gauche à droite ouvre le menu latéral ---------- */
  let sx = 0, sy = 0, ok = false;
  document.addEventListener('touchstart', e => {
    const t = e.touches[0]; sx = t.clientX; sy = t.clientY;
    ok = !(e.target.closest && e.target.closest('input,textarea,select,table,pre,[data-noswipe]'));
  }, {passive: true});
  document.addEventListener('touchend', e => {
    if (!ok) return; const t = e.changedTouches[0], dx = t.clientX - sx, dy = t.clientY - sy;
    if (Math.abs(dx) < 60 || Math.abs(dy) > Math.abs(dx) * 0.7) return;
    const dr = $('drawer'); if (!dr || typeof toggleDrawer !== 'function') return;
    const open = !dr.classList.contains('-translate-x-full');
    if (!open && dx > 0 && sx <= window.innerWidth * 0.4) toggleDrawer(true);
    else if (open && dx < 0) toggleDrawer(false);
  }, {passive: true});

  /* ---------- 4. « Voir les détails » : défile jusqu'au détail de la classe et l'ouvre ---------- */
  document.addEventListener('click', e => {
    if (!(e.target.closest && e.target.closest('#f2-class-cards button'))) return;
    setTimeout(() => {
      const l = $('f2-module-list'); if (!l) return;
      const f = l.querySelector('details'); if (f) f.open = true;
      l.scrollIntoView({behavior: 'smooth', block: 'start'});
    }, 80);
  });

  /* ---------- 5. Recherche complémentaire sans clé, dans l'application ---------- */
  const oldRun = window.runSearch;
  window.runSearch = async function () {
    if (oldRun) await oldRun.apply(this, arguments);
    let has = false;
    try { has = !!(typeof apiKey !== 'undefined' && apiKey) || !!(window.APC_FREE && APC_FREE.cfg().geminiKeys.length); } catch (e) {}
    if (has) return;
    const q = ($('sr-q').value || '').trim(), box = $('sr-web'); if (!q || !box) return;
    box.innerHTML = '<div class="card p-8 text-sm text-slate-500 text-center">Recherche en cours (sans clé)…</div>';
    let txt = '', wiki = '';
    try {
      const r = await fetch('https://text.pollinations.ai/openai', {method: 'POST', headers: {'Content-Type': 'application/json'}, body: JSON.stringify({model: 'searchgpt', messages: [{role: 'system', content: 'Assistant de recherche pédagogique (Électronique/Électrotechnique, MINESEC Cameroun). Réponds en français, en Markdown, avec sources.'}, {role: 'user', content: q}]})});
      const d = await r.json(); txt = (d.choices && d.choices[0] && d.choices[0].message && d.choices[0].message.content) || '';
    } catch (e) {}
    try {
      const r = await fetch('https://fr.wikipedia.org/w/api.php?action=query&format=json&origin=*&generator=search&gsrlimit=3&gsrsearch=' + encodeURIComponent(q) + '&prop=extracts%7Cinfo&exintro=1&explaintext=1&exchars=900&inprop=url');
      const d = await r.json(); wiki = Object.values((d.query && d.query.pages) || {}).map(p => '### ' + p.title + '\n' + p.extract + '\n[' + p.fullurl + '](' + p.fullurl + ')').join('\n\n');
    } catch (e) {}
    const md = [txt, wiki && '## Wikipédia\n' + wiki].filter(Boolean).join('\n\n');
    if (!md) { box.innerHTML = '<div class="card p-5 text-xs text-red-700">Recherche impossible pour le moment (réseau ou service indisponible).</div>'; return; }
    window._srRaw = md; window._srQ = q;
    const html = (window.marked ? marked.parse(md.replace(/</g, '&lt;')) : '<pre>' + E(md) + '</pre>');
    box.innerHTML = '<div class="card p-5"><div class="flex justify-between items-center mb-3"><h3 class="font-extrabold text-sm">Résultat web (sans clé)</h3><button class="btn" onclick="saveSearch()">Enregistrer dans la bibliothèque</button></div><div class="prose max-w-none text-sm">' + html + '</div></div>';
  };
})();
