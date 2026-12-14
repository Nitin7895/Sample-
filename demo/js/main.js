/* Bonbon Lounge Tallinn: demo. Vanilla JS, no dependencies. */
(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Header: solid after 40px ---------- */
  const header = $('.site-header');
  const onScroll = () => header.classList.toggle('is-solid', window.scrollY > 40);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ---------- Mobile menu ---------- */
  const menu = $('#menu');
  const menuBtn = $('.menu-btn');
  const setMenu = (open) => {
    menu.classList.toggle('is-open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.setAttribute('aria-label', open ? 'Sulge menüü' : 'Ava menüü');
    document.body.style.overflow = open ? 'hidden' : '';
    header.classList.toggle('is-solid', open || window.scrollY > 40);
    menu.inert = !open;
    if (open) $('.menu__link', menu).focus({ preventScroll: true });
  };
  menu.inert = true;
  menuBtn.addEventListener('click', () => setMenu(!menu.classList.contains('is-open')));
  $$('a', menu).forEach((a) => a.addEventListener('click', () => setMenu(false)));
  window.addEventListener('resize', () => { if (window.innerWidth >= 1100 && menu.classList.contains('is-open')) setMenu(false); });

  /* ---------- Reveal on scroll ---------- */
  const reveals = $$('.reveal');
  if ('IntersectionObserver' in window && !reduce) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.06 });
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('is-in'));
  }

  /* ---------- Active nav link ---------- */
  const links = $$('.nav__link');
  const map = new Map(links.map((l) => [l.getAttribute('href').slice(1), l]));
  if ('IntersectionObserver' in window) {
    const spy = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        const l = map.get(e.target.id);
        if (l && e.isIntersecting) { links.forEach((x) => x.classList.remove('is-active')); l.classList.add('is-active'); }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    ['uritused', 'privaatruumid', 'meist', 'galerii', 'kkk', 'asukoht'].forEach((id) => { const el = document.getElementById(id); if (el) spy.observe(el); });
  }

  /* ---------- Mobile bar: hide while reservation block is visible ---------- */
  const mbar = $('#mbar');
  const book = $('#reserveeri');
  if ('IntersectionObserver' in window && mbar && book) {
    new IntersectionObserver((entries) => entries.forEach((e) => mbar.classList.toggle('is-hidden', e.isIntersecting)), { threshold: 0.05 }).observe(book);
  }

  /* ---------- Room photo switcher ---------- */
  $$('.room').forEach((room) => {
    const main = $('[data-room-main]', room);
    const thumbs = $$('.room__thumb', room);
    thumbs.forEach((t) => t.addEventListener('click', () => {
      if (t.getAttribute('aria-current') === 'true') return;
      thumbs.forEach((x) => x.removeAttribute('aria-current'));
      t.setAttribute('aria-current', 'true');
      main.classList.add('is-swapping');
      setTimeout(() => { main.src = t.dataset.src; main.alt = t.dataset.alt; main.classList.remove('is-swapping'); }, reduce ? 0 : 400);
    }));
  });

  /* ---------- FAQ accordion ---------- */
  $$('.faq__q').forEach((btn) => btn.addEventListener('click', () => {
    btn.setAttribute('aria-expanded', String(btn.getAttribute('aria-expanded') !== 'true'));
  }));

  /* ---------- Reservation ---------- */
  const MONTHS = ['jaanuar', 'veebruar', 'märts', 'aprill', 'mai', 'juuni', 'juuli', 'august', 'september', 'oktoober', 'november', 'detsember'];
  const DOW = ['E', 'T', 'K', 'N', 'R', 'L', 'P'];
  const ROOMS = { table: 'Laud lounge’is', vip1: 'VIP I Saun', vip2: 'VIP II Saun' };
  const ROOM_MAX = { table: 30, vip1: 30, vip2: 8 };
  const pad = (n) => String(n).padStart(2, '0');
  const today = new Date(); today.setHours(0, 0, 0, 0);

  const panel = $('#book');
  const form = $('#book-form');
  const state = { y: today.getFullYear(), m: today.getMonth(), date: null, time: null, step: 1 };

  const selMonth = $('#cal-month');
  const selYear = $('#cal-year');
  const grid = $('#cal-grid');
  const prev = $('#cal-prev');
  const next = $('#cal-next');
  const roomSel = $('#f-room');
  const durSel = $('#f-dur');

  MONTHS.forEach((m, i) => selMonth.add(new Option(m, i)));
  [today.getFullYear(), today.getFullYear() + 1].forEach((y) => selYear.add(new Option(y, y)));

  const fmtDate = (d) => `${d.getDate()}. ${MONTHS[d.getMonth()]} ${d.getFullYear()}`;

  function renderCal(focusDate) {
    selMonth.value = state.m; selYear.value = state.y;
    prev.disabled = state.y === today.getFullYear() && state.m === today.getMonth();
    next.disabled = state.y === today.getFullYear() + 1 && state.m === 11;
    grid.innerHTML = '';
    DOW.forEach((d) => { const s = document.createElement('span'); s.className = 'cal__dow'; s.textContent = d; s.setAttribute('aria-hidden', 'true'); grid.appendChild(s); });
    const first = new Date(state.y, state.m, 1);
    const lead = (first.getDay() + 6) % 7;
    const days = new Date(state.y, state.m + 1, 0).getDate();
    for (let i = 0; i < lead; i++) { const s = document.createElement('span'); s.className = 'cal__day cal__day--out'; s.setAttribute('aria-hidden', 'true'); grid.appendChild(s); }
    for (let d = 1; d <= days; d++) {
      const date = new Date(state.y, state.m, d);
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'cal__day'; b.textContent = d; b.dataset.d = d;
      b.setAttribute('aria-label', fmtDate(date));
      const past = date < today;
      b.disabled = past;
      if (+date === +today) b.classList.add('cal__day--today');
      const sel = state.date && +state.date === +date;
      b.setAttribute('aria-pressed', sel ? 'true' : 'false');
      b.tabIndex = -1;
      grid.appendChild(b);
    }
    const all = $$('.cal__day[data-d]:not(:disabled)', grid);
    const tabbable = (state.date && all.find((x) => +x.dataset.d === state.date.getDate() && state.date.getMonth() === state.m)) || all[0];
    if (tabbable) tabbable.tabIndex = 0;
    if (focusDate) { const t = $(`.cal__day[data-d="${focusDate}"]`, grid); if (t && !t.disabled) { t.tabIndex = 0; t.focus(); } }
  }

  function shiftMonth(delta) {
    const d = new Date(state.y, state.m + delta, 1);
    const min = new Date(today.getFullYear(), today.getMonth(), 1);
    const max = new Date(today.getFullYear() + 1, 11, 1);
    if (d < min || d > max) return false;
    state.y = d.getFullYear(); state.m = d.getMonth();
    return true;
  }
  prev.addEventListener('click', () => { if (shiftMonth(-1)) renderCal(); });
  next.addEventListener('click', () => { if (shiftMonth(1)) renderCal(); });
  selMonth.addEventListener('change', () => { state.m = +selMonth.value; clampMonth(); renderCal(); });
  selYear.addEventListener('change', () => { state.y = +selYear.value; clampMonth(); renderCal(); });
  function clampMonth() {
    const min = today.getFullYear() * 12 + today.getMonth();
    const cur = state.y * 12 + state.m;
    if (cur < min) { state.y = today.getFullYear(); state.m = today.getMonth(); }
  }

  grid.addEventListener('click', (e) => {
    const b = e.target.closest('.cal__day[data-d]');
    if (!b || b.disabled) return;
    state.date = new Date(state.y, state.m, +b.dataset.d);
    state.time = null;
    $$('.cal__day[data-d]', grid).forEach((x) => { x.setAttribute('aria-pressed', String(x === b)); x.tabIndex = x === b ? 0 : -1; });
    renderSlots();
    $('#err-1').textContent = '';
  });
  grid.addEventListener('keydown', (e) => {
    const b = e.target.closest('.cal__day[data-d]');
    if (!b) return;
    const delta = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 }[e.key];
    if (delta === undefined) return;
    e.preventDefault();
    const target = new Date(state.y, state.m, +b.dataset.d + delta);
    if (target < today) return;
    if (target.getMonth() !== state.m || target.getFullYear() !== state.y) { if (!shiftMonth(target.getMonth() - state.m + (target.getFullYear() - state.y) * 12)) return; renderCal(target.getDate()); }
    else { const t = $(`.cal__day[data-d="${target.getDate()}"]`, grid); if (t && !t.disabled) { $$('.cal__day[data-d]', grid).forEach((x) => (x.tabIndex = -1)); t.tabIndex = 0; t.focus(); } }
  });

  /* Time slots: open 11:00 to 06:00 */
  const slotsWrap = $('#slots');
  const slotsGrid = $('#slots-grid');
  const SLOT_HOURS = [11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 0, 1, 2, 3, 4, 5];
  const durH = () => +durSel.value;
  const endLabel = (h) => `${pad((h + durH()) % 24)}:00`;

  function renderSlots() {
    if (!state.date) { slotsWrap.hidden = true; return; }
    slotsWrap.hidden = false;
    const now = new Date();
    const isToday = +state.date === +today;
    slotsGrid.innerHTML = '';
    SLOT_HOURS.forEach((h) => {
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'slot'; b.textContent = `${pad(h)}:00`; b.dataset.h = h;
      // night hours (00 to 05) belong to the evening that began the previous day
      const start = new Date(state.date); start.setHours(h, 0, 0, 0); if (h < 11) start.setDate(start.getDate() + 1);
      const gone = isToday && start <= now;
      b.disabled = gone; b.style.opacity = gone ? '.3' : '';
      b.setAttribute('aria-pressed', String(state.time === h));
      slotsGrid.appendChild(b);
    });
    updateHint();
  }
  function updateHint() {
    $('#slots-hint').textContent = state.time === null ? `${fmtDate(state.date)}` : `${pad(state.time)}:00 – ${endLabel(state.time)}`;
  }
  slotsGrid.addEventListener('click', (e) => {
    const b = e.target.closest('.slot'); if (!b || b.disabled) return;
    state.time = +b.dataset.h;
    $$('.slot', slotsGrid).forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    updateHint(); $('#err-1').textContent = '';
  });
  durSel.addEventListener('change', () => state.date && updateHint());

  /* Steps */
  const panes = $$('.book__pane', form);
  const stepBtns = $$('.book__step');
  function go(step, focus = true) {
    state.step = step;
    panes.forEach((p) => (p.hidden = p.dataset.pane !== String(step)));
    stepBtns.forEach((b) => {
      const n = +b.dataset.step;
      if (n === step) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current');
      b.classList.toggle('is-done', n < step || step === 'done');
      b.disabled = !(n < step) && n !== step;
    });
    if (step === 3) renderSummary();
    if (focus) {
      const h = $(`[data-pane="${step}"] [tabindex="-1"]`, form);
      if (h) h.focus({ preventScroll: true });
      const top = panel.getBoundingClientRect().top + window.scrollY - (parseInt(getComputedStyle(document.documentElement).getPropertyValue('--header-h')) || 72) - 12;
      if (Math.abs(window.scrollY - top) > 4 && panel.getBoundingClientRect().top < 0) window.scrollTo({ top, behavior: reduce ? 'auto' : 'smooth' });
    }
  }
  stepBtns.forEach((b) => b.addEventListener('click', () => { if (!b.disabled) go(+b.dataset.step); }));
  $$('[data-prev]').forEach((b) => b.addEventListener('click', () => go(state.step - 1)));
  $$('[data-next]').forEach((b) => b.addEventListener('click', () => {
    if (state.step === 1 && validateStep1()) go(2);
    else if (state.step === 2 && validateStep2()) go(3);
  }));

  function validateStep1() {
    const err = $('#err-1');
    if (!state.date) { err.textContent = 'Palun vali kuupäev.'; return false; }
    if (state.time === null) { err.textContent = 'Palun vali alguskellaaeg.'; return false; }
    err.textContent = ''; return true;
  }

  const setErr = (id, msg) => {
    const input = $(`#${id}`); const out = $(`#e-${id.replace('f-', '')}`);
    out.textContent = msg; input.setAttribute('aria-invalid', msg ? 'true' : 'false');
    return !msg;
  };
  function validateStep2() {
    const name = $('#f-name').value.trim();
    const phone = $('#f-phone').value.trim();
    const email = $('#f-email').value.trim();
    const guests = parseInt($('#f-guests').value, 10);
    const max = ROOM_MAX[roomSel.value];
    const results = [
      setErr('f-name', name.length < 2 ? 'Palun sisesta oma nimi.' : ''),
      setErr('f-phone', !/^\+?[0-9][0-9 ()\-]{6,}$/.test(phone) ? 'Sisesta telefoninumber, näiteks +372 5xxx xxxx.' : ''),
      setErr('f-email', !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) ? 'Sisesta kehtiv e-posti aadress.' : ''),
      setErr('f-guests', !(guests >= 1) ? 'Sisesta külaliste arv.' : guests > max ? `${ROOMS[roomSel.value]} mahutab kuni ${max} inimest.` : ''),
      setErr('f-age', $('#f-age').checked ? '' : 'Kinnitus on vajalik.'),
    ];
    const bad = results.indexOf(false);
    if (bad > -1) { $(['#f-name', '#f-phone', '#f-email', '#f-guests', '#f-age'][bad]).focus(); return false; }
    return true;
  }
  $$('.field__control, #f-age', form).forEach((el) => el.addEventListener('input', () => {
    if (el.getAttribute('aria-invalid') === 'true') { el.setAttribute('aria-invalid', 'false'); const o = $(`#e-${el.id.replace('f-', '')}`); if (o) o.textContent = ''; }
  }));

  function renderSummary() {
    const h = durH();
    const price = `€${(h * 100).toFixed(2)}`;
    const rows = [
      ['Ruum', ROOMS[roomSel.value]],
      ['Kuupäev', fmtDate(state.date)],
      ['Kellaaeg', `${pad(state.time)}:00 – ${endLabel(state.time)}`],
      ['Kestus', `${h} h`],
      ['Külalisi', $('#f-guests').value],
      ['Nimi', $('#f-name').value.trim()],
    ];
    $('#summary').innerHTML = rows.map(([k, v]) => `<div class="summary__row"><dt>${k}</dt><dd></dd></div>`).join('') + `<div class="summary__row summary__row--total"><dt>Hind</dt><dd>${price}</dd></div>`;
    $$('#summary .summary__row dd').forEach((dd, i) => { if (i < rows.length) dd.textContent = rows[i][1]; });
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (state.step !== 3) return;
    $('#done-name').textContent = $('#f-name').value.trim().split(/\s+/)[0];
    $('#done-text').textContent = `Saime sinu soovi kätte: ${ROOMS[roomSel.value]}, ${fmtDate(state.date)}, ${pad(state.time)}:00. Võtame sinuga ühendust numbril ${$('#f-phone').value.trim()}, et broneering kinnitada.`;
    go('done');
  });
  $('#book-reset').addEventListener('click', () => {
    form.reset(); state.date = null; state.time = null; state.y = today.getFullYear(); state.m = today.getMonth();
    $$('.field__control', form).forEach((x) => x.setAttribute('aria-invalid', 'false')); $$('.field__error', form).forEach((x) => (x.textContent = ''));
    renderCal(); renderSlots(); go(1);
  });

  /* Room buttons pre-select the room */
  $$('[data-room]').forEach((a) => a.addEventListener('click', () => { roomSel.value = a.dataset.room; }));

  renderCal();

  /* ---------- Lightbox ---------- */
  const tiles = $$('#gallery .tile').filter((t) => getComputedStyle(t).display !== 'none' || true);
  const lb = $('#lightbox');
  const lbImg = $('#lb-img');
  const lbCap = $('#lb-cap');
  const lbCount = $('#lb-count');
  let idx = 0; let opener = null;
  const visibleTiles = () => tiles.filter((t) => t.offsetParent !== null);

  function show(i, instant) {
    const list = visibleTiles();
    idx = (i + list.length) % list.length;
    const t = list[idx]; const im = $('img', t);
    const swap = () => {
      lbImg.src = im.currentSrc || im.src; lbImg.alt = im.alt; lbCap.textContent = t.dataset.caption || '';
      lbCount.textContent = `${idx + 1} / ${list.length}`; lbImg.classList.remove('is-swap');
    };
    if (instant || reduce) swap(); else { lbImg.classList.add('is-swap'); setTimeout(swap, 280); }
  }
  function openLb(t) {
    opener = t; lb.classList.add('is-open'); lb.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    show(visibleTiles().indexOf(t), true);
    $('#lb-close').focus();
  }
  function closeLb() {
    lb.classList.remove('is-open'); lb.setAttribute('aria-hidden', 'true'); document.body.style.overflow = '';
    if (opener) opener.focus({ preventScroll: true });
  }
  tiles.forEach((t) => t.addEventListener('click', () => openLb(t)));
  $('#lb-close').addEventListener('click', closeLb);
  $('#lb-prev').addEventListener('click', () => show(idx - 1));
  $('#lb-next').addEventListener('click', () => show(idx + 1));
  lb.addEventListener('click', (e) => { if (e.target === lb || e.target.id === 'lb-stage') closeLb(); });
  document.addEventListener('keydown', (e) => {
    if (lb.classList.contains('is-open')) {
      if (e.key === 'Escape') closeLb();
      else if (e.key === 'ArrowLeft') show(idx - 1);
      else if (e.key === 'ArrowRight') show(idx + 1);
      else if (e.key === 'Tab') {
        const f = $$('button', lb); const first = f[0]; const last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    } else if (e.key === 'Escape' && menu.classList.contains('is-open')) setMenu(false);
  });
  let sx = 0; let sy = 0;
  const stage = $('#lb-stage');
  stage.addEventListener('touchstart', (e) => { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true });
  stage.addEventListener('touchend', (e) => {
    const dx = e.changedTouches[0].clientX - sx; const dy = e.changedTouches[0].clientY - sy;
    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.5) show(idx + (dx < 0 ? 1 : -1));
  }, { passive: true });
})();
