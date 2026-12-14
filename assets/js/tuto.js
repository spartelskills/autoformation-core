document.addEventListener("DOMContentLoaded", function() {
  const toggleButtons = document.querySelectorAll(".btn-toggle-resultat");
  
  toggleButtons.forEach(function(btn) {
    btn.addEventListener("click", function() {
      let currentElem = this;
      let nextElem = currentElem.nextElementSibling;
      
      if (!nextElem && currentElem.parentElement && currentElem.parentElement.tagName === 'P') {
          nextElem = currentElem.parentElement.nextElementSibling;
      }

      let targetIframe = null;

      while (nextElem) {
        if (nextElem.classList && nextElem.classList.contains("tuto-resultat")) {
            targetIframe = nextElem;
            break;
        }
        if (nextElem.querySelector && nextElem.querySelector('.tuto-resultat')) {
            targetIframe = nextElem.querySelector('.tuto-resultat');
            break;
        }
        nextElem = nextElem.nextElementSibling;
      }
      
      if (targetIframe) {
        let wrapper = targetIframe.closest('.iframe-wrapper');
        let elementToToggle = wrapper ? wrapper : targetIframe;
        
        elementToToggle.classList.toggle("show");
        
        if (elementToToggle.classList.contains("show")) {
          this.textContent = "Masquer le résultat";
        } else {
          this.textContent = "Afficher le résultat";
        }
      } else {
          console.error("Impossible de trouver l'élément tuto-resultat associé à ce bouton.");
      }
    });
  });

  // --- Solution de Référence d'Atelier (Toggle) ---
  const solutionToggleBtns = document.querySelectorAll(".btn-toggle-solution");
  solutionToggleBtns.forEach(function(btn) {
    btn.addEventListener("click", function() {
      const containerId = btn.getAttribute("aria-controls");
      const container = document.getElementById(containerId) || (btn.closest(".tuto-solution-section") && btn.closest(".tuto-solution-section").querySelector(".tuto-solution-container"));
      if (!container) return;

      const isHidden = container.hasAttribute("hidden");
      const textElem = btn.querySelector(".tuto-solution-toggle-text");
      const arrowElem = btn.querySelector(".tuto-solution-toggle-arrow");

      if (isHidden) {
        container.removeAttribute("hidden");
        btn.setAttribute("aria-expanded", "true");
        btn.classList.add("is-active");
        if (textElem) textElem.textContent = "Masquer la solution de référence de l'atelier";
        if (arrowElem) arrowElem.textContent = "▲";
      } else {
        container.setAttribute("hidden", "");
        btn.setAttribute("aria-expanded", "false");
        btn.classList.remove("is-active");
        if (textElem) textElem.textContent = "Afficher la solution de référence de l'atelier";
        if (arrowElem) arrowElem.textContent = "▼";
      }
    });
  });

  // --- UI/UX Customizations (Sidebar & Action Bar) ---

  // 1. Sidebar Toggle
  const sidebar = document.getElementById('tuto-sidebar');
  const sidebarToggleBtn = document.getElementById('tuto-sidebar-toggle');
  const sidebarOpenBtn = document.getElementById('tuto-sidebar-open-btn');

  if (sidebar) {
    const savedSidebarState = localStorage.getItem('tutoSidebarState');
    if (savedSidebarState === 'collapsed') {
      sidebar.classList.add('collapsed');
    }

    function toggleSidebar() {
      sidebar.classList.toggle('collapsed');
      if (sidebar.classList.contains('collapsed')) {
        localStorage.setItem('tutoSidebarState', 'collapsed');
      } else {
        localStorage.setItem('tutoSidebarState', 'expanded');
      }
    }

    if (sidebarToggleBtn) sidebarToggleBtn.addEventListener('click', toggleSidebar);
    if (sidebarOpenBtn) sidebarOpenBtn.addEventListener('click', toggleSidebar);
  }

  // 2. Floating Action Bar Position
  const actionBar = document.getElementById('tuto-action-bar');
  const actionBarPosBtn = document.getElementById('tuto-action-bar-pos-btn');

  if (actionBar && actionBarPosBtn) {
    const savedActionBarPos = localStorage.getItem('tutoActionBarPos');
    if (savedActionBarPos === 'top') {
      actionBar.classList.add('pos-top');
    }

    actionBarPosBtn.addEventListener('click', function() {
      actionBar.classList.toggle('pos-top');
      if (actionBar.classList.contains('pos-top')) {
        localStorage.setItem('tutoActionBarPos', 'top');
      } else {
        localStorage.setItem('tutoActionBarPos', 'bottom');
      }
    });
  }

  // 3. Floating Action Bar Pin/Unpin
  const actionBarPinBtn = document.getElementById('tuto-action-bar-pin-btn');

  if (actionBar && actionBarPinBtn) {
    const savedActionBarPin = localStorage.getItem('tutoActionBarPin');
    if (savedActionBarPin === 'unpinned') {
      actionBar.classList.add('unpinned');
      actionBarPinBtn.style.opacity = '0.5';
    }

    actionBarPinBtn.addEventListener('click', function() {
      actionBar.classList.toggle('unpinned');
      if (actionBar.classList.contains('unpinned')) {
        localStorage.setItem('tutoActionBarPin', 'unpinned');
        actionBarPinBtn.style.opacity = '0.5';
      } else {
        localStorage.setItem('tutoActionBarPin', 'pinned');
        actionBarPinBtn.style.opacity = '1';
      }
    });
  }

  // 4. Barre d'aide IA (3 personnalités + Copier prompt + Lancement ChatGPT / Claude / Gemini / Perplexity)
  const aiBar = document.getElementById('tuto-ai-bar');
  if (aiBar) {
    const personaSelect = document.getElementById('tuto-ai-persona');
    const copyBtn = document.getElementById('btn-copy-ai-prompt');
    const statusEl = document.getElementById('tuto-ai-status');
    const aiLinks = aiBar.querySelectorAll('.tuto-ai-link');

    const AI_PERSONAS = {
      essentiel: {
        role: 'Tu es un Coach Essentiel (synthétique et direct) pour des apprenants en développement web/mobile (niveau Bac+2).',
        consignes: [
          '1. Résume l\'objectif de ce tutoriel en 2 ou 3 phrases très simples.',
          '2. Explique uniquement les 3 notions clés essentielles à retenir.',
          '3. Donne un exemple court et concret pour illustrer. Ne pose pas de questions, explique directement.'
        ]
      },
      tuteur: {
        role: 'Tu es un Tuteur Pas-à-Pas (pédagogique et bienveillant) pour des apprenants en développement web/mobile (niveau Bac+2).',
        consignes: [
          '1. Explique l\'objectif et chaque étape du tutoriel pas-à-pas en français simple (A2/B1).',
          '2. Utilise des analogies concrètes et explique clairement le rôle de chaque commande et bout de code.',
          '3. Ne pose pas de questions : explique tout clairement du début à la fin.'
        ]
      },
      expert: {
        role: 'Tu es un Mentor Expert (technique et approfondi) pour des développeurs en formation professionnalisante (niveau Bac+2).',
        consignes: [
          '1. Explique en détail le fonctionnement interne, les choix d\'architecture et le "pourquoi" de chaque étape.',
          '2. Détaille les erreurs ou pièges fréquents à éviter et les bonnes pratiques professionnelles.',
          '3. Ne pose pas de questions : fournis une explication complète et structurée.'
        ]
      }
    };

    if (personaSelect) {
      const savedPersona = localStorage.getItem('tutoAiPersona');
      if (savedPersona && AI_PERSONAS[savedPersona]) {
        personaSelect.value = savedPersona;
      }
      personaSelect.addEventListener('change', function() {
        localStorage.setItem('tutoAiPersona', personaSelect.value);
      });
    }

    function buildAiPrompt(maxContentLength) {
      const personaKey = (personaSelect && AI_PERSONAS[personaSelect.value]) ? personaSelect.value : 'tuteur';
      const persona = AI_PERSONAS[personaKey];
      const id = aiBar.dataset.tutoId || '';
      const title = aiBar.dataset.tutoTitle || document.title;
      const ua = aiBar.dataset.tutoUa || '';
      const domaine = aiBar.dataset.tutoDomaine || '';
      const contentEl = document.querySelector('.tuto-content');
      let rawText = contentEl ? contentEl.innerText.replace(/\s+\n/g, '\n').trim() : '';
      if (maxContentLength && rawText.length > maxContentLength) {
        rawText = rawText.slice(0, maxContentLength) + '\n... [Contenu tronqué pour l\'URL, collez le prompt complet depuis le presse-papiers]';
      }

      return [
        persona.role,
        'Aide-moi à comprendre ce tutoriel :',
        '- Code : ' + id + (ua ? ' | UA : ' + ua : '') + (domaine ? ' | Domaine : ' + domaine : ''),
        '- Titre : ' + title,
        '- Lien : ' + window.location.href,
        '',
        'Consignes :'
      ].concat(persona.consignes, [
        '',
        'Contenu du tutoriel :',
        rawText
      ]).join('\n');
    }

    function copyToClipboard(text, message) {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function() {
          if (statusEl) statusEl.textContent = message;
        }).catch(function() {});
      } else {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand('copy'); } catch (e) {}
        document.body.removeChild(ta);
        if (statusEl) statusEl.textContent = message;
      }
      if (statusEl) {
        setTimeout(function() { statusEl.textContent = ''; }, 3500);
      }
    }

    if (copyBtn) {
      copyBtn.addEventListener('click', function() {
        const fullPrompt = buildAiPrompt(0);
        copyToClipboard(fullPrompt, 'Prompt copié dans le presse-papiers !');
      });
    }

    aiLinks.forEach(function(link) {
      link.addEventListener('click', function() {
        const provider = link.dataset.aiProvider;
        const fullPrompt = buildAiPrompt(0);
        const urlPrompt = encodeURIComponent(buildAiPrompt(1400));

        copyToClipboard(fullPrompt, 'Prompt copié ! Collez-le si besoin (Ctrl+V).');

        if (provider === 'chatgpt') {
          link.href = 'https://chatgpt.com/?q=' + urlPrompt;
        } else if (provider === 'claude') {
          link.href = 'https://claude.ai/new?q=' + urlPrompt;
        } else if (provider === 'perplexity') {
          link.href = 'https://www.perplexity.ai/search?q=' + urlPrompt;
        } else if (provider === 'gemini') {
          link.href = 'https://gemini.google.com/app';
        }
      });
    });
  }

});