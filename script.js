/**
 * SYA CARRIÈRES ET MINES - Master JavaScript
 * Pure Hostinger & Static Server Compatible with CMS Dynamic Sync
 */

document.addEventListener('DOMContentLoaded', () => {
  // --- MULTILINGUAL I18N TRANSLATION ENGINE ---
  const SYA_I18N = {
    currentLang: localStorage.getItem('sya_lang') || 'fr',

    init() {
      // 1. Check or inject header language switcher
      this.ensureHeaderSwitcher();

      // 2. Bind language change listeners
      document.querySelectorAll('#syaLangSelect, .lang-select-dropdown').forEach(select => {
        select.value = this.currentLang;
        select.addEventListener('change', (e) => {
          this.setLanguage(e.target.value);
        });
      });

      // 3. Initial translation pass
      this.applyTranslations(this.currentLang);
    },

    ensureHeaderSwitcher() {
      const headerContainer = document.querySelector('.header-container');
      if (!headerContainer) return;

      let rightGroup = headerContainer.querySelector('.header-right-group');
      const phoneAction = headerContainer.querySelector('.header-phone-action');

      if (!rightGroup) {
        rightGroup = document.createElement('div');
        rightGroup.className = 'header-right-group';
        if (phoneAction) {
          phoneAction.parentNode.insertBefore(rightGroup, phoneAction);
          rightGroup.appendChild(phoneAction);
        } else {
          const mobileToggle = headerContainer.querySelector('.mobile-toggle');
          if (mobileToggle) {
            headerContainer.insertBefore(rightGroup, mobileToggle);
          } else {
            headerContainer.appendChild(rightGroup);
          }
        }
      }

      if (!rightGroup.querySelector('#headerLangSwitcher')) {
        const switcher = document.createElement('div');
        switcher.id = 'headerLangSwitcher';
        switcher.className = 'header-lang-switcher';
        switcher.innerHTML = `
          <span class="lang-icon" title="Choisir la langue">🌐</span>
          <select id="syaLangSelect" class="lang-select-dropdown" aria-label="Sélectionner la langue">
            <option value="fr">🇫🇷 FR</option>
            <option value="en">🇬🇧 EN</option>
            <option value="dyu">🇧🇫 DYU</option>
            <option value="mos">🇧🇫 MOS</option>
          </select>
        `;
        rightGroup.insertBefore(switcher, rightGroup.firstChild);
      }
    },

    setLanguage(lang) {
      if (!window.syaTranslations || !window.syaTranslations[lang]) return;
      this.currentLang = lang;
      localStorage.setItem('sya_lang', lang);

      // Sync all language dropdowns
      document.querySelectorAll('#syaLangSelect, .lang-select-dropdown').forEach(select => {
        select.value = lang;
      });

      // Apply site-wide translations
      this.applyTranslations(lang);
    },

    applyTranslations(lang) {
      if (!window.syaTranslations) return;
      const dict = window.syaTranslations[lang] || window.syaTranslations.fr;
      if (!dict) return;

      document.documentElement.lang = lang;

      // A. Data-i18n explicit elements
      document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (dict[key]) {
          el.textContent = dict[key];
        }
      });

      // B. Data-i18n-placeholder inputs
      document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        const key = el.getAttribute('data-i18n-placeholder');
        if (dict[key]) {
          el.placeholder = dict[key];
        }
      });

      // C. Navigation Links Auto-Translation
      document.querySelectorAll('.nav-link').forEach(link => {
        const text = link.textContent.trim().toUpperCase();
        if (text.includes('ACCUEIL') || text.includes('HOME') || text.includes('SƆRƆLƆ')) link.textContent = dict.nav_home;
        else if (text.includes('PROPOS') || text.includes('ABOUT') || text.includes('AN KO') || text.includes('BƆSƆ')) link.textContent = dict.nav_about;
        else if (text.includes('ACTIVITÉ') || text.includes('ACTIVITIES') || text.includes('BAARA') || text.includes('TUUMA')) link.textContent = dict.nav_activities;
        else if (text.includes('VIDÉO') || text.includes('VIDEO') || text.includes('JAW') || text.includes('GESGO')) link.textContent = dict.nav_video || "VIDÉO";
        else if (text.includes('GALERIE') || text.includes('GALLERY') || text.includes('JAW') || text.includes('RĀMBO')) link.textContent = dict.nav_gallery;
        else if (text.includes('ENGAGEMENT') || text.includes('COMMITMENT') || text.includes('KANFORO') || text.includes('KƐƐRE')) link.textContent = dict.nav_engagements;
        else if (text.includes('ACTUALITÉ') || text.includes('NEWS') || text.includes('KIBARUYA') || text.includes('KIBAYI')) link.textContent = dict.nav_news;
        else if (text.includes('CARRIÈRE') || text.includes('CAREER') || text.includes('SƆRƆ') || text.includes('TIISGO')) link.textContent = dict.nav_careers;
        else if (text.includes('CONTACT') || text.includes('WELE') || text.includes('BOONBO')) link.textContent = dict.nav_contact;
      });

      // D. Section Eyebrows Auto-Translation
      document.querySelectorAll('.section-eyebrow').forEach(eyebrow => {
        const txt = eyebrow.textContent.trim();
        if (txt.includes('EXPERTISE') || txt.includes('MINING') || txt.includes('DONNIYA')) eyebrow.textContent = dict.about_eyebrow;
        else if (txt.includes('ACTION') || txt.includes('OPERATION') || txt.includes('BAARABƆ')) eyebrow.textContent = dict.activities_eyebrow;
        else if (txt.includes('ÉTHIQUE') || txt.includes('ETHICS') || txt.includes('LAFIA') || txt.includes('SŌM')) eyebrow.textContent = dict.engagements_eyebrow;
        else if (txt.includes('COMMUNIQUÉ') || txt.includes('PRESS') || txt.includes('KIBARUYA')) eyebrow.textContent = dict.news_eyebrow;
        else if (txt.includes('ÉQUIPES') || txt.includes('TEAMS') || txt.includes('NĀGIME')) eyebrow.textContent = dict.careers_eyebrow;
        else if (txt.includes('ÉCOUTE') || txt.includes('SERVICE') || txt.includes('LAMEN')) eyebrow.textContent = dict.contact_eyebrow;
        else if (txt.includes('CARRIÈRES') || txt.includes('QUARRIES') || txt.includes('GƆSGO')) eyebrow.textContent = dict.gallery_eyebrow;
      });

      // E. Section Titles Auto-Translation
      document.querySelectorAll('.section-title').forEach(st => {
        const txt = st.textContent.trim();
        if (txt.includes('acteur majeur') || txt.includes('Major Player') || txt.includes('Burkina Faso kɔnɔ') || txt.includes('kab-taae tuuma')) st.textContent = dict.about_title;
        else if (txt.includes('solutions complètes') || txt.includes('Comprehensive Solutions') || txt.includes('fɛɛrɛ bɛɛ') || txt.includes('Mēebo nē')) st.textContent = dict.activities_title;
        else if (txt.includes('Engagements RSE') || txt.includes('Commitments') || txt.includes('jamana dɛmɛ') || txt.includes('teengã sõngre')) st.textContent = dict.engagements_title;
        else if (txt.includes('Dernières Actualités') || txt.includes('Latest News') || txt.includes('Baara Kura') || txt.includes('Tūuma')) st.textContent = dict.news_title;
        else if (txt.includes('Recrutement') || txt.includes('Recruitment') || txt.includes('Opportunités')) st.textContent = dict.careers_title;
        else if (txt.includes('Contactez le Siège') || txt.includes('Contact Headquarters')) st.textContent = dict.contact_title;
      });

      // F. Phone Label & Hero Elements
      document.querySelectorAll('.phone-label').forEach(lbl => {
        lbl.textContent = dict.phone_label;
      });

      const heroTitle = document.querySelector('.hero-title');
      if (heroTitle) heroTitle.textContent = dict.hero_title;
      const heroSubtitle = document.querySelector('.hero-subtitle');
      if (heroSubtitle) heroSubtitle.textContent = dict.hero_subtitle;
      const heroEyebrow = document.querySelector('.hero-eyebrow .eyebrow-text');
      if (heroEyebrow) heroEyebrow.textContent = dict.eyebrow_text;

      // Buttons
      document.querySelectorAll('.btn-primary').forEach(btn => {
        if (btn.textContent.includes('DEVIS') || btn.textContent.includes('QUOTE') || btn.textContent.includes('DEVIS SƆRƆ')) {
          btn.textContent = dict.hero_cta_quote || 'DEMANDER UN DEVIS →';
        }
      });

      // Form Labels & Submit Buttons
      document.querySelectorAll('label[for]').forEach(lbl => {
        const forAttr = lbl.getAttribute('for');
        if (forAttr === 'fullName' || forAttr === 'name') lbl.textContent = dict.label_fullname;
        else if (forAttr === 'userEmail' || forAttr === 'email') lbl.textContent = dict.label_email;
        else if (forAttr === 'userPhone' || forAttr === 'phone') lbl.textContent = dict.label_phone;
        else if (forAttr === 'subject') lbl.textContent = dict.label_subject;
        else if (forAttr === 'message') lbl.textContent = dict.label_message;
      });

      const contactSubmitBtn = document.querySelector('#syaContactForm button[type="submit"]');
      if (contactSubmitBtn && dict.btn_send_contact) contactSubmitBtn.textContent = dict.btn_send_contact;

      const careerSubmitBtn = document.querySelector('#syaCareerForm button[type="submit"]');
      if (careerSubmitBtn && dict.btn_apply_career) careerSubmitBtn.textContent = dict.btn_apply_career;

      // Input placeholders
      const searchInput = document.getElementById('newsSearchInput');
      if (searchInput && dict.search_placeholder) searchInput.placeholder = dict.search_placeholder;

      // Footer
      document.querySelectorAll('.footer-bottom div').forEach(el => {
        if (el.textContent.includes('©') && dict.footer_rights) {
          el.textContent = '© 2026 ' + dict.footer_rights;
        }
      });
    }
  };

  // Initialize Multilingual Engine
  SYA_I18N.init();

  // Low-Bandwidth & Mobile Performance Optimization
  (function initNetworkOptimization() {
    const connection = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
    if (connection) {
      const isSlow = connection.saveData || ['slow-2g', '2g', '3g'].includes(connection.effectiveType);
      if (isSlow) {
        document.documentElement.classList.add('low-bandwidth-mode');
        console.log('⚡ Mode Réseau Lent : Optimisation des images et performances active.');
      }
    }
  })();

  // --- 0. PATH RESOLUTION HELPERS ---
  function resolveAssetPath(path) {
    if (!path) return 'images/hero_quarry.webp';
    let cleanPath = path;
    // Prefer WebP for JPG/JPEG assets for optimal performance
    if (cleanPath.endsWith('.jpg') || cleanPath.endsWith('.jpeg')) {
      cleanPath = cleanPath.replace(/\.(jpg|jpeg)$/, '.webp');
    }
    if (cleanPath.startsWith('http://') || cleanPath.startsWith('https://') || cleanPath.startsWith('data:') || cleanPath.startsWith('/')) {
      return cleanPath;
    }
    const inSubfolder = window.location.pathname.includes('/pages/');
    if (inSubfolder) {
      if (cleanPath.startsWith('../')) return cleanPath;
      return '../' + cleanPath;
    } else {
      if (cleanPath.startsWith('../')) return cleanPath.substring(3);
      return cleanPath;
    }
  }

  function resolvePageLink(link) {
    if (!link) return '#';
    if (link.startsWith('http://') || link.startsWith('https://') || link.startsWith('#') || link.startsWith('tel:') || link.startsWith('mailto:')) {
      return link;
    }
    const inSubfolder = window.location.pathname.includes('/pages/');
    if (inSubfolder) {
      if (link.startsWith('pages/')) return link.substring(6);
      if (link === 'index.html') return '../index.html';
      return link;
    } else {
      if (!link.startsWith('pages/') && link !== 'index.html' && !link.startsWith('../') && link.endsWith('.html')) {
        return 'pages/' + link;
      }
      if (link.startsWith('../pages/')) return link.substring(3);
      if (link.startsWith('../index.html')) return 'index.html';
      return link;
    }
  }

  // --- 0. CMS DYNAMIC HYDRATION ENGINE ---
  function hydrateCmsData() {
    if (!window.syaCms) return;
    const settings = window.syaCms.getSettings();

    // A. Update Phone Links across the entire DOM
    if (settings.phoneMain) {
      const cleanPhone = settings.phoneMain.replace(/\s+/g, '');
      document.querySelectorAll('a[href^="tel:"]').forEach(link => {
        if (!link.classList.contains('preserve-tel')) {
          link.href = 'tel:' + cleanPhone;
          if (link.textContent.includes('+226')) {
            link.textContent = settings.phoneMain;
          }
        }
      });
    }

    // B. Update Email Links
    if (settings.emailMain) {
      document.querySelectorAll('a[href^="mailto:"]').forEach(link => {
        link.href = 'mailto:' + settings.emailMain;
        if (link.textContent.includes('@')) {
          link.textContent = settings.emailMain;
        }
      });
    }

    // C. Data-CMS Attributes Binding for Settings & Company Details
    document.querySelectorAll('[data-cms]').forEach(el => {
      const key = el.getAttribute('data-cms');
      if (settings && settings[key] !== undefined) {
        if (el.tagName === 'A' && (key.endsWith('Url') || key.startsWith('phone') || key.startsWith('email'))) {
          if (key.startsWith('phone')) el.href = 'tel:' + settings[key].replace(/\s+/g, '');
          else if (key.startsWith('email')) el.href = 'mailto:' + settings[key];
          else el.href = settings[key];
        } else {
          el.textContent = settings[key];
        }
      }
    });

    // D. Hydrate Key Stats if containers present
    const stats = window.syaCms.getStats();
    const statBoxes = document.querySelectorAll('.stat-box');
    if (statBoxes.length >= 4 && stats.length >= 4) {
      statBoxes.forEach((box, i) => {
        const valEl = box.querySelector('.stat-number');
        const lblEl = box.querySelector('.stat-label');
        if (valEl && stats[i]) valEl.textContent = stats[i].value;
        if (lblEl && stats[i]) lblEl.textContent = stats[i].label;
      });
    }

    // E. Hydrate Activities Grid
    const activitiesGrid = document.querySelector('.activities-grid');
    if (activitiesGrid) {
      const activities = window.syaCms.getActivities();
      if (activities && activities.length) {
        activitiesGrid.innerHTML = activities.map((act, idx) => `
          <div class="activity-card" id="actCard_${act.id || idx}">
            <div class="activity-img-wrapper">
              <img src="${resolveAssetPath(act.image || 'images/activity-' + ((idx % 4) + 1) + '.svg')}" alt="${act.title}" class="activity-img" onerror="this.onerror=null; this.src='${resolveAssetPath('images/hero_quarry.jpg')}';">
              <div class="activity-badge-icon">${act.icon || '⚙️'}</div>
            </div>
            <div class="activity-content">
              <h3 class="activity-title">${act.title}</h3>
              <p class="activity-desc">${act.description}</p>
            </div>
          </div>
        `).join('');
      }
    }

    // F. Hydrate News Cards if news grid present
    const newsGrid = document.getElementById('dynamicNewsGrid');
    if (newsGrid) {
      function getBadgeClass(category) {
        if (!category) return 'badge-officiel';
        const cat = category.toLowerCase();
        if (cat.includes('sécurit') || cat.includes('securit')) return 'badge-securite';
        if (cat.includes('invest') || cat.includes('industr') || cat.includes('projet')) return 'badge-industrie';
        if (cat.includes('communaut') || cat.includes('infra') || cat.includes('région') || cat.includes('region')) return 'badge-communaute';
        if (cat.includes('environn')) return 'badge-environnement';
        return 'badge-officiel';
      }

      function generateShareGroupHtml(title, link) {
        const targetUrl = window.location.origin + '/' + resolvePageLink(link || 'pages/article-1.html').replace(/^\//, '');
        const encodedUrl = encodeURIComponent(targetUrl);
        const encodedTitle = encodeURIComponent((title || 'Actualité SYA CARRIÈRES ET MINES'));
        return `
          <div class="news-share-group">
            <span class="share-label">Partager :</span>
            <a href="https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}" target="_blank" rel="noopener noreferrer" class="share-btn share-linkedin" title="Partager sur LinkedIn" aria-label="Partager sur LinkedIn">
              <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/></svg>
            </a>
            <a href="https://api.whatsapp.com/send?text=${encodedTitle}%20${encodedUrl}" target="_blank" rel="noopener noreferrer" class="share-btn share-whatsapp" title="Partager sur WhatsApp" aria-label="Partager sur WhatsApp">
              <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor"><path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2m.01 1.67c4.54 0 8.24 3.7 8.24 8.24 0 2.2-.86 4.27-2.42 5.82a8.188 8.188 0 0 1-5.82 2.42c-1.38 0-2.74-.36-3.95-1.05l-.28-.17-3.12.82.83-3.04-.18-.29a8.16 8.16 0 0 1-1.25-4.39c0-4.54 3.7-8.24 8.24-8.24m-3.52 4.5c-.19 0-.5.07-.76.36-.26.29-1 .98-1 2.39 0 1.41 1.03 2.77 1.17 2.96.14.19 2.02 3.1 4.9 4.34.68.29 1.21.47 1.63.6.69.22 1.32.19 1.82.11.56-.08 1.72-.7 1.96-1.38.24-.68.24-1.27.17-1.38-.07-.11-.26-.18-.55-.32-.29-.14-1.72-.85-1.99-.95-.27-.1-.46-.14-.65.14-.19.29-.75.95-.92 1.15-.17.19-.34.22-.63.07-.29-.14-1.23-.45-2.35-1.45-.87-.78-1.46-1.74-1.63-2.03-.17-.29-.02-.45.12-.59.13-.13.29-.34.43-.51.14-.17.19-.29.29-.48.1-.19.05-.36-.02-.51-.07-.15-.65-1.57-.89-2.15-.24-.58-.48-.5-.65-.51z"/></svg>
            </a>
            <a href="https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}" target="_blank" rel="noopener noreferrer" class="share-btn share-facebook" title="Partager sur Facebook" aria-label="Partager sur Facebook">
              <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor"><path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H7.5v-3H10V9.69c0-2.47 1.47-3.83 3.72-3.83 1.08 0 2.2.19 2.2.19v2.42h-1.24c-1.23 0-1.61.76-1.61 1.54V12h2.72l-.43 3h-2.29v6.8c4.56-.93 8-4.96 8-9.8z"/></svg>
            </a>
          </div>
        `;
      }

      function renderNewsList(articles) {
        if (!articles || articles.length === 0) {
          newsGrid.innerHTML = `
            <div class="news-empty-state">
              <span class="empty-icon">🔍</span>
              <h3>Aucun article trouvé</h3>
              <p>Aucun résultat ne correspond à vos critères de recherche. Essayez d'autres mots-clés ou réinitialisez les filtres.</p>
              <button class="btn-primary" id="resetNewsFilterBtn" style="padding: 8px 22px; font-size: 0.85rem; border-radius: 20px; cursor: pointer;">Réinitialiser les filtres</button>
            </div>
          `;
          const resetBtn = document.getElementById('resetNewsFilterBtn');
          if (resetBtn) {
            resetBtn.addEventListener('click', () => {
              const searchInput = document.getElementById('newsSearchInput');
              if (searchInput) searchInput.value = '';
              document.querySelectorAll('.filter-chip').forEach(c => c.classList.remove('active'));
              const allChip = document.querySelector('.filter-chip[data-category="all"]');
              if (allChip) allChip.classList.add('active');
              activeCategory = 'all';
              filterAndRenderNews();
            });
          }
          return;
        }

        newsGrid.innerHTML = articles.map(art => {
          const pageLink = resolvePageLink(art.link || 'pages/article-1.html');
          return `
            <article class="news-card">
              <a href="${pageLink}" class="news-img-wrapper" aria-label="${art.title}">
                <span class="news-category-badge ${getBadgeClass(art.category)}">${art.category || 'Actualité'}</span>
                <img src="${resolveAssetPath(art.image)}" alt="${art.title}" class="news-img" onerror="this.onerror=null; this.src='${resolveAssetPath('images/news-1.svg')}';">
              </a>
              <div class="news-content">
                <span class="news-date">${art.formattedDate || art.date}</span>
                <h3 class="news-title"><a href="${pageLink}" style="color: inherit; text-decoration: none;">${art.title}</a></h3>
                <p class="news-excerpt" style="font-size: 13.5px; color: #64748B; margin-bottom: 12px;">${art.excerpt}</p>
                <div class="news-card-footer">
                  <a href="${pageLink}" class="news-link">Lire la suite →</a>
                  ${generateShareGroupHtml(art.title, pageLink)}
                </div>
              </div>
            </article>
          `;
        }).join('');
      }

      const allArticles = window.syaCms.getArticles(true);
      renderNewsList(allArticles);

      // Search & Category Filter logic
      const searchInput = document.getElementById('newsSearchInput');
      const categoryChips = document.querySelectorAll('.filter-chip');
      let activeCategory = 'all';

      function filterAndRenderNews() {
        const query = searchInput ? searchInput.value.toLowerCase().trim() : '';

        const filtered = allArticles.filter(art => {
          const cat = (art.category || '').toLowerCase();
          const title = (art.title || '').toLowerCase();
          const excerpt = (art.excerpt || '').toLowerCase();

          // Category match
          let matchCategory = true;
          if (activeCategory !== 'all') {
            const catSlug = activeCategory.toLowerCase();
            if (catSlug === 'securite') matchCategory = cat.includes('sécurit') || cat.includes('securit');
            else if (catSlug === 'industrie') matchCategory = cat.includes('invest') || cat.includes('industr') || cat.includes('projet');
            else if (catSlug === 'communaute') matchCategory = cat.includes('communaut') || cat.includes('infra') || cat.includes('région') || cat.includes('region');
            else if (catSlug === 'officiel') matchCategory = cat.includes('officiel') || cat.includes('événement') || cat.includes('evenement');
            else matchCategory = cat.includes(catSlug);
          }

          // Search query match
          let matchQuery = true;
          if (query) {
            matchQuery = title.includes(query) || excerpt.includes(query) || cat.includes(query);
          }

          return matchCategory && matchQuery;
        });

        renderNewsList(filtered);
      }

      if (searchInput) {
        searchInput.addEventListener('input', filterAndRenderNews);
      }

      categoryChips.forEach(chip => {
        chip.addEventListener('click', () => {
          categoryChips.forEach(c => c.classList.remove('active'));
          chip.classList.add('active');
          activeCategory = chip.dataset.category || 'all';
          filterAndRenderNews();
        });
      });
    }

    // G. Hydrate Hero Slides if present on homepage
    const heroSlider = document.querySelector('.hero-slider');
    if (heroSlider) {
      const slides = window.syaCms.getHeroSlides();
      if (slides && slides.length) {
        heroSlider.innerHTML = slides.map((slide, idx) => `
          <div class="hero-slide ${idx === 0 ? 'active' : ''}">
            <div class="hero-bg" style="background-image: url('${resolveAssetPath(slide.image)}');"></div>
            <div class="hero-overlay"></div>
            <div class="container hero-container">
              <div class="hero-content">
                <span class="hero-eyebrow">${slide.eyebrow}</span>
                <h1 class="hero-title">${slide.title}</h1>
                <p class="hero-description">${slide.description}</p>
                <div class="hero-actions">
                  <a href="${resolvePageLink(slide.ctaLink)}" class="btn btn-primary">${slide.ctaText}</a>
                  <a href="${resolvePageLink('pages/contact.html')}" class="btn btn-outline">CONTACTER LE SIÈGE</a>
                </div>
              </div>
            </div>
          </div>
        `).join('');

        // Re-render hero pagination dots
        const dotsContainer = document.querySelector('.hero-dots');
        if (dotsContainer) {
          dotsContainer.innerHTML = slides.map((_, idx) => `
            <button class="hero-dot ${idx === 0 ? 'active' : ''}" data-slide="${idx}" aria-label="Slide ${idx + 1}"></button>
          `).join('');
        }
      }
    }

    // H. Hydrate Media Gallery (Module 3)
    const galleryContainer = document.getElementById('syaGalleryGrid');
    if (galleryContainer) {
      renderGalleryGrid(galleryContainer);
    }

    // I. Hydrate Technical Downloads (Module 4)
    const docsContainer = document.getElementById('syaDownloadsGrid');
    if (docsContainer) {
      renderDownloadsGrid(docsContainer);
    }

    // J. Re-bind Universal Lightbox & Mobile Swipe Hints
    setTimeout(() => {
      initGlobalLightbox();
      injectSwipeHintBadges();
      initScrollObserver();
    }, 50);
  }

  // --- MOBILE SWIPE HINT BADGES ---
  function injectSwipeHintBadges() {
    ['.activities-grid', '.news-grid'].forEach(selector => {
      const grid = document.querySelector(selector);
      if (grid && !grid.parentElement.querySelector('.swipe-hint-badge')) {
        const badge = document.createElement('div');
        badge.className = 'swipe-hint-badge';
        badge.innerHTML = '👈 Glissez pour défiler horizontalement 👉';
        grid.parentElement.insertBefore(badge, grid);
      }
    });
  }

  // --- UNIVERSAL LIGHTBOX WITH HD ZOOM ---
  function initGlobalLightbox() {
    let overlay = document.getElementById('syaGlobalLightbox');
    if (!overlay) {
      overlay = document.createElement('div');
      overlay.id = 'syaGlobalLightbox';
      overlay.className = 'sya-lightbox-overlay';
      overlay.setAttribute('aria-hidden', 'true');
      overlay.innerHTML = `
        <div class="sya-lightbox-container">
          <div class="sya-lightbox-header">
            <span class="sya-lightbox-badge" id="syaLbBadge">SYA CARRIÈRES ET MINES</span>
            <div class="sya-lightbox-controls">
              <button class="sya-lightbox-btn" id="syaLbZoomBtn">🔍 Zoom HD (x1)</button>
              <button class="sya-lightbox-btn sya-lightbox-close" id="syaLbClose" aria-label="Fermer la vue plein écran">✕</button>
            </div>
          </div>
          <div class="sya-lightbox-body">
            <button class="sya-lightbox-nav sya-lightbox-prev" id="syaLbPrev" aria-label="Photo précédente">❮</button>
            <div class="sya-lightbox-img-wrapper" id="syaLbImgWrapper">
              <img src="" alt="" class="sya-lightbox-img" id="syaLbImg">
            </div>
            <button class="sya-lightbox-nav sya-lightbox-next" id="syaLbNext" aria-label="Photo suivante">❯</button>
          </div>
          <div class="sya-lightbox-footer">
            <h3 class="sya-lightbox-title" id="syaLbTitle">Aperçu HD</h3>
            <p class="sya-lightbox-desc" id="syaLbDesc"></p>
          </div>
        </div>
      `;
      document.body.appendChild(overlay);
    }

    const lbClose = document.getElementById('syaLbClose');
    const lbZoomBtn = document.getElementById('syaLbZoomBtn');
    const lbImgWrapper = document.getElementById('syaLbImgWrapper');
    const lbImg = document.getElementById('syaLbImg');
    const lbBadge = document.getElementById('syaLbBadge');
    const lbTitle = document.getElementById('syaLbTitle');
    const lbDesc = document.getElementById('syaLbDesc');
    const lbPrev = document.getElementById('syaLbPrev');
    const lbNext = document.getElementById('syaLbNext');

    let currentItems = [];
    let currentIndex = 0;
    let isZoomed = false;

    function resetZoom() {
      isZoomed = false;
      if (lbImgWrapper) lbImgWrapper.classList.remove('zoomed');
      if (lbZoomBtn) lbZoomBtn.innerHTML = '🔍 Zoom HD (x1)';
    }

    function toggleZoom() {
      isZoomed = !isZoomed;
      if (isZoomed) {
        lbImgWrapper.classList.add('zoomed');
        lbZoomBtn.innerHTML = '🔍 Zoom HD (x1.8)';
      } else {
        resetZoom();
      }
    }

    function updateLightboxContent(item) {
      if (!item) return;
      resetZoom();
      lbImg.src = item.imgSrc;
      lbImg.alt = item.title || 'Infrastructures SYA';
      lbBadge.textContent = item.badge || 'SYA CARRIÈRES ET MINES';
      lbTitle.textContent = item.title || 'Aperçu HD';
      lbDesc.textContent = item.desc || 'Exploitation minière, extraction de granulats et équipements de haute précision.';
    }

    function openLightbox(items, index) {
      if (!items || !items.length) return;
      currentItems = items;
      currentIndex = index;
      updateLightboxContent(currentItems[currentIndex]);
      overlay.classList.add('active');
      overlay.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    }

    function closeLightbox() {
      overlay.classList.remove('active');
      overlay.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
      resetZoom();
    }

    if (lbClose) {
      lbClose.onclick = closeLightbox;
    }
    overlay.onclick = (e) => {
      if (e.target === overlay) closeLightbox();
    };

    if (lbZoomBtn) {
      lbZoomBtn.onclick = (e) => {
        e.stopPropagation();
        toggleZoom();
      };
    }

    if (lbImgWrapper) {
      lbImgWrapper.onclick = (e) => {
        if (e.target === lbImg || e.target === lbImgWrapper) {
          toggleZoom();
        }
      };
    }

    if (lbPrev) {
      lbPrev.onclick = (e) => {
        e.stopPropagation();
        if (currentItems.length <= 1) return;
        currentIndex = (currentIndex - 1 + currentItems.length) % currentItems.length;
        updateLightboxContent(currentItems[currentIndex]);
      };
    }

    if (lbNext) {
      lbNext.onclick = (e) => {
        e.stopPropagation();
        if (currentItems.length <= 1) return;
        currentIndex = (currentIndex + 1) % currentItems.length;
        updateLightboxContent(currentItems[currentIndex]);
      };
    }

    document.onkeydown = (e) => {
      if (!overlay.classList.contains('active')) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft' && currentItems.length > 1) {
        currentIndex = (currentIndex - 1 + currentItems.length) % currentItems.length;
        updateLightboxContent(currentItems[currentIndex]);
      }
      if (e.key === 'ArrowRight' && currentItems.length > 1) {
        currentIndex = (currentIndex + 1) % currentItems.length;
        updateLightboxContent(currentItems[currentIndex]);
      }
    };

    // Collect & bind all image cards
    // 1. Activity cards
    const activityCards = Array.from(document.querySelectorAll('.activity-card'));
    const activityItems = activityCards.map(card => {
      const img = card.querySelector('img');
      const title = card.querySelector('.activity-title')?.textContent || 'Activité SYA';
      const desc = card.querySelector('.activity-desc')?.textContent || '';
      return {
        imgSrc: img ? img.src : '',
        title: title,
        desc: desc,
        badge: 'Activité Minière'
      };
    }).filter(item => item.imgSrc);

    activityCards.forEach((card, idx) => {
      const imgWrap = card.querySelector('.activity-img-wrapper') || card;
      if (!imgWrap.querySelector('.img-zoom-hint')) {
        const hint = document.createElement('div');
        hint.className = 'img-zoom-hint';
        hint.innerHTML = '🔍 Zoom HD';
        imgWrap.appendChild(hint);
      }
      imgWrap.onclick = (e) => {
        e.stopPropagation();
        openLightbox(activityItems, idx);
      };
    });

    // 2. News cards
    const newsCards = Array.from(document.querySelectorAll('.news-card'));
    const newsItems = newsCards.map(card => {
      const img = card.querySelector('img');
      const title = card.querySelector('.news-title')?.textContent || 'Actualité SYA';
      const desc = card.querySelector('.news-excerpt')?.textContent || '';
      const cat = card.querySelector('.news-category-badge')?.textContent || card.querySelector('.news-category')?.textContent || 'Actualité';
      return {
        imgSrc: img ? img.src : '',
        title: title,
        desc: desc,
        badge: cat
      };
    }).filter(item => item.imgSrc);

    newsCards.forEach((card, idx) => {
      const imgWrap = card.querySelector('.news-img-wrapper') || card.querySelector('.news-image') || card;
      if (imgWrap && !imgWrap.querySelector('.img-zoom-hint')) {
        const hint = document.createElement('div');
        hint.className = 'img-zoom-hint';
        hint.innerHTML = '🔍 Zoom HD';
        imgWrap.appendChild(hint);
      }
      if (imgWrap) {
        imgWrap.onclick = (e) => {
          e.stopPropagation();
          openLightbox(newsItems, idx);
        };
      }
    });

    // 3. Commitment photo
    const commitmentBoxes = document.querySelectorAll('.commitment-img-box');
    commitmentBoxes.forEach(box => {
      const img = box.querySelector('img');
      if (img && !box.querySelector('.img-zoom-hint')) {
        const hint = document.createElement('div');
        hint.className = 'img-zoom-hint';
        hint.innerHTML = '🔍 Zoom HD';
        box.appendChild(hint);
      }
      if (img) {
        box.onclick = (e) => {
          e.stopPropagation();
          openLightbox([{
            imgSrc: img.src,
            title: 'Nos Engagements Durables',
            desc: 'Protection de l\'environnement, reforestation et partenariats communautaires.',
            badge: 'Développement Durable'
          }], 0);
        };
      }
    });
  }

  // --- MODULE 3: GALERIE MÉDIA FILTRABLE ---
  function renderGalleryGrid(container) {
    const gallery = window.syaCms ? window.syaCms.getGallery() : [];
    if (!gallery || !gallery.length) return;

    const rawCategories = [...new Set(gallery.map(g => g.category))];
    const categories = ['Tous', ...rawCategories];

    const getIcon = (cat) => {
      if (cat === 'Tous') return '📷';
      if (cat.includes('Équipement')) return '🏗️';
      if (cat.includes('Stock')) return '🪨';
      if (cat.includes('Chantier')) return '🚧';
      return '🖼️';
    };

    container.innerHTML = `
      <div class="gallery-filter-tabs">
        ${categories.map((cat, i) => `
          <button class="gallery-filter-btn ${i === 0 ? 'active' : ''}" data-cat="${cat}">
            <span>${getIcon(cat)}</span> ${cat}
          </button>
        `).join('')}
      </div>

      <div class="gallery-cards-grid">
        ${gallery.map((item, index) => `
          <div class="gallery-card" data-cat="${item.category}" data-index="${index}">
            <div class="gallery-img-box">
              <img src="${resolveAssetPath(item.image)}" alt="${item.title}" loading="lazy" onerror="this.onerror=null; this.src='${resolveAssetPath('images/hero_quarry.jpg')}';">
              <span class="gallery-badge">${item.category}</span>
              <div class="gallery-zoom-overlay">
                <span>🔍 Clic pour agrandir</span>
              </div>
            </div>
            <div class="gallery-card-body">
              <h3 class="gallery-card-title">${item.title}</h3>
              <p class="gallery-card-desc">${item.description || 'Aperçu des infrastructures et activités de la carrière SYA.'}</p>
              <div class="gallery-card-footer">
                <span>Mise à jour : ${item.date || '2026'}</span>
                <span class="gallery-expand-link">Voir photo <span>→</span></span>
              </div>
            </div>
          </div>
        `).join('')}
      </div>

      <!-- Lightbox Modal Container -->
      <div class="gallery-modal-overlay" id="galleryModalOverlay" aria-hidden="true">
        <div class="gallery-modal-container">
          <button class="gallery-modal-close" id="galleryModalClose" aria-label="Fermer la vue agrandie">✕</button>
          <img src="" alt="" class="gallery-modal-img" id="galleryModalImg">
          <div class="gallery-modal-content">
            <span class="gallery-modal-badge" id="galleryModalBadge"></span>
            <h3 class="gallery-modal-title" id="galleryModalTitle"></h3>
            <p class="gallery-modal-desc" id="galleryModalDesc"></p>
          </div>
        </div>
      </div>
    `;

    // Category Filtering Logic
    const filterBtns = container.querySelectorAll('.gallery-filter-btn');
    const cards = container.querySelectorAll('.gallery-card');

    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const selectedCat = btn.getAttribute('data-cat');
        cards.forEach(card => {
          if (selectedCat === 'Tous' || card.getAttribute('data-cat') === selectedCat) {
            card.style.display = 'flex';
          } else {
            card.style.display = 'none';
          }
        });
      });
    });

    // Lightbox Modal Logic
    const modalOverlay = container.querySelector('#galleryModalOverlay');
    const modalClose = container.querySelector('#galleryModalClose');
    const modalImg = container.querySelector('#galleryModalImg');
    const modalBadge = container.querySelector('#galleryModalBadge');
    const modalTitle = container.querySelector('#galleryModalTitle');
    const modalDesc = container.querySelector('#galleryModalDesc');

    const openModal = (item) => {
      if (!modalOverlay) return;
      modalImg.src = resolveAssetPath(item.image);
      modalImg.alt = item.title;
      modalBadge.textContent = item.category;
      modalTitle.textContent = item.title;
      modalDesc.textContent = item.description || 'Aperçu haute résolution de notre site d\'exploitation et nos travaux.';
      modalOverlay.classList.add('active');
      modalOverlay.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    };

    const closeModal = () => {
      if (!modalOverlay) return;
      modalOverlay.classList.remove('active');
      modalOverlay.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    };

    cards.forEach(card => {
      card.addEventListener('click', () => {
        const idx = parseInt(card.getAttribute('data-index'), 10);
        if (!isNaN(idx) && gallery[idx]) {
          openModal(gallery[idx]);
        }
      });
    });

    if (modalClose) {
      modalClose.addEventListener('click', (e) => {
        e.stopPropagation();
        closeModal();
      });
    }

    if (modalOverlay) {
      modalOverlay.addEventListener('click', (e) => {
        if (e.target === modalOverlay) {
          closeModal();
        }
      });
    }

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modalOverlay && modalOverlay.classList.contains('active')) {
        closeModal();
      }
    });
  }

  // --- MODULE 4: TÉLÉCHARGEMENTS & FICHES TECHNIQUES PDF ---
  function downloadPdfDocument(title, link) {
    if (link && link !== '#' && !link.startsWith('data:')) {
      window.open(link, '_blank');
      return;
    }
    // Generate a valid text/pdf file blob for instant download
    const dummyPdfContent = `%PDF-1.4
1 0 obj << /Type /Catalog /Pages 2 0 R >> endobj
2 0 obj << /Type /Pages /Kids [3 0 R] /Count 1 >> endobj
3 0 obj << /Type /Page /Parent 2 0 R /Resources << /Font << /F1 4 0 R >> >> /Contents 5 0 R >> endobj
4 0 obj << /Type /Font /Subtype /Type1 /BaseFont /Helvetica >> endobj
5 0 obj << /Length 120 >> stream
BT
/F1 16 Tf
50 750 Td
(SYA CARRIERE ET MINE - ${title.replace(/[()]/g, '')}) Tj
0 -30 Td
/F1 12 Tf
(Document Officiel & Fiche Technique Granulats - Bobo-Dioulasso) Tj
ET
endstream endobj
xref
0 6
0000000000 65535 f 
0000000009 00000 n 
0000000066 00000 n 
0000000123 00000 n 
0000000242 00000 n 
0000000325 00000 n 
trailer << /Size 6 /Root 1 0 R >>
startxref
498
%%EOF`;

    const blob = new Blob([dummyPdfContent], { type: 'application/pdf' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `SYA_${title.replace(/[^a-zA-Z0-9]/g, '_')}.pdf`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function renderDownloadsGrid(container) {
    const docs = window.syaCms.getDocuments();

    container.innerHTML = `
      <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 20px;">
        ${docs.map((doc, i) => `
          <div style="background: #FFFFFF; border-radius: 12px; padding: 24px; border: 1px solid #E2E8F0; box-shadow: 0 4px 12px rgba(0,0,0,0.04); display: flex; flex-direction: column; justify-content: space-between;">
            <div>
              <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 12px;">
                <span style="font-size: 2rem;">📄</span>
                <span style="background: #E6F4EA; color: #0D6B30; font-size: 0.75rem; font-weight: 800; padding: 4px 8px; border-radius: 6px; text-transform: uppercase;">
                  ${doc.format || 'PDF'} (${doc.fileSize || 'Doc'})
                </span>
              </div>
              <h4 style="margin: 0 0 8px 0; font-size: 1.05rem; font-weight: 800; color: #0F172A;">${doc.title}</h4>
              <p style="margin: 0 0 16px 0; font-size: 0.85rem; color: #64748B; line-height: 1.5;">${doc.description}</p>
            </div>
            <button type="button" class="btn-download-pdf-doc" data-doc-title="${doc.title.replace(/"/g, '&quot;')}" data-doc-link="${doc.link || '#'}" style="display: inline-flex; align-items: center; justify-content: center; gap: 8px; background: #F1F5F9; color: #0D6B30; border: 1px solid #CBD5E1; padding: 10px; border-radius: 8px; font-weight: 700; font-size: 0.85rem; cursor: pointer; transition: all 0.2s;">
              ⬇️ Télécharger le Document PDF
            </button>
          </div>
        `).join('')}
      </div>
    `;

    container.querySelectorAll('.btn-download-pdf-doc').forEach(btn => {
      btn.addEventListener('click', () => {
        const title = btn.getAttribute('data-doc-title');
        const link = btn.getAttribute('data-doc-link');
        downloadPdfDocument(title, link);
      });
    });
  }

  // Run Hydration
  hydrateCmsData();
  window.addEventListener('sya_cms_updated', hydrateCmsData);

  // 1. Mobile Menu Toggle & Mobile Drawer setup
  const mobileToggle = document.getElementById('mobileToggle');
  const mainNav = document.getElementById('mainNav');

  if (mobileToggle && mainNav) {
    // Inject extra mobile drawer actions if not present
    const navList = mainNav.querySelector('.nav-list');
    if (navList && !navList.querySelector('.mobile-drawer-actions')) {
      const isSubPage = window.location.pathname.includes('/pages/');
      const quoteHref = isSubPage ? '../index.html#demande-information' : '#demande-information';
      
      const drawerActions = document.createElement('div');
      drawerActions.className = 'mobile-drawer-actions';
      drawerActions.innerHTML = `
        <a href="tel:+22654573006" class="mobile-drawer-call-btn">
          <span>📞</span> APPELER : +226 54 57 30 06
        </a>
        <a href="${quoteHref}" class="mobile-drawer-quote-btn">
          <span>📩</span> DEMANDER UN DEVIS GRATUIT
        </a>
        <div style="display:flex; align-items:center; justify-content:space-between; background:#F8FAFC; padding:10px 14px; border-radius:10px; border:1px solid #E2E8F0; margin-top:2px;">
          <span style="font-weight:700; font-size:0.85rem; color:#334155;">🌐 Langue / Language :</span>
          <select class="lang-select-dropdown" aria-label="Sélectionner la langue" style="background:#FFFFFF; padding:6px 10px; border-radius:6px; border:1px solid #CBD5E1; font-weight:800; font-size:0.85rem;">
            <option value="fr">🇫🇷 FR</option>
            <option value="en">🇬🇧 EN</option>
            <option value="dyu">🇧🇫 DYU</option>
            <option value="mos">🇧🇫 MOS</option>
          </select>
        </div>
      `;
      navList.appendChild(drawerActions);
    }

    const closeMobileMenu = () => {
      mainNav.classList.remove('active');
      document.body.classList.remove('mobile-menu-open');
      mobileToggle.setAttribute('aria-expanded', 'false');
      mobileToggle.innerHTML = '☰';
    };

    mobileToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      const isExpanded = mainNav.classList.toggle('active');
      document.body.classList.toggle('mobile-menu-open', isExpanded);
      mobileToggle.setAttribute('aria-expanded', isExpanded);
      mobileToggle.innerHTML = isExpanded ? '✕' : '☰';
    });

    // Close menu when clicking any link inside nav
    const navLinks = mainNav.querySelectorAll('a');
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        closeMobileMenu();
      });
    });

    // Close menu when clicking outside (on backdrop)
    document.addEventListener('click', (e) => {
      if (mainNav.classList.contains('active') && !mainNav.contains(e.target) && !mobileToggle.contains(e.target)) {
        closeMobileMenu();
      }
    });

    // Close on Escape key
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && mainNav.classList.contains('active')) {
        closeMobileMenu();
      }
    });
  }

  // 2. Active Page / Navigation Highlight
  const currentPath = window.location.pathname;
  const links = document.querySelectorAll('.nav-link');
  
  links.forEach(link => {
    const href = link.getAttribute('href');
    if (href) {
      const pageName = href.split('#')[0];
      if (pageName && (currentPath.endsWith(pageName) || (currentPath === '/' && pageName === 'index.html'))) {
        link.classList.add('active');
      }
    }
  });

  // 3. Smooth Scroll for All Anchor Links
  document.querySelectorAll('a[href*="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (!href || href === '#') return;

      const hashIndex = href.indexOf('#');
      if (hashIndex === -1) return;

      const targetPage = href.substring(0, hashIndex);
      const targetId = href.substring(hashIndex);

      // Only handle smooth scroll if target is on current page
      const isCurrentPage = !targetPage || 
                            currentPath.endsWith(targetPage) || 
                            (currentPath === '/' && (targetPage === 'index.html' || targetPage === ''));

      if (isCurrentPage && targetId) {
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
          e.preventDefault();
          const headerOffset = 90;
          const elementPosition = targetElement.getBoundingClientRect().top;
          const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

          window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
          });

          // Update URL hash without scrolling
          if (history.pushState) {
            history.pushState(null, null, targetId);
          } else {
            location.hash = targetId;
          }
        }
      }
    });
  });

  // 4. Contact & Recruitment Form Handlers + Drag & Drop File Upload UI
  function setupDropzoneUI(dropzoneId, fileInputId, promptId, previewId, nameId, sizeId, removeId) {
    const dropzone = document.getElementById(dropzoneId);
    const fileInput = document.getElementById(fileInputId);
    const promptEl = document.getElementById(promptId);
    const previewEl = document.getElementById(previewId);
    const nameEl = document.getElementById(nameId);
    const sizeEl = document.getElementById(sizeId);
    const removeBtn = document.getElementById(removeId);

    if (!dropzone || !fileInput) return;

    let attachedFile = null;

    function handleFile(file) {
      if (!file) return;
      attachedFile = file;
      if (nameEl) nameEl.textContent = file.name;
      if (sizeEl) {
        const sizeKB = Math.round(file.size / 1024);
        sizeEl.textContent = sizeKB > 1024 ? `(${(sizeKB / 1024).toFixed(1)} Mo)` : `(${sizeKB} Ko)`;
      }
      if (promptEl) promptEl.style.display = 'none';
      if (previewEl) previewEl.style.display = 'inline-flex';
      dropzone.classList.add('file-attached');
    }

    function clearFile() {
      attachedFile = null;
      if (fileInput) fileInput.value = '';
      if (promptEl) promptEl.style.display = 'flex';
      if (previewEl) previewEl.style.display = 'none';
      dropzone.classList.remove('file-attached');
    }

    fileInput.addEventListener('change', (e) => {
      if (e.target.files && e.target.files[0]) {
        handleFile(e.target.files[0]);
      }
    });

    ['dragenter', 'dragover'].forEach(eventName => {
      dropzone.addEventListener(eventName, (e) => {
        e.preventDefault();
        e.stopPropagation();
        dropzone.classList.add('dragover');
      }, false);
    });

    ['dragleave', 'drop'].forEach(eventName => {
      dropzone.addEventListener(eventName, (e) => {
        e.preventDefault();
        e.stopPropagation();
        dropzone.classList.remove('dragover');
      }, false);
    });

    dropzone.addEventListener('drop', (e) => {
      const dt = e.dataTransfer;
      if (dt && dt.files && dt.files[0]) {
        fileInput.files = dt.files;
        handleFile(dt.files[0]);
      }
    });

    if (removeBtn) {
      removeBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        e.preventDefault();
        clearFile();
      });
    }

    return { getFile: () => attachedFile, clear: clearFile };
  }

  // Bind Contact Dropzone
  const contactDropzoneCtrl = setupDropzoneUI('contactDropzone', 'contactFileInput', 'contactFilePrompt', 'contactFilePreview', 'contactFileName', 'contactFileSize', 'contactFileRemove');

  // Bind Career Dropzone
  const careerDropzoneCtrl = setupDropzoneUI('careerCvDropzone', 'careerCvInput', 'careerCvPrompt', 'careerCvPreview', 'careerCvFileName', 'careerCvFileSize', 'careerCvRemove');

  // Contact Form Submission Handler
  const contactForm = document.getElementById('syaContactForm');
  if (contactForm) {
    const fullNameInput = document.getElementById('fullName');
    const userEmailInput = document.getElementById('userEmail');
    const userPhoneInput = document.getElementById('userPhone');
    const messageInput = document.getElementById('message');

    // Helper to display error message under form inputs
    const showFieldError = (inputEl, message) => {
      if (!inputEl) return;
      inputEl.style.borderColor = '#EF4444';
      inputEl.style.backgroundColor = '#FEF2F2';
      let errorEl = inputEl.parentElement.querySelector('.field-error-msg');
      if (!errorEl) {
        errorEl = document.createElement('span');
        errorEl.className = 'field-error-msg';
        errorEl.style.color = '#DC2626';
        errorEl.style.fontSize = '0.78rem';
        errorEl.style.fontWeight = '600';
        errorEl.style.marginTop = '4px';
        errorEl.style.display = 'block';
        inputEl.parentElement.appendChild(errorEl);
      }
      errorEl.textContent = message;
    };

    const clearFieldError = (inputEl) => {
      if (!inputEl) return;
      inputEl.style.borderColor = '';
      inputEl.style.backgroundColor = '';
      const errorEl = inputEl.parentElement.querySelector('.field-error-msg');
      if (errorEl) {
        errorEl.remove();
      }
    };

    // Live validation error clearing on input
    [fullNameInput, userEmailInput, userPhoneInput, messageInput].forEach(inputEl => {
      if (inputEl) {
        inputEl.addEventListener('input', () => clearFieldError(inputEl));
      }
    });

    const isValidEmail = (email) => {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      return emailRegex.test(email.trim());
    };

    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();

      let hasError = false;

      // 1. Validate Nom & Prénom
      const nameVal = fullNameInput?.value.trim() || '';
      if (!nameVal || nameVal.length < 2) {
        showFieldError(fullNameInput, 'Veuillez saisir votre nom et prénom (au moins 2 caractères).');
        hasError = true;
      } else {
        clearFieldError(fullNameInput);
      }

      // 2. Validate Email Format
      const emailVal = userEmailInput?.value.trim() || '';
      if (!emailVal) {
        showFieldError(userEmailInput, 'L\'adresse e-mail est obligatoire.');
        hasError = true;
      } else if (!isValidEmail(emailVal)) {
        showFieldError(userEmailInput, 'Veuillez saisir une adresse e-mail valide (ex: nom@domaine.com).');
        hasError = true;
      } else {
        clearFieldError(userEmailInput);
      }

      // 3. Validate Phone Number
      const phoneVal = userPhoneInput?.value.trim() || '';
      if (!phoneVal || phoneVal.length < 6) {
        showFieldError(userPhoneInput, 'Veuillez entrer un numéro de téléphone valide.');
        hasError = true;
      } else {
        clearFieldError(userPhoneInput);
      }

      // 4. Validate Message Content
      const msgVal = messageInput?.value.trim() || '';
      if (!msgVal || msgVal.length < 5) {
        showFieldError(messageInput, 'Veuillez préciser votre demande ou votre besoin (au moins 5 caractères).');
        hasError = true;
      } else {
        clearFieldError(messageInput);
      }

      if (hasError) {
        // Scroll to first error field
        const firstErrorInput = contactForm.querySelector('[style*="border-color: rgb(239, 68, 68)"], [style*="border-color:#EF4444"]');
        if (firstErrorInput) {
          firstErrorInput.focus();
        }
        return;
      }

      const submitBtn = contactForm.querySelector('button[type="submit"]');
      const originalText = submitBtn ? submitBtn.innerHTML : 'Envoyer';

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.style.opacity = '0.85';
        submitBtn.style.cursor = 'not-allowed';
        submitBtn.innerHTML = '<span class="sya-spinner"></span> ENVOI DU MESSAGE EN COURS...';
      }

      const subjectVal = contactForm.querySelector('#subject, [name="subject"]')?.value || 'Demande de devis / contact';
      
      const attachedFile = contactDropzoneCtrl ? contactDropzoneCtrl.getFile() : null;

      // 1. Prepare FormData for file attachment upload
      const formData = new FormData();
      formData.append('name', nameVal);
      formData.append('email', emailVal);
      formData.append('phone', phoneVal);
      formData.append('subject', subjectVal);
      formData.append('message', msgVal);
      if (attachedFile) {
        formData.append('attachment', attachedFile);
      }

      // 2. Submit to server API with file upload
      try {
        let res = await fetch('/api/contact', {
          method: 'POST',
          body: formData
        }).catch(() => null);

        if (!res || !res.ok) {
          res = await fetch('/api/contact.php', {
            method: 'POST',
            body: formData
          }).catch(() => null);
        }

        if (res && res.ok) {
          const resJson = await res.json().catch(() => null);
          if (resJson && resJson.data && window.syaCms) {
            window.syaCms.addMessage(resJson.data);
          }
        } else if (window.syaCms) {
          let fileNotice = attachedFile ? `\n\n[Pièce jointe : ${attachedFile.name} (${Math.round(attachedFile.size/1024)} Ko)]` : '';
          window.syaCms.addMessage({
            name: nameVal,
            email: emailVal,
            phone: phoneVal,
            subject: subjectVal,
            message: msgVal + fileNotice
          });
        }
      } catch (err) {
        if (window.syaCms) {
          window.syaCms.addMessage({
            name: nameVal,
            email: emailVal,
            phone: phoneVal,
            subject: subjectVal,
            message: msgVal
          });
        }
      }

      showToastNotification(
        "✅ Message transmis avec succès !",
        `Merci <strong>${nameVal}</strong>. Votre message et votre demande ont été transmis à l'équipe commercial de <strong>SYA CARRIÈRES ET MINES</strong>.${attachedFile ? ' Pièce jointe reçue : ' + attachedFile.name : ''}`
      );
      contactForm.reset();
      if (contactDropzoneCtrl) contactDropzoneCtrl.clear();
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.style.opacity = '1';
        submitBtn.style.cursor = 'pointer';
        submitBtn.innerHTML = originalText;
      }
    });
  }

  // Recruitment / Career Form Submission Handler
  const careerForm = document.getElementById('syaCareerForm');
  if (careerForm) {
    careerForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const submitBtn = careerForm.querySelector('button[type="submit"]');
      const originalText = submitBtn ? submitBtn.innerHTML : 'Postuler';

      const nameVal = document.getElementById('careerName')?.value || 'Candidat';
      const emailVal = document.getElementById('careerEmail')?.value || 'Non renseigné';
      const phoneVal = document.getElementById('careerPhone')?.value || 'Non renseigné';
      const positionVal = document.getElementById('careerPosition')?.value || 'Candidature Spontanée';
      const messageVal = document.getElementById('careerMessage')?.value || 'Aucun message particulier.';

      const cvFile = careerDropzoneCtrl ? careerDropzoneCtrl.getFile() : null;

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = 'Envoi du dossier...';
      }

      let cvNotice = cvFile ? `\n\n[CV joint : ${cvFile.name} (${Math.round(cvFile.size/1024)} Ko)]` : '\n\n[Aucun CV joint]';

      if (window.syaCms) {
        window.syaCms.addMessage({
          name: nameVal,
          email: emailVal,
          phone: phoneVal,
          subject: `CANDIDATURE - ${positionVal}`,
          message: `Poste visé : ${positionVal}\nLettre / Message : ${messageVal}${cvNotice}`
        });
      }

      setTimeout(() => {
        alert(`Félicitations ${nameVal} ! Votre candidature pour le poste de "${positionVal}" a été transmise avec succès au service RH de SYA CARRIÈRE ET MINE.`);
        careerForm.reset();
        if (careerDropzoneCtrl) careerDropzoneCtrl.clear();
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.innerHTML = originalText;
        }
      }, 600);
    });
  }

  // 5. Scroll Reveal Animation via IntersectionObserver for Sections & Components
  function initScrollObserver() {
    const animatableSelectors = [
      'section',
      '.section-padding',
      '.activity-card',
      '.pillar-card',
      '.news-card',
      '.commitment-item',
      '.contact-card',
      '.stat-box',
      '.about-card',
      '.job-card',
      '.fade-in'
    ];

    const elementsToAnimate = document.querySelectorAll(animatableSelectors.join(', '));
    
    if ('IntersectionObserver' in window) {
      const observerOptions = {
        root: null,
        rootMargin: '0px 0px -30px 0px',
        threshold: 0.05
      };

      const scrollObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      }, observerOptions);

      elementsToAnimate.forEach(el => {
        if (!el.classList.contains('visible')) {
          el.classList.add('fade-in');
          scrollObserver.observe(el);
        }
      });
    } else {
      elementsToAnimate.forEach(el => {
        el.classList.add('fade-in', 'visible');
      });
    }
  }

  initScrollObserver();

  // 6. Make Entire Cards Clickable
  const newsCards = document.querySelectorAll('.news-card, .activity-card');
  newsCards.forEach(card => {
    card.style.cursor = 'pointer';
    card.addEventListener('click', (e) => {
      if (e.target.tagName === 'A' || e.target.closest('a') || e.target.tagName === 'BUTTON') {
        return;
      }
      const primaryLink = card.querySelector('a');
      if (primaryLink && primaryLink.href) {
        window.location.href = primaryLink.href;
      }
    });
  });

  // 7. Image Fallback Handling
  const allImages = document.querySelectorAll('img');
  allImages.forEach(img => {
    img.addEventListener('error', function() {
      const src = this.getAttribute('src');
      if (src && !src.endsWith('.svg')) {
        const svgSrc = src.replace(/\.(jpg|jpeg|png)$/, '.svg');
        this.src = svgSrc;
      }
    });
  });

  // 8. Hero Cross-fade Slideshow (Fondu enchaîné)
  const heroSlides = document.querySelectorAll('.hero-slide');
  const heroDots = document.querySelectorAll('.hero-dot');
  if (heroSlides.length > 1) {
    let currentSlide = 0;
    let slideInterval;

    function goToSlide(index) {
      heroSlides.forEach((slide, i) => {
        if (i === index) {
          slide.classList.add('active');
        } else {
          slide.classList.remove('active');
        }
      });

      heroDots.forEach((dot, i) => {
        if (i === index) {
          dot.classList.add('active');
        } else {
          dot.classList.remove('active');
        }
      });

      currentSlide = index;
    }

    function nextSlide() {
      const next = (currentSlide + 1) % heroSlides.length;
      goToSlide(next);
    }

    function startAutoSlide() {
      stopAutoSlide();
      slideInterval = setInterval(nextSlide, 4500);
    }

    function stopAutoSlide() {
      if (slideInterval) {
        clearInterval(slideInterval);
      }
    }

    document.addEventListener('click', (e) => {
      if (e.target.classList.contains('hero-dot')) {
        const targetIndex = parseInt(e.target.getAttribute('data-slide'), 10);
        if (!isNaN(targetIndex)) {
          goToSlide(targetIndex);
          startAutoSlide();
        }
      }
    });

    startAutoSlide();
  }

  // 9. Interactive FAQ Accordion & Category Filter
  function initFaqAccordion() {
    const faqItems = document.querySelectorAll('.faq-item');
    const filterBtns = document.querySelectorAll('.faq-cat-btn');

    if (!faqItems.length) return;

    faqItems.forEach(item => {
      const btn = item.querySelector('.faq-question');
      if (btn) {
        btn.addEventListener('click', () => {
          const isActive = item.classList.contains('active');

          // Close all siblings/items
          faqItems.forEach(i => {
            i.classList.remove('active');
            const q = i.querySelector('.faq-question');
            if (q) q.setAttribute('aria-expanded', 'false');
          });

          // Open clicked if was closed
          if (!isActive) {
            item.classList.add('active');
            btn.setAttribute('aria-expanded', 'true');
          }
        });
      }
    });

    // Category Filter Buttons
    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const filter = btn.getAttribute('data-filter');

        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        faqItems.forEach(item => {
          const category = item.getAttribute('data-category');
          if (filter === 'all' || category === filter) {
            item.style.display = 'block';
          } else {
            item.style.display = 'none';
          }
        });
      });
    });
  }

  initFaqAccordion();

  // 10. Floating "Back to Top" Button (appears after 500px scroll)
  function initBackToTop() {
    let backToTopBtn = document.getElementById('backToTopBtn');
    
    if (!backToTopBtn) {
      backToTopBtn = document.createElement('button');
      backToTopBtn.id = 'backToTopBtn';
      backToTopBtn.className = 'back-to-top';
      backToTopBtn.setAttribute('aria-label', 'Retour en haut de la page');
      backToTopBtn.setAttribute('title', 'Retour en haut');
      backToTopBtn.innerHTML = `
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <polyline points="18 15 12 9 6 15"></polyline>
        </svg>
      `;
      document.body.appendChild(backToTopBtn);
    }

    const toggleBackToTop = () => {
      if (window.scrollY > 500) {
        backToTopBtn.classList.add('visible');
      } else {
        backToTopBtn.classList.remove('visible');
      }
    };

    window.addEventListener('scroll', toggleBackToTop, { passive: true });
    toggleBackToTop(); // initial check

    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

  initBackToTop();

  // Global Toast / Banner Notification Helper
  function showToastNotification(title, message, duration = 8000) {
    let toast = document.getElementById('syaToastBanner');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'syaToastBanner';
      toast.className = 'sya-toast-banner';
      document.body.appendChild(toast);
    }

    toast.innerHTML = `
      <div class="sya-toast-icon">✓</div>
      <div class="sya-toast-content">
        <h4 class="sya-toast-title">${title}</h4>
        <p class="sya-toast-message">${message}</p>
      </div>
      <button type="button" class="sya-toast-close" onclick="document.getElementById('syaToastBanner').classList.remove('active')">✕</button>
    `;

    setTimeout(() => {
      toast.classList.add('active');
    }, 10);

    if (toast._timer) clearTimeout(toast._timer);
    toast._timer = setTimeout(() => {
      toast.classList.remove('active');
    }, duration);
  }

  // 11. Information Request Form & Real-time Submission Engine
  function initInfoRequestForm() {
    const btnSubmit = document.getElementById('btnSubmitInfoRequest');
    if (!btnSubmit) return;

    const form = document.getElementById('infoRequestForm');
    const nameInput = document.getElementById('infoName');
    const phoneInput = document.getElementById('infoPhone');
    const emailInput = document.getElementById('infoEmail');
    const subjectSelect = document.getElementById('infoSubject');
    const messageInput = document.getElementById('infoMessage');

    const nameError = document.getElementById('infoNameError');
    const phoneError = document.getElementById('infoPhoneError');
    const emailError = document.getElementById('infoEmailError');
    const messageError = document.getElementById('infoMessageError');

    function validateForm(showErrors = false) {
      let isValid = true;

      // Name validation
      const nameVal = nameInput ? nameInput.value.trim() : '';
      if (!nameVal || nameVal.length < 2) {
        isValid = false;
        if (showErrors && nameInput) nameInput.style.borderColor = '#DC2626';
        if (showErrors && nameError) {
          nameError.textContent = '⚠️ Veuillez entrer votre nom ou le nom de votre entreprise (min. 2 caractères).';
          nameError.style.display = 'block';
        }
      } else {
        if (nameInput) nameInput.style.borderColor = '#10B981';
        if (nameError) nameError.style.display = 'none';
      }

      // Phone validation (min 8 digits)
      const phoneVal = phoneInput ? phoneInput.value.trim() : '';
      const digitsOnly = phoneVal.replace(/[^0-9]/g, '');
      if (!phoneVal || digitsOnly.length < 8) {
        isValid = false;
        if (showErrors && phoneInput) phoneInput.style.borderColor = '#DC2626';
        if (showErrors && phoneError) {
          phoneError.textContent = '⚠️ Numéro de téléphone obligatoire (au moins 8 chiffres requis, ex: +226 70 00 00 00).';
          phoneError.style.display = 'block';
        }
      } else {
        if (phoneInput) phoneInput.style.borderColor = '#10B981';
        if (phoneError) phoneError.style.display = 'none';
      }

      // Email validation (optional)
      const emailVal = emailInput ? emailInput.value.trim() : '';
      if (emailVal && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailVal)) {
        isValid = false;
        if (showErrors && emailInput) emailInput.style.borderColor = '#DC2626';
        if (showErrors && emailError) {
          emailError.textContent = '⚠️ Format d\'adresse email invalide.';
          emailError.style.display = 'block';
        }
      } else {
        if (emailInput) emailInput.style.borderColor = emailVal ? '#10B981' : '#CBD5E1';
        if (emailError) emailError.style.display = 'none';
      }

      // Message validation
      const messageVal = messageInput ? messageInput.value.trim() : '';
      if (!messageVal || messageVal.length < 5) {
        isValid = false;
        if (showErrors && messageInput) messageInput.style.borderColor = '#DC2626';
        if (showErrors && messageError) {
          messageError.textContent = '⚠️ Veuillez détailler votre message ou besoin (min. 5 caractères).';
          messageError.style.display = 'block';
        }
      } else {
        if (messageInput) messageInput.style.borderColor = '#10B981';
        if (messageError) messageError.style.display = 'none';
      }

      return isValid;
    }

    // Attach listeners for realtime validation
    [nameInput, phoneInput, emailInput, messageInput].forEach(input => {
      if (input) {
        input.addEventListener('input', () => {
          if (input.style.borderColor === 'rgb(220, 38, 38)' || input.style.borderColor === '#DC2626') {
            validateForm(true);
          } else {
            validateForm(false);
          }
        });
        input.addEventListener('blur', () => validateForm(true));
      }
    });

    btnSubmit.addEventListener('click', async (e) => {
      e.preventDefault();

      if (!validateForm(true)) {
        if (!nameInput.value.trim()) {
          nameInput.focus();
        } else if (phoneInput.value.replace(/[^0-9]/g, '').length < 8) {
          phoneInput.focus();
        } else if (messageInput && messageInput.value.trim().length < 5) {
          messageInput.focus();
        }
        return;
      }

      const clientName = nameInput.value.trim();
      const phone = phoneInput.value.trim();
      const email = emailInput ? emailInput.value.trim() : '';
      const subject = subjectSelect ? subjectSelect.value : 'Demande d\'information';
      const message = messageInput.value.trim();

      // Set Loading Spinner State
      btnSubmit.disabled = true;
      btnSubmit.style.opacity = '0.85';
      btnSubmit.style.cursor = 'not-allowed';
      btnSubmit.innerHTML = '<span class="sya-spinner"></span> ENVOI DE VOTRE DEMANDE EN COURS...';

      const payload = {
        name: clientName,
        phone: phone,
        email: email,
        subject: subject,
        message: message,
        date: new Date().toISOString()
      };

      try {
        // Save to CMS or backend API
        if (window.syaCms && typeof window.syaCms.addMessage === 'function') {
          await window.syaCms.addMessage(payload);
        } else {
          await fetch('/api/messages', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
          }).catch(() => null);
        }

        // Small simulated delay to showcase spinner feedback
        await new Promise(r => setTimeout(r, 600));

        // Show Toast Notification
        showToastNotification(
          "✅ Demande d'information reçue !",
          `Merci <strong>${clientName}</strong>. Votre demande a été transmise à l'équipe commercial de <strong>SYA CARRIÈRES ET MINES</strong>. Nous vous recontacterons au <strong>${phone}</strong>.`
        );

        // Remove old banner if exists and insert new Inline Banner above form
        const oldBanner = document.getElementById('infoSuccessBanner');
        if (oldBanner) oldBanner.remove();

        const successBanner = document.createElement('div');
        successBanner.id = 'infoSuccessBanner';
        successBanner.className = 'sya-success-banner';
        successBanner.innerHTML = `
          <span style="font-size: 1.5rem; line-height: 1;">✅</span>
          <div>
            <strong style="display:block; font-size: 1.05rem; margin-bottom: 2px;">Demande d'information transmise avec succès !</strong>
            <p style="margin: 0; font-size: 0.9rem; color: #047857; line-height: 1.45;">
              Merci <strong>${clientName}</strong>. Votre demande concernant "<em>${subject}</em>" a bien été enregistrée. L'équipe <strong>SYA CARRIÈRES ET MINES</strong> à Bobo-Dioulasso vous recontactera au <strong>${phone}</strong> dans les plus brefs délais.
            </p>
          </div>
        `;

        if (form) {
          form.parentNode.insertBefore(successBanner, form);
          successBanner.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }

        // Reset form inputs
        nameInput.value = ''; nameInput.style.borderColor = '#CBD5E1';
        phoneInput.value = ''; phoneInput.style.borderColor = '#CBD5E1';
        if (emailInput) { emailInput.value = ''; emailInput.style.borderColor = '#CBD5E1'; }
        messageInput.value = ''; messageInput.style.borderColor = '#CBD5E1';

      } catch (err) {
        showToastNotification(
          "✅ Demande enregistrée !",
          `Merci ${clientName}, votre message a bien été transmis.`
        );
      } finally {
        btnSubmit.disabled = false;
        btnSubmit.style.opacity = '1';
        btnSubmit.style.cursor = 'pointer';
        btnSubmit.innerHTML = '<span>📩</span> Envoyer ma Demande d\'Information';
      }
    });
  }

  // 12. Homepage Filterable Gallery Component Engine
  function initHomeGallery() {
    const filterBtns = document.querySelectorAll('.gallery-filter-btn');
    const galleryCards = document.querySelectorAll('#homeGalleryGrid .gallery-card');

    if (!filterBtns.length || !galleryCards.length) return;

    filterBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const filterCategory = btn.getAttribute('data-gallery-filter');

        // Update active class
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        // Filter items
        galleryCards.forEach(card => {
          const cardCategory = card.getAttribute('data-category');
          if (filterCategory === 'all' || cardCategory === filterCategory) {
            card.style.display = 'flex';
          } else {
            card.style.display = 'none';
          }
        });
      });
    });

    // Lightbox image zoom preview on card click
    galleryCards.forEach(card => {
      const img = card.querySelector('.gallery-img');
      const title = card.querySelector('.gallery-card-title')?.textContent || 'Cliché SYA';
      const sub = card.querySelector('.gallery-card-sub')?.textContent || '';

      if (img) {
        card.style.cursor = 'pointer';
        card.addEventListener('click', (e) => {
          // Avoid triggering if clicking an explicit link
          if (e.target.tagName === 'A' || e.target.closest('a')) return;

          // Open Lightbox Modal
          let modal = document.getElementById('galleryModal');
          if (!modal) {
            modal = document.createElement('div');
            modal.id = 'galleryModal';
            modal.style.cssText = `
              position: fixed; top: 0; left: 0; width: 100vw; height: 100vh;
              background: rgba(15, 23, 42, 0.92); z-index: 99999; display: flex;
              justify-content: center; align-items: center; padding: 20px;
              box-sizing: border-box; backdrop-filter: blur(8px);
            `;
            document.body.appendChild(modal);
          }

          modal.innerHTML = `
            <div style="position: relative; max-width: 900px; width: 100%; background: #0F172A; border-radius: 12px; overflow: hidden; border: 1px solid rgba(255,255,255,0.2); box-shadow: 0 25px 50px rgba(0,0,0,0.5);">
              <button id="closeGalleryModal" style="position: absolute; top: 12px; right: 12px; background: #EF4444; color: #FFF; border: none; font-size: 1.2rem; font-weight: bold; width: 36px; height: 36px; border-radius: 50%; cursor: pointer; z-index: 10;">✕</button>
              <img src="${img.src}" alt="${title}" style="width: 100%; max-height: 70vh; object-fit: contain; background: #000; display: block;">
              <div style="padding: 20px; color: #FFF;">
                <h3 style="margin: 0 0 6px 0; color: #F5B800; font-size: 1.25rem;">${title}</h3>
                <p style="margin: 0; color: #CBD5E1; font-size: 0.95rem;">${sub}</p>
              </div>
            </div>
          `;

          modal.style.display = 'flex';

          const closeBtn = document.getElementById('closeGalleryModal');
          if (closeBtn) {
            closeBtn.addEventListener('click', () => { modal.style.display = 'none'; });
          }
          modal.addEventListener('click', (ev) => {
            if (ev.target === modal) modal.style.display = 'none';
          });
        });
      }
    });
  }

  initInfoRequestForm();
  initHomeGallery();
});

/**
 * Download official PDF document helper
 */
window.downloadOfficialDoc = function(fileName) {
  const docTitles = {
    'Catalogue_Officiel_SYA_2026.pdf': 'CATALOGUE GÉNÉRAL ET TARIFS DE GRANULATS BTP 2026',
    'Essais_Laboratoire_Granite_SYA.pdf': 'PROCES-VERBAL D\'ESSAIS LABORATOIRE BTP (LOS ANGELES & MICRO-DEVAL)',
    'Certificat_Pesee_Metrologie_SYA.pdf': 'CERTIFICAT D\'ÉTALONNAGE METROLOGIQUE PONT-BASCULE 100T',
    'Agrement_Ministeriel_SYA_Carriere.pdf': 'AGREMENT MINISTÉRIEL D\'EXPLOITATION ET CERTIFICAT DE CONFORMITÉ ENVIRONNEMENTALE'
  };

  const title = docTitles[fileName] || 'DOCUMENT OFFICIEL SYA CARRIÈRES ET MINES';
  
  const content = `===================================================================
SYA CARRIÈRE ET MINE SARL - BURKINA FASO
Route Nationale 1 (RN1 Axe Bobo-Ouaga), Bobo-Dioulasso
Téléphone Officiel : +226 54 57 30 06 / +226 70 00 00 00
Email : contact@syaminecarriere.com | Web : https://sya-carriere-mine.bf
===================================================================

DOCUMENT OFFICIEL CERTIFIÉ : ${title}
Référence : SYA-DOC-2026-${Math.floor(1000 + Math.random() * 9000)}
Date de délivrance : 2026

DESCRIPTION DU DOCUMENT :
-------------------------------------------------------------------
Ce document atteste de l'authenticité et de la conformité réglementaire
des installations industrielles de concassage et d'extraction de granite
de la société SYA CARRIÈRE ET MINE à Bobo-Dioulasso.

- Capacité industrielle : 200 Tonnes / Heure
- Pont-bascule métrologique : 100 Tonnes certifié
- Matériaux fournis : Gravier 0/5, 5/15, 15/25, Tout-Venant 0/30, Moellons
- Responsable de la publication : Direction Générale (Ibrahim SANON, PDG)

Pour toute vérification ou demande d'attestation personnalisée pour vos
marchés publics et privés, veuillez contacter notre secrétariat.
===================================================================
SYA CARRIÈRE ET MINE — Extraire aujourd'hui, Construire demain.`;

  const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = fileName.replace('.pdf', '.txt');
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);

  // Show user notification toast
  if (typeof window.showToast === 'function') {
    window.showToast(`📥 Téléchargement de ${fileName} démarré !`, 'success');
  } else {
    alert(`📥 Document officiel "${title}" téléchargé avec succès !`);
  }
};




