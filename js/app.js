/**
 * app.js
 * Application state, routing and screen rendering for Mindful Soul.
 * Vanilla JS, no build step — designed to be served as-is from GitHub Pages.
 */

const LS_KEYS = {
  lang: "ms_lang",
  theme: "ms_theme",
  user: "ms_user",
  dhikr: (username) => `ms_dhikr_${username}`,
  dhikrPending: (username) => `ms_dhikrPending_${username}`,
  customDhikr: (username) => `ms_customDhikr_${username}`,
  customDhikrDefs: (username) => `ms_customDhikrDefs_${username}`,
  dhikrOrder: (username) => `ms_dhikrOrder_${username}`,
  dhikrSegments: (username) => `ms_dhikrSegments_${username}`
};

const state = {
  lang: localStorage.getItem(LS_KEYS.lang) || "en",
  theme: localStorage.getItem(LS_KEYS.theme) || "dark",
  user: JSON.parse(localStorage.getItem(LS_KEYS.user) || "null"),
  screen: "signup",
  param: null,
  menuOpen: false,
  navStack: []
};

function t(key) { return UI_STRINGS[state.lang][key] || key; }
function todayStr(d = new Date()) {
  const y = d.getFullYear(), m = String(d.getMonth() + 1).padStart(2, "0"), day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}
function formatDisplayDate(dateStr, lang) {
  const d = new Date(dateStr + "T00:00:00");
  const dd = String(d.getDate()).padStart(2, "0"), mm = String(d.getMonth() + 1).padStart(2, "0"), yy = d.getFullYear();
  const weekday = (lang === "bn" ? WEEKDAYS_BN : WEEKDAYS_EN)[d.getDay()];
  const dateNum = lang === "bn" ? `${toBnNumber(dd)}.${toBnNumber(mm)}.${toBnNumber(yy)}` : `${dd}.${mm}.${yy}`;
  return `${dateNum}, ${weekday}`;
}

function saveUser() { localStorage.setItem(LS_KEYS.user, JSON.stringify(state.user)); }

/* ---------------------- navigation / history ---------------------- */
function setScreen(screen, param = null) {
  // Push the screen we're leaving so the header back-button can return to it.
  if (state.user) state.navStack.push({ screen: state.screen, param: state.param });
  state.screen = screen; state.param = param; state.menuOpen = false;
  render(); window.scrollTo(0, 0);
}
function goBack() {
  const prev = state.navStack.pop();
  if (!prev) { state.screen = "home"; state.param = null; }
  else { state.screen = prev.screen; state.param = prev.param; }
  state.menuOpen = false;
  render(); window.scrollTo(0, 0);
}
function goHome() { state.navStack = []; state.screen = "home"; state.param = null; state.menuOpen = false; render(); window.scrollTo(0, 0); }

/* ---------------------- local dhikr storage ---------------------- */
function getDhikrStore() {
  if (!state.user) return {};
  return JSON.parse(localStorage.getItem(LS_KEYS.dhikr(state.user.username)) || "{}");
}
function setDhikrStore(store) {
  localStorage.setItem(LS_KEYS.dhikr(state.user.username), JSON.stringify(store));
}
/* Counts made on the individual dhikr screens (tap buttons / + / -) go
   into a "pending" session store first. Pressing Push on the Dhikr Tool
   screen moves them into the saved per-day store under Today and resets
   the pending counts to zero. */
function getPendingStore() {
  if (!state.user) return {};
  try { return JSON.parse(localStorage.getItem(LS_KEYS.dhikrPending(state.user.username)) || "{}"); }
  catch (e) { return {}; }
}
function setPendingStore(store) {
  localStorage.setItem(LS_KEYS.dhikrPending(state.user.username), JSON.stringify(store));
}
function addPendingCount(dhikrId, amount) {
  const store = getPendingStore();
  store[dhikrId] = Math.max(0, Math.min(99999, (store[dhikrId] || 0) + amount));
  if (store[dhikrId] === 0) delete store[dhikrId];
  setPendingStore(store);
  return store[dhikrId] || 0;
}
function addDhikrCount(dhikrId, amount, day = todayStr()) {
  const store = getDhikrStore();
  store[day] = store[day] || {};
  store[day][dhikrId] = Math.min(99999, (store[day][dhikrId] || 0) + amount);
  setDhikrStore(store);
  Api.logDhikr(state.user.username, dhikrId, store[day][dhikrId], day);
  return store[day][dhikrId];
}
/* Push: fold every pending count into Today's saved record, then clear.
   Snapshot-and-clear FIRST, and iterate the pending store's unique ids:
   each dhikr is added exactly once per Push event (even when the same
   dhikr is listed in several segments), and a repeat/double invocation
   of the same Push event sees an empty store and adds nothing. */
function pushPendingToToday() {
  const pending = getPendingStore();
  setPendingStore({});
  const day = todayStr();
  Object.keys(pending).forEach(id => {
    if (pending[id] > 0) addDhikrCount(id, pending[id], day);
  });
}
/* Count shown beside a dhikr on the main screen, per the active view:
   current (pending), a single day (Today / picked date), a month, a year. */
function getDhikrCountForView(dhikrId, view) {
  if (view.mode === "current") return getPendingStore()[dhikrId] || 0;
  const store = getDhikrStore();
  if (view.mode === "today") return (store[todayStr()] || {})[dhikrId] || 0;
  if (view.mode === "date") return (store[view.date] || {})[dhikrId] || 0;
  if (view.mode === "month" || view.mode === "year") {
    const prefix = view.mode === "year"
      ? String(view.year)
      : `${view.year}-${String(view.month + 1).padStart(2, "0")}`;
    return Object.keys(store)
      .filter(d => d.startsWith(prefix))
      .reduce((sum, d) => sum + (store[d][dhikrId] || 0), 0);
  }
  return 0;
}
function getRecentDays(dhikrId, n = 3) {
  const store = getDhikrStore();
  return Object.keys(store)
    .filter(d => store[d][dhikrId] !== undefined)
    .sort((a, b) => (a < b ? 1 : -1))
    .slice(0, n)
    .map(d => ({ date: d, count: store[d][dhikrId] }));
}
function getCustomDhikrIds() {
  if (!state.user) return [];
  return JSON.parse(localStorage.getItem(LS_KEYS.customDhikr(state.user.username)) || "[]");
}
function addCustomDhikr(id) {
  const list = getCustomDhikrIds();
  if (!list.includes(id)) { list.push(id); localStorage.setItem(LS_KEYS.customDhikr(state.user.username), JSON.stringify(list)); }
}
function escapeHtml(s) {
  return String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
}
/* Custom (Du'a-derived / manually entered) dhikr definitions are persisted
   per user, otherwise only their ids would survive a reload and the
   Dhikr Tool list would break. */
function getCustomDhikrDefs() {
  if (!state.user) return {};
  try { return JSON.parse(localStorage.getItem(LS_KEYS.customDhikrDefs(state.user.username)) || "{}"); }
  catch (e) { return {}; }
}
function saveCustomDhikrDef(id, entry) {
  if (!state.user) return;
  const defs = getCustomDhikrDefs();
  defs[id] = entry;
  localStorage.setItem(LS_KEYS.customDhikrDefs(state.user.username), JSON.stringify(defs));
  DHIKR_LIBRARY[id] = entry;
}
function loadCustomDhikrDefs() {
  const defs = getCustomDhikrDefs();
  Object.keys(defs).forEach(id => { if (defs[id] && defs[id].en && defs[id].bn) DHIKR_LIBRARY[id] = defs[id]; });
}

function getDhikrOrder() {
  if (!state.user) return null;
  return JSON.parse(localStorage.getItem(LS_KEYS.dhikrOrder(state.user.username)) || "null");
}
function setDhikrOrder(order) {
  if (!state.user) return;
  localStorage.setItem(LS_KEYS.dhikrOrder(state.user.username), JSON.stringify(order));
}
function getEffectiveDhikrIds() {
  loadCustomDhikrDefs();
  const seen = new Set();
  const ids = [];
  [...DHIKR_DEFAULT_IDS, ...getCustomDhikrIds()].forEach(id => {
    if (!seen.has(id)) { seen.add(id); ids.push(id); }
  });
  // Never render an id with no library entry (e.g. a stale custom id).
  return ids.filter(id => DHIKR_LIBRARY[id] && DHIKR_LIBRARY[id][state.lang]);
}
/* Segment layout version: v2 introduced the revised Morning/Evening
   placements. Saved v1 orders are merged into the new defaults once
   (see getDhikrSegments) and then re-saved as v2. */
const DHIKR_LAYOUT_VERSION = 2;
function getSavedDhikrSegments() {
  if (!state.user) return null;
  try {
    const saved = JSON.parse(localStorage.getItem(LS_KEYS.dhikrSegments(state.user.username)) || "null");
    return (saved && typeof saved === "object") ? saved : null;
  } catch (e) { return null; }
}
function setSavedDhikrSegments(segments) {
  if (!state.user) return;
  localStorage.setItem(LS_KEYS.dhikrSegments(state.user.username),
    JSON.stringify({ v: DHIKR_LAYOUT_VERSION, segments }));
}
/* Resolve the segments actually shown: the user's saved per-segment
   order if they have dragged rows before, otherwise the default
   segments — with any pre-segment flat saved order honoured as a
   stable sort within each segment. Dhikrs appearing in no segment
   yet (new defaults, newly added customs) join their default segment
   (customs join "Other Azkars"). A dhikr listed in two default
   segments (Tahlil, Astaghfirullah) is shown in both. */
function getDhikrSegments() {
  loadCustomDhikrDefs();
  const valid = id => DHIKR_LIBRARY[id] && DHIKR_LIBRARY[id][state.lang];
  const savedRaw = getSavedDhikrSegments();
  // v2 storage wraps the map as { v, segments }; v1 was the bare map.
  const savedVersion = savedRaw && savedRaw.segments ? (savedRaw.v || 1) : 0;
  const saved = savedRaw ? (savedRaw.segments || savedRaw) : null;
  const oldOrder = getDhikrOrder() || [];
  const oldIndex = {};
  oldOrder.forEach((id, i) => { if (!(id in oldIndex)) oldIndex[id] = i; });

  let migrated = false;
  const segments = DHIKR_SEGMENTS.map(def => {
    let ids;
    const savedIds = saved && Array.isArray(saved[def.id]) ? saved[def.id].filter(valid) : null;
    if (saved && savedVersion >= DHIKR_LAYOUT_VERSION) {
      ids = savedIds || [];
    } else if (saved) {
      // One-time merge into the revised layout: keep the saved order,
      // inserting any default dhikr missing from this segment at its
      // default-relative position (new segments start from defaults).
      ids = [...new Set(savedIds || [])];
      def.ids.filter(valid).forEach((id, idx) => {
        if (ids.includes(id)) return;
        let insertAt = ids.length;
        for (let j = idx + 1; j < def.ids.length; j++) {
          const at = ids.indexOf(def.ids[j]);
          if (at !== -1) { insertAt = at; break; }
        }
        ids.splice(insertAt, 0, id);
      });
      migrated = true;
    } else {
      ids = [...def.ids].filter(valid);
      if (oldOrder.length) {
        ids.sort((a, b) => {
          const ia = a in oldIndex ? oldIndex[a] : Infinity;
          const ib = b in oldIndex ? oldIndex[b] : Infinity;
          return ia - ib;
        });
      }
    }
    return { id: def.id, en: def.en, bn: def.bn, labels: def.labels || null, ids: [...new Set(ids)] };
  });
  if (migrated) {
    const merged = {};
    segments.forEach(s => { merged[s.id] = s.ids; });
    setSavedDhikrSegments(merged);
  }

  // Append anything not placed yet to its default segment (or Other).
  const placed = new Set(segments.flatMap(s => s.ids));
  getEffectiveDhikrIds().forEach(id => {
    if (placed.has(id)) return;
    const home = DHIKR_SEGMENTS.find(d => d.ids.includes(id)) || DHIKR_SEGMENTS[DHIKR_SEGMENTS.length - 1];
    segments.find(s => s.id === home.id).ids.push(id);
    placed.add(id);
  });
  return segments;
}

/* ---------------------------- Drag & Drop for Dhikr List ----------------------------
   Pointer-based (mouse + touch) drag started from the row's handle only,
   so tapping a row still opens it and HTML5 drag (unreliable on mobile)
   is not used. Rows reorder live while dragging; the order is saved
   per user on release. */
let pointerDrag = null;
function startDhikrPointerDrag(e, handle) {
  const wrapper = handle.closest('.dhikr-list-row-wrapper');
  const list = document.getElementById('dhikrMainList');
  if (!wrapper || !list) return;
  e.preventDefault();
  pointerDrag = { el: wrapper, list, startY: e.clientY, moved: false };
  window.addEventListener('pointermove', onDhikrPointerMove, { passive: false });
  window.addEventListener('pointerup', onDhikrPointerUp);
  window.addEventListener('pointercancel', onDhikrPointerUp);
}
function onDhikrPointerMove(e) {
  if (!pointerDrag) return;
  if (!pointerDrag.moved && Math.abs(e.clientY - pointerDrag.startY) < 4) return;
  e.preventDefault();
  pointerDrag.moved = true;
  const el = pointerDrag.el;
  el.classList.add('dragging');
  const siblings = Array.from(pointerDrag.list.querySelectorAll('.dhikr-list-row-wrapper')).filter(w => w !== el);
  for (const sib of siblings) {
    const rect = sib.getBoundingClientRect();
    const midY = rect.top + rect.height / 2;
    // Insert into the sibling's own segment list, so a row can be
    // dragged across segment boundaries as well as within a segment.
    if (e.clientY < midY) { sib.parentNode.insertBefore(el, sib); break; }
    if (e.clientY <= rect.bottom) { sib.parentNode.insertBefore(el, sib.nextSibling); break; }
    // pointer is below this row: keep scanning; if below all, move to end of the last segment
    if (sib === siblings[siblings.length - 1]) sib.parentNode.appendChild(el);
  }
}
function onDhikrPointerUp() {
  if (!pointerDrag) return;
  pointerDrag.el.classList.remove('dragging');
  const wasMoved = pointerDrag.moved;
  pointerDrag = null;
  window.removeEventListener('pointermove', onDhikrPointerMove);
  window.removeEventListener('pointerup', onDhikrPointerUp);
  window.removeEventListener('pointercancel', onDhikrPointerUp);
  if (wasMoved) saveDhikrOrderFromDOM();
}
function saveDhikrOrderFromDOM() {
  const lists = document.querySelectorAll('.dhikr-segment-list');
  if (!lists.length) return;
  const segments = {};
  lists.forEach(list => {
    segments[list.dataset.segment] = Array.from(list.querySelectorAll('.dhikr-list-row-wrapper')).map(w => w.dataset.dhikrId);
  });
  setSavedDhikrSegments(segments);
}

/* ---------------------------- icons ---------------------------- */
const ICONS = {
  burger: `<svg viewBox="0 0 24 24" width="24" height="24"><path d="M3 6h18M3 12h18M3 18h18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`,
  back: `<svg viewBox="0 0 24 24" width="22" height="22"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  quran: `<svg viewBox="0 0 24 24" width="22" height="22"><path d="M4 4.5c3 0 4.5 1 8 1s5-1 8-1v15c-3 0-4.5 1-8 1s-5-1-8-1V4.5Z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M12 5.5v14" stroke="currentColor" stroke-width="1.6"/></svg>`,
  dhikr: `<svg viewBox="0 0 24 24" width="22" height="22"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="1.6"/><circle cx="12" cy="5" r="1.6" fill="currentColor"/><circle cx="17.5" cy="8.5" r="1.6" fill="currentColor"/><circle cx="17.5" cy="15.5" r="1.6" fill="currentColor"/><circle cx="12" cy="19" r="1.6" fill="currentColor"/><circle cx="6.5" cy="15.5" r="1.6" fill="currentColor"/><circle cx="6.5" cy="8.5" r="1.6" fill="currentColor"/></svg>`,
  dua: `<svg viewBox="0 0 24 24" width="22" height="22"><path d="M6 20c-.5-3 .5-6 2-8" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><path d="M8 12c0-2 .3-4 1.2-5.5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><path d="M18 20c.5-3-.5-6-2-8" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><path d="M16 12c0-2-.3-4-1.2-5.5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><path d="M9.2 6.5c.4-1 1-1.6 1.6-1.9M14.8 6.5c-.4-1-1-1.6-1.6-1.9" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>`,
  home: `<svg viewBox="0 0 24 24" width="22" height="22"><path d="M4 11.5 12 4l8 7.5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M6 10v9a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1v-9" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M10 20v-5h4v5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>`,
  dashboard: `<svg viewBox="0 0 24 24" width="22" height="22"><rect x="3.5" y="3.5" width="7" height="7" rx="1.4" fill="none" stroke="currentColor" stroke-width="1.6"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.4" fill="none" stroke="currentColor" stroke-width="1.6"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.4" fill="none" stroke="currentColor" stroke-width="1.6"/><rect x="13.5" y="13.5" width="7" height="7" rx="1.4" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>`,
  account: `<svg viewBox="0 0 24 24" width="22" height="22"><circle cx="12" cy="8" r="3.4" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M4.5 20c1.6-3.6 4.6-5.5 7.5-5.5s5.9 1.9 7.5 5.5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>`,
  signout: `<svg viewBox="0 0 24 24" width="22" height="22"><path d="M9 4H6a1 1 0 0 0-1 1v14a1 1 0 0 0 1 1h3" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M15 16l4-4-4-4M9 12h10" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  sun: `<svg viewBox="0 0 24 24" width="22" height="22"><path d="M12 3v2M12 19v2M4.2 4.2l1.4 1.4M18.4 18.4l1.4 1.4M3 12h2M19 12h2M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>`,
  moon: `<svg viewBox="0 0 24 24" width="22" height="22"><path d="M12 3a9 9 0 1 0 0 18c-3-1.8-5-5.2-5-9s2-7.2 5-9Z" fill="currentColor"/></svg>`,
  lang: `<svg viewBox="0 0 24 24" width="22" height="22"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M3 12h18M12 3c2.5 2.7 2.5 15.3 0 18M12 3c-2.5 2.7-2.5 15.3 0 18" fill="none" stroke="currentColor" stroke-width="1.4"/></svg>`,
  calendar: `<svg viewBox="0 0 24 24" width="20" height="20"><rect x="3.5" y="5" width="17" height="15" rx="2" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M3.5 9.5h17M8 3v4M16 3v4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>`,
  drag: `<svg viewBox="0 0 24 24" width="20" height="20"><path d="M8 6h8M8 12h8M8 18h8" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`
};

/* ---------------------------- header ---------------------------- */
function renderHeader() {
  const loggedIn = !!state.user;
  const showBack = loggedIn && state.navStack.length > 0;
  return `
    <header class="app-header">
      ${showBack
        ? `<button class="icon-btn header-back" onclick="goBack()" aria-label="Back">${ICONS.back}</button>`
        : `<span class="header-spacer"></span>`}
      <span class="app-title">${UI_STRINGS[state.lang].appTitle}</span>
      ${loggedIn
        ? `<button class="icon-btn header-burger" onclick="toggleMenu(event)">${ICONS.burger}</button>`
        : `<button class="lang-switch" onclick="toggleLang()">En / Bn</button>`}
    </header>
    ${loggedIn ? renderMenu() : ""}
  `;
}

function renderMenu() {
  if (!state.menuOpen) return "";
  const themeIcon = state.theme === "dark" ? ICONS.sun : ICONS.moon;
  const themeLabel = state.theme === "dark" ? "Light" : "Dark";
  return `
    <div class="menu-ribbon">
      <button class="menu-icon" onclick="toggleLang()" title="${t('language')}">${ICONS.lang}<span>${state.lang === "en" ? "Bn" : "En"}</span></button>
      <button class="menu-icon" onclick="toggleTheme()" title="${t('theme')}">${themeIcon}<span>${themeLabel}</span></button>
      <button class="menu-icon" onclick="setScreen('account')" title="${t('account')}">${ICONS.account}<span>${t('account')}</span></button>
      <button class="menu-icon" onclick="handleSignOut()" title="${t('logout')}">${ICONS.signout}<span>${t('logout')}</span></button>
      <button class="menu-icon" onclick="setScreen('dashboard')" title="${t('dashboard')}">${ICONS.dashboard}<span>${t('dashboard')}</span></button>
      <button class="menu-icon" onclick="goHome()" title="${t('home')}">${ICONS.home}<span>${t('home')}</span></button>
      <div class="menu-divider"></div>
      <button class="menu-icon" onclick="setScreen('recitation')" title="${t('recitation')}">${ICONS.quran}<span>${t('recitation')}</span></button>
      <button class="menu-icon" onclick="setScreen('dhikrMain')" title="${t('dhikr')}">${ICONS.dhikr}<span>${t('dhikr')}</span></button>
      <button class="menu-icon" onclick="setScreen('dua')" title="${t('dua')}">${ICONS.dua}<span>${t('dua')}</span></button>
    </div>
  `;
}

function toggleMenu(e) { if (e) e.stopPropagation(); state.menuOpen = !state.menuOpen; render(); }
function toggleLang() {
  state.lang = state.lang === "en" ? "bn" : "en";
  localStorage.setItem(LS_KEYS.lang, state.lang);
  document.body.classList.toggle("lang-bn", state.lang === "bn");
  render();
}
function toggleTheme() {
  state.theme = state.theme === "dark" ? "light" : "dark";
  localStorage.setItem(LS_KEYS.theme, state.theme);
  document.body.classList.toggle("theme-light", state.theme === "light");
  render();
}
function handleSignOut() {
  state.user = null;
  localStorage.removeItem(LS_KEYS.user);
  state.navStack = [];
  state.screen = "signup";
  state.menuOpen = false;
  render();
}

// Close the menu on any tap outside it (capture phase, so it fires
// before the click's own DOM-replacing handler runs — see README).
document.addEventListener("click", (e) => {
  if (!state.menuOpen) return;
  const ribbon = document.querySelector(".menu-ribbon");
  const burger = document.querySelector(".header-burger");
  if (ribbon && ribbon.contains(e.target)) return;
  if (burger && burger.contains(e.target)) return;
  state.menuOpen = false;
  render();
}, true);

/* ---------------------------- SIGN UP ---------------------------- */
function screenSignup() {
  return `
    <div class="screen card-screen">
      <h1 class="screen-title">${t('signupTitle')}</h1>
      <form id="signupForm" class="form" onsubmit="return handleSignup(event)">
        <label>${t('username')}<input required name="username" type="text" autocomplete="off"></label>
        <label>${t('name')}<input required name="name" type="text"></label>
        <label>${t('email')}<input required name="email" type="email"></label>
        <label class="gender-label">${t('gender')}
          <div class="switcher" id="genderSwitch">
            <button type="button" class="switch-opt active" data-value="male" onclick="pickGender(this)">${t('male')}</button>
            <button type="button" class="switch-opt" data-value="female" onclick="pickGender(this)">${t('female')}</button>
          </div>
        </label>
        <label>${t('country')}
          <select required name="country">${COUNTRY_OPTIONS}</select>
        </label>
        <label>${t('pin')}<input required name="pin" type="password" inputmode="numeric" pattern="\\d{4}" maxlength="4"></label>
        <button type="submit" class="btn-primary">${t('signup')}</button>
      </form>
      <div class="auth-link-row">
        <button class="auth-link" onclick="goToSignIn()">${t('haveAccount')}</button>
      </div>
    </div>`;
}
const COUNTRY_LIST = ["Bangladesh","India","Pakistan","Saudi Arabia","United Arab Emirates","United Kingdom","United States","Malaysia","Indonesia","Canada","Australia","Other"];
const COUNTRY_OPTIONS = COUNTRY_LIST.map(c => `<option value="${c}">${c}</option>`).join("");

function pickGender(btn) {
  btn.parentElement.querySelectorAll(".switch-opt").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
}

async function handleSignup(e) {
  e.preventDefault();
  const f = e.target;
  const gender = f.querySelector("#genderSwitch .switch-opt.active").dataset.value;
  const profile = {
    username: f.username.value.trim(),
    name: f.name.value.trim(),
    email: f.email.value.trim(),
    gender, country: f.country.value,
    pin: f.pin.value,
    recoveryPin: String(Math.floor(100000 + Math.random() * 900000))
  };
  const signupResult = await Api.signup(profile);
  if (!signupResult.ok && !signupResult.offline) {
    console.warn("Backend signup failed — this account will only work on this device until it's fixed:", signupResult.error);
  }
  state.user = profile;
  saveUser();
  state.navStack = [];
  setScreen("recoveryPin");
  return false;
}

function screenRecoveryPin() {
  return `
    <div class="screen card-screen">
      <h1 class="screen-title">${t('recoveryPinTitle')}</h1>
      <div class="pin-display">${state.user.recoveryPin}</div>
      <p class="muted">${t('recoveryPinBody')}</p>
      <button class="btn-primary" onclick="goHome()">${t('continue')}</button>
    </div>`;
}

/* ---------------------------- SIGN IN (recover on a new device) ---------------------------- */
function goToSignIn() { state.screen = "signIn"; render(); }

function screenSignIn() {
  return `
    <div class="screen card-screen">
      <h1 class="screen-title">${t('haveAccount')}</h1>
      <form class="form" onsubmit="return handleSignIn(event)">
        <label>${t('usernamePrompt')}<input required name="username" type="text" autocomplete="off"></label>
        <label>${t('pinPromptTitle')}<input required name="rpin" type="password" inputmode="numeric" pattern="\\d{6}" maxlength="6" class="pin-input"></label>
        <button type="submit" class="btn-primary">${t('signIn')}</button>
      </form>
      <div class="auth-link-row">
        <button class="auth-link" onclick="state.screen='signup'; render();">${t('signup')}</button>
      </div>
    </div>`;
}
async function handleSignIn(e) {
  e.preventDefault();
  const username = e.target.username.value.trim();
  const rpin = e.target.rpin.value;
  const verify = await Api.verifyRecoveryPin(username, rpin);
  if (verify.offline) {
    alert(state.lang === "bn"
      ? "সাইন ইন করতে ইন্টারনেট সংযোগ প্রয়োজন।"
      : "Signing in on a new device needs an internet connection.");
    return false;
  }
  if (!verify.ok) {
    alert(state.lang === "bn" ? "ইউজারনেম বা পিন সঠিক নয়।" : "Incorrect username or Recovery PIN.");
    return false;
  }
  const acc = await Api.getAccount(username);
  state.user = acc.ok
    ? { username, name: acc.profile.Name, email: acc.profile.Email, phone: acc.profile.Phone, gender: acc.profile.Gender, country: acc.profile.Country, recoveryPin: rpin }
    : { username, recoveryPin: rpin };
  saveUser();
  state.navStack = [];
  goHome();
  return false;
}

/* Kept for any external link/deep-link into the 6-digit recovery flow. */
function screenPinPrompt() {
  return `
    <div class="screen card-screen">
      <h1 class="screen-title">${t('pinPromptTitle')}</h1>
      <p class="muted">${t('pinPromptBody')}</p>
      <form class="form" onsubmit="return handlePinUnlock(event)">
        <input required name="rpin" type="password" inputmode="numeric" pattern="\\d{6}" maxlength="6" class="pin-input">
        <button type="submit" class="btn-primary">${t('unlock')}</button>
      </form>
    </div>`;
}
async function handlePinUnlock(e) {
  e.preventDefault();
  const rpin = e.target.rpin.value;
  const res = await Api.verifyRecoveryPin(state.user?.username, rpin);
  if (res.offline || (res.ok !== false)) { goHome(); }
  else { alert(state.lang === "bn" ? "ভুল পিন" : "Incorrect PIN"); }
  return false;
}

/* ---------------------------- HOME ---------------------------- */
function screenHome() {
  const dateStr = formatHijriDate(new Date(), state.lang);
  const msg = pickHomeMessage(new Date())[state.lang];
  return `
    <div class="screen">
      <p class="p1">${state.lang === "bn" ? "আজ" : "Today is"} <strong>${dateStr}</strong>.</p>
      <div class="msg-card">
        ${msg.title ? `<h3>${msg.title}</h3>` : ""}
        <p>${msg.body}</p>
      </div>
      <div class="home-links">
        <button class="link-card" onclick="setScreen('recitation')">${ICONS.quran}<span>${t('recitation')}</span></button>
        <button class="link-card" onclick="setScreen('dhikrMain')">${ICONS.dhikr}<span>${t('dhikr')}</span></button>
        <button class="link-card" onclick="setScreen('dua')">${ICONS.dua}<span>${t('dua')}</span></button>
      </div>
    </div>`;
}

/* ---------------------- DAILY RECITATION SCHEDULE (menu label: Qur'an Plan) ---------------------- */
function screenRecitation() {
  const L = state.lang;
  const rows = RECITATION_SCHEDULE_GROUPS.map(g => {
    if (g.items) {
      return g.items.map(id => {
        const it = RECITATION_ITEMS[id][L];
        return `<li><button class="link-line" onclick="setScreen('recitationDetail','${id}')">${it.verse}</button></li>`;
      }).join("");
    }
    const it = RECITATION_ITEMS[g.timeKey][L];
    return `<li><button class="link-line" onclick="setScreen('recitationDetail','${g.timeKey}')">${it.verse}</button></li>`;
  });
  const headings = {
    afterFard: RECITATION_ITEMS.afterFard[L].heading,
    morningEvening: RECITATION_ITEMS.morningEvening[L].heading,
    beforeSleep: RECITATION_ITEMS.ayatKursiSleep[L].heading,
    everyNight: RECITATION_ITEMS.everyNight[L].heading,
    everyFriday: RECITATION_ITEMS.everyFriday[L].heading,
    fridayFajr: RECITATION_ITEMS.fridayFajr[L].heading
  };
  return `
    <div class="screen">
      <h1 class="screen-title">${t('scheduleTitle')}</h1>
      <div class="sched-group"><h4>${headings.afterFard}</h4><ul>${rows[0]}</ul></div>
      <div class="sched-group"><h4>${headings.morningEvening}</h4><ul>${rows[1]}</ul></div>
      <div class="sched-group"><h4>${headings.beforeSleep}</h4><ul>${rows[2]}</ul></div>
      <div class="sched-group"><h4>${headings.everyNight}</h4><ul>${rows[3]}</ul></div>
      <div class="sched-group"><h4>${headings.everyFriday}</h4><ul>${rows[4]}</ul></div>
      <div class="sched-group"><h4>${headings.fridayFajr}</h4><ul>${rows[5]}</ul></div>
    </div>`;
}

// Maps a recitation item id to its full embedded verse text (Ayatul Kursi
// is reused for both the after-Fard and before-sleep occurrences).
const RECITATION_EMBED_MAP = { afterFard: "ayatulKursi", ayatKursiSleep: "ayatulKursi", lastTwoBaqarah: "lastTwoBaqarah" };

function screenRecitationDetail(id) {
  const it = RECITATION_ITEMS[id][state.lang];
  const embedKey = RECITATION_EMBED_MAP[id];
  const embed = embedKey ? EMBEDDED_VERSES[embedKey] : null;
  const embedTitle = embedKey === "lastTwoBaqarah" ? t('lastTwoVersesTitle') : (embedKey ? t('ayatulKursiTitle') : "");
  const links = SURAH_LINKS[id];
  return `
    <div class="screen card-screen">
      <button class="back-btn" onclick="goBack()">←</button>
      <h1 class="screen-title">${it.verse}</h1>
      <p class="eyebrow">${it.heading}</p>
      <div class="hadith-card">
        ${renderDhikrReferences(it)}
      </div>
      ${embed ? `
        <p class="verse-title">${embedTitle}</p>
        <div class="verse-embed">
          <p class="arabic">${embed.arabic}</p>
          <p>${state.lang === "bn" ? embed.bn : embed.en}</p>
        </div>` : ""}
      ${links ? `
        <div class="surah-links">
          ${links.map(l => `<a class="capsule outline" href="${l.url}" target="_blank" rel="noopener noreferrer">${t('readSurah')}, ${l.label}</a>`).join("")}
        </div>` : ""}
    </div>`;
}

/* ---------------------------- DHIKR TOOL ---------------------------- */
/* What the counts beside each dhikr mean on the main screen.
   mode "current" = pending counts not yet pushed; "today" = today's
   saved counts; "date" = the calendar-picked day; "month"/"year" =
   that period's saved totals. panel = which toolbar dropdown is open. */
const MONTHS_SHORT = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const MONTHS_FULL_EN = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const MONTHS_FULL_BN = ["জানুয়ারি", "ফেব্রুয়ারি", "মার্চ", "এপ্রিল", "মে", "জুন", "জুলাই", "আগস্ট", "সেপ্টেম্বর", "অক্টোবর", "নভেম্বর", "ডিসেম্বর"];
let dhikrMainView = {
  mode: "current",
  date: todayStr(),
  year: new Date().getFullYear(),
  month: new Date().getMonth(),
  panel: null,
  calYear: new Date().getFullYear(),
  calMonth: new Date().getMonth()
};
let dhikrPushLatchUntil = 0;
function handleDhikrPush() {
  // Swallow duplicate firings of the same Push tap (double-tap / double
  // event) so one event can never add a dhikr's count twice.
  const now = Date.now();
  if (now < dhikrPushLatchUntil) return;
  dhikrPushLatchUntil = now + 1000;
  pushPendingToToday();
  dhikrMainView.mode = "current";
  dhikrMainView.panel = null;
  render();
}
function showDhikrToday() {
  // Tapping Today while already viewing Today returns to the current
  // (pending) counts; from any other view it shows today's saved counts.
  dhikrMainView.mode = dhikrMainView.mode === "today" ? "current" : "today";
  dhikrMainView.date = todayStr();
  dhikrMainView.panel = null;
  render();
}
function toggleDhikrPanel(panel) {
  dhikrMainView.panel = dhikrMainView.panel === panel ? null : panel;
  if (dhikrMainView.panel === "calendar") {
    const base = dhikrMainView.mode === "date"
      ? new Date(dhikrMainView.date + "T00:00:00")
      : new Date();
    dhikrMainView.calYear = base.getFullYear();
    dhikrMainView.calMonth = base.getMonth();
  }
  render();
}
function changeDhikrCalMonth(delta) {
  const d = new Date(dhikrMainView.calYear, dhikrMainView.calMonth + delta, 1);
  dhikrMainView.calYear = d.getFullYear();
  dhikrMainView.calMonth = d.getMonth();
  render();
}
function pickDhikrDate(dateStr) {
  dhikrMainView.mode = "date";
  dhikrMainView.date = dateStr;
  dhikrMainView.panel = null;
  render();
}
function pickDhikrMonth(month) {
  dhikrMainView.mode = "month";
  dhikrMainView.month = month;
  dhikrMainView.panel = null;
  render();
}
function pickDhikrYear(year) {
  dhikrMainView.mode = "year";
  dhikrMainView.year = year;
  dhikrMainView.panel = null;
  render();
}
function dhikrViewLabel() {
  const v = dhikrMainView;
  if (v.mode === "current") return state.lang === "bn" ? t('currentCounts') : t('currentCounts');
  if (v.mode === "today") return state.lang === "bn" ? `আজকের গণনা — ${formatDisplayDate(todayStr(), state.lang)}` : `Today's counts — ${formatDisplayDate(todayStr(), state.lang)}`;
  if (v.mode === "date") return `${formatDisplayDate(v.date, state.lang)} ${t('thisMonthCounts')}`;
  if (v.mode === "month") {
    const name = (state.lang === "bn" ? MONTHS_FULL_BN : MONTHS_FULL_EN)[v.month];
    return state.lang === "bn" ? `${name} ${v.year} ${t('thisMonthCounts')}` : `${name} ${v.year} — ${t('thisMonthCounts')}`;
  }
  return state.lang === "bn" ? `${v.year} সালের গণনা` : `Counts for ${v.year}`;
}
function renderDhikrViewPanel() {
  const v = dhikrMainView;
  if (!v.panel) return "";
  if (v.panel === "month") {
    return `<div class="dhikr-view-panel"><div class="dhikr-pick-grid month-grid">${
      MONTHS_SHORT.map((m, i) => `<button class="dhikr-pick-btn${v.mode === "month" && v.month === i ? " active" : ""}" onclick="pickDhikrMonth(${i})">${m}</button>`).join("")
    }</div></div>`;
  }
  if (v.panel === "year") {
    const thisYear = new Date().getFullYear();
    const years = Array.from({ length: 11 }, (_, i) => thisYear - i);
    return `<div class="dhikr-view-panel"><div class="dhikr-pick-grid year-grid">${
      years.map(y => `<button class="dhikr-pick-btn${v.mode === "year" && v.year === y ? " active" : ""}" onclick="pickDhikrYear(${y})">${state.lang === "bn" ? toBnNumber(y) : y}</button>`).join("")
    }</div></div>`;
  }
  if (v.panel === "calendar") {
    const first = new Date(v.calYear, v.calMonth, 1);
    const daysInMonth = new Date(v.calYear, v.calMonth + 1, 0).getDate();
    const blanks = first.getDay();
    const label = `${(state.lang === "bn" ? MONTHS_FULL_BN : MONTHS_FULL_EN)[v.calMonth]} ${v.calYear}`;
    const cells = [];
    for (let i = 0; i < blanks; i++) cells.push(`<span></span>`);
    for (let day = 1; day <= daysInMonth; day++) {
      const ds = `${v.calYear}-${String(v.calMonth + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
      const cls = ["cal-day", ds === todayStr() ? "today" : "", v.mode === "date" && v.date === ds ? "active" : ""].filter(Boolean).join(" ");
      cells.push(`<button class="${cls}" onclick="pickDhikrDate('${ds}')">${state.lang === "bn" ? toBnNumber(day) : day}</button>`);
    }
    const weekdays = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map(w => `<span>${w}</span>`).join("");
    return `<div class="dhikr-view-panel cal-panel">
      <div class="cal-head">
        <button class="cal-nav" onclick="changeDhikrCalMonth(-1)" aria-label="Previous month">‹</button>
        <span class="cal-title">${label}</span>
        <button class="cal-nav" onclick="changeDhikrCalMonth(1)" aria-label="Next month">›</button>
      </div>
      <div class="cal-grid cal-weekdays">${weekdays}</div>
      <div class="cal-grid">${cells.join("")}</div>
    </div>`;
  }
  return "";
}

function screenDhikrMain() {
  loadCustomDhikrDefs();
  const v = dhikrMainView;
  const active = m => v.mode === m ? " active" : "";
  const segmentsHtml = getDhikrSegments().map(seg => {
    const rows = seg.ids.map(id => {
      const count = getDhikrCountForView(id, v);
      const countDisplay = state.lang === "bn" ? toBnNumber(count) : count;
      const rowName = (seg.labels && seg.labels[state.lang] && seg.labels[state.lang][id])
        || DHIKR_LIBRARY[id][state.lang].name;
      return `
        <div class="dhikr-list-row-wrapper" data-dhikr-id="${id}">
          <button class="dhikr-list-row" onclick="setScreen('dhikrDetail','${id}')">
            <span class="dhikr-row-name">${rowName}</span>
            <span class="dhikr-count-bubble">${countDisplay}</span>
          </button>
          <span class="drag-handle" role="button" aria-label="${state.lang === 'bn' ? 'টেনে সাজান' : 'Drag to reorder'}" title="${state.lang === 'bn' ? 'টেনে সাজান' : 'Drag to reorder'}" onpointerdown="startDhikrPointerDrag(event,this)">${ICONS.drag}</span>
        </div>`;
    }).join("");
    return `
      <div class="dhikr-segment">
        <h4 class="dhikr-segment-title">${state.lang === "bn" ? seg.bn : seg.en}</h4>
        <div class="dhikr-segment-list dhikr-list" data-segment="${seg.id}">${rows}</div>
      </div>`;
  }).join("");
  return `
    <div class="screen">
      <div class="dhikr-toolbar-row">
        <h1 class="screen-title dhikr-screen-title">${t('dhikr')}</h1>
        <div class="dhikr-toolbar">
          <button class="dhikr-tool-btn push-btn" onclick="handleDhikrPush()">${t('push')}</button>
          <button class="dhikr-tool-btn${active("today")}" onclick="showDhikrToday()">${t('todayBtn')}</button>
          <button class="dhikr-tool-btn cal-btn${active("date")}" onclick="toggleDhikrPanel('calendar')" aria-label="${t('pickDate')}" title="${t('pickDate')}">${ICONS.calendar}</button>
          <button class="dhikr-tool-btn${active("month")}" onclick="toggleDhikrPanel('month')">${t('monthBtn')}</button>
          <button class="dhikr-tool-btn${active("year")}" onclick="toggleDhikrPanel('year')">${t('yearBtn')}</button>
        </div>
      </div>
      <p class="dhikr-view-label">${dhikrViewLabel()}</p>
      ${renderDhikrViewPanel()}
      <div id="dhikrMainList">${segmentsHtml}</div>
      <button class="add-btn" onclick="openAddDhikr()">+</button>
      <div id="addDhikrPanel"></div>
    </div>`;
}

function openAddDhikr() {
  loadCustomDhikrDefs();
  pendingAddDhikrIds.clear();
  const existing = new Set([...DHIKR_DEFAULT_IDS, ...getCustomDhikrIds()]);
  const dhikrOptions = Object.keys(DHIKR_LIBRARY).filter(id => !existing.has(id));
  const panel = document.getElementById("addDhikrPanel");

  // Du'a items not already on the Dhikr Tool list (they are added as
  // custom dhikrs with a "custom_dua_<id>" id).
  const duaOptions = DUA_LIST.filter(d => !existing.has(d.id) && !existing.has(`custom_dua_${d.id}`));

  panel.innerHTML = `
    <div class="add-panel">
      <div class="add-section">
        <h4>${state.lang === "bn" ? "যিকির লাইব্রেরি থেকে যুক্ত করুন" : "Add from Dhikr Library"}</h4>
        ${dhikrOptions.length ? dhikrOptions.map(id => `<label class="add-option"><input type="checkbox" value="${id}" onchange="toggleAddDhikr(this)"><span>${DHIKR_LIBRARY[id][state.lang].name}</span></label>`).join("") : `<p class="muted">${state.lang === "bn" ? "লাইব্রেরিতে আর কিছু নেই।" : "Nothing more in library."}</p>`}
      </div>
      <div class="add-section">
        <h4>${state.lang === "bn" ? "দোয়া স্ক্রিন থেকে যুক্ত করুন" : "Add from Du'a Screen"}</h4>
        ${duaOptions.length ? duaOptions.map(d => `<label class="add-option"><input type="checkbox" value="dua:${d.id}" onchange="toggleAddDhikr(this)"><span>${d.emoji} ${d[state.lang].title}</span></label>`).join("") : `<p class="muted">${state.lang === "bn" ? "দোয়া স্ক্রিনে কিছু নেই।" : "Nothing in Du'a screen."}</p>`}
      </div>
      <div class="add-section">
        <h4>${state.lang === "bn" ? "ম্যানুয়ালি যিকির যোগ করুন" : "Add Custom Dhikr Manually"}</h4>
        <div class="form">
          <label>${state.lang === "bn" ? "নাম (ইংরেজি)" : "Name (English)"}<input type="text" id="customDhikrNameEn" placeholder="e.g., Subhanallah"></label>
          <label>${state.lang === "bn" ? "নাম (বাংলা)" : "Name (Bengali)"}<input type="text" id="customDhikrNameBn" placeholder="যেমন: সুবহানাল্লাহ"></label>
          <label>${state.lang === "bn" ? "আরবি" : "Arabic"}<input type="text" id="customDhikrArabic" placeholder="سُبْحَانَ اللّهِ" dir="rtl"></label>
          <label>${state.lang === "bn" ? "হাদিস রেফারেন্স (ইংরেজি)" : "Hadith Reference (English)"}<textarea id="customDhikrHadithEn" rows="2" placeholder="Hadith reference..."></textarea></label>
          <label>${state.lang === "bn" ? "হাদিস রেফারেন্স (বাংলা)" : "Hadith Reference (Bengali)"}<textarea id="customDhikrHadithBn" rows="2" placeholder="হাদিস রেফারেন্স..."></textarea></label>
          <button class="btn-primary" onclick="saveCustomDhikr()">${state.lang === "bn" ? "সংরক্ষণ করুন" : "Save"}</button>
        </div>
      </div>
      <div class="add-actions">
        <button class="btn-primary" onclick="applyAddDhikrSelections(); render();">${state.lang === "bn" ? "নির্বাচিতগুলো যোগ করুন" : "Add Selected"}</button>
        <button class="btn-secondary" onclick="closeAddDhikr()">${state.lang === "bn" ? "বন্ধ করুন" : "Close"}</button>
      </div>
    </div>`;
}

let pendingAddDhikrIds = new Set();
function toggleAddDhikr(checkbox) {
  if (checkbox.checked) pendingAddDhikrIds.add(checkbox.value);
  else pendingAddDhikrIds.delete(checkbox.value);
}
function applyAddDhikrSelections() {
  pendingAddDhikrIds.forEach(val => {
    if (val.startsWith('dua:')) {
      // For Du'a items, we add them as custom dhikrs with a special prefix
      const duaId = val.substring(4);
      const dua = DUA_LIST.find(d => d.id === duaId);
      if (dua) {
        const customId = `custom_dua_${duaId}`;
        if (!getCustomDhikrIds().includes(customId)) {
          // Add to custom dhikr library dynamically
          addCustomDhikrToLibrary(customId, dua);
        }
      }
    } else {
      addCustomDhikr(val);
    }
  });
  pendingAddDhikrIds.clear();
}
function closeAddDhikr() {
  pendingAddDhikrIds.clear();
  document.getElementById("addDhikrPanel").innerHTML = "";
}
function saveCustomDhikr() {
  const nameEnRaw = document.getElementById("customDhikrNameEn").value.trim();
  const nameBnRaw = document.getElementById("customDhikrNameBn").value.trim();
  const arabicRaw = document.getElementById("customDhikrArabic").value.trim();
  const hadithEnRaw = document.getElementById("customDhikrHadithEn").value.trim();
  const hadithBnRaw = document.getElementById("customDhikrHadithBn").value.trim();

  if (!nameEnRaw && !nameBnRaw) {
    alert(state.lang === "bn" ? "অন্তত একটি ভাষায় নাম দিন।" : "Please give the dhikr a name in at least one language.");
    return;
  }
  // Mirror whichever name/hadith was typed into the other language.
  const nameEn = escapeHtml(nameEnRaw || nameBnRaw);
  const nameBn = escapeHtml(nameBnRaw || nameEnRaw);
  const customId = `custom_${Date.now()}`;
  const customDhikr = {
    en: { name: nameEn, arabic: escapeHtml(arabicRaw), hadith: escapeHtml(hadithEnRaw || hadithBnRaw || "Custom dhikr added by user."), ref: state.lang === "bn" ? "ব্যবহারকারীর যোগ করা" : "User added" },
    bn: { name: nameBn, hadith: escapeHtml(hadithBnRaw || hadithEnRaw || "ব্যবহারকারীর যোগ করা যিকির।"), ref: "ব্যবহারকারীর যোগ করা" }
  };
  saveCustomDhikrDef(customId, customDhikr);
  addCustomDhikr(customId);
  pendingAddDhikrIds.clear();
  render();
}
function addCustomDhikrToLibrary(id, dua) {
  const entry = {
    en: { name: dua.emoji + " " + dua.en.title, arabic: dua.arabic, hadith: dua.en_body, ref: dua.ref },
    bn: { name: dua.emoji + " " + dua.bn.title, arabic: dua.arabic, hadith: dua.bn_body, ref: translateRef(dua.ref) }
  };
  saveCustomDhikrDef(id, entry);
  addCustomDhikr(id);
}

/* Hadith blocks for the individual dhikr screen. Library entries carry
   a `references` list (one per distinct reward), each formatted as
     "Narrated by <companion> that the Messenger of Allah ﷺ said: ..."
     "Reference: <source>"
   Custom dhikrs without `references` fall back to the plain hadith/ref. */
function renderDhikrReferences(item) {
  const bn = state.lang === "bn";
  if (Array.isArray(item.references) && item.references.length) {
    return item.references.map(r => {
      // A reference may carry its own `lead` sentence (action narrations
      // such as "Narrated by X that the Messenger of Allah ﷺ used to ...",
      // optionally followed by a quoted saying in `text`); otherwise it
      // is a saying: "Narrated by X that the Messenger of Allah ﷺ said: ..."
      const body = r.lead
        ? (r.text ? `${r.lead} “${r.text}”` : r.lead)
        : (bn
          ? `সাহাবী ${r.narrator} বর্ণনা করেন যে, রাসূলুল্লাহ ﷺ বলেছেন: “${r.text}”`
          : `Narrated by ${r.narrator} that the Messenger of Allah ﷺ said: “${r.text}”`);
      return `
      <div class="hadith-ref-block">
        ${r.arabic ? `<p class="arabic hadith-arabic">${r.arabic}</p>` : ""}
        <p>${body}</p>
        <p class="ref">${bn ? "রেফারেন্স:" : "Reference:"} ${r.ref}</p>
      </div>`;
    }).join("");
  }
  return item.hadith ? `<p>${item.hadith}</p><p class="ref">${item.ref || ""}</p>` : "";
}

function screenDhikrDetail(id) {
  loadCustomDhikrDefs();
  if (!DHIKR_LIBRARY[id]) return screenDhikrMain();
  const item = DHIKR_LIBRARY[id][state.lang] || DHIKR_LIBRARY[id].en;
  const pendingCount = getPendingStore()[id] || 0;
  const recent = getRecentDays(id, 3);
  const recentHtml = recent.length
    ? recent.map(r => `<div class="recent-row">${formatDisplayDate(r.date, state.lang)}: ${state.lang === "bn" ? toBnNumber(r.count) : r.count} ${t('times')}</div>`).join("")
    : `<div class="muted">${t('noRecords')}</div>`;
  return `
    <div class="screen">
      <button class="back-btn" onclick="goBack()">←</button>
      <h1 class="dhikr-title">${item.name}</h1>
      <div class="counter-row">
        <button class="counter-step-btn" onclick="tapDhikr('${id}',-1)" aria-label="${state.lang === 'bn' ? 'একটি কমান' : 'Decrease by one'}">−</button>
        <div class="counter-box" id="counterBox">${state.lang === "bn" ? toBnNumber(pendingCount) : pendingCount.toLocaleString()}</div>
        <button class="counter-step-btn" onclick="tapDhikr('${id}',1)" aria-label="${state.lang === 'bn' ? 'একটি বাড়ান' : 'Increase by one'}">+</button>
      </div>
      <p class="counter-label">${t('dailyDhikrCount')}</p>
      <div class="tap-row">
        <button class="tap-btn" onclick="tapDhikr('${id}',1)">1</button>
        <button class="tap-btn" onclick="tapDhikr('${id}',10)">10</button>
        <button class="tap-btn" onclick="tapDhikr('${id}',33)">33</button>
        <button class="tap-btn" onclick="tapDhikr('${id}',100)">100</button>
      </div>
      <div class="recent-section">
        <h4>${t('recentDhikr')}</h4>
        ${recentHtml}
      </div>
      <div class="ref-section">
        <h4>${t('authenticRef')}</h4>
        ${item.arabic ? `<p class="arabic">${item.arabic}</p>` : ""}
        ${item.translit ? `<p class="translit">${item.translit}</p>` : ""}
        ${renderDhikrReferences(item)}
      </div>
    </div>`;
}
function tapDhikr(id, amount) {
  const newVal = addPendingCount(id, amount);
  const box = document.getElementById("counterBox");
  if (box) box.textContent = state.lang === "bn" ? toBnNumber(newVal) : newVal.toLocaleString();
}

/* ---------------------------- DU'A ---------------------------- */
function screenDua() {
  const cards = DUA_LIST.map(d => `
    <div class="dua-card">
      <h4>${d.emoji} ${d[state.lang].title}</h4>
      <p class="arabic">${d.arabic}</p>
      ${d.translit ? `<p class="translit">${d.translit}</p>` : ""}
      <p>${state.lang === "bn" ? d.bn_body : d.en_body}</p>
      <p class="ref">${state.lang === "bn" ? translateRef(d.ref) : d.ref}</p>
    </div>`).join("");
  return `<div class="screen"><h1 class="screen-title">${t('dua')}</h1>${cards}</div>`;
}

/* ---------------------------- DASHBOARD ---------------------------- */
function screenDashboard() {
  const dateSel = todayStr();
  return `
    <div class="screen">
      <h1 class="screen-title">${t('dashboard')}</h1>
      <p class="dashboard-intro">${t('dashboardIntro')}</p>
      <label class="date-picker">${ICONS.calendar}
        <input type="date" id="recordDate" value="${dateSel}" onchange="renderDhikrRecord(this.value)">
      </label>
      <div id="dhikrRecordList"></div>
    </div>`;
}

/* ---------------------------- ACCOUNT ---------------------------- */
function screenAccount() {
  const u = state.user;
  return `
    <div class="screen">
      <h1 class="screen-title">${t('accountCredentials')}</h1>
      <form class="form" onsubmit="return handleAccountSave(event)">
        <label>${t('name')}<input name="name" value="${u.name || ""}"></label>
        <label>${t('email')}<input name="email" type="email" value="${u.email || ""}"></label>
        <label>${t('phone')}<input name="phone" type="tel" value="${u.phone || ""}"></label>
        <label>${t('pin')}<input name="pin" type="password" inputmode="numeric" pattern="\\d{4}" maxlength="4" value="${u.pin || ""}"></label>
        <button type="submit" class="btn-primary">${t('save')}</button>
      </form>
    </div>`;
}
function renderDhikrRecordOnLoad() { renderDhikrRecord(todayStr()); }
function renderDhikrRecord(dateStr) {
  const store = getDhikrStore();
  const day = store[dateStr] || {};
  const ids = Object.keys(day);
  const wrap = document.getElementById("dhikrRecordList");
  if (!wrap) return;
  if (!ids.length) { wrap.innerHTML = `<p class="muted">${t('noRecords')}</p>`; return; }
  wrap.innerHTML = ids.map(id => {
    const name = DHIKR_LIBRARY[id] ? DHIKR_LIBRARY[id][state.lang].name : id;
    const count = state.lang === "bn" ? toBnNumber(day[id]) : day[id];
    return `<div class="record-row"><span>${name}</span><span>${count} ${t('times')}</span></div>`;
  }).join("");
}
async function handleAccountSave(e) {
  e.preventDefault();
  const f = e.target;
  state.user.name = f.name.value; state.user.email = f.email.value;
  state.user.phone = f.phone.value; state.user.pin = f.pin.value;
  saveUser();
  await Api.updateAccount(state.user.username, state.user);
  return false;
}

/* ---------------------------- ROUTER / RENDER ---------------------------- */
function render() {
  loadCustomDhikrDefs();
  document.body.classList.toggle("theme-light", state.theme === "light");
  document.body.classList.toggle("lang-bn", state.lang === "bn");
  const root = document.getElementById("app");
  let body = "";
  if (!state.user) {
    body = state.screen === "signIn" ? screenSignIn() : screenSignup();
  } else if (state.screen === "recoveryPin") {
    body = screenRecoveryPin();
  } else if (state.screen === "pinPrompt") {
    body = screenPinPrompt();
  } else if (state.screen === "recitation") {
    body = screenRecitation();
  } else if (state.screen === "recitationDetail") {
    body = screenRecitationDetail(state.param);
  } else if (state.screen === "dhikrMain") {
    body = screenDhikrMain();
  } else if (state.screen === "dhikrDetail") {
    body = screenDhikrDetail(state.param);
  } else if (state.screen === "dua") {
    body = screenDua();
  } else if (state.screen === "dashboard") {
    body = screenDashboard();
  } else if (state.screen === "account") {
    body = screenAccount();
  } else {
    body = screenHome();
  }
  root.innerHTML = renderHeader() + body;
  if (state.screen === "dashboard") renderDhikrRecordOnLoad();
}

document.addEventListener("DOMContentLoaded", () => {
  document.body.classList.toggle("theme-light", state.theme === "light");
  document.body.classList.toggle("lang-bn", state.lang === "bn");
  render();
});
