APC-Studio v10 (2 décembre 2026)

Rappel v5
- Progressions F2 (2nde, 1ère, Tle) ajoutées à égalité avec F3.
- Boutons déroulants par classe / niveau (menu et accueil) avec détails.
- Import : PDF, PDF scanné (OCR), Word .docx, images ; lecture complète par segments ; détection multi-modules ; fusion des UEA/modules répétés ; prévisualisation et sélection.
- Module C3 Mécatronique (extrait référentiel) retiré.

Nouveautés v6
- Téléchargement des documents locaux et des anciens sujets : les anciens en texte (.txt), les nouveaux dans leur format d'origine (PDF, Word, image...).
- Les fichiers d'origine importés sont conservés sur l'appareil et restent téléchargeables après rechargement.

Nouveautés v7
- Consultation intégrale des documents locaux : toutes les pages, pas seulement la première (« Lire tout »).
- PDF affichés page par page, texte intégral sans troncature.

Nouveautés v8
- Épreuves : recherche de références d'annales en ligne quand Google est activé, sources conservées avec l'épreuve.
- Cours : développés avec explications progressives, exemples et corrigés détaillés.

Installation
- Ouvrir index.html, ou héberger le dossier et l'installer comme application (PWA).

Nouveautés v9
- Moteur IA gratuit et illimité (menu : « Moteur IA gratuit & illimité ») :
  1) clés Gemini gratuites en rotation (une par ligne) avec bascule automatique de modèle ;
  2) modèle local Ollama / LM Studio, hors-ligne, sans quota ;
  3) service Internet sans clé (Pollinations) et moteur compatible OpenAI facultatif ;
  Quand un quota est atteint, l'application passe à la source suivante ; si tout est saturé, elle attend et reprend seule.
- Ressources locales et/ou Internet : base documentaire locale + recherche Internet (Google avec clé Gemini, Wikipédia sinon).
- Nouveau bouton « Programme annuel d'un module » (menu et panneau Fiche de progression) : répartition des UEA sur l'année,
  séances, trimestres, évaluations, congés ; enrichissement IA facultatif ; impression/PDF, Word, CSV, bibliothèque.
- Épreuves : longueur du sujet respectée (calée sur le sujet modèle importé, sinon sur la durée et le type d'épreuve) avec ajustement automatique.
- Cours : rédaction chapitre par chapitre avec longueur minimale par partie, prolongement automatique, niveau de développement au choix
  (Standard / Développé / Très développé).

Ollama : installer, puis « ollama pull qwen2.5:7b » et définir OLLAMA_ORIGINS=* avant de relancer Ollama.

Correctifs v9b
- La génération ne démarre plus toute seule : les raccourcis « Générer un cours / une évaluation » ouvrent l'écran, remplissent les choix et mettent en évidence le bouton ; il faut appuyer soi-même sur « Générer ».
- Une confirmation est demandée avant de relancer une génération quand un document est déjà affiché (protège le quota).
- Cours et épreuves : bouton « Fermer / Ouvrir le document » dans la barre d'outils du document.

Nouveautés v9c
- Menu « Moteur IA gratuit » : nouvelle section « Autres IA gratuites » avec Mistral, Cerebras, Groq et OpenRouter.
  Il suffit de coller la clé (inscription gratuite sur le site du service) ; l'adresse et un modèle par défaut sont déjà remplis.
- Boutons « Lister les modèles » (récupère les modèles réellement disponibles) et « Tester » pour chaque service.
- Ordre d'essai : Gemini, puis Mistral, Cerebras, Groq, OpenRouter, puis moteur personnalisé, Internet sans clé, modèle local.
  Quand un quota est atteint, l'application passe automatiquement au suivant ; si une source refuse plusieurs fois de suite, elle la met en pause plus longtemps.

Correctifs v9d
- Épreuves : les directives écrites dans le champ « Orientation et directives impératives » sont désormais appliquées et contrôlées.
  Exemple : « chaque question vaut entre 0,5 et 1 point » -> plage de points imposée à l'IA, nombre de questions ajusté (20 à 40 pour 20 points),
  vérification automatique après génération et correction automatique (3 essais). Les directives sont aussi rappelées lors de « Modifier l'épreuve à la demande ».
- « Ouvrir l'épreuve / le corrigé » : le document s'ouvre dans l'application (plus de nouvelle fenêtre).
  Bouton « ← Retour à l'application », touche Échap et bouton Retour du téléphone pour en sortir sans relancer l'appli.

Correctif v9e
- Directive « le barème varie entre 0 et 1 point » désormais comprise (0 -> plancher de 0,25 pt) ; les points doivent réellement varier (0,25 ; 0,5 ; 0,75 ; 1), sinon l'épreuve est refusée et corrigée automatiquement.

Nouveautés v10 : Claude intégré
- Bouton « ✦ Claude » (en bas à droite, et dans le menu) : chat plein écran sur téléphone, fenêtre flottante sur ordinateur, réponses en direct (flux), bouton Stop.
- Claude voit, au choix (cases à cocher) : le module actif et ses UEA, le document de cours / d'épreuve affiché, des extraits de la base documentaire.
- Chaque réponse peut être copiée ou enregistrée dans la base documentaire.
- Claude est aussi une source du moteur IA (Moteur IA > section 0) : il peut produire les cours, épreuves et programmes à la place des moteurs gratuits
  (case « L'utiliser en premier » ; sinon il sert de dernier recours quand les sources gratuites sont saturées).
- Configuration : clé API sur console.anthropic.com (service payant à l'usage, crédit à ajouter), à coller dans Moteur IA > section 0, puis « Tester Claude ».
  La clé reste sur l'appareil. Modèle par défaut : claude-sonnet-5-5 (claude-haiku-5-5 plus économique, claude-opus-5-5 plus puissant).
- N'envoyez pas de données personnelles d'élèves (noms, notes) à un service en ligne.

MISE A JOUR F2 – PROGRAMME OFFICIEL
- Ajout d'une rubrique « Programme officiel F2 » dans le menu latéral.
- Présentation des objectifs de Seconde, Première et Terminale avec une illustration dédiée au parcours.
- Détail déroulant des compétences C1 à C16 et des volumes horaires issus du logigramme du guide.
- Tableau des séquences 1.1 à 3.5. Les séquences ne sont pas assimilées arbitrairement aux trimestres : vérifier les fiches UEA pour la répartition trimestrielle.
- Les éventuelles divergences entre logigramme et fiches de compétences restent signalées pour validation pédagogique.


VERSION 13 — INTÉGRATION F3
- Ajout des sélecteurs Seconde, Première et Terminale F3 dans les générateurs de cours et d'évaluations.
- Filtrage des modules F3 selon la classe, également dans la fiche de progression.
- Ajout du module C17 Stage en entreprise : 150 h en Première F3 et 150 h en Terminale F3, sans inventer de découpage détaillé en UEA.
- Ajout de trois illustrations F3 dédiées aux groupes de classe.
- Cache PWA renouvelé en version 13.
Note : la ventilation détaillée des séances du stage n'est pas fournie par la fiche annuelle intégrée ; la progression générée pour ce module est une proposition à adapter par l'enseignant.

Correctif v15
- Nouveau bouton « Programme officiel F3 » dans le menu (à côté de « Programme officiel F2 ») : vue par classe (2nde, 1ère, Tle F3), volumes horaires, modules et UEA détaillés, bouton « Ouvrir le module et ses options ».
- Clic sur un module dans le menu latéral : le menu se referme, l'application passe sur « Détail du module » (boutons Générer un cours / une évaluation, UEA, etc.) et défile jusqu'au module, y compris depuis les pages Programme F2 / F3.


Nouveautés v16 — Complétude du référentiel F3
- Restauration des 17 modules officiels F3 (C1 à C17), avec leur intitulé et leur compétence.
- Répartition des modules selon le tableau officiel d'organisation pédagogique :
  Seconde : 540 h ; Première : 615 h ; Terminale : 660 h ; total cycle : 1815 h.
- Les modules multi-classes sont présents séparément dans chaque classe avec le volume horaire propre à cette classe.
- Ajout d'une synthèse de contenu, d'activités pédagogiques et de critères d'évaluation par module.
- C10 Systèmes automatisés : 0 h en Seconde, 45 h en Première, 75 h en Terminale.
- C17 Stage en entreprise : 150 h en Première et 150 h en Terminale.
- Conservation des modules F2 et des modules personnalisés F3 non codifiés C1 à C17.
- Note de transparence : la synthèse UEA intégrée facilite les générateurs ; elle ne remplace pas la ventilation détaillée officielle des UEA du Référentiel de formation.
