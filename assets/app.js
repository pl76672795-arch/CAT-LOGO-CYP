/* ==========================================================================
   CyP Invitaciones para Eventos — Motor Interactivo Multipágina
   ========================================================================== */
(() => {
  const { WA_SVG, NAV_ITEMS, AUDIO_GUIDES, CATEGORIES, PROJECTS, CUSTOM_EVENTS, FEATURES, FAQS, waLink } = window.CYP_DATA;
  const currentPage = document.body.dataset.page || 'inicio';

  /* ---------- 1. Header & Mobile Drawer ---------- */
  function renderHeader() {
    const mount = document.getElementById('site-header');
    if (!mount) return;

    const desktopLinks = NAV_ITEMS.map(item => {
      const isActive = item.id === currentPage;
      if (item.highlight) {
        return `<a href="${item.href}" class="rounded-full px-3.5 py-1.5 text-xs font-bold tracking-wide transition ${
          isActive
            ? 'bg-gold text-emeraldDeep shadow-sm'
            : 'border border-gold/50 bg-gold/10 text-emeraldDeep hover:bg-gold/25'
        }">${item.label}</a>`;
      }
      return `<a href="${item.href}" class="rounded-full border px-3 py-1.5 text-xs font-semibold transition ${
        isActive
          ? 'nav-link-active'
          : 'border-transparent text-inkSoft hover:bg-sand/70 hover:text-emeraldDeep'
      }">${item.label}</a>`;
    }).join('');

    const mobileLinks = NAV_ITEMS.map(item => {
      const isActive = item.id === currentPage;
      return `<a href="${item.href}" class="flex items-center justify-between rounded-2xl px-4 py-3 text-sm font-semibold transition ${
        isActive
          ? 'bg-emeraldDeep text-goldLight'
          : item.highlight
            ? 'border border-gold/50 bg-gold/15 text-emeraldDeep'
            : 'text-emeraldDeep hover:bg-sand/70'
      }">
        <span>${item.label}</span>
        <span class="text-xs opacity-60">→</span>
      </a>`;
    }).join('');

    mount.innerHTML = `
      <header class="sticky top-0 z-40 border-b border-gold/20 bg-ivory/90 backdrop-blur-md">
        <div class="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <a href="index.html" class="flex items-center gap-3 group">
            <img src="assets/logo_cyp.webp" alt="Logo CyP Invitaciones" class="h-11 w-11 rounded-full border border-gold/40 object-cover shadow-sm transition group-hover:scale-105" />
            <div class="leading-tight">
              <span class="block font-serif text-xl font-bold tracking-tight text-emeraldDeep">CyP Invitaciones</span>
              <span class="block text-[10px] font-semibold uppercase tracking-[0.22em] text-gold">Para Todo Tipo de Eventos</span>
            </div>
          </a>

          <nav class="hidden lg:flex items-center gap-1" aria-label="Navegación principal">
            ${desktopLinks}
          </nav>

          <div class="flex items-center gap-2">
            <a href="${waLink('Hola CyP Invitaciones, vi su catálogo digital y quiero cotizar una invitación para mi evento ✨')}" target="_blank" rel="noopener" class="btn-wa hidden sm:inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-bold">
              ${WA_SVG}
              <span>Pedir por WhatsApp</span>
            </a>
            <button id="mobile-menu-btn" type="button" aria-label="Abrir menú" aria-expanded="false" class="inline-flex h-10 w-10 items-center justify-center rounded-full border border-gold/35 bg-white text-emeraldDeep shadow-sm lg:hidden">
              <svg class="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                <path stroke-linecap="round" stroke-linejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>

        <div id="mobile-drawer" class="hidden border-t border-gold/20 bg-ivory/98 px-4 pb-5 pt-3 shadow-xl lg:hidden">
          <div class="space-y-1.5">
            ${mobileLinks}
          </div>
          <a href="${waLink('Hola CyP Invitaciones, quiero pedir mi invitación personalizada ✨')}" target="_blank" rel="noopener" class="btn-wa mt-4 flex w-full items-center justify-center gap-2 rounded-full py-3 text-sm font-bold">
            ${WA_SVG}
            <span>Pide tu modelo por WhatsApp</span>
          </a>
        </div>
      </header>
    `;

    const btn = document.getElementById('mobile-menu-btn');
    const drawer = document.getElementById('mobile-drawer');
    if (btn && drawer) {
      btn.addEventListener('click', () => {
        const isOpen = !drawer.classList.contains('hidden');
        drawer.classList.toggle('hidden');
        btn.setAttribute('aria-expanded', String(!isOpen));
      });
    }
  }

  /* ---------- 2. Footer & Floating WhatsApp ---------- */
  function renderFooter() {
    const mount = document.getElementById('site-footer');
    if (!mount) return;

    const links = NAV_ITEMS.map(item =>
      `<li><a href="${item.href}" class="text-sm text-ivory/75 transition hover:text-goldLight">${item.label}</a></li>`
    ).join('');

    mount.innerHTML = `
      <footer class="border-t border-gold/25 bg-emeraldDeep text-ivory">
        <div class="mx-auto max-w-7xl px-4 py-14 sm:px-6">
          <div class="grid gap-10 md:grid-cols-12">
            <div class="md:col-span-5">
              <div class="flex items-center gap-3.5">
                <img src="assets/logo_cyp.webp" alt="CyP Invitaciones" class="h-14 w-14 rounded-full border border-gold/50 object-cover shadow-md" />
                <div>
                  <span class="block font-serif text-2xl font-bold text-white">CyP Invitaciones</span>
                  <span class="block text-[11px] font-semibold uppercase tracking-[0.22em] text-goldLight">Invitaciones Interactivas &amp; Videos 3D</span>
                </div>
              </div>
              <p class="mt-4 max-w-md text-sm leading-relaxed text-ivory/75">
                Diseñamos invitaciones web interactivas, videos MP4 en 3D y música personalizada para bodas, XV años, bautizos, cumpleaños, graduaciones, misas de honras y todo tipo de celebraciones en todo el Perú y el extranjero.
              </p>
              <div class="mt-5 flex flex-wrap gap-2 text-xs text-goldLight">
                <span class="rounded-full border border-gold/35 bg-white/5 px-3 py-1">✓ Entrega 24–48 h</span>
                <span class="rounded-full border border-gold/35 bg-white/5 px-3 py-1">✓ Pago 50/50 Yape y Plin</span>
                <span class="rounded-full border border-gold/35 bg-white/5 px-3 py-1">✓ Envíos ilimitados</span>
              </div>
            </div>

            <div class="md:col-span-3">
              <h3 class="text-xs font-bold uppercase tracking-[0.22em] text-goldLight">Secciones</h3>
              <ul class="mt-4 space-y-2.5">${links}</ul>
            </div>

            <div class="md:col-span-4">
              <h3 class="text-xs font-bold uppercase tracking-[0.22em] text-goldLight">Atención Directa</h3>
              <p class="mt-4 text-sm text-ivory/80">
                ¿Tienes fecha para tu evento? Escríbenos ahora, te enviamos muestras de videos 3D al privado y separamos tu diseño hoy mismo.
              </p>
              <a href="${waLink('Hola CyP Invitaciones, quiero consultar disponibilidad y pedir mi invitación ✨')}" target="_blank" rel="noopener" class="btn-wa mt-5 inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-bold">
                ${WA_SVG}
                <span>Escribir al WhatsApp Oficial</span>
              </a>
            </div>
          </div>

          <div class="hairline-gold my-8"></div>
          <div class="flex flex-col items-center justify-between gap-3 text-xs text-ivory/55 sm:flex-row">
            <p>© 2026 CyP Invitaciones para Eventos · Lima, Perú. Todos los derechos reservados.</p>
            <p>Atención 100% personalizada por WhatsApp</p>
          </div>
        </div>
      </footer>

      <a href="${waLink('Hola CyP Invitaciones, vengo de su catálogo y quiero pedir mi modelo aquí ✨')}" target="_blank" rel="noopener" aria-label="Pide tu modelo aquí por WhatsApp" class="wa-float-pulse fixed bottom-5 right-5 z-50 inline-flex items-center gap-2.5 rounded-full bg-waGreen px-4 py-3 text-xs font-extrabold text-white shadow-2xl transition hover:scale-105 hover:bg-waHover sm:px-5 sm:py-3.5 sm:text-sm">
        ${WA_SVG}
        <span>Pide tu modelo aquí</span>
      </a>
    `;
  }

  /* ---------- 3. Smart Audio Guide Player ---------- */
  function formatTime(sec) {
    if (!Number.isFinite(sec) || sec < 0) return '0:00';
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  }

  function initAudioPlayers() {
    document.querySelectorAll('[data-audio-guide]').forEach((box) => {
      const key = box.getAttribute('data-audio-guide') || currentPage;
      const guide = AUDIO_GUIDES[key] || AUDIO_GUIDES.inicio;
      const variant = box.getAttribute('data-variant') || 'dark'; // 'dark' | 'light'

      const isDark = variant === 'dark';
      const wrapperCls = isDark
        ? 'rounded-3xl border border-gold/30 bg-white/5 p-4 sm:p-5 backdrop-blur-md text-ivory'
        : 'rounded-3xl border border-gold/30 bg-white p-4 sm:p-5 shadow-sm text-emeraldDeep';

      box.innerHTML = `
        <div class="${wrapperCls}" data-player-wrap>
          <div class="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div class="flex items-center gap-3.5">
              <button type="button" data-play-btn class="flex h-12 w-12 shrink-0 items-center justify-center rounded-full gold-gradient text-emeraldDeep shadow-lg transition hover:scale-105" aria-label="Reproducir o pausar audio guía">
                <svg data-icon-play class="h-5 w-5 translate-x-0.5" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
                <svg data-icon-pause class="hidden h-5 w-5" viewBox="0 0 24 24" fill="currentColor"><path d="M6 5h4v14H6zm8 0h4v14h-4z"/></svg>
              </button>
              <div>
                <div class="flex items-center gap-2">
                  <span class="text-[10px] font-bold uppercase tracking-[0.2em] ${isDark ? 'text-goldLight' : 'text-gold'}">Audio Guía</span><span data-audio-status class="text-[10px] font-semibold opacity-75"></span>
                  <span class="eq-bars ${isDark ? 'text-goldLight' : 'text-gold'}" aria-hidden="true"><span></span><span></span><span></span><span></span></span>
                </div>
                <p class="font-serif text-lg font-bold leading-snug ${isDark ? 'text-white' : 'text-emeraldDeep'}">${guide.title}</p>
                <p class="text-xs ${isDark ? 'text-ivory/70' : 'text-inkSoft'}">${guide.subtitle}</p>
              </div>
            </div>

            <div class="flex items-center gap-2 sm:shrink-0">
              <span data-time-label class="font-mono text-xs ${isDark ? 'text-goldLight' : 'text-emeraldDeep'}">0:00 / ${guide.duration}</span>
              <button type="button" data-script-toggle class="rounded-full border ${isDark ? 'border-gold/35 text-goldLight hover:bg-white/10' : 'border-gold/35 text-emeraldDeep hover:bg-sand/60'} px-3 py-1 text-[11px] font-semibold transition">
                Ver guía
              </button>
            </div>
          </div>

          <div class="mt-3 flex items-center gap-3">
            <input type="range" min="0" max="100" value="0" step="0.1" data-range class="audio-range w-full" aria-label="Progreso del audio" />
          </div>

          <p data-script-box class="mt-3 hidden rounded-2xl ${isDark ? 'bg-black/25 text-ivory/80 border border-white/10' : 'bg-ivory text-inkSoft border border-gold/20'} px-4 py-3 text-xs leading-relaxed">
            «${guide.script}»
          </p>
          <audio preload="metadata"></audio>
        </div>
      `;

      const wrap = box.querySelector('[data-player-wrap]');
      const audio = box.querySelector('audio');
      const playBtn = box.querySelector('[data-play-btn]');
      const iconPlay = box.querySelector('[data-icon-play]');
      const iconPause = box.querySelector('[data-icon-pause]');
      const range = box.querySelector('[data-range]');
      const timeLabel = box.querySelector('[data-time-label]');
      const scriptBtn = box.querySelector('[data-script-toggle]');
      const scriptBox = box.querySelector('[data-script-box]');

      let triedFallback = false;
      audio.src = guide.src;

      audio.addEventListener('error', () => {
        if (!triedFallback && guide.fallback && audio.src.indexOf(guide.fallback) === -1) {
          triedFallback = true;
          audio.src = guide.fallback;
          audio.load();
        }
      });

      function syncUI() {
        const playing = !audio.paused;
        wrap.classList.toggle('is-playing', playing);
        iconPlay.classList.toggle('hidden', playing);
        iconPause.classList.toggle('hidden', !playing);
      }

      playBtn.addEventListener('click', () => {
        // Pause any other players on page
        document.querySelectorAll('audio').forEach(a => {
          if (a !== audio && !a.paused) a.pause();
        });
        if (audio.paused) {
          audio.play().catch(() => {
            if (!triedFallback && guide.fallback) {
              triedFallback = true;
              audio.src = guide.fallback;
              audio.play().catch(() => {});
            }
          });
        } else {
          audio.pause();
        }
      });

      audio.addEventListener('play', syncUI);
      audio.addEventListener('pause', syncUI);
      let musicMode = false;
      const MUSIC_LOOP_SRC = 'assets/audio/musica_fondo_loop.mp3';
      const OUTRO_START_SEC = 37.2;

      audio.addEventListener('ended', () => {
        if (!musicMode) {
          musicMode = true;
          const badge = box.querySelector('[data-audio-status]');
          if (badge) badge.textContent = 'Música continua activa ♪';
          // Try dedicated continuous music file first; if not uploaded yet, loop the musical outro seamlessly
          fetch(MUSIC_LOOP_SRC, { method: 'HEAD' })
            .then(res => {
              if (res.ok) {
                audio.src = MUSIC_LOOP_SRC;
                audio.loop = true;
                audio.play().catch(() => {});
              } else {
                audio.src = guide.fallback || 'assets/presentacion_cyp.mp3';
                audio.addEventListener('loadedmetadata', function jumpOutro() {
                  audio.removeEventListener('loadedmetadata', jumpOutro);
                  audio.currentTime = Math.min(OUTRO_START_SEC, Math.max(0, (audio.duration || 60) - 20));
                  audio.play().catch(() => {});
                });
                if (audio.readyState >= 1) {
                  audio.currentTime = Math.min(OUTRO_START_SEC, Math.max(0, (audio.duration || 60) - 20));
                  audio.play().catch(() => {});
                }
              }
            })
            .catch(() => {
              audio.currentTime = Math.min(OUTRO_START_SEC, Math.max(0, (audio.duration || 60) - 20));
              audio.play().catch(() => {});
            });
        } else {
          // Seamless loop of the musical section so the page never goes silent
          audio.currentTime = audio.src.includes('musica_fondo_loop') ? 0 : Math.min(OUTRO_START_SEC, Math.max(0, (audio.duration || 60) - 20));
          audio.play().catch(() => {});
        }
      });

      audio.addEventListener('timeupdate', () => {
        if (audio.duration) {
          range.value = (audio.currentTime / audio.duration) * 100;
          timeLabel.textContent = `${formatTime(audio.currentTime)} / ${formatTime(audio.duration)}`;
        }
      });

      audio.addEventListener('loadedmetadata', () => {
        timeLabel.textContent = `0:00 / ${formatTime(audio.duration)}`;
      });

      range.addEventListener('input', () => {
        if (audio.duration) {
          audio.currentTime = (range.value / 100) * audio.duration;
        }
      });

      scriptBtn.addEventListener('click', () => {
        const hidden = scriptBox.classList.toggle('hidden');
        scriptBtn.textContent = hidden ? 'Ver guía' : 'Ocultar guía';
      });
    });
  }

  /* ---------- 4. Project Card Template ---------- */
  function projectCardHTML(p) {
    const msg = `Hola CyP Invitaciones, me encantó el diseño "${p.title}" (${p.categoryLabel}). Quiero cotizarlo para mi evento ✨`;
    return `
      <article class="lux-card flex flex-col overflow-hidden rounded-3xl">
        <div class="relative aspect-[4/3] overflow-hidden bg-sand">
          <img src="${p.img}" alt="${p.title}" loading="lazy" class="h-full w-full object-cover" />
          <div class="absolute inset-0 bg-gradient-to-t from-emeraldDeep/70 via-transparent to-transparent"></div>
          <div class="absolute left-3.5 top-3.5 flex items-center gap-1.5">
            <span class="rounded-full bg-emeraldDeep/85 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-goldLight backdrop-blur-sm">${p.categoryLabel}</span>
            <span class="rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-bold text-emeraldDeep shadow-sm">${p.tag}</span>
          </div>
        </div>
        <div class="flex flex-1 flex-col p-5">
          <h3 class="font-serif text-2xl font-bold leading-tight text-emeraldDeep">${p.title}</h3>
          <p class="mt-1.5 text-xs leading-relaxed text-inkSoft">${p.styleNote}</p>
          <div class="mt-5 flex flex-col gap-2 pt-2 sm:flex-row">
            <a href="${p.url}" target="_blank" rel="noopener" class="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full border border-emeraldDeep/25 bg-ivory px-4 py-2.5 text-xs font-bold text-emeraldDeep transition hover:border-emeraldDeep hover:bg-emeraldDeep hover:text-goldLight">
              <span>Probar en vivo</span>
              <span>↗</span>
            </a>
            <a href="${waLink(msg)}" target="_blank" rel="noopener" class="btn-wa inline-flex flex-1 items-center justify-center gap-1.5 rounded-full px-4 py-2.5 text-xs font-bold">
              ${WA_SVG}
              <span>Quiero este</span>
            </a>
          </div>
        </div>
      </article>
    `;
  }

  /* ---------- 5. Page Initializers ---------- */
  function initInicio() {
    const grid = document.getElementById('featured-grid');
    if (!grid) return;
    const featured = PROJECTS.filter(p => p.featured).slice(0, 6);
    grid.innerHTML = featured.map(projectCardHTML).join('');
  }

  function initCatalogo() {
    const pillsWrap = document.getElementById('catalog-pills');
    const grid = document.getElementById('catalog-grid');
    const searchInput = document.getElementById('catalog-search');
    const countLabel = document.getElementById('catalog-count');
    const promoBanner = document.getElementById('catalog-promo-banner');
    if (!pillsWrap || !grid) return;

    let activeCat = 'all';
    let query = '';

    function renderPills() {
      pillsWrap.innerHTML = CATEGORIES.map(cat => {
        const isActive = cat.id === activeCat;
        const base = 'rounded-full px-4 py-2 text-xs font-bold transition whitespace-nowrap';
        let cls = '';
        if (cat.isPromo) {
          cls = isActive
            ? 'bg-gold text-emeraldDeep shadow-md'
            : 'border border-gold/50 bg-gold/10 text-emeraldDeep hover:bg-gold/25';
        } else {
          cls = isActive
            ? 'bg-emeraldDeep text-goldLight shadow-md'
            : 'border border-gold/25 bg-white text-inkSoft hover:border-gold hover:text-emeraldDeep';
        }
        return `<button type="button" data-cat="${cat.id}" class="${base} ${cls}">${cat.label}</button>`;
      }).join('');

      pillsWrap.querySelectorAll('button').forEach(btn => {
        btn.addEventListener('click', () => {
          activeCat = btn.dataset.cat;
          renderPills();
          renderGrid();
        });
      });
    }

    function renderGrid() {
      const catObj = CATEGORIES.find(c => c.id === activeCat);
      if (catObj && catObj.isPromo) {
        grid.innerHTML = '';
        countLabel.textContent = `Categoría lista para estrenar: ${catObj.label.replace(' ★', '')}`;
        promoBanner.classList.remove('hidden');
        const promoTitle = promoBanner.querySelector('[data-promo-cat]');
        const promoLink = promoBanner.querySelector('[data-promo-wa]');
        const cleanName = catObj.label.replace(' ★', '');
        if (promoTitle) promoTitle.textContent = cleanName;
        if (promoLink) promoLink.href = waLink(`Hola CyP Invitaciones, quiero ser su PRIMER MODELO en la categoría ${cleanName} con la promo desde S/ 50 (o los 3 a S/ 80) ⭐`);
        return;
      }

      promoBanner.classList.add('hidden');
      const filtered = PROJECTS.filter(p => {
        const matchCat = activeCat === 'all' || p.category === activeCat;
        const q = query.trim().toLowerCase();
        const matchQ = !q || p.title.toLowerCase().includes(q) || p.styleNote.toLowerCase().includes(q) || p.categoryLabel.toLowerCase().includes(q);
        return matchCat && matchQ;
      });

      countLabel.textContent = `Mostrando ${filtered.length} de ${PROJECTS.length} diseños reales en vivo`;
      if (!filtered.length) {
        grid.innerHTML = `
          <div class="col-span-full rounded-3xl border border-gold/30 bg-white p-10 text-center">
            <p class="font-serif text-2xl font-bold text-emeraldDeep">¿No encuentras tu temática exacta?</p>
            <p class="mt-2 text-sm text-inkSoft">Diseñamos cualquier evento desde cero y además puedes acceder a la Promo Primer Modelo desde S/ 50.</p>
            <a href="primer-modelo.html" class="mt-5 inline-flex items-center gap-2 rounded-full bg-emeraldDeep px-6 py-3 text-xs font-bold text-goldLight">Ver Promo Primer Modelo →</a>
          </div>`;
        return;
      }
      grid.innerHTML = filtered.map(projectCardHTML).join('');
    }

    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        query = e.target.value;
        if (CATEGORIES.find(c => c.id === activeCat)?.isPromo) {
          activeCat = 'all';
          renderPills();
        }
        renderGrid();
      });
    }

    renderPills();
    renderGrid();
  }

  function initFunciones() {
    const listWrap = document.getElementById('feature-list');
    const screenWrap = document.getElementById('phone-screen-content');
    if (!listWrap || !screenWrap) return;

    let activeId = FEATURES[0].id;

    function render() {
      listWrap.innerHTML = FEATURES.map((f, idx) => {
        const active = f.id === activeId;
        return `
          <button type="button" data-feat="${f.id}" class="w-full rounded-2xl border p-4 text-left transition ${
            active
              ? 'border-gold bg-emeraldDeep text-ivory shadow-lg'
              : 'border-gold/25 bg-white text-emeraldDeep hover:border-gold/60 hover:bg-sand/40'
          }">
            <div class="flex items-center justify-between gap-2">
              <span class="text-[10px] font-bold uppercase tracking-[0.2em] ${active ? 'text-goldLight' : 'text-gold'}">0${idx + 1} · ${f.badge}</span>
              <span class="text-xs ${active ? 'text-goldLight' : 'text-inkSoft'}">${active ? 'Viendo ahora ●' : 'Probar →'}</span>
            </div>
            <h3 class="mt-1 font-serif text-xl font-bold ${active ? 'text-white' : 'text-emeraldDeep'}">${f.title}</h3>
            <p class="mt-1 text-xs ${active ? 'text-ivory/80' : 'text-inkSoft'}">${f.short}</p>
          </button>
        `;
      }).join('');

      const activeObj = FEATURES.find(f => f.id === activeId) || FEATURES[0];
      screenWrap.innerHTML = activeObj.screenHtml;

      listWrap.querySelectorAll('button').forEach(btn => {
        btn.addEventListener('click', () => {
          activeId = btn.dataset.feat;
          render();
        });
      });
    }
    render();
  }

  function initPrecios() {
    const eventSelect = document.getElementById('calc-event');
    const cbWeb = document.getElementById('calc-web');
    const cbVideo = document.getElementById('calc-video');
    const cbMusic = document.getElementById('calc-music');
    const dateInput = document.getElementById('calc-date');
    const promoBadge = document.getElementById('calc-promo-badge');
    const totalEl = document.getElementById('calc-total');
    const savingsEl = document.getElementById('calc-savings');
    const breakdownEl = document.getElementById('calc-breakdown');
    const waBtn = document.getElementById('calc-wa-btn');

    if (!eventSelect || !totalEl) return;

    function recalc() {
      const opt = eventSelect.options[eventSelect.selectedIndex];
      const isPromo = opt.dataset.promo === 'true';
      const eventName = opt.value;

      const w = cbWeb.checked;
      const v = cbVideo.checked;
      const m = cbMusic.checked;

      promoBadge.classList.toggle('hidden', !isPromo);

      let total = 0;
      let regularSum = 0;
      let labelCombo = '';

      if (isPromo) {
        regularSum = (w ? 70 : 0) + (v ? 50 : 0) + (m ? 20 : 0);
        if (w && v && m) {
          total = 80;
          labelCombo = 'Pack Promo 1.er Modelo (Web + Video + Música)';
        } else {
          total = (w ? 50 : 0) + (v ? 40 : 0) + (m ? 10 : 0);
          labelCombo = 'Tarifa Promo 1.er Modelo';
        }
      } else {
        regularSum = (w ? 70 : 0) + (v ? 50 : 0) + (m ? 20 : 0);
        if (w && v && m) {
          total = 110;
          labelCombo = 'Combo VIP Full aplicado';
        } else if (w && v) {
          total = 100;
          labelCombo = 'Combo Dúo aplicado';
        } else {
          total = regularSum;
          labelCombo = 'Tarifa estándar';
        }
      }

      const savings = Math.max(0, regularSum - total);
      totalEl.textContent = `S/ ${total}`;

      if (total === 0) {
        savingsEl.textContent = 'Selecciona al menos un servicio para cotizar';
        breakdownEl.textContent = 'Ningún servicio seleccionado';
      } else {
        savingsEl.textContent = savings > 0 ? `¡Ahorras S/ ${savings}! (${labelCombo})` : labelCombo;
        const items = [];
        if (w) items.push(`Invitación Web Interactiva (${isPromo ? 'S/ 50' : 'S/ 70'})`);
        if (v) items.push(`Video MP4 3D (${isPromo ? 'S/ 40' : 'S/ 50'})`);
        if (m) items.push(`Música Personalizada (${isPromo ? 'S/ 10' : 'S/ 20'})`);
        breakdownEl.textContent = items.join(' + ');
      }

      const fechaTxt = dateInput && dateInput.value ? `\n📅 Fecha aprox.: ${dateInput.value}` : '';
      const selectedTxt = [w ? 'Web Interactiva' : '', v ? 'Video MP4 3D' : '', m ? 'Música Personalizada' : ''].filter(Boolean).join(' + ') || 'Consulta general';
      const msg = `Hola CyP Invitaciones ✨ Quiero cotizar mi pedido:\n🎉 Evento: ${eventName}${isPromo ? ' (Promo 1.er Modelo ★)' : ''}\n📦 Servicios: ${selectedTxt}\n💰 Total estimado: S/ ${total}${fechaTxt}`;
      waBtn.href = waLink(msg);
    }

    [eventSelect, cbWeb, cbVideo, cbMusic, dateInput].forEach(el => {
      if (el) el.addEventListener('change', recalc);
      if (el && el.tagName === 'INPUT' && el.type === 'text') el.addEventListener('input', recalc);
    });
    recalc();
  }

  function initPrimerModelo() {
    const grid = document.getElementById('promo-events-grid');
    if (!grid) return;

    grid.innerHTML = CUSTOM_EVENTS.map(ev => {
      const msg = `Hola CyP Invitaciones ⭐ Quiero ser su PRIMER MODELO para "${ev.selectValue}" y aprovechar la promo (Web S/ 50, Video S/ 40, Música S/ 10 o los 3 por S/ 80).`;
      return `
        <article class="lux-card flex flex-col justify-between rounded-3xl p-6">
          <div>
            <div class="flex items-center justify-between">
              <span class="flex h-12 w-12 items-center justify-center rounded-2xl bg-sand text-2xl">${ev.icon}</span>
              <span class="rounded-full border border-gold/50 bg-gold/15 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-emeraldDeep">Cupo 1.er Modelo</span>
            </div>
            <h3 class="mt-4 font-serif text-2xl font-bold text-emeraldDeep">${ev.title}</h3>
            <p class="mt-2 text-xs leading-relaxed text-inkSoft">${ev.desc}</p>
          </div>
          <div class="mt-5 pt-3 border-t border-gold/20">
            <div class="mb-3 flex items-center justify-between text-[11px] font-semibold text-emeraldDeep">
              <span>Web S/ 50 · Video S/ 40</span>
              <span class="text-gold font-bold">Los 3 a S/ 80</span>
            </div>
            <a href="${waLink(msg)}" target="_blank" rel="noopener" class="btn-wa flex w-full items-center justify-center gap-2 rounded-full py-2.5 text-xs font-bold">
              ${WA_SVG}
              <span>Estrenar esta categoría</span>
            </a>
          </div>
        </article>
      `;
    }).join('');
  }

  function initPreguntas() {
    const wrap = document.getElementById('faq-list');
    const search = document.getElementById('faq-search');
    if (!wrap) return;

    function render(filter = '') {
      const q = filter.trim().toLowerCase();
      const items = FAQS.filter(f => !q || f.q.toLowerCase().includes(q) || f.a.toLowerCase().includes(q));
      if (!items.length) {
        wrap.innerHTML = `<div class="rounded-2xl border border-gold/30 bg-white p-6 text-center text-sm text-inkSoft">No encontramos esa duda exacta. Escríbenos directo por WhatsApp y te respondemos al toque.</div>`;
        return;
      }

      wrap.innerHTML = items.map((f, i) => `
        <div class="faq-item rounded-2xl border ${f.highlight ? 'border-gold bg-gold/10' : 'border-gold/25 bg-white'} overflow-hidden transition" data-open="${i === 0 ? 'true' : 'false'}">
          <button type="button" class="faq-trigger flex w-full items-center justify-between gap-4 px-5 py-4 text-left">
            <span class="font-serif text-lg font-bold text-emeraldDeep sm:text-xl">${f.q}</span>
            <svg class="faq-chevron h-5 w-5 shrink-0 text-gold transition-transform duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7"/>
            </svg>
          </button>
          <div class="faq-content">
            <div class="overflow-hidden">
              <div class="border-t border-gold/15 px-5 pb-5 pt-3 text-sm leading-relaxed text-inkSoft">${f.a}</div>
            </div>
          </div>
        </div>
      `).join('');

      wrap.querySelectorAll('.faq-trigger').forEach(btn => {
        btn.addEventListener('click', () => {
          const item = btn.closest('.faq-item');
          const isOpen = item.getAttribute('data-open') === 'true';
          item.setAttribute('data-open', isOpen ? 'false' : 'true');
        });
      });
    }

    if (search) {
      search.addEventListener('input', e => render(e.target.value));
    }
    render();
  }

  /* ---------- 6. Scroll Reveal ---------- */
  function initReveal() {
    const els = document.querySelectorAll('.reveal');
    if (!els.length) return;
    if (!('IntersectionObserver' in window)) {
      els.forEach(el => el.classList.add('visible'));
      return;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });
    els.forEach(el => io.observe(el));
  }

  /* ---------- Boot ---------- */
  document.addEventListener('DOMContentLoaded', () => {
    renderHeader();
    renderFooter();
    initAudioPlayers();
    initInicio();
    initCatalogo();
    initFunciones();
    initPrecios();
    initPrimerModelo();
    initPreguntas();
    initReveal();
  });
})();
