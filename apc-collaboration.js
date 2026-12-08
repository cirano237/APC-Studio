/* ==========================================================
   APC STUDIO - SYSTEME COLLABORATIF CENTRALISE
   Administrateur : cirano237e@gmail.com
   Firebase Authentication + Firestore + Storage
   ========================================================== */
(function () {
  "use strict";
  const ADMIN = "cirano237e@gmail.com";
  const $ = id => document.getElementById(id);
  let auth, db, storage, currentUser = null;
  let isAdmin = false;
  const esc = value => String(value || "").replace(
    /[&<>"']/g,
    c => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    })[c]
  );
  function notify(message, type = "info") {
    if (typeof showToast === "function") {
      showToast(message, type);
    } else {
      alert(message);
    }
  }
  // ----------------------------------------------------------
  // 1. INITIALISATION FIREBASE
  // ----------------------------------------------------------
  try {
    if (!firebase.apps.length) {
      firebase.initializeApp(window.APC_FIREBASE_CONFIG);
    }
    auth = firebase.auth();
    db = firebase.firestore();
    storage = firebase.storage();
  } catch (error) {
    console.error("Erreur Firebase :", error);
    alert("Impossible de connecter APC Studio à Firebase.");
    return;
  }
  // ----------------------------------------------------------
  // 2. INTERFACE DE CONNEXION
  // ----------------------------------------------------------
  const style = document.createElement("style");
  style.textContent = `
    #apc-auth-overlay {
      position:fixed; inset:0; z-index:10000;
      background:#111827; display:none;
      align-items:center; justify-content:center;
      padding:18px;
    }
    #apc-auth-card {
      background:white; width:100%; max-width:430px;
      border-radius:22px; padding:28px;
      box-shadow:0 20px 70px #0005;
    }
    #apc-auth-card input {
      width:100%; padding:13px; border:1px solid #cbd5e1;
      border-radius:10px; margin:7px 0;
      color:#111827;
    }
    .apc-auth-btn {
      width:100%; padding:13px; border-radius:10px;
      font-weight:800; margin-top:10px;
      cursor:pointer;
    }
    #apc-account-bar {
      display:flex; align-items:center; gap:7px;
    }
    #apc-admin-panel {
      position:fixed; inset:0; z-index:9998;
      background:#0f172a99; display:none;
      align-items:center; justify-content:center;
      padding:12px;
    }
    #apc-admin-content {
      width:100%; max-width:850px;
      max-height:90vh; overflow:auto;
      background:white; border-radius:18px; padding:20px;
    }
    .apc-proposal {
      border:1px solid #e2e8f0;
      border-radius:12px; padding:14px;
      margin:12px 0;
    }
    #btn-delete-module {
      display:none !important;
    }
    @media(max-width:600px) {
      #apc-account-bar button {
        font-size:10px; padding:7px;
      }
    }
  `;
  document.head.appendChild(style);
  document.body.insertAdjacentHTML("beforeend", `
    <div id="apc-auth-overlay">
      <div id="apc-auth-card">
        <div style="text-align:center;margin-bottom:20px">
          <div style="font-size:35px">📚</div>
          <h1 style="font-size:25px;font-weight:900;color:#1e1b4b">
            APC Studio
          </h1>
          <p style="font-size:12px;color:#64748b">
            Plateforme pédagogique collaborative MINESEC
          </p>
        </div>
        <button id="apc-google-login"
          class="apc-auth-btn"
          style="background:#fff;border:1px solid #cbd5e1;color:#111827">
          🌐 Continuer avec Google
        </button>
        <div style="text-align:center;margin:15px;color:#94a3b8">
          OU AVEC VOTRE ADRESSE E-MAIL
        </div>
        <input id="apc-email"
          type="email"
          placeholder="Adresse e-mail">
        <input id="apc-password"
          type="password"
          placeholder="Mot de passe">
        <button id="apc-email-login"
          class="apc-auth-btn"
          style="background:#4338ca;color:white">
          Se connecter
        </button>
        <button id="apc-register"
          class="apc-auth-btn"
          style="background:#059669;color:white">
          Créer un compte
        </button>
        <p id="apc-auth-message"
          style="font-size:12px;color:#64748b;margin-top:15px;text-align:center">
          La connexion est nécessaire pour accéder aux ressources.
        </p>
      </div>
    </div>
    <div id="apc-admin-panel">
      <div id="apc-admin-content">
        <div style="display:flex;justify-content:space-between;gap:10px">
          <div>
            <h2 style="font-size:22px;font-weight:900;color:#1e1b4b">
              Administration APC Studio
            </h2>
            <p style="font-size:12px;color:#64748b">
              Validation des propositions pédagogiques
            </p>
          </div>
          <button id="apc-admin-close"
            class="apc-auth-btn"
            style="background:#fee2e2;color:#991b1b;width:auto">
            Fermer
          </button>
        </div>
        <div id="apc-pending-list">
          Chargement des propositions...
        </div>
      </div>
    </div>
  `);
  // Barre de compte
  const header = $("topbar");
  if (header) {
    const bar = document.createElement("div");
    bar.id = "apc-account-bar";
    bar.className = "px-3 py-2 justify-end";
    bar.innerHTML = `
      <span id="apc-user-label"
        style="font-size:11px;color:#64748b"></span>
      <button id="apc-login-open"
        style="background:#e0e7ff;color:#3730a3;border-radius:8px;padding:8px;font-size:11px;font-weight:800">
        Connexion / Contribution
      </button>
      <button id="apc-admin-open"
        style="display:none;background:#f59e0b;color:#111827;
        border-radius:8px;padding:8px;font-size:11px;font-weight:800">
        Administration
      </button>
      <button id="apc-logout"
        style="background:#fee2e2;color:#991b1b;
        border-radius:8px;padding:8px;font-size:11px;font-weight:800">
        Déconnexion
      </button>
    `;
    header.appendChild(bar);
  }
  // ----------------------------------------------------------
  // 3. AUTHENTIFICATION GOOGLE ET E-MAIL
  // ----------------------------------------------------------
  $("apc-google-login").onclick = async () => {
    try {
      const provider = new firebase.auth.GoogleAuthProvider();
      await auth.signInWithPopup(provider);
    } catch (e) {
      $("apc-auth-message").textContent =
        "Connexion Google impossible : " + e.message;
    }
  };
  $("apc-email-login").onclick = async () => {
    const email = $("apc-email").value.trim();
    const password = $("apc-password").value;
    try {
      await auth.signInWithEmailAndPassword(email, password);
    } catch (e) {
      $("apc-auth-message").textContent =
        "Erreur de connexion : " + e.message;
    }
  };
  $("apc-register").onclick = async () => {
    const email = $("apc-email").value.trim();
    const password = $("apc-password").value;
    if (password.length < 8) {
      notify("Utilisez au moins 8 caractères pour le mot de passe.", "warning");
      return;
    }
    try {
      await auth.createUserWithEmailAndPassword(email, password);
      notify("Votre compte a été créé.", "success");
    } catch (e) {
      $("apc-auth-message").textContent =
        "Création impossible : " + e.message;
    }
  };
  $("apc-logout").onclick = () => auth.signOut();
  $("apc-login-open").onclick = () => {
    $("apc-auth-overlay").style.display = "flex";
  };
  // ----------------------------------------------------------
  // 4. GESTION DES UTILISATEURS
  // ----------------------------------------------------------
  async function onUserChanged(user) {
    if (user && user.isAnonymous) {
      await auth.signOut();
      return;
    }
    currentUser = user || null;
    isAdmin = !!(
      user && user.email && user.email.toLowerCase() === ADMIN
    );
    // Les ressources publiées sont consultables sans compte.
    $("apc-auth-overlay").style.display = "none";
    $("apc-login-open").style.display = user ? "none" : "inline-block";
    $("apc-logout").style.display = user ? "inline-block" : "none";
    $("apc-admin-open").style.display = isAdmin ? "block" : "none";
    $("apc-user-label").textContent = user ? (user.displayName || user.email) : "Visiteur";
    if (isAdmin) notify("Bienvenue dans l'espace administrateur.", "success");
    await loadApprovedModules();
    await refreshDocuments();
  }
  auth.onAuthStateChanged(onUserChanged);
  // ----------------------------------------------------------
  // 5. ENREGISTREMENT DES PROPOSITIONS
  // ----------------------------------------------------------
  function makeId() {
    return "apc-" + Date.now() + "-" +
      Math.random().toString(36).slice(2, 10);
  }
  function safeFileName(name) {
    return String(name || "document")
      .replace(/[\\/:*?"<>|]/g, "_")
      .slice(0, 150);
  }
  async function submitProposal(data) {
    if (!currentUser) {
      notify("Connectez-vous pour envoyer une contribution. La consultation reste libre.", "warning");
      $("apc-auth-overlay").style.display = "flex";
      return false;
    }
    const id = makeId();
    const file = data.originalFile instanceof Blob
      ? data.originalFile : null;
    const record = {
      type: data.type || "document",
      title: String(data.title || "Document sans titre").slice(0, 290),
      kind: data.kind || "ressource",
      meta: data.meta || "",
      module: data.module || "",
      exam: data.exam || "",
      role: data.role || "",
      text: String(data.text || "").slice(0, 150000),
      ownerId: currentUser.uid,
      ownerEmail: currentUser.email || "",
      status: "pending",
      filename: file ? safeFileName(file.name) :
        safeFileName(data.filename || ""),
      mime: file ? file.type : "",
      size: file ? file.size : 0,
      createdAt: firebase.firestore.FieldValue.serverTimestamp()
    };
    if (data.moduleData) {
      record.moduleData = data.moduleData;
    }
    const ref = db.collection("submissions").doc(id);
    try {
      await ref.set(record);
      if (file) {
        if (file.size > 15 * 1024 * 1024) {
          throw new Error("Le fichier dépasse la limite de 15 Mo.");
        }
        const bucket = window.APC_FIREBASE_CONFIG.storageBucket;
        if (!bucket || bucket.includes("REMPLACER")) {
          throw new Error("Le bucket Firebase Storage doit être configuré.");
        }
        const path =
          "submissions/" + currentUser.uid + "/" +
          id + "/" + record.filename;
        await storage.ref(path).put(file, {
          contentType: file.type || "application/octet-stream"
        });
        await ref.update({
          storagePath: path,
          filename: record.filename,
          mime: file.type,
          size: file.size
        });
      }
      notify(
        "Proposition envoyée. Elle attend maintenant la validation de l'administrateur.",
        "success"
      );
      return id;
    } catch (e) {
      console.error(e);
      notify("Erreur lors de la soumission : " + e.message, "error");
      return false;
    }
  }
  // ----------------------------------------------------------
  // 6. BIBLIOTHEQUE CENTRALE
  // ----------------------------------------------------------
  if (typeof KB !== "undefined") {
    KB.put = async function (doc) {
      return submitProposal({
        ...doc,
        type: "document"
      });
    };
    KB.all = async function () {
      if (!currentUser) return [];
      try {
        const snap = await db.collection("library")
          .orderBy("publishedAt", "desc")
          .limit(300)
          .get();
        return snap.docs.map(d => ({
          ...d.data(),
          id: d.id,
          remote: true,
          approved: true
        }));
      } catch (e) {
        console.error("Lecture bibliothèque :", e);
        notify("Impossible de charger la bibliothèque centrale.", "error");
        return [];
      }
    };
    KB.del = async function (id) {
      if (!isAdmin) {
        notify("Seul l'administrateur peut supprimer un document.", "warning");
        return;
      }
      const ref = db.collection("library").doc(id);
      const snap = await ref.get();
      if (!snap.exists) return;
      const data = snap.data();
      if (data.storagePath) {
        try {
          await storage.ref(data.storagePath).delete();
        } catch (e) {
          console.warn("Fichier Storage :", e);
        }
      }
      await ref.delete();
    };
  }
  // ----------------------------------------------------------
  // 7. IMPORTATION DE FICHIERS
  // ----------------------------------------------------------
  window.loadDocFiles = async function (kind, input) {
    const files = Array.from(input.files || []);
    for (const file of files) {
      try {
        const text = await extractText(file);
        if (!text) {
          notify(file.name + " : aucun texte exploitable.", "warning");
          continue;
        }
        await submitProposal({
          type: "document",
          kind,
          title: file.name.replace(/\.[^.]+$/, ""),
          filename: file.name,
          originalFile: file,
          text,
          meta: "Document importé"
        });
      } catch (e) {
        notify(file.name + " : " + e.message, "error");
      }
    }
    input.value = "";
  };
  window.addDoc = async function (kind) {
    const text = $(kind + "-text").value.trim();
    if (!text) {
      notify("Veuillez saisir un contenu.", "warning");
      return;
    }
    const result = await submitProposal({
      type: "document",
      kind,
      title: $(kind + "-title").value || "Document sans titre",
      meta: $(kind + "-meta").value,
      module: $(kind + "-mod").value,
      text
    });
    if (result) {
      ["title", "meta", "text"].forEach(k => {
        $(kind + "-" + k).value = "";
      });
      await window.renderKB(kind);
    }
  };
  window.delDoc = async function (id, kind) {
    if (!isAdmin) {
      notify("La suppression est réservée à l'administrateur.", "warning");
      return;
    }
    if (!confirm("Supprimer définitivement ce document publié ?")) return;
    await KB.del(id);
    await renderKB(kind);
  };
  // ----------------------------------------------------------
  // 8. SOUMISSION DES MODULES PAR IA
  // ----------------------------------------------------------
  window.apcCreateSelected = async function () {
    const selected = [
      ...document.querySelectorAll(".apc-sel")
    ].filter(c => c.checked)
      .map(c => window._apcCandidates[Number(c.dataset.i)]);
    if (!selected.length) {
      notify("Sélectionnez au moins un module.", "warning");
      return;
    }
    let count = 0;
    for (const c of selected) {
      const id = makeId();
      const moduleData = {
        id: "mod-" + id,
        code: c.code,
        title: c.title,
        shortName: String(c.title).slice(0, 28),
        competence: c.competence || c.title,
        vh: Number(c.vh) || 30,
        credits: 0,
        complexity: "—",
        trimesters: [...new Set(
          (c.ueas || []).map(u => u.trimester || "T1")
        )],
        cls: c.cls || "",
        source: "Proposition soumise à validation",
        isCustom: true,
        ueas: c.ueas || [],
        teacherExpectations: [],
        context: []
      };
      const result = await submitProposal({
        type: "module",
        title: c.code + " — " + c.title,
        text: JSON.stringify(moduleData),
        moduleData
      });
      if (result) count++;
    }
    if ($("apc-preview")) $("apc-preview").classList.add("hidden");
    if (typeof closeImportModal === "function") closeImportModal();
    notify(count + " proposition(s) de module envoyée(s) à l'administration.", "success");
  };
  // ----------------------------------------------------------
  // 9. SOUMISSION DES MODULES MANUELS
  // ----------------------------------------------------------
  window.saveManualModule = async function () {
    const code = $("man-code").value.trim() || "C-NEW";
    const title = $("man-title").value.trim();
    const competence = $("man-comp").value.trim() || title;
    const vh = Number($("man-vh").value) || 60;
    const credits = Number($("man-credits").value) || 4;
    if (!title) {
      notify("L'intitulé du module est obligatoire.", "warning");
      return;
    }
    const ueas = $("man-ueas").value.split("\n")
      .map(line => line.split("|").map(x => x.trim()))
      .filter(p => p[0])
      .map(p => ({
        code: p[0],
        title: p[1] || title,
        element: competence,
        vh: Number(p[2]) || vh,
        trimester: p[3] || "1.1",
        criteria: [
          "Respect des normes de sécurité et qualité",
          "Conformité au cahier des charges"
        ]
      }));
    const moduleData = {
      id: "mod-" + makeId(),
      code,
      title,
      shortName: title.slice(0, 28),
      competence,
      vh,
      credits,
      complexity: "—",
      trimesters: [...new Set(ueas.map(u => u.trimester))],
      source: "Proposition manuelle",
      isCustom: true,
      ueas: ueas.length ? ueas : [{
        code: code + ".1",
        title,
        element: competence,
        vh,
        trimester: "1.1",
        criteria: ["Maîtrise de la compétence"]
      }],
      teacherExpectations: [],
      context: []
    };
    const result = await submitProposal({
      type: "module",
      title: code + " — " + title,
      text: JSON.stringify(moduleData),
      moduleData
    });
    if (result) closeImportModal();
  };
  // ----------------------------------------------------------
  // 10. CHARGEMENT DES MODULES VALIDES
  // ----------------------------------------------------------
  async function loadApprovedModules() {
    if (typeof appState === "undefined") return;
    try {
      const snap = await db.collection("modules").get();
      // Conserver les modules locaux officiels F2/F3 et les modules de stage.
      // Les modules validés dans Firestore sont ajoutés sans effacer les données locales.
      snap.docs.forEach(doc => {
        const moduleData = doc.data();
        if (!appState.modules.some(m => m.id === doc.id)) {
          appState.modules.push({
            ...moduleData,
            id: doc.id,
            isCustom: true,
            approved: true
          });
        }
      });
      if (!appState.modules.some(
        m => m.id === appState.activeModuleId
      )) {
        appState.activeModuleId =
          appState.modules[0]?.id || "";
      }
      saveStateToStorage();
      renderAll();
    } catch (e) {
      console.error("Chargement des modules :", e);
    }
  }
  // Empêcher les utilisateurs de supprimer les modules
  window.deleteCurrentModuleIfCustom = async function () {
    if (!isAdmin) {
      notify("Les modules sont protégés contre la suppression.", "warning");
      return;
    }
    const module = appState.modules.find(
      m => m.id === appState.activeModuleId
    );
    if (!module || !module.isCustom) return;
    if (!confirm("Supprimer définitivement ce module publié ?")) return;
    await db.collection("modules").doc(module.id).delete();
    appState.modules = appState.modules.filter(
      m => m.id !== module.id
    );
    appState.activeModuleId = appState.modules[0]?.id || "";
    saveStateToStorage();
    renderAll();
    notify("Module supprimé.", "success");
  };
  window.deleteModule = function (id) {
    if (!isAdmin) {
      notify("Action réservée à l'administrateur.", "warning");
      return;
    }
    appState.activeModuleId = id;
    window.deleteCurrentModuleIfCustom();
  };
  window.saveEditModule = function () {
    notify("La modification des modules publiés doit être effectuée par l'administrateur.", "warning");
  };
  // ----------------------------------------------------------
  // 11. TABLEAU DE BORD ADMINISTRATEUR
  // ----------------------------------------------------------
  $("apc-admin-open").onclick = async () => {
    if (!isAdmin) return;
    $("apc-admin-panel").style.display = "flex";
    await loadPending();
  };
  $("apc-admin-close").onclick = () => {
    $("apc-admin-panel").style.display = "none";
  };
  async function loadPending() {
    if (!isAdmin) return;
    const box = $("apc-pending-list");
    box.innerHTML = "Chargement...";
    try {
      const snap = await db.collection("submissions")
        .orderBy("createdAt", "desc")
        .limit(100)
        .get();
      if (snap.empty) {
        box.innerHTML = `
          <div style="padding:35px;text-align:center;color:#64748b">
            <div style="font-size:35px">✓</div>
            Aucune proposition en attente.
          </div>
        `;
        return;
      }
      box.innerHTML = snap.docs.map(doc => {
        const d = doc.data();
        return `
          <div class="apc-proposal">
            <div style="display:flex;justify-content:space-between;gap:8px">
              <strong>${esc(d.title)}</strong>
              <span style="font-size:11px;color:#d97706">
                EN ATTENTE
              </span>
            </div>
            <p style="font-size:12px;color:#64748b;margin-top:8px">
              Type : ${esc(d.type)}
              <br>
              Auteur : ${esc(d.ownerEmail)}
              <br>
              Fichier : ${esc(d.filename || "Texte seul")}
            </p>
            <details style="margin-top:10px">
              <summary style="cursor:pointer;color:#4338ca;font-size:12px;font-weight:bold">
                Consulter le contenu
              </summary>
              <pre style="white-space:pre-wrap;font-size:11px;max-height:200px;overflow:auto">${esc(d.text)}</pre>
            </details>
            <div style="display:flex;gap:8px;margin-top:14px">
              <button onclick="APC_ADMIN.approve('${doc.id}')"
                style="background:#059669;color:white;padding:10px;border-radius:8px;font-weight:bold">
                ✓ Valider et publier
              </button>
              <button onclick="APC_ADMIN.reject('${doc.id}')"
                style="background:#fee2e2;color:#991b1b;padding:10px;border-radius:8px;font-weight:bold">
                Refuser
              </button>
            </div>
          </div>
        `;
      }).join("");
    } catch (e) {
      box.textContent = "Erreur : " + e.message;
    }
  }
  // ----------------------------------------------------------
  // 12. VALIDATION DEFINITIVE
  // ----------------------------------------------------------
  window.APC_ADMIN = {
    async approve(id) {
      if (!isAdmin) return;
      const ref = db.collection("submissions").doc(id);
      const snap = await ref.get();
      if (!snap.exists) return;
      const d = snap.data();
      try {
        if (d.type === "module") {
          const moduleData = d.moduleData;
          if (!moduleData || !moduleData.id) {
            throw new Error("Données du module invalides.");
          }
          await db.collection("modules")
            .doc(moduleData.id)
            .set({
              ...moduleData,
              approved: true,
              approvedBy: currentUser.email,
              publishedAt: firebase.firestore.FieldValue.serverTimestamp()
            });
        } else {
          const published = { ...d };
          delete published.ownerEmail;
          published.status = "approved";
          published.approvedBy = currentUser.email;
          published.publishedAt =
            firebase.firestore.FieldValue.serverTimestamp();
          await db.collection("library").doc(id).set(published);
        }
        await ref.delete();
        notify("Proposition validée et publiée.", "success");
        await loadPending();
        await loadApprovedModules();
        await refreshDocuments();
      } catch (e) {
        notify("Publication impossible : " + e.message, "error");
      }
    },
    async reject(id) {
      if (!isAdmin) return;
      if (!confirm("Refuser cette proposition définitivement ?")) return;
      const ref = db.collection("submissions").doc(id);
      const snap = await ref.get();
      if (!snap.exists) return;
      const d = snap.data();
      try {
        if (d.storagePath) {
          await storage.ref(d.storagePath).delete();
        }
        await ref.delete();
        notify("Proposition refusée.", "success");
        await loadPending();
      } catch (e) {
        notify("Erreur : " + e.message, "error");
      }
    }
  };
  // ----------------------------------------------------------
  // 13. ACTUALISATION DE LA BIBLIOTHEQUE
  // ----------------------------------------------------------
  async function refreshDocuments() {
    try {
      if (typeof renderKB === "function") {
        await renderKB("sujet");
        await renderKB("ressource");
      }
      if (typeof renderLibrary === "function") {
        renderLibrary();
      }
    } catch (e) {
      console.warn(e);
    }
  }
  // ----------------------------------------------------------
  // 14. TELECHARGEMENT DES DOCUMENTS APPROUVES
  // ----------------------------------------------------------
  window.apcDownloadLocal = async function (id) {
    try {
      const snap = await db.collection("library").doc(id).get();
      if (!snap.exists) {
        notify("Document introuvable.", "warning");
        return;
      }
      const d = snap.data();
      if (d.storagePath) {
        const url = await storage.ref(d.storagePath).getDownloadURL();
        const link = document.createElement("a");
        link.href = url;
        link.download = d.filename || d.title || "document";
        link.target = "_blank";
        document.body.appendChild(link);
        link.click();
        link.remove();
      } else {
        const blob = new Blob(
          [d.text || ""],
          { type: "text/plain;charset=utf-8" }
        );
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.download = (d.title || "document") + ".txt";
        link.click();
        URL.revokeObjectURL(url);
      }
    } catch (e) {
      notify("Téléchargement impossible : " + e.message, "error");
    }
  };
  // ----------------------------------------------------------
  // 15. GESTION DES DETAILS F2
  // ----------------------------------------------------------
  document.addEventListener("click", event => {
    const button = event.target.closest("#f2-class-cards button");
    if (!button) return;
    setTimeout(() => {
      const list = $("f2-module-list");
      if (!list) return;
      const first = list.querySelector("details");
      if (first) first.open = true;
      list.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    }, 150);
  });
  // ----------------------------------------------------------
  // 16. GESTION DES MODULES DANS LE MENU
  // ----------------------------------------------------------
  const oldQuickModules = window.renderQuickModuleBar;
  if (oldQuickModules) {
    window.renderQuickModuleBar = function () {
      oldQuickModules();
      if (!isAdmin) {
        document.querySelectorAll(
          '#drawer-modules button[onclick^="deleteModule"],' +
          '#drawer-modules button[onclick^="openEditModule"]'
        ).forEach(button => button.remove());
      }
    };
  }
  // ----------------------------------------------------------
  // 17. GESTION DE LA NAVIGATION MOBILE
  // ----------------------------------------------------------
  let startX = 0;
  let startY = 0;
  document.addEventListener("touchstart", event => {
    startX = event.touches[0].clientX;
    startY = event.touches[0].clientY;
  }, { passive: true });
  document.addEventListener("touchend", event => {
    const dx = event.changedTouches[0].clientX - startX;
    const dy = event.changedTouches[0].clientY - startY;
    if (Math.abs(dx) < 70 || Math.abs(dy) > Math.abs(dx) * 0.7) return;
    if (typeof toggleDrawer !== "function") return;
    const drawer = $("drawer");
    if (!drawer) return;
    const open = !drawer.classList.contains("-translate-x-full");
    if (!open && dx > 0 && startX < window.innerWidth * 0.4) {
      toggleDrawer(true);
    }
    if (open && dx < 0) {
      toggleDrawer(false);
    }
  }, { passive: true });
})();
