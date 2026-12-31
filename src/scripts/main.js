/* ==========================================================================
   ALI KHEIRI — Concept A: Cinematic Auteur
   Hash Router (6 Pages + Individual Film Detail Routes) · EN/FA Preserves Route
   ========================================================================== */

(() => {
  'use strict';

  const D = window.PORTFOLIO_DATA;
  let lang = 'en';
  let filmFilter = 'all';
  let projVideoFilter = 'all';
  let ledgerFilter = 'all';
  let ledgerQuery = '';
  let lbItems = [];
  let lbIdx = 0;
  let heroTimer = null;
  let heroIdx = 0;

  const t = () => D.ui[lang];
  const app = () => document.getElementById('app');

  function getRoute() {
    const raw = (location.hash || '#/').replace(/^#/, '');
    if (!raw || raw === '/') return { page: 'home', slug: null };
    const parts = raw.replace(/^\//, '').split('/');
    if (parts[0] === 'films' && parts[1]) return { page: 'film-detail', slug: parts[1] };
    if (['films', 'photo', 'color', 'projects', 'about', 'filmography', 'contact'].includes(parts[0])) {
      return { page: parts[0], slug: null };
    }
    return { page: 'home', slug: null };
  }

  function updateChrome(route) {
    document.documentElement.lang = lang;
    const nav = t().nav;
    document.querySelectorAll('[data-nav]').forEach((a) => {
      const k = a.dataset.nav;
      const lbl = a.querySelector('.nav-label');
      if (lbl) lbl.textContent = nav[k] || k;
      else a.textContent = nav[k] || k;
      const active = (route.page === k) || (route.page === 'film-detail' && k === 'films');
      a.classList.toggle('active', active);
    });
    const sw = document.getElementById('langSwitch');
    sw.innerHTML = lang === 'en' ? '<strong>EN</strong> / FA' : 'EN / <strong>FA</strong>';
    const header = document.getElementById('siteHeader');
    header.classList.toggle('over-hero', route.page === 'home');
    document.getElementById('footerLeft').textContent = t().footer.left;
    document.getElementById('footerRight').textContent = t().footer.right;
  }

  /* ------------------------------------------------------------------------
     01. HOME
     ------------------------------------------------------------------------ */
  function renderHome() {
    const c = t().home;
    const featured = [D.films[2], D.films[0], D.films[1]]; // Adam + The Hunter + Elephants
    app().innerHTML = `
      <div class="page-enter">
        <section class="hero-auteur">
          ${D.heroStills.map((s, i) => `<img src="${s}" alt="${c.stillLabels[i] || 'Ali Kheiri film still'}" class="hero-still ${i === heroIdx ? 'is-active' : ''}" data-hero-img="${i}" />`).join('')}
          <div class="hero-vignette" aria-hidden="true"></div>
          <div class="hero-coords" aria-hidden="true">TEHRAN · 35°41'N · 51°23'E</div>
          <div class="hero-bottom">
            <div>
              <div class="eyebrow">${c.eyebrow}</div>
              <h1 class="hero-name">${c.name}</h1>
              <div class="hero-roles">${c.roles}</div>
              <div class="hero-still-ctrl" role="tablist" aria-label="Opening film still">
                ${D.heroStills.map((s, i) => `<button type="button" class="${i === heroIdx ? 'active' : ''}" data-hero-i="${i}">${c.stillLabels[i]}</button>`).join('')}
              </div>
            </div>
            <div class="hero-recognition">
              <strong>${c.recTitle}</strong>
              16th Islantilla Cinefórum — Best Short Film (2023)<br />
              LeChouette Festival — Best Cinematography (2021)<br />
              7th Khouzestan Short Film Festival — Best Director (2023)
            </div>
          </div>
        </section>

        <section class="home-index">
          <div class="wrap">
            <div class="index-head">
              <div class="eyebrow" style="margin:0;">${c.selectedIndex}</div>
              <a href="#/films" class="mono" style="font-size:0.68rem;letter-spacing:0.12em;text-transform:uppercase;color:var(--paper);">${c.enterFilms}</a>
            </div>
            <div class="home-plates">
              ${featured.map((f) => {
                const title = lang === 'fa' ? f.titleFa : f.titleEn;
                const altTitle = lang === 'fa' ? f.titleEn : f.titleFa;
                const yr = lang === 'fa' ? f.yearFa : f.year;
                const imgHtml = f.poster
                  ? `<img src="${f.stills[0] || f.poster}" alt="${f.titleEn}" />`
                  : `<div class="film-placeholder-plate"><span>${f.index} / ${yr}</span><span class="pp-title">${title}</span><span>${altTitle}</span></div>`;
                return `
                  <a href="#/films/${f.slug}" class="plate-link">
                    <div class="plate-img">${imgHtml}</div>
                    <div class="plate-meta">${f.index} · ${yr}</div>
                    <div class="plate-title">${title}</div>
                    <div class="plate-sub">${altTitle !== title ? altTitle : (lang === 'fa' ? f.genreFa : f.genreEn)}</div>
                  </a>`;
              }).join('')}
            </div>
          </div>
        </section>
      </div>`;

    const setHeroStill = (idx) => {
      heroIdx = idx % D.heroStills.length;
      document.querySelectorAll('[data-hero-img]').forEach((img) => {
        img.classList.toggle('is-active', Number(img.dataset.heroImg) === heroIdx);
      });
      document.querySelectorAll('[data-hero-i]').forEach((b) => {
        b.classList.toggle('active', Number(b.dataset.heroI) === heroIdx);
      });
    };

    const startHeroTimer = () => {
      if (heroTimer) { clearInterval(heroTimer); heroTimer = null; }
      const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduced || D.heroStills.length < 2) return;
      heroTimer = setInterval(() => {
        setHeroStill((heroIdx + 1) % D.heroStills.length);
      }, 6000);
    };

    document.querySelectorAll('[data-hero-i]').forEach((btn) => {
      btn.addEventListener('click', () => {
        setHeroStill(Number(btn.dataset.heroI));
        startHeroTimer();
      });
    });

    startHeroTimer();
  }

  /* ------------------------------------------------------------------------
     02. FILMS + INDIVIDUAL DETAIL PAGE
     ------------------------------------------------------------------------ */
  function renderFilms() {
    const c = t().films;
    const list = filmFilter === 'all' ? D.films : D.films.filter((f) => f.categories.includes(filmFilter));
    app().innerHTML = `
      <section class="page-band page-enter">
        <div class="wrap">
          <div class="page-head">
            <div>
              <div class="eyebrow">${c.eyebrow}</div>
              <div class="page-title-row">
                <h1 class="page-title">${c.title}</h1>
                <a href="${D.links.instagram447c}" target="_blank" rel="noopener" aria-label="447-C Movies Instagram" style="display:inline-flex;align-items:center;gap:0.65rem;">
                  <img src="assets/graphics/logos/logo-447c.jpg" alt="447-C" class="page-brand-logo page-logo-447c" />
                  <span class="mono ltr-inline" style="font-size:0.66rem;color:var(--grey);">@447cmovies ↗</span>
                </a>
              </div>
            </div>
            <p class="page-lead">${c.lead}</p>
          </div>
          <div class="filter-bar" role="tablist">
            ${Object.entries(c.filters).map(([k, lbl]) => `
              <button type="button" class="filter-tab ${filmFilter === k ? 'active' : ''}" data-ff="${k}">${lbl}</button>
            `).join('')}
          </div>
          <div class="films-archive">
            ${list.map((f) => {
              const title = lang === 'fa' ? f.titleFa : f.titleEn;
              const orig = lang === 'fa' ? f.titleEn : f.titleFa;
              const yr = lang === 'fa' ? f.yearFa : f.year;
              const roles = lang === 'fa' ? f.rolesFa : f.rolesEn;
              const media = f.poster
                ? `<img src="${f.poster}" alt="${f.titleEn} poster" />`
                : `<div class="film-placeholder-plate"><span>${f.index} / ${yr}</span><span class="pp-title">${title}</span><span>${orig}</span></div>`;
              return `
                <a href="#/films/${f.slug}" class="film-entry">
                  <div class="film-entry-poster">${media}</div>
                  <div class="film-entry-num">${f.index} · ${yr}</div>
                  <div class="film-entry-title">${title}</div>
                  ${orig !== title ? `<div class="film-entry-orig">${orig}</div>` : ''}
                  <div class="film-entry-roles">${roles}</div>
                </a>`;
            }).join('')}
          </div>
        </div>
      </section>`;

    document.querySelectorAll('[data-ff]').forEach((btn) => {
      btn.addEventListener('click', () => {
        filmFilter = btn.dataset.ff;
        renderFilms();
      });
    });
  }

  function renderFilmDetail(slug) {
    const c = t().films;
    const idx = D.films.findIndex((x) => x.slug === slug);
    const f = D.films[idx >= 0 ? idx : 0];
    const prev = D.films[(idx - 1 + D.films.length) % D.films.length];
    const next = D.films[(idx + 1) % D.films.length];
    const title = lang === 'fa' ? f.titleFa : f.titleEn;
    const orig = lang === 'fa' ? f.titleEn : f.titleFa;
    const yr = lang === 'fa' ? f.yearFa : f.year;
    const genre = lang === 'fa' ? f.genreFa : f.genreEn;
    const status = lang === 'fa' ? f.statusFa : f.statusEn;
    const syn = lang === 'fa' ? f.synopsisFa : f.synopsisEn;

    const posterHtml = f.poster
      ? `<img src="${f.poster}" alt="${f.titleEn} poster" />`
      : `<div class="film-placeholder-plate"><span>${f.index} / ${yr}</span><span class="pp-title">${title}</span><span>${orig}</span></div>`;

    app().innerHTML = `
      <section class="page-band page-enter">
        <div class="wrap">
          <a href="#/films" class="back-link">${c.back}</a>
          <div class="detail-grid">
            <div class="detail-poster">${posterHtml}</div>
            <div>
              <div class="eyebrow">${f.index} / ${genre}</div>
              <h1 class="detail-title">${title}</h1>
              ${orig !== title ? `<div class="detail-orig">${orig}</div>` : '<div style="height:1.25rem;"></div>'}
              ${f.pending ? `<div class="detail-pending">${c.pendingBadge}</div>` : ''}
              <div class="detail-specs">
                <div><div class="spec-k">${c.year}</div><div class="spec-v">${yr}</div></div>
                <div><div class="spec-k">${c.genre}</div><div class="spec-v">${genre}</div></div>
                <div><div class="spec-k">${c.status}</div><div class="spec-v">${status}</div></div>
              </div>
              <div class="spec-k" style="margin-bottom:0.5rem;">${c.synopsis}</div>
              <p class="detail-synopsis">${syn}</p>
              <div class="spec-k">${c.credits}</div>
              <div class="credits-table">
                ${f.credits.map(([k, v]) => `<div class="credit-row"><span>${k}</span><span>${v}</span></div>`).join('')}
              </div>
            </div>
          </div>

          ${f.stills.length ? `
            <div style="margin-top:4rem;">
              <div class="eyebrow">${c.stills}</div>
              <div class="stills-strip">
                ${f.stills.map((s, i) => `<button type="button" class="still-btn" data-d-still="${i}"><img src="${s}" alt="${f.titleEn} still ${i + 1}" /></button>`).join('')}
              </div>
            </div>` : ''}

          <div class="film-pager">
            <a href="#/films/${prev.slug}">${c.prev}</a>
            <a href="#/films/${next.slug}">${c.next}</a>
          </div>
        </div>
      </section>`;

    document.querySelectorAll('[data-d-still]').forEach((btn) => {
      btn.addEventListener('click', () => {
        openLightbox(f.stills.map((s, i) => ({ src: s, title: `${title} — Still ${i + 1}` })), Number(btn.dataset.dStill));
      });
    });
  }

  /* ------------------------------------------------------------------------
     03. PROJECTS — Color Grading, Videos, Photos, Graphics
     ------------------------------------------------------------------------ */
  function renderProjects() {
    const c = t().projects;
    const vList = projVideoFilter === 'all' ? D.videos : D.videos.filter((v) => v.cat === projVideoFilter);
    app().innerHTML = `
      <section class="page-band page-enter">
        <div class="wrap">
          <div class="page-head">
            <div>
              <div class="eyebrow">${c.eyebrow}</div>
              <h1 class="page-title">${c.title}</h1>
            </div>
            <p class="page-lead">${c.lead}</p>
          </div>

          <!-- Color Grading -->
          <div class="proj-block">
            <div class="proj-block-head">
              <h2 class="proj-block-title">${c.colorTitle}</h2>
              <span class="mono" style="font-size:0.66rem;color:var(--grey);">${c.colorNote}</span>
            </div>
            <div class="compare-wrap" id="cmpRoad">
              <img src="assets/color/grade-before-aligned.jpg" alt="Raw LOG highland road" />
              <div class="compare-after"><img src="assets/color/grade-after-aligned.jpg" alt="Graded highland road" /></div>
              <div class="compare-line"><div class="compare-knob">↔</div></div>
              <span class="compare-tag l">${c.raw}</span>
              <span class="compare-tag r">${c.graded}</span>
              <input type="range" min="0" max="100" value="50" class="compare-range" id="cmpRange" aria-label="Compare raw and graded frame" />
            </div>
            <div class="scopes-grid">
              <figure class="scope-fig"><img src="assets/color/scope-before.jpg" alt="Scope before" /><figcaption>${c.scopeBefore}</figcaption></figure>
              <figure class="scope-fig"><img src="assets/color/scope-after.jpg" alt="Scope after" /><figcaption>${c.scopeAfter}</figcaption></figure>
            </div>
          </div>

          <!-- Videos & Reels -->
          <div class="proj-block">
            <div class="proj-block-head">
              <h2 class="proj-block-title">${c.videoTitle}</h2>
              <div class="filter-bar" style="margin:0;padding:0;border:0;">
                ${[['all', c.all], ['tizer', c.tizer], ['reels', c.reels], ['samples', c.samples]].map(([k, l]) =>
                  `<button type="button" class="filter-tab ${projVideoFilter === k ? 'active' : ''}" data-vf="${k}">${l}</button>`
                ).join('')}
              </div>
            </div>
            <div class="media-grid-3">
              ${vList.map((v) => `
                <button type="button" class="media-card" data-vid="${v.id}" data-vt="${v.title}" data-vv="${v.vertical}">
                  <div class="media-thumb ${v.vertical ? 'reel' : ''}">
                    <img src="${v.thumb}" alt="${v.title}" />
                    <span class="play-mark">▶</span>
                  </div>
                  <div class="media-title">${v.title}</div>
                  <div class="media-meta">${v.meta}</div>
                </button>`).join('')}
            </div>
          </div>

          <!-- Photography -->
          <div class="proj-block">
            <div class="proj-block-head">
              <h2 class="proj-block-title">${c.photoTitle}</h2>
            </div>
            ${D.photos.length ? `
              <div class="media-grid-4">
                ${D.photos.map((p, i) => `
                  <button type="button" class="media-card" data-pi="${i}">
                    <div class="media-thumb p43"><img src="${p.src}" alt="${p.series} ${p.title}" loading="lazy" /></div>
                    <div class="media-title">${p.title}</div>
                    <div class="media-meta">${p.series}</div>
                  </button>`).join('')}
              </div>` : `
              <div class="mono" style="padding:2rem 0;color:var(--grey);font-size:0.78rem;border-bottom:1px solid var(--line);">
                ${lang === 'fa' ? 'مجموعه عکس‌ها به‌زودی اضافه می‌شود.' : 'Photography selection coming soon.'}
              </div>`}
          </div>

          <!-- Graphic Design -->
          <div class="proj-block">
            <div class="proj-block-head">
              <h2 class="proj-block-title">${c.graphicTitle}</h2>
            </div>
            <div class="media-grid-4">
              ${D.graphics.map((g, i) => `
                <button type="button" class="media-card" data-gi="${i}">
                  <div class="media-thumb ${g.contain ? 'sq contain' : 'p43'}"><img src="${g.src}" alt="${g.title}" /></div>
                  <div class="media-title">${g.title}</div>
                  <div class="media-meta">${g.cat}</div>
                </button>`).join('')}
            </div>
          </div>
        </div>
      </section>`;

    const rng = document.getElementById('cmpRange');
    const wrap = document.getElementById('cmpRoad');
    if (rng && wrap) {
      rng.addEventListener('input', () => wrap.style.setProperty('--pos', `${rng.value}%`));
    }
    document.querySelectorAll('[data-vf]').forEach((b) => b.addEventListener('click', () => { projVideoFilter = b.dataset.vf; renderProjects(); }));
    document.querySelectorAll('[data-vid]').forEach((b) => b.addEventListener('click', () => openVideo(b.dataset.vid, b.dataset.vt, b.dataset.vv === 'true')));
    document.querySelectorAll('[data-pi]').forEach((b) => b.addEventListener('click', () => openLightbox(D.photos.map((p) => ({ src: p.src, title: `${p.series} — ${p.title}` })), Number(b.dataset.pi))));
    document.querySelectorAll('[data-gi]').forEach((b) => b.addEventListener('click', () => openLightbox(D.graphics.map((g) => ({ src: g.src, title: `${g.title} (${g.cat})` })), Number(b.dataset.gi))));
  }

  /* ------------------------------------------------------------------------
     PHOTO (EXNIM) — Dedicated Photography Page
     ------------------------------------------------------------------------ */
  function renderPhoto() {
    const c = t().projects;
    const eyebrow = lang === 'fa' ? '۰۲ / عکاسی · EXNIM' : '02 / Photography · EXNIM';
    const title = lang === 'fa' ? 'عکس' : 'Photo';
    const lead = lang === 'fa' ? 'آرشیو عکاسی و مجموعه امپرسیونیستی exnim [exanimate].' : 'Photography archive and the impressionist series exnim [exanimate].';
    app().innerHTML = `
      <section class="page-band page-enter">
        <div class="wrap">
          <div class="page-head">
            <div>
              <div class="eyebrow">${eyebrow}</div>
              <div class="page-title-row">
                <h1 class="page-title">${title}</h1>
                <img src="assets/graphics/logos/logo-exnim.png" alt="EXNIM" class="page-brand-logo page-logo-exnim" />
              </div>
            </div>
            <p class="page-lead">${lead}</p>
          </div>

          <div class="proj-block">
            <div class="proj-block-head">
              <h2 class="proj-block-title">${c.photoTitle}</h2>
              <a href="${D.links.instagramExnim}" target="_blank" rel="noopener" class="mono ltr-inline" style="font-size:0.66rem;color:var(--grey);">@exnim ↗</a>
            </div>
            ${D.photos.length ? `
              <div class="media-grid-4">
                ${D.photos.map((p, i) => `
                  <button type="button" class="media-card" data-pi="${i}">
                    <div class="media-thumb p43"><img src="${p.src}" alt="${p.series} ${p.title}" loading="lazy" /></div>
                    <div class="media-title">${p.title}</div>
                    <div class="media-meta">${p.series}</div>
                  </button>`).join('')}
              </div>` : `
              <div class="mono" style="padding:2.5rem 0;color:var(--grey);font-size:0.78rem;border-bottom:1px solid var(--line);">
                ${lang === 'fa' ? 'مجموعه عکس‌ها به‌زودی اضافه می‌شود.' : 'Photography selection coming soon.'}
              </div>`}
          </div>

          <div class="essay-band">
            <div class="essay-head">
              <div class="eyebrow">${lang === 'fa' ? 'مجموعه عکس · APPARATUS' : 'PHOTOGRAPHY SERIES · APPARATUS (ORIGINAL PERSIAN TEXT)'}</div>
              <h2 class="essay-title">${lang === 'fa' ? D.exanimateFeature.titleFa : D.exanimateFeature.titleEn}</h2>
              <div class="essay-byline ltr-inline">exnim [exanimate] · ${D.exanimateFeature.source}</div>
            </div>
            <div class="essay-body" dir="rtl" lang="fa">
              ${D.exanimateFeature.paragraphs.map((p) => `<p>${p}</p>`).join('')}
              <div style="margin-top:1.75rem;">
                <a href="${D.exanimateFeature.url}" target="_blank" rel="noopener" class="btn-line">${lang === 'fa' ? D.exanimateFeature.ctaFa : D.exanimateFeature.ctaEn}</a>
              </div>
            </div>
          </div>
        </div>
      </section>`;

    document.querySelectorAll('[data-pi]').forEach((b) => b.addEventListener('click', () => openLightbox(D.photos.map((p) => ({ src: p.src, title: `${p.series} — ${p.title}` })), Number(b.dataset.pi))));
  }

  /* ------------------------------------------------------------------------
     COLOR — Dedicated Color Grading Page
     ------------------------------------------------------------------------ */
  function renderColor() {
    const c = t().projects;
    const eyebrow = lang === 'fa' ? 'اصلاح رنگ' : 'Color Grading';
    const title = lang === 'fa' ? 'رنگ' : 'Color';
    const lead = lang === 'fa' ? 'نمونه اصلاح رنگ، مقایسه پیش و پس و اسکوپ‌های تصویر.' : 'Selected color grading study with interactive LOG / graded comparison and scopes.';
    app().innerHTML = `
      <section class="page-band page-enter">
        <div class="wrap">
          <div class="page-head">
            <div>
              <div class="eyebrow">${eyebrow}</div>
              <h1 class="page-title">${title}</h1>
            </div>
            <p class="page-lead">${lead}</p>
          </div>

          <div class="proj-block">
            <div class="proj-block-head">
              <h2 class="proj-block-title">${c.colorTitle}</h2>
              <span class="mono" style="font-size:0.66rem;color:var(--grey);">${c.colorNote}</span>
            </div>
            <div class="compare-wrap" id="cmpRoad">
              <img src="assets/color/grade-before-aligned.jpg" alt="Raw LOG highland road" />
              <div class="compare-after"><img src="assets/color/grade-after-aligned.jpg" alt="Graded highland road" /></div>
              <div class="compare-line"><div class="compare-knob">↔</div></div>
              <span class="compare-tag l">${c.raw}</span>
              <span class="compare-tag r">${c.graded}</span>
              <input type="range" min="0" max="100" value="50" class="compare-range" id="cmpRange" aria-label="Compare raw and graded frame" />
            </div>
            <div class="scopes-grid">
              <figure class="scope-fig"><img src="assets/color/scope-before.jpg" alt="Scope before" /><figcaption>${c.scopeBefore}</figcaption></figure>
              <figure class="scope-fig"><img src="assets/color/scope-after.jpg" alt="Scope after" /><figcaption>${c.scopeAfter}</figcaption></figure>
            </div>
          </div>

          <div style="margin-top:2.5rem;">
            <a href="#/projects" class="btn-ghost">${lang === 'fa' ? 'مشاهده همه پروژه‌ها و ریل‌ها ←' : 'All Projects, Reels & Graphics →'}</a>
          </div>
        </div>
      </section>`;

    const rng = document.getElementById('cmpRange');
    const wrap = document.getElementById('cmpRoad');
    if (rng && wrap) {
      rng.addEventListener('input', () => wrap.style.setProperty('--pos', `${rng.value}%`));
    }
  }

  /* ------------------------------------------------------------------------
     04. ABOUT
     ------------------------------------------------------------------------ */
  function renderAbout() {
    const c = t().about;
    const eq = lang === 'fa' ? D.skills.equipmentFa : D.skills.equipment;
    app().innerHTML = `
      <section class="page-band page-enter">
        <div class="wrap">
          <div class="page-head">
            <div>
              <div class="eyebrow">${c.eyebrow}</div>
              <h1 class="page-title">${c.title}</h1>
            </div>
          </div>

          <div class="about-grid">
            <div>
              <p class="about-lead">${c.lead}</p>
              <div class="signature-mark">
                <img src="assets/branding/signature-ali-kheiri.png" alt="Ali Kheiri signature" class="signature-img" />
              </div>
            </div>
            <div>
              <figure class="about-portrait">
                <img src="assets/branding/about-portrait.jpg" alt="Ali Kheiri on location" />
                <figcaption><span>${c.portraitLeft}</span><span>${c.portraitRight}</span></figcaption>
              </figure>
              <div class="credits-table" style="margin-top:2rem;">
                <div class="credit-row"><span>${c.dobLabel}</span><span>${c.dobValue}</span></div>
                <div class="credit-row"><span>${c.langLabel}</span><span>${c.langValue}</span></div>
                <div class="credit-row"><span>${c.baseLabel}</span><span>${c.baseValue}</span></div>
              </div>
            </div>
          </div>

          <div class="about-subgrid">
            <div>
              <div class="sub-heading">${c.craftTitle}</div>
              <div class="skill-list">
                ${D.skills.craft.map(([n, p]) => `<div class="skill-row"><span>${n}</span><div class="skill-track"><div class="skill-fill" style="width:${p}%"></div></div></div>`).join('')}
              </div>
            </div>
            <div>
              <div class="sub-heading">${c.softwareTitle}</div>
              <div class="skill-list">
                ${D.skills.software.map(([n, p]) => `<div class="skill-row"><span>${n}</span><div class="skill-track"><div class="skill-fill" style="width:${p}%"></div></div></div>`).join('')}
              </div>
            </div>
            <div style="grid-column:1 / -1;">
              <div class="sub-heading">${c.equipmentTitle}</div>
              <ul class="plain-list">
                ${eq.map((item) => `<li><span>${item}</span></li>`).join('')}
              </ul>
            </div>
          </div>

          <div class="essay-band">
            <div class="essay-head">
              <div class="eyebrow">${lang === 'fa' ? 'یادداشت معرفی' : 'ARTIST INTRODUCTION · ORIGINAL PERSIAN TEXT'}</div>
              <h2 class="essay-title">${lang === 'fa' ? D.artistEssay.titleFa : D.artistEssay.titleEn}</h2>
              <div class="essay-byline">${lang === 'fa' ? D.artistEssay.authorFa : D.artistEssay.authorEn}</div>
            </div>
            <div class="essay-body" dir="rtl" lang="fa">
              ${D.artistEssay.paragraphs.map((p) => `<p>${p.replace(/\n/g, '<br />')}</p>`).join('')}
              <div class="essay-signature">— سیاوش شهبازی</div>
              <div class="essay-footnotes">
                <div>${D.artistEssay.footnotes[0]}</div>
                <div>
                  ${D.artistEssay.footnotes[1]}
                  <a href="${D.links.instagram}" target="_blank" rel="noopener" class="ltr-inline">instagram.com/A.to.LI</a>
                  ·
                  <a href="${D.links.instagramExnim}" target="_blank" rel="noopener" class="ltr-inline">instagram.com/Exnim</a>
                </div>
              </div>
            </div>
          </div>

          <div class="essay-band">
            <div class="essay-head">
              <div class="eyebrow">${lang === 'fa' ? 'مجموعه عکس · APPARATUS' : 'PHOTOGRAPHY SERIES · APPARATUS (ORIGINAL PERSIAN TEXT)'}</div>
              <h2 class="essay-title">${lang === 'fa' ? D.exanimateFeature.titleFa : D.exanimateFeature.titleEn}</h2>
              <div class="essay-byline ltr-inline">exnim [exanimate] · ${D.exanimateFeature.source}</div>
            </div>
            <div class="essay-body" dir="rtl" lang="fa">
              ${D.exanimateFeature.paragraphs.map((p) => `<p>${p}</p>`).join('')}
              <div style="margin-top:1.75rem;">
                <a href="${D.exanimateFeature.url}" target="_blank" rel="noopener" class="btn-line">${lang === 'fa' ? D.exanimateFeature.ctaFa : D.exanimateFeature.ctaEn}</a>
              </div>
            </div>
          </div>
        </div>
      </section>`;
  }

  /* ------------------------------------------------------------------------
     05. FILMOGRAPHY & RECOGNITION
     ------------------------------------------------------------------------ */
  function renderFilmography() {
    const c = t().filmography;
    const q = ledgerQuery.trim().toLowerCase();
    const rows = D.filmographyLedger.filter((r) => {
      if (ledgerFilter !== 'all' && r.cat !== ledgerFilter) return false;
      if (q && !`${r.year} ${r.cat} ${r.title} ${r.sub} ${r.badge}`.toLowerCase().includes(q)) return false;
      return true;
    });

    app().innerHTML = `
      <section class="page-band page-enter">
        <div class="wrap">
          <div class="page-head">
            <div>
              <div class="eyebrow">${c.eyebrow}</div>
              <h1 class="page-title">${c.title}</h1>
            </div>
            <p class="page-lead">${c.lead}</p>
          </div>

          <div class="award-video-hero">
            <div class="award-video-frame">
              <iframe
                src="https://drive.google.com/file/d/${D.links.awardVideoId}/preview"
                title="${lang === 'fa' ? 'ویدیو دریافت جایزه' : 'Award Acceptance Video'}"
                allow="autoplay; fullscreen"
                allowfullscreen
                loading="lazy"
              ></iframe>
            </div>
            <div class="award-video-meta">
              <span>${lang === 'fa' ? 'ویدیو دریافت جایزه' : 'Award Acceptance Video'}</span>
            </div>
          </div>

          <div class="search-bar-row">
            <div class="filter-bar" style="margin:0;padding:0;border:0;">
              ${Object.entries(c.filters).map(([k, lbl]) => `
                <button type="button" class="filter-tab ${ledgerFilter === k ? 'active' : ''}" data-lf="${k}">${lbl}</button>
              `).join('')}
            </div>
            <input type="search" class="ledger-search" id="ledgerSearch" value="${ledgerQuery}" placeholder="${c.searchPlaceholder}" aria-label="Search filmography" />
          </div>

          <div class="ledger-table" id="ledgerTable"></div>

          <div style="margin-top:3.5rem;">
            <button type="button" class="media-card" id="pressZoom" style="width:100%;">
              <div class="media-thumb" style="aspect-ratio:1500/731;"><img src="assets/cinema/festival-press.jpg" alt="Festival certificates and press archive" /></div>
              <div class="media-meta">${c.pressCaption} — ${c.inspect}</div>
            </button>
          </div>
        </div>
      </section>`;

    function updateRows() {
      const q = ledgerQuery.trim().toLowerCase();
      const filtered = D.filmographyLedger.filter((r) => {
        if (ledgerFilter !== 'all' && r.cat !== ledgerFilter) return false;
        if (q && !`${r.year} ${r.cat} ${r.title} ${r.sub} ${r.badge}`.toLowerCase().includes(q)) return false;
        return true;
      });
      document.getElementById('ledgerTable').innerHTML = filtered.map((r) => `
        <div class="ledger-row">
          <div class="ledger-year ltr-inline">${r.year}</div>
          <div class="ledger-cat">${c.filters[r.cat] || r.cat}</div>
          <div>
            <div class="ledger-main">${r.title}</div>
            <div class="ledger-sub">${r.sub}</div>
          </div>
          <div class="ledger-badge ${r.win ? 'win' : ''}">${r.badge}</div>
        </div>`).join('');
    }
    updateRows();

    document.querySelectorAll('[data-lf]').forEach((b) => b.addEventListener('click', () => {
      ledgerFilter = b.dataset.lf;
      document.querySelectorAll('[data-lf]').forEach((x) => x.classList.toggle('active', x === b));
      updateRows();
    }));
    document.getElementById('ledgerSearch').addEventListener('input', (e) => {
      ledgerQuery = e.target.value;
      updateRows();
    });
    document.getElementById('pressZoom').addEventListener('click', () => {
      openLightbox([{ src: 'assets/cinema/festival-press.jpg', title: c.pressCaption }], 0);
    });
  }

  /* ------------------------------------------------------------------------
     06. CONTACT
     ------------------------------------------------------------------------ */
  function renderContact() {
    const c = t().contact;
    app().innerHTML = `
      <section class="page-band page-enter">
        <div class="wrap">
          <div class="page-head">
            <div>
              <div class="eyebrow">${c.eyebrow}</div>
              <h1 class="page-title">${c.title}</h1>
            </div>
            <p class="page-lead">${c.lead}</p>
          </div>

          <div class="contact-grid">
            <div>
              <div class="contact-item">
                <div class="contact-label">${c.emailPrimary}</div>
                <div style="display:flex;align-items:center;gap:1rem;flex-wrap:wrap;">
                  <a href="mailto:${D.links.emailPrimary}" class="contact-val ltr-inline">${D.links.emailPrimary}</a>
                  <button type="button" class="btn-ghost" data-copy="${D.links.emailPrimary}">${c.copy}</button>
                </div>
              </div>
              <div class="contact-item">
                <div class="contact-label">${c.emailSecondary}</div>
                <div style="display:flex;align-items:center;gap:1rem;flex-wrap:wrap;">
                  <a href="mailto:${D.links.emailSecondary}" class="contact-val ltr-inline">${D.links.emailSecondary}</a>
                  <button type="button" class="btn-ghost" data-copy="${D.links.emailSecondary}">${c.copy}</button>
                </div>
              </div>
              <div class="contact-item">
                <div class="contact-label">${c.phone}</div>
                <a href="tel:+989101431662" class="contact-val ltr-inline">${D.links.phone}</a>
              </div>
              <div class="contact-item" style="border-bottom:0;">
                <div class="contact-label">${c.social}</div>
                <div class="social-icon-grid">
                  <a href="${D.links.imdb}" target="_blank" rel="noopener" class="social-link-btn ltr-inline" aria-label="IMDb">
                    <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="5" width="20" height="14" rx="2" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M6.5 9.5v5M9.5 9.5l1.2 3 1.2-3M9.5 9.5v5M11.9 9.5v5M14.2 9.5v5h1.3a1.5 1.5 0 0 0 0-3h-1.3M17.5 9.5v5" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg>
                    <span>IMDb</span>
                  </a>
                  <a href="${D.links.instagram}" target="_blank" rel="noopener" class="social-link-btn ltr-inline" aria-label="Instagram @a.to.li">
                    <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>
                    <span>@a.to.li</span>
                  </a>
                  <a href="${D.links.instagramExnim}" target="_blank" rel="noopener" class="social-link-btn ltr-inline" aria-label="Instagram @exnim">
                    <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>
                    <span>@exnim</span>
                  </a>
                  <a href="${D.links.instagram447c}" target="_blank" rel="noopener" class="social-link-btn ltr-inline" aria-label="Instagram @447cmovies">
                    <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>
                    <span>@447cmovies</span>
                  </a>
                  <a href="${D.links.linkedin}" target="_blank" rel="noopener" class="social-link-btn ltr-inline" aria-label="LinkedIn">
                    <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="2.5" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M8 10.5v6M8 7.5v.01M12 16.5v-6m0 2c0-1.5 1-2.5 2.5-2.5s2 1 2 2.5v4" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>
                    <span>LinkedIn</span>
                  </a>
                  <a href="${D.links.apparatusExanimate}" target="_blank" rel="noopener" class="social-link-btn ltr-inline" aria-label="Apparatus exanimate">
                    <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" fill="none" stroke="currentColor" stroke-width="1.2"/></svg>
                    <span>Apparatus</span>
                  </a>
                </div>
                <a href="${D.links.cvLocal}" download="AliKheiri-CV.pdf" class="btn-line">${c.dlCv}</a>
                <div class="signature-mark" style="margin-top:2.25rem;">
                  <img src="assets/branding/signature-ali-kheiri.png" alt="Ali Kheiri signature" class="signature-img" />
                </div>
              </div>
            </div>

            <figure class="about-portrait">
              <img src="assets/branding/contact-portrait.jpg" alt="Ali Kheiri portrait" style="aspect-ratio:3/4;object-position:center top;filter:grayscale(100%) contrast(1.06);" />
              <figcaption><span>447-C</span><span>TEHRAN, IR</span></figcaption>
            </figure>
          </div>
        </div>
      </section>`;

    document.querySelectorAll('[data-copy]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        try { await navigator.clipboard.writeText(btn.dataset.copy); } catch (_) {}
        btn.textContent = c.copied;
        setTimeout(() => { btn.textContent = c.copy; }, 1600);
      });
    });
  }

  /* ------------------------------------------------------------------------
     Modals
     ------------------------------------------------------------------------ */
  function openVideo(id, title, isVert) {
    document.getElementById('videoModalTitle').textContent = title;
    const w = document.getElementById('videoIframeWrap');
    w.classList.toggle('vertical', isVert);
    w.innerHTML = `<iframe src="https://drive.google.com/file/d/${id}/preview" allow="autoplay; fullscreen" allowfullscreen title="${title}"></iframe>`;
    document.getElementById('videoModal').classList.add('open');
  }

  function openLightbox(items, idx) {
    lbItems = items;
    lbIdx = idx;
    updateLightbox();
    document.getElementById('lbModal').classList.add('open');
  }

  function updateLightbox() {
    const it = lbItems[lbIdx];
    if (!it) return;
    document.getElementById('lbTitle').textContent = it.title || '';
    document.getElementById('lbImg').src = it.src;
    document.getElementById('lbImg').alt = it.title || '';
    document.getElementById('lbCount').textContent = `${String(lbIdx + 1).padStart(2, '0')} / ${String(lbItems.length).padStart(2, '0')}`;
    const multi = lbItems.length > 1;
    document.getElementById('lbPrev').style.display = multi ? 'block' : 'none';
    document.getElementById('lbNext').style.display = multi ? 'block' : 'none';
  }

  function closeAllModals() {
    document.getElementById('videoModal').classList.remove('open');
    document.getElementById('videoIframeWrap').innerHTML = '';
    document.getElementById('lbModal').classList.remove('open');
  }

  /* ------------------------------------------------------------------------
     Router
     ------------------------------------------------------------------------ */
  function render() {
    if (heroTimer) { clearInterval(heroTimer); heroTimer = null; }
    const route = getRoute();
    updateChrome(route);
    window.scrollTo({ top: 0, behavior: 'auto' });
    if (route.page === 'home') renderHome();
    else if (route.page === 'films') renderFilms();
    else if (route.page === 'film-detail') renderFilmDetail(route.slug);
    else if (route.page === 'photo') renderPhoto();
    else if (route.page === 'color') renderColor();
    else if (route.page === 'projects') renderProjects();
    else if (route.page === 'about') renderAbout();
    else if (route.page === 'filmography') renderFilmography();
    else if (route.page === 'contact') renderContact();
  }

  document.addEventListener('DOMContentLoaded', () => {
    window.addEventListener('hashchange', render);
    document.getElementById('langSwitch').addEventListener('click', () => {
      lang = lang === 'en' ? 'fa' : 'en';
      render();
    });

    const menuBtn = document.getElementById('menuBtn');
    const mobMenu = document.getElementById('mobileMenu');
    menuBtn.addEventListener('click', () => {
      const open = mobMenu.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', String(open));
    });
    mobMenu.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => {
      mobMenu.classList.remove('open');
      menuBtn.setAttribute('aria-expanded', 'false');
    }));

    document.querySelectorAll('[data-close]').forEach((b) => b.addEventListener('click', closeAllModals));
    document.querySelectorAll('.modal').forEach((m) => m.addEventListener('click', (e) => { if (e.target === m) closeAllModals(); }));
    document.getElementById('lbPrev').addEventListener('click', () => { lbIdx = (lbIdx - 1 + lbItems.length) % lbItems.length; updateLightbox(); });
    document.getElementById('lbNext').addEventListener('click', () => { lbIdx = (lbIdx + 1) % lbItems.length; updateLightbox(); });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeAllModals();
      if (document.getElementById('lbModal').classList.contains('open')) {
        if (e.key === 'ArrowLeft') { lbIdx = (lbIdx - 1 + lbItems.length) % lbItems.length; updateLightbox(); }
        if (e.key === 'ArrowRight') { lbIdx = (lbIdx + 1) % lbItems.length; updateLightbox(); }
      }
    });

    render();
  });
})();
