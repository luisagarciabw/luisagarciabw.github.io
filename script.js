/* ================================================================
   SCRIPT.JS  —  All interactivity for Luisa Garcia-B. portfolio
   ================================================================ */
'use strict';

// ── LANGUAGE ───────────────────────────────────────────────────────
let currentLang = 'en';

function initLang() {
  try {
    const saved = localStorage.getItem('lgb-lang');
    if (saved === 'en' || saved === 'es') { currentLang = saved; return; }
  } catch (_) {}
  if (navigator.language && navigator.language.startsWith('es')) currentLang = 'es';
}

function saveLang(l) {
  currentLang = l;
  try { localStorage.setItem('lgb-lang', l); } catch (_) {}
}

// Resolve a translated string
function tt(val) {
  if (!val) return '';
  if (typeof val === 'string') return val;
  return val[currentLang] || val.en || '';
}

// Dot-path into CONTENT, e.g. "hero.tagline"
function getC(path) {
  const parts = path.split('.');
  let v = CONTENT;
  for (const p of parts) { if (v == null) return ''; v = v[p]; }
  return v == null ? '' : v;
}

// Render a value: wraps [ADD]/[CONFIRM] in blush span
function renderVal(v) {
  const s = typeof v === 'object' ? tt(v) : String(v ?? '');
  if (s.startsWith('[ADD') || s.startsWith('[CONFIRM')) {
    return `<span class="add-placeholder">${s}</span>`;
  }
  return s;
}

// Apply all data-t attributes
function applyTranslations() {
  document.querySelectorAll('[data-t]').forEach(el => {
    const path = el.dataset.t;
    const raw = getC(path);
    if (raw === '' || raw == null) return; // keep the text written in index.html
    el.innerHTML = renderVal(raw);
  });
  document.documentElement.lang = currentLang;
  updateLangButtons();
}

function updateLangButtons() {
  document.querySelectorAll('.lang-opt').forEach(el => {
    el.classList.toggle('active', el.dataset.lang === currentLang);
  });
}

function switchLang(l) {
  saveLang(l);
  applyTranslations();
  renderAllDynamic();
}

// ── CONTENT RENDERING ──────────────────────────────────────────────

function renderTag(tag) {
  return `<span class="tag-chip">${renderVal(tag)}</span>`;
}

function renderNav() {
  const links = document.getElementById('nav-links-desktop');
  const mobile = document.getElementById('mobile-links');
  if (!links || !mobile) return;
  links.innerHTML = '';
  mobile.innerHTML = '';
  CONTENT.nav.links.forEach(l => {
    const a = document.createElement('a');
    a.href = l.href; a.className = 'nav-link'; a.setAttribute('role', 'listitem');
    a.textContent = tt(l.label);
    links.appendChild(a);
    const am = document.createElement('a');
    am.href = l.href; am.className = 'mobile-link';
    am.textContent = tt(l.label);
    am.addEventListener('click', closeMobileMenu);
    mobile.appendChild(am);
  });
  const cvBtn = document.getElementById('cv-btn');
  if (cvBtn) { cvBtn.href = CONTENT.site.cvFile; cvBtn.textContent = tt(CONTENT.nav.cvButton); }
}

function renderCaseStudies() {
  const grid = document.getElementById('case-grid');
  if (!grid) return;
  grid.innerHTML = '';
  const block = (cs, key, es, en) => !cs[key] ? '' : `
        <div class="case-block">
          <div class="case-block-label">${cs.labels && cs.labels[key] ? renderVal(cs.labels[key]) : (currentLang === 'es' ? es : en)}</div>
          <div class="case-block-text">${renderVal(cs[key])}</div>
        </div>`;
  CONTENT.caseStudies.forEach((cs, i) => {
    const card = document.createElement('div');
    card.className = 'case-card fade-up';

    const esNote = cs.esNote
      ? `<div class="case-es-note"><span class="case-es-badge">ES</span> ${renderVal(cs.esNote)}</div>` : '';

    const tags = (cs.tags || []).map(renderTag).join('');
    const thumbs = (cs.images || []).map(f =>
      `<div class="case-thumb" data-src="images/${f}" tabindex="0" role="button" aria-label="View ${f}">
        <div class="img-wrap" data-file="${f}" style="width:80px;height:80px;">
          <img src="images/${f}" alt="${f}" loading="lazy">
        </div>
      </div>`).join('');

    const linkBtn = cs.link
      ? `<div class="case-link"><a href="${cs.link}" target="_blank" rel="noopener" class="btn btn-outline-sm">${renderVal(cs.linkLabel || { en: 'View', es: 'Ver' })}</a></div>` : '';

    card.innerHTML = `
      <div class="case-num">${cs.number}</div>
      <h3 class="case-title">${renderVal(cs.title)}</h3>
      <p class="case-context">${renderVal(cs.context)}</p>
      ${esNote}
      <div class="case-tags">${tags}</div>
      ${block(cs, 'problem', 'PROBLEMA', 'PROBLEM')}
      <button class="case-toggle" aria-expanded="false">${currentLang === 'es' ? 'Leer más' : 'Read more'}</button>
      <div class="case-expanded">
        ${block(cs, 'whatIDid', 'QUÉ HICE', 'WHAT I DID')}
        ${block(cs, 'result', 'RESULTADO', 'RESULT')}
              <div class="case-images">${thumbs}</div>
        ${linkBtn}
      </div>`;

    // Case accordion
    const toggle = card.querySelector('.case-toggle');
    const expanded = card.querySelector('.case-expanded');
    toggle.addEventListener('click', () => {
      const open = expanded.classList.toggle('open');
      toggle.classList.toggle('open', open);
      toggle.setAttribute('aria-expanded', open);
    });

    // Thumbnails → lightbox
    card.querySelectorAll('.case-thumb').forEach((thumb, ti) => {
      const imgs = (cs.images || []).map(f => `images/${f}`);
      thumb.addEventListener('click', () => openLightbox(imgs, ti));
      thumb.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') openLightbox(imgs, ti); });
    });

    // Image placeholder handling
    card.querySelectorAll('.img-wrap img').forEach(img => handleImgPlaceholder(img));

    grid.appendChild(card);
  });
}

function renderNumbers() {
  const grid = document.getElementById('numbers-grid');
  if (!grid) return;
  grid.innerHTML = '';
  CONTENT.numbers.forEach(n => {
    const item = document.createElement('div');
    item.className = 'number-item';
    const isAdd = String(n.value).startsWith('[ADD');
    item.innerHTML = `
      <span class="number-val" data-target="${isAdd ? '0' : n.value}" data-suffix="${n.suffix || ''}">
        ${isAdd ? renderVal(n.value) : '0' + (n.suffix || '')}
      </span>
      <span class="number-label">${renderVal(n.label)}</span>`;
    grid.appendChild(item);
  });
}

function animateNumbers() {
  document.querySelectorAll('.number-val[data-target]').forEach(el => {
    const raw = el.dataset.target;
    const suffix = el.dataset.suffix || '';
    if (raw.startsWith('[') || isNaN(parseFloat(raw))) return;
    const target = parseFloat(raw);
    const start = performance.now();
    const dur = 1500;
    function step(now) {
      const t = Math.min((now - start) / dur, 1);
      const ease = 1 - Math.pow(1 - t, 3);
      const val = Math.round(ease * target);
      el.textContent = val + suffix;
      if (t < 1) requestAnimationFrame(step);
      else el.textContent = raw + suffix;
    }
    requestAnimationFrame(step);
  });
}

function renderDataProjects() {
  const grid = document.getElementById('data-grid');
  if (!grid) return;
  grid.innerHTML = '';
  CONTENT.dataProjects.forEach((p, i) => {
    const card = document.createElement('div');
    card.className = 'data-card fade-up';
    const tools = (p.tools || []).map(t => `<span class="data-tool-chip">${t}</span>`).join('');
    const pics = p.images || (p.image ? [p.image] : []);
    const imgHtml = pics.map((f, k) => `<div class="data-img" data-idx="${k}" role="button" tabindex="0" aria-label="View ${tt(p.imageAlt)}">
      <div class="img-wrap" data-file="${f}" style="padding-top:56.25%;">
        <img src="images/${f}" alt="${tt(p.imageAlt)}" loading="lazy">
      </div></div>`).join('');
    const imgsBlock = pics.length > 1
      ? `<div class="data-imgs" style="display:grid;grid-template-columns:repeat(${pics.length},1fr);gap:8px;">${imgHtml}</div>`
      : imgHtml;
    card.innerHTML = `
      <div class="data-tools">${tools}</div>
      <div class="data-title">${renderVal(p.title)}</div>
      ${p.esNote ? `<div class="case-es-note"><span class="case-es-badge">ES</span> ${renderVal(p.esNote)}</div>` : ''}
      ${p.ndaNote ? `<div class="case-es-note"><span class="case-es-badge">NDA</span> ${renderVal(p.ndaNote)}</div>` : ''}
      <div class="data-mini-chart" aria-hidden="true">${makeMiniChart(i)}</div>
      <div>
        <div class="data-block-label">${currentLang === 'es' ? 'PREGUNTA' : 'THE QUESTION'}</div>
        <div class="data-block-text">${renderVal(p.question)}</div>
      </div>
      <div>
        <div class="data-block-label">${currentLang === 'es' ? 'QUÉ HICE' : 'WHAT I DID'}</div>
        <div class="data-block-text">${renderVal(p.whatIDid)}</div>
      </div>
      <div>
        <div class="data-block-label">${currentLang === 'es' ? 'IMPACTO' : 'IMPACT'}</div>
        <div class="data-block-text">${renderVal(p.impact)}</div>
      </div>
      ${imgsBlock}`;

    card.querySelectorAll('.data-img').forEach(el => el.addEventListener('click', () => openLightbox(pics.map(f => `images/${f}`), +el.dataset.idx)));
    card.querySelectorAll('.img-wrap img').forEach(img => handleImgPlaceholder(img));
    grid.appendChild(card);
  });
}

function makeMiniChart(seed) {
  const vals = [0.4, 0.6, 0.5, 0.8, 0.65, 0.9, 0.75].map((v, i) => ((v + seed * 0.07 + i * 0.03) % 1) * 0.7 + 0.25);
  const w = 180, h = 48, bw = 20, gap = 4;
  const bars = vals.map((v, i) => {
    const bh = Math.round(v * h);
    const x = i * (bw + gap);
    return `<rect x="${x}" y="${h - bh}" width="${bw}" height="${bh}" rx="3" fill="var(--burgundy)" opacity="${0.25 + v * 0.5}" class="mini-bar" style="transform-origin:bottom;animation:barGrow 0.8s ${i * 0.1}s cubic-bezier(0.4,0,0.2,1) both"/>`;
  }).join('');
  return `<svg viewBox="0 0 ${vals.length * (bw + gap)} ${h}" width="${vals.length * (bw + gap)}" height="${h}" aria-hidden="true">${bars}</svg>`;
}

function renderTeamTiles() {
  const grid = document.getElementById('team-grid');
  if (!grid) return;
  grid.innerHTML = '';
  CONTENT.team.forEach(t => {
    const tile = document.createElement('div');
    tile.className = 'team-tile'; tile.tabIndex = 0;
    tile.setAttribute('role', 'button');
    tile.setAttribute('aria-label', `${tt(t.title)} – click to see more`);
    tile.innerHTML = `
      <div class="team-tile-inner">
        <div class="team-tile-face team-front">
          <div class="team-icon">${getIcon(t.icon)}</div>
          <div class="team-title">${renderVal(t.title)}</div>
        </div>
        <div class="team-tile-face team-back">
          <div class="team-proof">${renderVal(t.proof)}</div>
          <span class="team-flip-hint">${currentLang === 'es' ? 'toca para volver' : 'tap to flip back'}</span>
        </div>
      </div>`;

    const flip = () => tile.classList.toggle('flipped');
    tile.addEventListener('click', flip);
    tile.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') flip(); });
    grid.appendChild(tile);
  });
}

function getIcon(name) {
  const icons = {
    brain:    `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M9.5 2A2.5 2.5 0 0 1 12 4.5v15a2.5 2.5 0 0 1-4.96-.46 2.5 2.5 0 0 1-1.04-4.63A2.5 2.5 0 0 1 4.5 12a2.5 2.5 0 0 1 2-2.45V9.5A2.5 2.5 0 0 1 9.5 7h.5V4.5A2.5 2.5 0 0 1 12 2h-2.5Z"/><path d="M14.5 2A2.5 2.5 0 0 0 12 4.5v15a2.5 2.5 0 0 0 4.96-.46 2.5 2.5 0 0 0 1.04-4.63A2.5 2.5 0 0 0 19.5 12a2.5 2.5 0 0 0-2-2.45V9.5A2.5 2.5 0 0 0 14.5 7H14V4.5A2.5 2.5 0 0 0 12 2h2.5Z"/></svg>`,
    globe:    `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>`,
    rocket:   `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"/><path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"/></svg>`,
    calendar: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>`,
    chart:    `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M18 20V10M12 20V4M6 20v-6"/></svg>`,
    people:   `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
  };
  return icons[name] || icons.brain;
}

function renderExperience() {
  const paidEl  = document.getElementById('exp-paid');
  const leadEl  = document.getElementById('exp-lead');
  const eduEl   = document.getElementById('exp-edu');
  const certsEl = document.getElementById('exp-certs');
  if (!paidEl) return;

  paidEl.innerHTML = '';
  CONTENT.experience.paid.forEach(j => {
    paidEl.appendChild(makeTimelineItem(j, 'paid'));
  });

  leadEl.innerHTML = '';
  CONTENT.experience.leadership.forEach(j => {
    leadEl.appendChild(makeTimelineItem(j, 'lead'));
  });

  eduEl.innerHTML = '';
  const eduHdr = eduEl.previousElementSibling;
  CONTENT.experience.education.forEach(ed => {
    const d = document.createElement('div');
    d.className = 'edu-item fade-up';
    d.innerHTML = `
      <div class="edu-dates">${renderVal(ed.dates)}</div>
      <div class="edu-degree">${renderVal(ed.degree)}</div>
      <div class="edu-school">${renderVal(ed.school)}</div>
      <div class="edu-grade">${renderVal(ed.grade)}</div>`;
    eduEl.appendChild(d);
  });

  certsEl.innerHTML = '';
  CONTENT.experience.certifications.forEach(c => {
    const span = document.createElement('span');
    span.className = 'cert-chip';
    span.innerHTML = renderVal(c);
    certsEl.appendChild(span);
  });
}

function makeTimelineItem(j, type) {
  const d = document.createElement('div');
  d.className = 'timeline-item fade-up';
  const typeHtml = j.type ? `<span class="timeline-type">${renderVal(j.type)}</span>` : '';
  const companyStr = typeof j.company === 'object' && (j.company.en || j.company.es) ? renderVal(j.company) : (j.company || '');
  const descHtml = j.desc ? `<div class="timeline-desc">${renderVal(j.desc)}</div>` : '';
  const locHtml = j.location ? `<div class="timeline-location">${renderVal(j.location)}</div>` : '';
  d.innerHTML = `
    <div class="timeline-dates">${renderVal(j.dates)}</div>
    <div class="timeline-role">${renderVal(j.role)}${typeHtml}</div>
    <div class="timeline-company">${companyStr}</div>
    ${locHtml}
    ${descHtml}`;
  return d;
}

function renderAboutCards() {
  const container = document.getElementById('about-cards');
  if (!container) return;
  container.innerHTML = '';
  CONTENT.about.cards.forEach(c => {
    const div = document.createElement('div');
    div.className = 'about-card';
    div.innerHTML = `<div class="about-card-title">${renderVal(c.title)}</div><div class="about-card-text">${renderVal(c.text)}</div>`;
    container.appendChild(div);
  });

  const stmt = document.querySelector('.about-statement');
  const bio  = document.querySelector('.about-bio');
  if (stmt) stmt.innerHTML = renderVal(CONTENT.about.statement);
  if (bio)  bio.innerHTML  = renderVal(CONTENT.about.bio);
}

function renderSkills() {
  const grid = document.getElementById('skills-grid');
  if (!grid) return;
  grid.innerHTML = '';
  const icons = [
    // content, paid, data, ways of working (simple line icons)
    '<path d="M4 5h16v11H8l-4 4z"/><path d="M8 9h8M8 12h5"/>',
    '<path d="M4 18V9M10 18V5M16 18v-6M22 18H2"/>',
    '<circle cx="11" cy="11" r="6"/><path d="M20 20l-4.5-4.5M8.5 11.5l2 1.5 3-4"/>',
    '<circle cx="8" cy="8" r="3"/><circle cx="17" cy="9" r="2.5"/><path d="M3 19c0-3 2.5-5 5-5s5 2 5 5M14 19c0-2 1.5-3.5 3-3.5s3.5 1.5 3.5 3.5"/>',
  ];
  CONTENT.about.skillGroups.forEach((g, i) => {
    const card = document.createElement('div');
    card.className = 'skill-card fade-up';
    const items = g.skills.map(s => `<li>${typeof s === 'string' ? s : tt(s)}</li>`).join('');
    card.innerHTML = `
      <div class="skill-card-head">
        <svg class="skill-icon" viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[i % icons.length]}</svg>
        <span class="skill-num">0${i + 1}</span>
      </div>
      <h3 class="skill-card-title">${tt(g.title)}</h3>
      <ul class="skill-list">${items}</ul>`;
    grid.appendChild(card);
  });

  // Languages: compact row with 5 dots each
  const barsEl = document.getElementById('languages-bars');
  if (barsEl) {
    barsEl.innerHTML = CONTENT.about.languages.map(l => {
      const filled = Math.round(l.pct / 20);
      const dots = Array.from({ length: 5 }, (_, k) => `<span class="lang-dot${k < filled ? ' on' : ''}"></span>`).join('');
      return `<div class="lang-item"><span class="lang-name">${tt(l.name)}</span><span class="lang-dots" aria-hidden="true">${dots}</span><span class="lang-level">${tt(l.level)}</span></div>`;
    }).join('');
  }

  // The scrolling tools strip repeated the skills above, so it's switched off
  const marqueeWrap = document.querySelector('.marquee-wrap');
  if (marqueeWrap) marqueeWrap.remove();

  const label = document.querySelector('.languages-wrap .skills-group-title');
  if (label) label.textContent = currentLang === 'es' ? 'Idiomas' : 'Languages';
}

function renderPhoneFeeds() {
  const tabsEl   = document.getElementById('phone-tabs');
  const headerEl = document.getElementById('phone-header');
  const feedEl   = document.getElementById('phone-feed');
  const pointsEl = document.getElementById('phone-points');
  if (!tabsEl) return;

  let activeKey = CONTENT.phoneFeeds.tabs[0].key;

  function renderFeed(key) {
    activeKey = key;
    const data = CONTENT.phoneFeeds[key];
    if (!data) return;

    tabsEl.querySelectorAll('.phone-tab').forEach(t => t.classList.toggle('active', t.dataset.key === key));

    headerEl.innerHTML = `
      <div class="phone-avatar ${key === 'nat' ? 'nat' : 'cc'}">${data.avatar}</div>
      <div>
        <div class="phone-handle">${data.handle}</div>
        <div class="phone-subtitle">${tt(data.subtitle)}</div>
      </div>`;

    const icon = {
      heart:  '<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>',
      comment:'<path d="M20 12a8 8 0 1 1-3.3-6.5L21 4l-1.2 4.3A8 8 0 0 1 20 12z"/>',
      send:   '<path d="M21 4L3 11l7 2 2 7z"/><path d="M10 13l11-9"/>',
      save:   '<path d="M6 3h12v18l-6-4-6 4z"/>',
    };
    const svg = (k, cls = '') => `<svg class="ig-icon ${cls}" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round">${icon[k]}</svg>`;

    feedEl.innerHTML = data.posts.map((p, pi) => {
      // A post can be a single image ("file") or a carousel ("slides": [...])
      const slides = (p.slides && p.slides.length) ? p.slides : [p.file];
      const multi = slides.length > 1;
      const slidesHTML = slides.map((f, si) => `
        <div class="ig-slide">
          <div class="img-wrap" data-file="${f}">
            <img src="images/${f}" alt="${tt(p.alt)}${multi ? ' – ' + (si + 1) + '/' + slides.length : ''}" loading="lazy">
          </div>
        </div>`).join('');
      const caption = renderVal(p.caption);
      return `
      <article class="phone-post" data-post="${pi}">
        <div class="ig-carousel${multi ? ' is-multi' : ''}">
          <div class="ig-track">${slidesHTML}</div>
          ${multi ? `
            <span class="ig-counter">1/${slides.length}</span>
            <button class="ig-arrow ig-prev" aria-label="Previous image">‹</button>
            <button class="ig-arrow ig-next" aria-label="Next image">›</button>` : ''}
        </div>
        <div class="phone-post-info">
          <div class="ig-actions">
            <button class="ig-btn ig-like" aria-label="Like">${svg('heart')}</button>
            <span class="ig-btn">${svg('comment')}</span>
            <span class="ig-btn">${svg('send')}</span>
            ${multi ? `<span class="ig-dots">${slides.map((_, k) => `<i class="${k === 0 ? 'on' : ''}"></i>`).join('')}</span>` : '<span class="ig-dots"></span>'}
            <span class="ig-btn ig-save">${svg('save')}</span>
          </div>
          <div class="phone-post-caption is-clamped"><b>${data.handle}</b> ${caption}</div>
          <button class="ig-more">${currentLang === 'es' ? 'más' : 'more'}</button>
        </div>
      </article>`;
    }).join('');

    // Carousel behaviour: swipe / drag / arrows, dots + counter follow
    feedEl.querySelectorAll('.ig-carousel.is-multi').forEach(car => {
      const track = car.querySelector('.ig-track');
      const n = track.children.length;
      const dots = car.parentElement.querySelectorAll('.ig-dots i');
      const counter = car.querySelector('.ig-counter');
      const go = i => track.scrollTo({ left: Math.max(0, Math.min(n - 1, i)) * track.clientWidth, behavior: 'smooth' });
      const idx = () => Math.round(track.scrollLeft / track.clientWidth);
      car.querySelector('.ig-prev').addEventListener('click', () => go(idx() - 1));
      car.querySelector('.ig-next').addEventListener('click', () => go(idx() + 1));
      track.addEventListener('scroll', () => {
        const i = idx();
        dots.forEach((d, k) => d.classList.toggle('on', k === i));
        if (counter) counter.textContent = `${i + 1}/${n}`;
        car.classList.toggle('at-start', i === 0);
        car.classList.toggle('at-end', i === n - 1);
      }, { passive: true });
      car.classList.add('at-start');
      // mouse drag to swipe on desktop
      let down = false, sx = 0, sl = 0;
      track.addEventListener('mousedown', e => { down = true; sx = e.clientX; sl = track.scrollLeft; track.classList.add('dragging'); });
      window.addEventListener('mouseup', e => {
        if (!down) return; down = false; track.classList.remove('dragging');
        const dx = e.clientX - sx;
        go(Math.abs(dx) > 40 ? Math.round(sl / track.clientWidth) + (dx < 0 ? 1 : -1) : Math.round(sl / track.clientWidth));
      });
      track.addEventListener('mousemove', e => { if (down) track.scrollLeft = sl - (e.clientX - sx); });
    });

    // Like button + "more" to read the full caption
    feedEl.querySelectorAll('.ig-like').forEach(b => b.addEventListener('click', () => b.classList.toggle('liked')));
    feedEl.querySelectorAll('.phone-post-info').forEach(info => {
      const cap = info.querySelector('.phone-post-caption');
      const more = info.querySelector('.ig-more');
      requestAnimationFrame(() => { if (cap.scrollHeight <= cap.clientHeight + 2) more.hidden = true; });
      more.addEventListener('click', () => { cap.classList.remove('is-clamped'); more.hidden = true; });
    });

    feedEl.querySelectorAll('.img-wrap img').forEach(img => handleImgPlaceholder(img));
    feedEl.scrollTop = 0;
  }

  tabsEl.innerHTML = '';
  CONTENT.phoneFeeds.tabs.forEach(tab => {
    const btn = document.createElement('button');
    btn.className = 'phone-tab'; btn.dataset.key = tab.key;
    btn.textContent = tab.label;
    btn.addEventListener('click', () => renderFeed(tab.key));
    tabsEl.appendChild(btn);
  });

  renderFeed(activeKey);

  if (pointsEl) {
    pointsEl.innerHTML = '';
    CONTENT.phoneFeeds.points.forEach(pt => {
      const div = document.createElement('div');
      div.className = 'phone-point fade-up';
      div.innerHTML = `<span class="phone-point-num">${pt.number}</span><span class="phone-point-text">${renderVal(pt.text)}</span>`;
      pointsEl.appendChild(div);
    });
  }

  // Auto-scroll
  startPhoneAutoScroll(feedEl);
}

function startPhoneAutoScroll(feedEl) {
  if (!feedEl) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  let paused = false;
  feedEl.addEventListener('mouseenter', () => { paused = true; });
  feedEl.addEventListener('pointerdown', () => { paused = true; });
  feedEl.addEventListener('mouseleave', () => { paused = false; });
  feedEl.addEventListener('touchstart', () => { paused = true; }, { passive: true });
  feedEl.addEventListener('touchend',   () => { setTimeout(() => { paused = false; }, 2000); });
  setInterval(() => {
    if (!paused) feedEl.scrollTop += 1;
    if (feedEl.scrollTop >= feedEl.scrollHeight - feedEl.clientHeight) feedEl.scrollTop = 0;
  }, 50);
}

function renderTestimonial() {
  const section = document.getElementById('testimonial');
  if (!section) return;
  const quote = tt(CONTENT.testimonial.quote);
  if (!quote || quote.trim() === '') { section.hidden = true; return; }
  section.hidden = false;
  const qEl = section.querySelector('.testimonial-quote');
  const nEl = section.querySelector('.testimonial-name');
  if (qEl) qEl.innerHTML = `"${renderVal(CONTENT.testimonial.quote)}"`;
  if (nEl) nEl.innerHTML = renderVal(CONTENT.testimonial.name);
}

function renderContact() {
  const emailBtn = document.getElementById('contact-email-btn');
  const liBtn    = document.getElementById('contact-li-btn');
  const cvBtn2   = document.getElementById('contact-cv-btn');
  if (emailBtn) emailBtn.href = `mailto:${CONTENT.site.email}?subject=Hi%20Luisa`;
  if (liBtn)    liBtn.href    = CONTENT.site.linkedin;
  if (cvBtn2)   cvBtn2.href   = CONTENT.site.cvFile;

  // Badge back links
  const badgeEmail = document.getElementById('badge-email-btn');
  const badgeLI    = document.getElementById('badge-li-btn');
  const badgeCV    = document.getElementById('badge-cv-btn');
  if (badgeEmail) badgeEmail.href = `mailto:${CONTENT.site.email}?subject=Hi%20Luisa`;
  if (badgeLI)    badgeLI.href    = CONTENT.site.linkedin;
  if (badgeCV)    badgeCV.href    = CONTENT.site.cvFile;
}

function renderBagGrid() {
  const grid = document.getElementById('bag-grid');
  if (!grid) return;
  grid.innerHTML = '';
  CONTENT.bag.items.forEach(item => {
    const a = document.createElement('a');
    a.href = item.href; a.className = 'bag-grid-item';
    a.innerHTML = `
      <div class="img-wrap" data-file="${item.file}" style="width:64px;height:64px;">
        <img src="images/${item.file}" alt="${tt(item.alt)}" loading="lazy">
      </div>
      <span class="bag-grid-label">${tt(item.label)}</span>`;
    a.querySelector('img').addEventListener('error', () => { a.querySelector('.img-wrap').classList.add('placeholder'); });
    grid.appendChild(a);
  });
}

function renderAllDynamic() {
  renderNav();
  renderCaseStudies();
  renderNumbers();
  renderDataProjects();
  renderTeamTiles();
  renderExperience();
  renderAboutCards();
  renderSkills();
  renderPhoneFeeds();
  renderTestimonial();
  renderContact();
  renderBagGrid();
  applyTranslations();
  observeFadeUps();
}

// ── IMAGE PLACEHOLDERS ─────────────────────────────────────────────
function handleImgPlaceholder(img) {
  const wrap = img.closest('.img-wrap');
  if (!wrap) return;
  img.addEventListener('error', () => wrap.classList.add('placeholder'));
  img.addEventListener('load',  () => wrap.classList.remove('placeholder'));
  if (!img.complete || img.naturalWidth === 0) {
    wrap.classList.add('placeholder');
  }
}

function initAllImages() {
  document.querySelectorAll('.img-wrap img').forEach(img => handleImgPlaceholder(img));
}

// ── NAVIGATION BEHAVIOUR ───────────────────────────────────────────
function initNav() {
  const nav = document.getElementById('main-nav');
  if (!nav) return;

  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 60);
    updateActiveLink();
  }, { passive: true });

  document.getElementById('hamburger')?.addEventListener('click', openMobileMenu);
  document.getElementById('mobile-close')?.addEventListener('click', closeMobileMenu);

  document.querySelectorAll('.lang-toggle').forEach(btn => {
    btn.addEventListener('click', () => switchLang(currentLang === 'en' ? 'es' : 'en'));
  });
}

function openMobileMenu() {
  const menu = document.getElementById('mobile-menu');
  const btn  = document.getElementById('hamburger');
  if (!menu || !btn) return;
  menu.classList.add('open');
  menu.setAttribute('aria-hidden', 'false');
  btn.classList.add('open');
  btn.setAttribute('aria-expanded', 'true');
  document.body.style.overflow = 'hidden';
}

function closeMobileMenu() {
  const menu = document.getElementById('mobile-menu');
  const btn  = document.getElementById('hamburger');
  if (!menu || !btn) return;
  menu.classList.remove('open');
  menu.setAttribute('aria-hidden', 'true');
  btn.classList.remove('open');
  btn.setAttribute('aria-expanded', 'false');
  document.body.style.overflow = '';
}

function updateActiveLink() {
  const sections = document.querySelectorAll('section[id]');
  let current = '';
  sections.forEach(s => {
    if (window.scrollY >= s.offsetTop - 120) current = s.id;
  });
  document.querySelectorAll('.nav-link').forEach(a => {
    a.classList.toggle('active', a.getAttribute('href') === '#' + current);
  });
}

// Smooth scroll
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (!target) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: 'smooth' });
    closeMobileMenu();
  });
});

// ── LANYARD BADGE PHYSICS ──────────────────────────────────────────
// Verlet rope + pendulum keychains. Tweak the numbers below to change the feel.
const NUM_SEGMENTS = 20;
const SEG_LEN      = 10;     // strap length = NUM_SEGMENTS × SEG_LEN (px)
const GRAVITY      = 0.5;
const DAMPING      = 0.992;  // closer to 1 = swings longer side to side
const IDLE_SWAY    = 0.22;   // gentle constant side-to-side sway
const NAV_CLEARANCE = 96;    // badge never goes higher than this (keeps it below the menu)
let ropePoints = [], ropeAnim = null;
let ropeAnchor = { x: 0, y: -10 };
let badgeEl, canvasEl, ctx;
let isDragging = false, dragOffset = { x: 0, y: 0 }, dragTarget = null;
let dragTotal = 0;
let badgeAngle = 0;
let lastEnd = null, lastVel = { x: 0, y: 0 };
let heroMouse = null;
const FLIP_THRESHOLD = 8;

// Keychains: L = chain length, rest = resting angle (rad, + = hangs to the left)
const CHARMS = [
  { id: 'heart', L: 44, rest:  0.65, theta: 0.9,  omega: 0 },
  { id: 'star',  L: 36, rest: -0.65, theta: -0.95, omega: 0 },
];

function charmSVG(id) {
  const chain = (L) => `<line x1="0" y1="0" x2="0" y2="${L}" stroke="#C8A165" stroke-width="2.5" stroke-linecap="round" stroke-dasharray="2.5 3.8"/>`;
  const ring  = (y) => `<ellipse cx="0" cy="${y}" rx="5.5" ry="3.8" fill="none" stroke="#C8A165" stroke-width="2.2"/>`;

  if (id === 'heart') return (L) => `
    <svg class="charm-svg" width="68" height="${L + 58}" viewBox="-34 -2 68 ${L + 58}" aria-hidden="true">
      <defs>
        <radialGradient id="hgrd" cx="28%" cy="22%" r="82%">
          <stop offset="0%"   stop-color="#FFF6D0"/>
          <stop offset="18%"  stop-color="#EEC060"/>
          <stop offset="52%"  stop-color="#C8A165"/>
          <stop offset="100%" stop-color="#7A4E18"/>
        </radialGradient>
        <filter id="hfil" x="-35%" y="-25%" width="170%" height="160%">
          <feDropShadow dx="1.5" dy="2.5" stdDeviation="2.5" flood-color="rgba(60,25,0,0.38)"/>
        </filter>
      </defs>
      ${chain(L)}${ring(L + 2)}
      <g transform="translate(0 ${L + 14})" filter="url(#hfil)">
        <path d="M0 32 C-7 24 -22 16 -22 6 C-22 -2 -16 -6 -9 -6 C-5 -6 -1.5 -2 0 1.5 C1.5 -2 5 -6 9 -6 C16 -6 22 -2 22 6 C22 16 7 24 0 32 Z" fill="url(#hgrd)" stroke="#9C7A3C" stroke-width="0.9"/>
        <ellipse cx="-8" cy="1" rx="6.5" ry="3.5" fill="#FFF8E0" opacity="0.5" transform="rotate(-28 -8 1)"/>
        <path d="M-17 6 C-18 11 -15 18 -10 23" stroke="#FFE890" stroke-width="1.5" fill="none" opacity="0.38" stroke-linecap="round"/>
      </g>
    </svg>`;

  if (id === 'star') return (L) => `
    <svg class="charm-svg" width="72" height="${L + 62}" viewBox="-36 -2 72 ${L + 62}" aria-hidden="true">
      <defs>
        <radialGradient id="sgrd" cx="30%" cy="24%" r="84%">
          <stop offset="0%"   stop-color="#FFF6D0"/>
          <stop offset="22%"  stop-color="#EEC060"/>
          <stop offset="58%"  stop-color="#C8A165"/>
          <stop offset="100%" stop-color="#7A4E18"/>
        </radialGradient>
        <filter id="sfil" x="-35%" y="-25%" width="170%" height="160%">
          <feDropShadow dx="1.5" dy="2.5" stdDeviation="2.5" flood-color="rgba(60,25,0,0.38)"/>
        </filter>
      </defs>
      ${chain(L)}${ring(L + 2)}
      <g transform="translate(0 ${L + 31})" filter="url(#sfil)">
        <path d="M0 -24 C2.5 -4.5 4.5 -2.5 24 0 C4.5 2.5 2.5 4.5 0 24 C-2.5 4.5 -4.5 2.5 -24 0 C-4.5 -2.5 -2.5 -4.5 0 -24 Z" fill="url(#sgrd)" stroke="#9C7A3C" stroke-width="0.7"/>
        <path d="M0 -14 C1.5 -4.5 3.5 -2 11 0" stroke="#FFF6D0" stroke-width="1.8" fill="none" opacity="0.62" stroke-linecap="round"/>
        <g class="twinkle t1" transform="translate(-20 -19)"><path d="M0 -4.5 L0.9 -0.9 L4.5 0 L0.9 0.9 L0 4.5 L-0.9 0.9 L-4.5 0 L-0.9 -0.9 Z" fill="#FFF6D0"/></g>
        <g class="twinkle t2" transform="translate(18 17)"><path d="M0 -3.5 L0.7 -0.7 L3.5 0 L0.7 0.7 L0 3.5 L-0.7 0.7 L-3.5 0 L-0.7 -0.7 Z" fill="#F0C860"/></g>
        <g class="twinkle t3" transform="translate(17 -20)"><circle r="1.5" fill="#FFF6D0"/></g>
      </g>
    </svg>`;

  return () => `<svg></svg>`;
}

function initCharms() {
  const wrap = document.getElementById('badge-wrap');
  if (!wrap || document.getElementById('charms')) return;
  const box = document.createElement('div');
  box.id = 'charms';
  box.className = 'charms';
  box.setAttribute('aria-hidden', 'true');
  CHARMS.forEach(c => {
    const el = document.createElement('div');
    el.className = 'charm charm--' + c.id;
    el.innerHTML = charmSVG(c.id)(c.L);
    box.appendChild(el);
    c.el = el;
  });
  const name = box.querySelector('.charm-name');
  if (name) name.textContent = (CONTENT.keychains && CONTENT.keychains.nameTag) || 'Luisa';
  wrap.appendChild(box);
  // Without physics (phone / reduced motion) the charms just rest at their angle (CSS sway on phone)
  CHARMS.forEach(c => { c.el.style.transform = `rotate(${c.rest}rad)`; });
}

function updateCharms(ax, ay) {
  const G = 0.9;
  CHARMS.forEach(c => {
    // Pendulum driven by the clip's acceleration
    const alpha = (-(G + ay) * Math.sin(c.theta - c.rest) - ax * Math.cos(c.theta)) / (c.L * 0.06);
    c.omega = (c.omega + alpha * 0.016) * 0.95;
    c.theta += c.omega;
    c.theta = Math.max(-1.4, Math.min(1.4, c.theta));
    // Charms live inside the (already tilted) badge wrapper, so subtract its tilt
    c.el.style.transform = `rotate(${c.theta - badgeAngle}rad)`;
  });
}

function initRope() {
  canvasEl = document.getElementById('rope-canvas');
  badgeEl  = document.getElementById('badge-wrap');
  if (!canvasEl || !badgeEl) return;
  initCharms();
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  if (window.innerWidth < 768) { document.getElementById('charms')?.classList.add('charms--css'); return; }

  ctx = canvasEl.getContext('2d');
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas, { passive: true });
  initRopePoints();
  ropeAnim = requestAnimationFrame(ropeLoop);

  badgeEl.addEventListener('mousedown', onDragStart);
  document.addEventListener('mousemove', onDragMove);
  document.addEventListener('mouseup',   onDragEnd);
  badgeEl.addEventListener('touchstart', onTouchStart, { passive: true });
  document.addEventListener('touchmove',  onTouchMove, { passive: false });
  document.addEventListener('touchend',   onTouchEnd);

  // Moving the mouse near the badge gives it a little push (like a breeze)
  const hero = document.getElementById('home');
  hero.addEventListener('mousemove', e => {
    const p = getHeroCoords(e.clientX, e.clientY);
    if (heroMouse && !isDragging && ropePoints.length) {
      const end = ropePoints[ropePoints.length - 1];
      const d = Math.hypot(p.x - end.x, p.y - (end.y + 150));
      if (d < 260) end.x += (p.x - heroMouse.x) * 0.06;
    }
    heroMouse = p;
  });

  const badge = document.getElementById('badge');
  badge?.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); badge.classList.toggle('flipped'); }
  });
  setTimeout(() => { document.getElementById('drag-hint')?.classList.add('hidden'); }, 4000);
}

function resizeCanvas() {
  if (!canvasEl) return;
  const hero = document.getElementById('home');
  if (!hero) return;
  canvasEl.width  = hero.clientWidth;
  canvasEl.height = hero.clientHeight;
  ropeAnchor = { x: hero.clientWidth * 0.78, y: -10 };
  if (ropePoints.length === 0) initRopePoints();
  else { ropePoints[0].x = ropeAnchor.x; ropePoints[0].y = ropeAnchor.y; }
}

function initRopePoints() {
  // Start lifted out to the left so the badge swings in like a pendulum on load
  ropePoints = [];
  for (let i = 0; i <= NUM_SEGMENTS; i++) {
    const x = ropeAnchor.x - i * SEG_LEN * 0.9;
    const y = ropeAnchor.y + NAV_CLEARANCE * 0.5 + i * SEG_LEN * 0.4;
    ropePoints.push({ x, y, px: x, py: y, fixed: i === 0 });
  }
  lastEnd = null;
}

// Keep the badge inside the hero: below the menu, above the bottom, inside the sides
function badgeBounds() {
  const hero = document.getElementById('home');
  const bw = badgeEl.offsetWidth, bh = badgeEl.offsetHeight;
  return {
    minX: bw / 2 + 12, maxX: hero.clientWidth - bw / 2 - 12,
    minY: NAV_CLEARANCE, maxY: Math.max(NAV_CLEARANCE + 40, hero.clientHeight - bh - 24),
  };
}

function ropeLoop() {
  if (!canvasEl || !ctx) return;
  updateRope();
  drawRope();

  const end  = ropePoints[ropePoints.length - 1];
  const prev = ropePoints[ropePoints.length - 4];
  badgeAngle = -Math.atan2(end.x - prev.x, end.y - prev.y) * 0.7;
  const bw = badgeEl.offsetWidth;
  badgeEl.style.position = 'absolute';
  badgeEl.style.left = (end.x - bw / 2) + 'px';
  badgeEl.style.top  = end.y + 'px';
  badgeEl.style.right = 'auto';
  badgeEl.style.transformOrigin = '50% 0';
  badgeEl.style.transform = `rotate(${badgeAngle}rad)`;

  // Clip acceleration drives the keychains
  let ax = 0, ay = 0;
  if (lastEnd) {
    const vx = end.x - lastEnd.x, vy = end.y - lastEnd.y;
    ax = vx - lastVel.x; ay = vy - lastVel.y;
    lastVel = { x: vx, y: vy };
  }
  lastEnd = { x: end.x, y: end.y };
  updateCharms(Math.max(-6, Math.min(6, ax)), Math.max(-6, Math.min(6, ay)));

  ropeAnim = requestAnimationFrame(ropeLoop);
}

function updateRope() {
  const end = ropePoints[ropePoints.length - 1];
  const t = performance.now();
  for (const p of ropePoints) {
    if (p.fixed) continue;
    if (p === end && isDragging && dragTarget) continue;
    const vx = (p.x - p.px) * DAMPING;
    const vy = (p.y - p.py) * DAMPING;
    p.px = p.x; p.py = p.y;
    p.x += vx;
    p.y += vy + GRAVITY;
  }
  if (!isDragging) end.x += Math.sin(t / 1300) * IDLE_SWAY;

  // While dragging, the end follows the pointer (velocity is kept for the flick on release)
  if (isDragging && dragTarget) {
    end.px = end.x; end.py = end.y;
    end.x = dragTarget.x; end.y = dragTarget.y;
  }

  for (let iter = 0; iter < 12; iter++) {
    ropePoints[0].x = ropeAnchor.x;
    ropePoints[0].y = ropeAnchor.y;
    for (let i = 0; i < NUM_SEGMENTS; i++) {
      const p1 = ropePoints[i], p2 = ropePoints[i + 1];
      const dx = p2.x - p1.x, dy = p2.y - p1.y;
      const dist = Math.hypot(dx, dy) || 0.001;
      if (dist <= SEG_LEN && !(isDragging && p2 === end)) continue; // strap can go slack but not stretch
      const diff = (dist - SEG_LEN) / dist * 0.5;
      const p2Pinned = isDragging && p2 === end;
      if (!p1.fixed) { p1.x += dx * diff * (p2Pinned ? 2 : 1); p1.y += dy * diff * (p2Pinned ? 2 : 1); }
      if (!p2.fixed && !p2Pinned) { p2.x -= dx * diff; p2.y -= dy * diff; }
    }
  }

  // Soft walls so it never flies out of view
  const b = badgeBounds();
  if (end.x < b.minX) { end.x = b.minX; end.px = end.x + (end.x - end.px) * 0.4; }
  if (end.x > b.maxX) { end.x = b.maxX; end.px = end.x + (end.x - end.px) * 0.4; }
  if (end.y < b.minY) { end.y = b.minY; end.py = end.y; }
  if (end.y > b.maxY) { end.y = b.maxY; end.py = end.y; }
}

function drawRope() {
  ctx.clearRect(0, 0, canvasEl.width, canvasEl.height);
  if (ropePoints.length < 2) return;
  const pts = ropePoints;
  const path = () => {
    ctx.beginPath();
    ctx.moveTo(pts[0].x, pts[0].y);
    for (let i = 1; i < pts.length - 1; i++) {
      const mx = (pts[i].x + pts[i + 1].x) / 2, my = (pts[i].y + pts[i + 1].y) / 2;
      ctx.quadraticCurveTo(pts[i].x, pts[i].y, mx, my);
    }
    ctx.lineTo(pts[pts.length - 1].x, pts[pts.length - 1].y);
  };
  ctx.lineCap = ctx.lineJoin = 'round';
  path(); ctx.strokeStyle = 'rgba(0,0,0,.18)'; ctx.lineWidth = 16; ctx.stroke();   // soft shadow
  path(); ctx.strokeStyle = '#FBF4EA';          ctx.lineWidth = 14; ctx.stroke();   // cream strap
  path(); ctx.strokeStyle = '#4A1420';          ctx.lineWidth = 2;  ctx.stroke();   // burgundy stripe

  const end = pts[pts.length - 1];
  ctx.beginPath(); ctx.arc(end.x, end.y, 8, 0, Math.PI * 2);
  ctx.fillStyle = '#C8A165'; ctx.fill();
  ctx.strokeStyle = '#8A6A30'; ctx.lineWidth = 1.2; ctx.stroke();
  ctx.beginPath(); ctx.arc(end.x - 2, end.y - 2, 2.5, 0, Math.PI * 2);
  ctx.fillStyle = '#F6E3B0'; ctx.fill();
}

function getHeroCoords(clientX, clientY) {
  const r = document.getElementById('home').getBoundingClientRect();
  return { x: clientX - r.left, y: clientY - r.top };
}

function clampTarget(x, y) {
  const b = badgeBounds();
  x = Math.max(b.minX, Math.min(b.maxX, x));
  y = Math.max(b.minY, Math.min(b.maxY, y));
  // Can't pull it much further than the strap is long
  const maxLen = NUM_SEGMENTS * SEG_LEN * 1.15;
  const dx = x - ropeAnchor.x, dy = y - ropeAnchor.y, d = Math.hypot(dx, dy);
  if (d > maxLen) { x = ropeAnchor.x + dx / d * maxLen; y = ropeAnchor.y + dy / d * maxLen; }
  return { x, y };
}

function startDrag(clientX, clientY) {
  isDragging = true;
  dragTotal  = 0;
  const p = getHeroCoords(clientX, clientY);
  const end = ropePoints[ropePoints.length - 1];
  dragOffset = { x: p.x - end.x, y: p.y - end.y };
  dragTarget = { x: end.x, y: end.y };
  badgeEl.classList.add('is-dragging');
}
function moveDrag(clientX, clientY) {
  const p = getHeroCoords(clientX, clientY);
  const t = clampTarget(p.x - dragOffset.x, p.y - dragOffset.y);
  dragTotal += Math.hypot(t.x - dragTarget.x, t.y - dragTarget.y);
  dragTarget = t;
}
function endDrag() {
  isDragging = false;
  dragTarget = null;
  badgeEl.classList.remove('is-dragging');
  if (dragTotal < FLIP_THRESHOLD) document.getElementById('badge')?.classList.toggle('flipped');
}

function onDragStart(e) { if (e.button !== 0) return; e.preventDefault(); startDrag(e.clientX, e.clientY); }
function onDragMove(e)  { if (isDragging) moveDrag(e.clientX, e.clientY); }
function onDragEnd()    { if (isDragging) endDrag(); }
function onTouchStart(e){ if (e.touches.length === 1) startDrag(e.touches[0].clientX, e.touches[0].clientY); }
function onTouchMove(e) { if (!isDragging || e.touches.length !== 1) return; e.preventDefault(); moveDrag(e.touches[0].clientX, e.touches[0].clientY); }
function onTouchEnd()   { if (isDragging) endDrag(); }

// ── BAG SECTION ────────────────────────────────────────────────────
function initBagSection() {
  const stage   = document.getElementById('bag-stage');
  const itemsEl = document.getElementById('bag-items');
  const arrowEl = document.getElementById('bag-arrows');
  const bagWrap = document.getElementById('bag-tote-wrap');
  if (!stage || !itemsEl || !bagWrap) return;

  const isMobile = () => window.innerWidth < 768;

  // Positions (percent offset from stage center)
  const positions = [
    { dx: -38, dy: -38 }, { dx: 0,   dy: -52 }, { dx: 38, dy: -38 },
    { dx: 50,  dy: 0   }, { dx: 38,  dy:  38 }, { dx: 0,  dy:  52 },
    { dx: -38, dy:  38 }, { dx: -50, dy:  0  },
  ];

  // Build item elements
  const itemEls = [];
  CONTENT.bag.items.forEach((item, i) => {
    const el = document.createElement('a');
    el.href = item.href;
    el.className = 'bag-item';
    el.setAttribute('tabindex', '0');
    el.setAttribute('role', 'link');
    el.setAttribute('aria-label', tt(item.label));
    el.innerHTML = `
      <div class="bag-item-img-wrap">
        <div class="img-wrap" data-file="${item.file}" style="width:96px;height:96px;">
          <img src="images/${item.file}" alt="${tt(item.alt)}" loading="lazy">
        </div>
      </div>
      <span class="bag-item-label">${tt(item.label)}</span>`;
    el.querySelector('img').addEventListener('error', e => { e.target.closest('.img-wrap').classList.add('placeholder'); });
    itemEls.push(el);
    itemsEl.appendChild(el);
  });

  // Animate items on scroll into view
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting || isMobile()) return;
      const stageRect = stage.getBoundingClientRect();
      const cx = stageRect.width / 2;
      const cy = stageRect.height / 2;

      itemEls.forEach((el, i) => {
        const pos = positions[i];
        const rx = Math.min(stageRect.width * 0.38, 420);
        const ry = stageRect.height * 0.40;
        const tx = cx + (pos.dx / 50) * rx;
        const ty = cy + (pos.dy / 52) * ry;
        el.style.left = tx + 'px';
        el.style.top  = ty + 'px';

        setTimeout(() => {
          el.style.transform = `translate(-50%, -50%) scale(1)`;
        }, 100 + i * 100);
      });

      // Draw SVG arrows
      setTimeout(() => drawBagArrows(arrowEl, itemEls, stage), 200);
    });
  }, { threshold: 0.4 });

  observer.observe(stage);

  // Drag & spring-back on items
  itemEls.forEach(el => {
    let sx = 0, sy = 0, ox = 0, oy = 0;
    let dragging = false;
    el.addEventListener('mousedown', e => {
      if (e.button !== 0) return;
      e.preventDefault();
      dragging = true;
      sx = e.clientX; sy = e.clientY;
      ox = parseFloat(el.style.left); oy = parseFloat(el.style.top);
      el.style.zIndex = 20;
    });
    document.addEventListener('mousemove', e => {
      if (!dragging) return;
      el.style.left = (ox + e.clientX - sx) + 'px';
      el.style.top  = (oy + e.clientY - sy) + 'px';
    });
    document.addEventListener('mouseup', () => {
      if (!dragging) return;
      dragging = false;
      el.style.zIndex = '';
      el.style.left = ox + 'px'; el.style.top = oy + 'px';
    });
  });
}

function drawBagArrows(svgEl, itemEls, stage) {
  if (!svgEl) return;
  svgEl.innerHTML = '';
  const stageRect = stage.getBoundingClientRect();
  const cx = stageRect.width  / 2;
  const cy = stageRect.height / 2;

  itemEls.forEach(el => {
    const ix = parseFloat(el.style.left) || cx;
    const iy = parseFloat(el.style.top)  || cy;
    const mx = (cx + ix) / 2;
    const my = (cy + iy) / 2 - 20;

    const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    const d = `M${cx},${cy} Q${mx},${my} ${ix},${iy}`;
    path.setAttribute('d', d);
    path.setAttribute('stroke', 'var(--burgundy)');
    path.setAttribute('stroke-width', '1.5');
    path.setAttribute('fill', 'none');
    path.setAttribute('opacity', '0.4');
    path.setAttribute('stroke-linecap', 'round');
    const len = path.getTotalLength ? path.getTotalLength() : 100;
    path.style.strokeDasharray  = len;
    path.style.strokeDashoffset = len;
    path.style.transition = 'stroke-dashoffset 0.6s ease';
    svgEl.appendChild(path);
    requestAnimationFrame(() => { path.style.strokeDashoffset = '0'; });
  });
}

// ── COLLAGE ────────────────────────────────────────────────────────
let collageState = [];
const IS_EDIT_MODE = new URLSearchParams(location.search).has('edit');

function initCollage() {
  const stage = document.getElementById('collage-stage');
  if (!stage) return;
  if (window.innerWidth < 768) {
    renderCollageMobile(stage);
    return;
  }

  if (IS_EDIT_MODE) {
    document.getElementById('edit-banner').hidden = false;
  }

  renderCollageDesktop(stage);

  document.getElementById('collage-shuffle')?.addEventListener('click', () => {
    collageState.forEach(s => {
      s.r = (Math.random() - 0.5) * 12;
      s.w = 160 + Math.random() * 100;
      s.x = Math.random() * 80;
      s.y = Math.random() * 60;
    });
    renderCollageDesktop(stage);
  });
  document.getElementById('collage-reset')?.addEventListener('click', () => {
    initCollageState();
    renderCollageDesktop(stage);
  });
  document.getElementById('copy-layout')?.addEventListener('click', copyCollageLayout);
}

function initCollageState() {
  collageState = CONTENT.collageLayout.map(item => ({ ...item }));
}

function renderCollageDesktop(stage) {
  if (collageState.length === 0) initCollageState();
  stage.innerHTML = '';

  collageState.forEach((item, idx) => {
    const wrap = document.createElement('div');
    wrap.className = 'collage-item';
    wrap.style.left     = item.x + '%';
    wrap.style.top      = item.y + '%';
    wrap.style.width    = item.width + 'px';
    wrap.style.transform = `rotate(${item.r}deg)`;

    const frame = document.createElement('div');
    frame.className = 'polaroid-frame';

    const imgWrap = document.createElement('div');
    imgWrap.className = 'img-wrap';
    imgWrap.setAttribute('data-file', item.file);
    imgWrap.style.width  = '100%';
    imgWrap.style.paddingTop = '125%';

    let media;
    if (item.file.endsWith('.mp4')) {
      media = document.createElement('video');
      media.src = `images/${item.file}`;
      media.autoplay = true; media.loop = true; media.muted = true; media.playsInline = true;
      media.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;object-fit:cover;';
    } else {
      media = document.createElement('img');
      media.src = `images/${item.file}`;
      media.alt = item.file;
      media.loading = 'lazy';
      handleImgPlaceholder(media);
    }

    imgWrap.appendChild(media);
    frame.appendChild(imgWrap);

    const handle = document.createElement('div');
    handle.className = 'collage-resize-handle';
    handle.setAttribute('aria-hidden', 'true');

    wrap.appendChild(frame);
    wrap.appendChild(handle);
    stage.appendChild(wrap);

    if (IS_EDIT_MODE) {
      wrap.classList.add('selected');
      wrap.querySelector('.collage-resize-handle').style.opacity = '1';
    }

    makeDraggable(wrap, stage, idx);
    makeResizable(wrap, handle, stage, idx);
  });
}

function renderCollageMobile(stage) {
  if (collageState.length === 0) initCollageState();
  stage.style.display = 'flex';
  stage.innerHTML = '';
  collageState.forEach(item => {
    const frame = document.createElement('div');
    frame.className = 'polaroid-frame';
    frame.style.flexShrink = '0';
    frame.style.width = '180px';

    const imgWrap = document.createElement('div');
    imgWrap.className = 'img-wrap';
    imgWrap.setAttribute('data-file', item.file);
    imgWrap.style.width = '168px';
    imgWrap.style.paddingTop = '125%';

    let media;
    if (item.file.endsWith('.mp4')) {
      media = document.createElement('video');
      media.src = `images/${item.file}`;
      media.autoplay = true; media.loop = true; media.muted = true; media.playsInline = true;
      media.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;object-fit:cover;';
    } else {
      media = document.createElement('img');
      media.src = `images/${item.file}`;
      media.alt = item.file;
      media.loading = 'lazy';
      handleImgPlaceholder(media);
    }

    imgWrap.appendChild(media);
    frame.appendChild(imgWrap);
    stage.appendChild(frame);
  });
}

function makeDraggable(el, stage, idx) {
  let sx = 0, sy = 0, ox = 0, oy = 0, dragging = false;

  const start = (cx, cy) => {
    dragging = true;
    sx = cx; sy = cy;
    ox = parseFloat(el.style.left) / 100 * stage.clientWidth;
    oy = parseFloat(el.style.top)  / 100 * stage.clientHeight;
    el.style.zIndex = 20;
    el.classList.add('dragging');
  };
  const move = (cx, cy) => {
    if (!dragging) return;
    const nx = ox + (cx - sx);
    const ny = oy + (cy - sy);
    const xPct = Math.max(0, Math.min(90, nx / stage.clientWidth  * 100));
    const yPct = Math.max(0, Math.min(90, ny / stage.clientHeight * 100));
    el.style.left = xPct + '%';
    el.style.top  = yPct + '%';
    if (collageState[idx]) { collageState[idx].x = xPct; collageState[idx].y = yPct; }
  };
  const end = () => {
    if (!dragging) return;
    dragging = false;
    el.style.zIndex = '';
    el.classList.remove('dragging');
  };

  el.addEventListener('mousedown',  e => { if (e.target.classList.contains('collage-resize-handle')) return; start(e.clientX, e.clientY); });
  document.addEventListener('mousemove', e => move(e.clientX, e.clientY));
  document.addEventListener('mouseup',   end);

  el.addEventListener('touchstart', e => { if (e.touches.length !== 1) return; start(e.touches[0].clientX, e.touches[0].clientY); }, { passive: true });
  document.addEventListener('touchmove', e => {
    if (!dragging || e.touches.length !== 1) return;
    e.preventDefault();
    move(e.touches[0].clientX, e.touches[0].clientY);
  }, { passive: false });
  document.addEventListener('touchend', end);
}

function makeResizable(el, handle, stage, idx) {
  let sx = 0, sw = 0, resizing = false;

  handle.addEventListener('mousedown', e => {
    e.stopPropagation();
    resizing = true;
    sx = e.clientX;
    sw = el.offsetWidth;
    document.addEventListener('mousemove', onResize);
    document.addEventListener('mouseup',   stopResize);
  });

  function onResize(e) {
    if (!resizing) return;
    const nw = Math.max(100, Math.min(480, sw + (e.clientX - sx)));
    el.style.width = nw + 'px';
    if (collageState[idx]) collageState[idx].w = nw;
  }
  function stopResize() {
    resizing = false;
    document.removeEventListener('mousemove', onResize);
    document.removeEventListener('mouseup',   stopResize);
  }
}

function copyCollageLayout() {
  const layout = collageState.map(s => `    { file: "${s.file}", x: ${Math.round(s.x)}, y: ${Math.round(s.y)}, width: ${Math.round(s.w || s.width)}, rotation: ${Math.round(s.r || s.rotation)} }`);
  const text = `  collageLayout: [\n${layout.join(',\n')}\n  ]`;
  navigator.clipboard.writeText(text).then(() => showToast(currentLang === 'es' ? '¡Copiado!' : 'Copied!'));
}

// ── LIGHTBOX ───────────────────────────────────────────────────────
let lbImages = [], lbIndex = 0;

function openLightbox(images, index) {
  lbImages = images; lbIndex = index;
  const lb  = document.getElementById('lightbox');
  const img = document.getElementById('lb-img');
  if (!lb || !img) return;
  img.src = images[index];
  lb.hidden = false;
  document.body.style.overflow = 'hidden';
  document.getElementById('lb-close').focus();
}

function closeLightbox() {
  const lb = document.getElementById('lightbox');
  if (lb) lb.hidden = true;
  document.body.style.overflow = '';
}

function lbNav(dir) {
  lbIndex = (lbIndex + dir + lbImages.length) % lbImages.length;
  const img = document.getElementById('lb-img');
  if (img) img.src = lbImages[lbIndex];
}

function initLightbox() {
  document.getElementById('lb-close')?.addEventListener('click', closeLightbox);
  document.getElementById('lb-prev' )?.addEventListener('click', () => lbNav(-1));
  document.getElementById('lb-next' )?.addEventListener('click', () => lbNav(1));
  document.getElementById('lightbox')?.addEventListener('click', e => {
    if (e.target === document.getElementById('lightbox')) closeLightbox();
  });
  document.addEventListener('keydown', e => {
    if (!document.getElementById('lightbox') || document.getElementById('lightbox').hidden) return;
    if (e.key === 'Escape')     closeLightbox();
    if (e.key === 'ArrowLeft')  lbNav(-1);
    if (e.key === 'ArrowRight') lbNav(1);
  });
}

// ── TOAST ──────────────────────────────────────────────────────────
let toastTimer;
function showToast(msg) {
  const t = document.getElementById('toast');
  if (!t) return;
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 2200);
}

// ── COPY EMAIL ─────────────────────────────────────────────────────
function initCopyEmail() {
  document.getElementById('copy-email')?.addEventListener('click', () => {
    const email = CONTENT.site.email;
    navigator.clipboard.writeText(email).then(() => {
      showToast(tt(CONTENT.contact.copiedLabel));
    }).catch(() => {
      showToast(email);
    });
  });
}

// ── NUMBER COUNTER ─────────────────────────────────────────────────
function initNumbersObserver() {
  const section = document.getElementById('numbers');
  if (!section) return;
  let animated = false;
  const obs = new IntersectionObserver(entries => {
    if (entries[0].isIntersecting && !animated) {
      animated = true;
      animateNumbers();
    }
  }, { threshold: 0.4 });
  obs.observe(section);
}

// ── LANGUAGE BAR ANIMATION ─────────────────────────────────────────
function initLangBarObserver() {
  const wrap = document.querySelector('.languages-wrap');
  if (!wrap) return;
  const obs = new IntersectionObserver(entries => {
    if (entries[0].isIntersecting) {
      document.querySelectorAll('.lang-bar-fill').forEach(bar => {
        bar.classList.add('animated');
      });
      obs.disconnect();
    }
  }, { threshold: 0.4 });
  obs.observe(wrap);
}

// ── FADE-UP OBSERVER ───────────────────────────────────────────────
function observeFadeUps() {
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.fade-up').forEach(el => {
    if (!el.classList.contains('visible')) obs.observe(el);
  });
}

// ── MINI BAR CHART ANIMATION ───────────────────────────────────────
function initMiniChartObserver() {
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      e.target.querySelectorAll('.mini-bar').forEach((bar, i) => {
        bar.style.animation = `barGrow 0.8s ${i * 0.1}s cubic-bezier(0.4,0,0.2,1) both`;
      });
    });
  }, { threshold: 0.3 });
  document.querySelectorAll('.data-card').forEach(c => obs.observe(c));
}

// Add keyframe rule for bar animation
(function() {
  const style = document.createElement('style');
  style.textContent = `
    @keyframes barGrow {
      from { transform: scaleY(0); }
      to   { transform: scaleY(1); }
    }
    @media (prefers-reduced-motion: reduce) {
      .mini-bar { animation: none !important; }
    }`;
  document.head.appendChild(style);
})();

// ── INIT ───────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  initLang();
  renderAllDynamic();
  initAllImages();
  initNav();
  initLightbox();
  initCopyEmail();
  initNumbersObserver();
  initLangBarObserver();
  observeFadeUps();
  initMiniChartObserver();

  // Sections fade in
  document.querySelectorAll('section').forEach((s, i) => {
    s.classList.add('fade-up');
    setTimeout(() => s.classList.add('visible'), 60 + i * 40);
  });

  // Bag + collage init after short delay (let layout settle)
  setTimeout(() => {
    initBagSection();
    initCollage();
    initRope();
  }, 100);
});
