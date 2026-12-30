// Storm Chasers Academy — Main Modular ES6 Application Controller
import {
  CURRICULUM_TOPICS,
  WATCH_WARNING_SCENARIOS,
  DAMAGE_DETECTIVE_CASES,
  CARD_SORT_GAMES
} from './data/curriculum.js';
import { TOURNAMENT_RULES, TOURNAMENT_STATIONS } from './data/stations.js';
import { FUN_FACTS, MYTH_BUSTERS } from './data/funFacts.js';
import {
  renderTopicDiagram,
  renderStationVisual,
  renderBeforeAfterScene,
  LiveWeatherSimulator
} from './diagrams.js';

const STORAGE_KEY = 'stormChasersAcademy_v1';

// ---------- Persistent Progress State ----------
function loadProgress() {
  const defaults = {
    theme: 'dark',
    friendlyFont: false,
    soundEnabled: true,
    masteredTopics: [],
    topicMisses: {},
    tournamentBestScore: 0,
    tournamentBestTieBreakers: 0,
    tournamentsCompleted: 0,
    lightningBestStreak: 0,
    lightningBestScore: 0,
    detectiveSolved: [],
    cardSortsSolved: [],
    mythsSolved: []
  };
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaults;
    return { ...defaults, ...JSON.parse(raw) };
  } catch {
    return defaults;
  }
}

function saveProgress() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.progress));
  } catch {
    // Ignore storage quota errors cleanly
  }
}

// ---------- App Runtime State ----------
const state = {
  progress: loadProgress(),
  currentView: 'home',
  // Storm Lab
  selectedTopicId: 1,
  topicCategory: 'All',
  activeTier: 1,
  quickCheckAnswered: {},
  speechRate: 1.0,
  isSpeaking: false,
  liveSim: null,
  // Station Simulator
  sim: {
    active: false,
    finished: false,
    coachMode: false,
    currentStationIdx: 0,
    stationSecondsLeft: 300,
    totalSecondsLeft: 3000,
    timerHandle: null,
    answers: {},        // qId -> chosenIdx
    revealedHints: {},  // qId -> count (0..3)
    stationLockedDone: {} // stationIdx -> bool
  },
  // Watch vs Warning
  ww: {
    idx: 0,
    step: 1, // 1 = alert type, 2 = safety action, 3 = feedback
    score: 0,
    streak: 0,
    timedMode: false,
    timerSec: 20,
    timerHandle: null,
    lastAlertCorrect: false,
    lastSafetyCorrect: false,
    order: []
  },
  // Damage Detective
  dd: {
    caseIdx: 0,
    viewMode: 'before',
    picks: {} // caseId -> { stormType, impact, recovery, checked }
  },
  // Card Sort
  cs: {
    gameIdx: 0,
    seqOrder: {},    // gameId -> array of item ids
    bucketPicks: {}, // itemId -> 'pack' | 'leave'
    checked: {}      // gameId -> bool
  },
  // Fun Facts & Myths
  ff: {
    subTab: 'myths',
    mythPicks: {} // mbId -> boolean (true = Science, false = Myth)
  },
  // PWA
  deferredInstallPrompt: null,
  waitingWorker: null
};

// ---------- Web Audio Synthesized Chimes (Zero External Audio Files) ----------
let audioCtx = null;
function playTone(type = 'good') {
  if (!state.progress.soundEnabled) return;
  try {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return;
    if (!audioCtx) audioCtx = new AudioContextClass();
    if (audioCtx.state === 'suspended') audioCtx.resume();

    const now = audioCtx.currentTime;
    const notes =
      type === 'fanfare' ? [523.25, 659.25, 783.99, 1046.5] :
      type === 'good'    ? [587.33, 880] :
      type === 'bell'    ? [659.25, 523.25, 659.25] :
                           [280, 220];

    notes.forEach((freq, idx) => {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = type === 'bad' ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(freq, now + idx * 0.09);
      gain.gain.setValueAtTime(0.001, now + idx * 0.09);
      gain.gain.exponentialRampToValueAtTime(0.11, now + idx * 0.09 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.09 + 0.22);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now + idx * 0.09);
      osc.stop(now + idx * 0.09 + 0.24);
    });
  } catch {
    // Audio unavailable
  }
}

// ---------- Custom Floating Toast (Zero Native Alerts) ----------
let toastTimer = null;
function showToast(title, message, icon = '💡', duration = 4200) {
  const el = document.getElementById('customToast');
  document.getElementById('toastIcon').textContent = icon;
  document.getElementById('toastTitle').textContent = title;
  document.getElementById('toastMessage').textContent = message;
  el.classList.add('visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('visible'), duration);
}

// ---------- Custom In-App Modal (Zero Native confirm/alert) ----------
function openModal({ title, bodyHtml, actions }) {
  const backdrop = document.getElementById('customModalBackdrop');
  document.getElementById('modalTitle').textContent = title;
  document.getElementById('modalBody').innerHTML = bodyHtml;
  const actionsWrap = document.getElementById('modalActions');
  actionsWrap.innerHTML = '';

  actions.forEach((act) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `btn ${act.className || 'btn-outline'}`;
    btn.textContent = act.label;
    btn.addEventListener('click', () => {
      closeModal();
      if (act.onClick) act.onClick();
    });
    actionsWrap.appendChild(btn);
  });

  backdrop.classList.remove('hidden');
}

function closeModal() {
  document.getElementById('customModalBackdrop').classList.add('hidden');
}

// ---------- Web Speech API Read-Aloud ----------
function stopSpeech() {
  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
  state.isSpeaking = false;
  const btn = document.getElementById('readAloudBtn');
  if (btn) btn.textContent = '🔊 Read Aloud';
}

function speakText(text) {
  if (!('speechSynthesis' in window)) {
    showToast('Read-Aloud Unavailable', 'Your browser does not support Web Speech Read-Aloud.', '🔇');
    return;
  }
  if (state.isSpeaking) {
    stopSpeech();
    return;
  }
  window.speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(text);
  utter.rate = state.speechRate;
  utter.pitch = 1.0;
  utter.onend = () => {
    state.isSpeaking = false;
    const btn = document.getElementById('readAloudBtn');
    if (btn) btn.textContent = '🔊 Read Aloud';
  };
  utter.onerror = () => {
    state.isSpeaking = false;
  };
  state.isSpeaking = true;
  window.speechSynthesis.speak(utter);
  const btn = document.getElementById('readAloudBtn');
  if (btn) btn.textContent = '⏹️ Stop Reading';
}

// ---------- Mastery Helpers ----------
function markTopicMastered(topicId) {
  if (!state.progress.masteredTopics.includes(topicId)) {
    state.progress.masteredTopics.push(topicId);
    saveProgress();
  }
}

function recordTopicMiss(topicIds = []) {
  topicIds.forEach((id) => {
    state.progress.topicMisses[id] = (state.progress.topicMisses[id] || 0) + 1;
  });
  saveProgress();
}

function formatMMSS(sec) {
  const s = Math.max(0, Math.floor(sec));
  const m = Math.floor(s / 60);
  const rem = s % 60;
  return `${String(m).padStart(2, '0')}:${String(rem).padStart(2, '0')}`;
}

function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

// ---------- Navigation & Tournament Lock Enforcement ----------
function isStrictTournamentLocked() {
  return state.sim.active && !state.sim.finished && !state.sim.coachMode;
}

function syncNavLockUI() {
  const locked = isStrictTournamentLocked();
  document.getElementById('tournamentLockBanner').classList.toggle('hidden', !locked);
  document.querySelectorAll('.nav-tab').forEach((tab) => {
    const v = tab.dataset.view;
    tab.classList.toggle('active', v === state.currentView);
    tab.disabled = locked && v !== 'simulator';
  });
}

function switchView(view) {
  if (isStrictTournamentLocked() && view !== 'simulator') {
    showToast(
      'Tournament No-Notes Lock',
      'Official NCSO Tournament Mode allows writing instruments only. Finish or exit the tournament to unlock study modules!',
      '🔒'
    );
    return;
  }
  stopSpeech();
  clearLightningTimer();
  if (state.liveSim) {
    state.liveSim.stop();
    state.liveSim = null;
  }
  state.currentView = view;
  syncNavLockUI();
  renderCurrentView();
  const main = document.getElementById('appMain');
  if (main) main.scrollTop = 0;
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ---------- Main View Dispatcher ----------
function renderCurrentView() {
  const main = document.getElementById('appMain');
  switch (state.currentView) {
    case 'home': renderHome(main); break;
    case 'storm-lab': renderStormLab(main); break;
    case 'simulator': renderSimulator(main); break;
    case 'watch-warning': renderWatchWarning(main); break;
    case 'damage-detective': renderDamageDetective(main); break;
    case 'card-sort': renderCardSort(main); break;
    case 'fun-facts': renderFunFacts(main); break;
    case 'badges': renderBadges(main); break;
    default: renderHome(main);
  }
}

// =========================================================================
// 1. HOME HQ DASHBOARD
// =========================================================================
function renderHome(main) {
  const masteredCount = state.progress.masteredTopics.length;
  const pct = Math.round((masteredCount / CURRICULUM_TOPICS.length) * 100);
  const weakTopics = getWeakTopics(3);

  main.innerHTML = `
    <section class="hero-card">
      <div>
        <div class="pill-row">
          <span class="badge-pill">🏆 NCSO Division A (Grades 3–5)</span>
          <span class="badge-pill">📘 NC Essential Standards ESS.5.1</span>
          <span class="source-badge">✓ Verified NOAA / NWS / Ready.gov / UCAR</span>
        </div>
        <h2 class="hero-title">Welcome to Storm Chasers Academy!</h2>
        <p class="hero-lead">
          Train like a real North Carolina Science Olympiad team! Explore all <strong>20 official severe weather topics</strong>, run an authentic <strong>50-minute 10-station tournament</strong> with your partner, bust weather myths, and earn Junior Meteorologist badges—even completely offline!
        </p>
        <div style="display:flex; gap:10px; flex-wrap:wrap;">
          <button class="btn btn-primary" data-goto="storm-lab" type="button">🌩️ Start Storm Lab</button>
          <button class="btn btn-gold" data-goto="simulator" type="button">⏱️ Launch 50-Min Stations</button>
          <button class="btn btn-outline" data-goto="watch-warning" type="button">🌮 Play Watch vs. Warning</button>
        </div>
      </div>

      <div class="card-subtle">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
          <strong>🎯 20-Topic Syllabus Mastery</strong>
          <strong style="color:var(--accent-emerald);">${masteredCount} / 20 (${pct}%)</strong>
        </div>
        <div class="progress-track" style="margin-bottom:14px;">
          <div class="progress-fill" style="width:${pct}%;"></div>
        </div>
        <div class="grid-2" style="gap:10px; font-size:0.86rem;">
          <div class="card-subtle" style="padding:10px;">
            <div style="color:var(--text-muted);">Best Tournament</div>
            <strong style="font-size:1.1rem; color:var(--accent-gold);">${state.progress.tournamentBestScore} / 22</strong>
          </div>
          <div class="card-subtle" style="padding:10px;">
            <div style="color:var(--text-muted);">Lightning Best Streak</div>
            <strong style="font-size:1.1rem; color:var(--accent-cyan);">⚡ ${state.progress.lightningBestStreak}</strong>
          </div>
        </div>
        ${weakTopics.length ? `
          <div style="margin-top:12px; font-size:0.85rem;">
            <strong style="color:var(--accent-amber);">🔎 Recommended Next Study Topics:</strong>
            <div style="display:flex; flex-wrap:wrap; gap:6px; margin-top:6px;">
              ${weakTopics.map(t => `<button class="btn btn-sm btn-outline jump-topic-btn" data-topic-id="${t.id}" type="button">#${t.id} ${t.title}</button>`).join('')}
            </div>
          </div>` : ''}
      </div>
    </section>

    <section class="grid-3" style="margin-bottom:20px;">
      ${[
        { view: 'storm-lab', emoji: '🌩️', title: 'Storm Lab + Live Simulator', desc: 'All 20 ESS.5.1 topics with 3-tier scaffolding, SVG diagrams, Read-Aloud voice & interactive storm canvas.' },
        { view: 'simulator', emoji: '⏱️', title: '50-Min NCSO Station Simulator', desc: 'Authentic 10-station rotation (5 min each), Partner A/B prompts, No-Notes Lock, Coach Mode & Star Tie-Breakers.' },
        { view: 'watch-warning', emoji: '🌮', title: 'Watch vs. Warning! Lightning Round', desc: 'Fast-paced NWS Taco Analogy challenge: classify Watch, Warning, or Advisory and pick the lifesaving action!' },
        { view: 'damage-detective', emoji: '🔍', title: 'Storm Damage Detective', desc: 'Compare Before & After landscapes (including NC Outer Banks!), identify the storm, erosion impact & recovery step.' },
        { view: 'card-sort', emoji: '🃏', title: 'Formation & Kit Card Sort', desc: 'Drag-and-drop or tap to sequence thunderstorm stages, hurricane formation, and pack a Ready.gov 3-day kit!' },
        { view: 'fun-facts', emoji: '⚡', title: 'Fun Facts & Myth Busters', desc: '50,000°F lightning, Ground Blizzards, and interactive Real Science vs. Weather Myth challenges with source proof.' }
      ].map(m => `
        <button class="card module-tile" data-goto="${m.view}" type="button">
          <div>
            <div class="module-emoji">${m.emoji}</div>
            <h3>${m.title}</h3>
            <p>${m.desc}</p>
          </div>
          <span style="color:var(--accent-cyan); font-weight:800; font-size:0.88rem;">Open Module →</span>
        </button>
      `).join('')}
    </section>

    <section class="card">
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:10px;">
        <h3 style="margin:0;">📋 Official NCSO Division A: Storm Chasers Rules Snapshot</h3>
        <span class="source-badge">Verified by ${TOURNAMENT_RULES.source_ref}</span>
      </div>
      <div class="grid-4">
        <div class="card-subtle"><strong>👥 Team Size</strong><p style="margin:4px 0 0; color:var(--text-secondary); font-size:0.88rem;">Up to <strong>2 students</strong> working together per team.</p></div>
        <div class="card-subtle"><strong>⏱️ Time Limit</strong><p style="margin:4px 0 0; color:var(--text-secondary); font-size:0.88rem;"><strong>50 minutes max</strong> (10 stations × 5 minutes).</p></div>
        <div class="card-subtle"><strong>✏️ Allowed Materials</strong><p style="margin:4px 0 0; color:var(--text-secondary); font-size:0.88rem;"><strong>Writing instruments only</strong> (no notes, binders, or devices).</p></div>
        <div class="card-subtle"><strong>🔄 Station Lock</strong><p style="margin:4px 0 0; color:var(--text-secondary); font-size:0.88rem;">Cannot skip ahead or return to previous stations until time is called.</p></div>
      </div>
    </section>
  `;

  main.querySelectorAll('[data-goto]').forEach(el => {
    el.addEventListener('click', () => switchView(el.dataset.goto));
  });
  main.querySelectorAll('.jump-topic-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      state.selectedTopicId = Number(btn.dataset.topicId);
      switchView('storm-lab');
    });
  });
}

// =========================================================================
// 2. STORM LAB (20 TOPICS + 3-TIER SCAFFOLDING + READ-ALOUD + LIVE CANVAS)
// =========================================================================
function renderStormLab(main) {
  const categories = ['All', ...new Set(CURRICULUM_TOPICS.map(t => t.category))];
  const filtered = state.topicCategory === 'All'
    ? CURRICULUM_TOPICS
    : CURRICULUM_TOPICS.filter(t => t.category === state.topicCategory);

  const topic = CURRICULUM_TOPICS.find(t => t.id === state.selectedTopicId) || CURRICULUM_TOPICS[0];
  const isMastered = state.progress.masteredTopics.includes(topic.id);
  const qcPick = state.quickCheckAnswered[topic.id];
  const tierText = state.activeTier === 1 ? topic.tier1 : state.activeTier === 2 ? topic.tier2 : topic.tier3;

  main.innerHTML = `
    <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-bottom:14px;">
      <div>
        <h2 style="margin:0;">🌩️ Storm Lab — Complete 20-Topic Curriculum</h2>
        <p style="margin:2px 0 0; color:var(--text-secondary); font-size:0.9rem;">Explore every official NC Science Olympiad Storm Chasers topic with 3-tier explanations, diagrams &amp; Read-Aloud.</p>
      </div>
      <div style="display:flex; gap:6px; flex-wrap:wrap;">
        ${categories.map(cat => `
          <button class="btn btn-sm ${cat === state.topicCategory ? 'btn-primary' : 'btn-outline'} cat-filter-btn" data-cat="${cat}" type="button">${cat}</button>
        `).join('')}
      </div>
    </div>

    <div class="lab-layout">
      <aside class="topic-sidebar" aria-label="20 Curriculum Topics">
        ${filtered.map(t => {
          const done = state.progress.masteredTopics.includes(t.id);
          return `
            <button class="topic-item-btn ${t.id === topic.id ? 'active' : ''} ${done ? 'mastered' : ''}" data-topic="${t.id}" type="button">
              <span><strong>${t.id}.</strong> ${t.title}</span>
              <span>${done ? '✅' : '○'}</span>
            </button>
          `;
        }).join('')}
      </aside>

      <section class="card">
        <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:10px; flex-wrap:wrap;">
          <div>
            <div class="pill-row" style="margin-bottom:6px;">
              <span class="badge-pill">Topic ${topic.id} of 20 • ${topic.category}</span>
              <span class="badge-pill">NC ${topic.essAlignment}</span>
              <span class="source-badge">✓ Verified by ${topic.source_ref}</span>
              ${isMastered ? '<span class="badge-pill" style="border-color:var(--accent-emerald); color:var(--accent-emerald);">🏅 Mastered!</span>' : ''}
            </div>
            <h2 style="margin:0;">${topic.id}. ${topic.title}</h2>
          </div>
          <div style="display:flex; gap:6px;">
            <button id="prevTopicBtn" class="btn btn-sm btn-outline" type="button" ${topic.id === 1 ? 'disabled' : ''}>← Prev</button>
            <button id="nextTopicBtn" class="btn btn-sm btn-outline" type="button" ${topic.id === 20 ? 'disabled' : ''}>Next →</button>
          </div>
        </div>

        <!-- Web Speech API Read-Aloud Bar -->
        <div class="speech-bar">
          <button id="readAloudBtn" class="btn btn-sm btn-primary" type="button">🔊 Read Aloud</button>
          <span style="font-size:0.84rem; color:var(--text-secondary); font-weight:700;">Speed:</span>
          <button class="btn btn-sm ${state.speechRate === 0.85 ? 'btn-gold' : 'btn-outline'} speed-btn" data-rate="0.85" type="button">0.85× Slow</button>
          <button class="btn btn-sm ${state.speechRate === 1.0 ? 'btn-gold' : 'btn-outline'} speed-btn" data-rate="1.0" type="button">1.0× Normal</button>
        </div>

        <!-- 3-Tier Scaffolding Tabs -->
        <div class="tier-tabs" role="tablist">
          <button class="tier-btn ${state.activeTier === 1 ? 'active' : ''}" data-tier="1" type="button">🌟 Level 1: Visual Hook</button>
          <button class="tier-btn ${state.activeTier === 2 ? 'active' : ''}" data-tier="2" type="button">🔬 Level 2: Core Science</button>
          <button class="tier-btn ${state.activeTier === 3 ? 'active' : ''}" data-tier="3" type="button">🏆 Level 3: Olympiad Mastery</button>
        </div>

        <div class="card-subtle" style="font-size:1.02rem; line-height:1.68;">
          ${tierText}
        </div>

        <!-- Theme-Aware Inline SVG Diagram -->
        <div class="diagram-frame">
          ${renderTopicDiagram(topic.diagramKey)}
        </div>

        <!-- Key Vocabulary Chips -->
        <h3 style="margin:14px 0 6px; font-size:1rem;">📖 Bold Vocabulary</h3>
        <div class="vocab-grid">
          ${topic.keyTerms.map(k => `
            <div class="vocab-chip">
              <strong>${k.term}</strong>
              <span style="font-size:0.88rem; color:var(--text-secondary);">${k.def}</span>
            </div>
          `).join('')}
        </div>

        <!-- Quick Mastery Check -->
        <div class="card-subtle" style="margin-top:16px; border-color:var(--border-strong);">
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;">
            <strong style="color:var(--accent-gold);">⚡ Quick Check (Earn Mastery for Topic #${topic.id})</strong>
            <span class="source-badge">✓ ${topic.source_ref}</span>
          </div>
          <p style="font-weight:700; margin:8px 0;">${topic.quickCheck.q}</p>
          <div class="option-list">
            ${topic.quickCheck.options.map((opt, idx) => {
              let cls = '';
              if (qcPick !== undefined) {
                if (idx === topic.quickCheck.answer) cls = 'correct';
                else if (idx === qcPick) cls = 'wrong';
              }
              return `
                <button class="option-btn qc-opt-btn ${cls}" data-idx="${idx}" type="button">
                  <span class="option-letter">${String.fromCharCode(65 + idx)}</span>
                  <span>${opt}</span>
                </button>
              `;
            }).join('')}
          </div>
          ${qcPick !== undefined ? `
            <div class="feedback-box ${qcPick === topic.quickCheck.answer ? 'is-correct' : 'is-wrong'}">
              <strong>${qcPick === topic.quickCheck.answer ? '🎉 Correct! Topic Mastered!' : '🔎 Good try — check the verified science:'}</strong>
              <p style="margin:4px 0 0; color:var(--text-secondary);">${topic.quickCheck.explain}</p>
            </div>
          ` : ''}
        </div>

        <!-- Interactive 2D Live Storm Lab Canvas Simulator -->
        <div class="sim-canvas-wrap">
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:10px;">
            <strong>🧪 Interactive Storm Engine Lab (Drag sliders to create real weather!)</strong>
            <div style="display:flex; gap:6px; flex-wrap:wrap;">
              <button class="btn btn-sm btn-outline preset-btn" data-preset="fair" type="button">☀️ Fair High</button>
              <button class="btn btn-sm btn-outline preset-btn" data-preset="tstorm" type="button">⛈️ Thunderstorm</button>
              <button class="btn btn-sm btn-outline preset-btn" data-preset="hurricane" type="button">🌀 Cat 4 Hurricane</button>
            </div>
          </div>
          <div class="sim-canvas-grid">
            <canvas id="liveWeatherCanvas"></canvas>
            <div>
              <div class="slider-group">
                <label for="slOcean">Ocean Temperature <span id="valOcean">82°F</span></label>
                <input id="slOcean" type="range" min="66" max="90" value="82">
              </div>
              <div class="slider-group">
                <label for="slPressure">Air Pressure <span id="valPressure">1004 mb</span></label>
                <input id="slPressure" type="range" min="945" max="1028" value="1004">
              </div>
              <div class="slider-group">
                <label for="slMoisture">Relative Humidity <span id="valMoisture">78%</span></label>
                <input id="slMoisture" type="range" min="30" max="98" value="78">
              </div>
              <div id="liveTelemetryBox" class="telemetry-box"></div>
            </div>
          </div>
        </div>
      </section>
    </div>
  `;

  // Bind Storm Lab controls
  main.querySelectorAll('.cat-filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      state.topicCategory = btn.dataset.cat;
      const list = state.topicCategory === 'All'
        ? CURRICULUM_TOPICS
        : CURRICULUM_TOPICS.filter(t => t.category === state.topicCategory);
      if (list.length && !list.some(t => t.id === state.selectedTopicId)) {
        state.selectedTopicId = list[0].id;
      }
      stopSpeech();
      renderStormLab(main);
    });
  });

  main.querySelectorAll('.topic-item-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      state.selectedTopicId = Number(btn.dataset.topic);
      state.activeTier = 1;
      stopSpeech();
      renderStormLab(main);
    });
  });

  const prevBtn = document.getElementById('prevTopicBtn');
  const nextBtn = document.getElementById('nextTopicBtn');
  if (prevBtn) prevBtn.addEventListener('click', () => {
    if (state.selectedTopicId > 1) { state.selectedTopicId--; stopSpeech(); renderStormLab(main); }
  });
  if (nextBtn) nextBtn.addEventListener('click', () => {
    if (state.selectedTopicId < 20) { state.selectedTopicId++; stopSpeech(); renderStormLab(main); }
  });

  main.querySelectorAll('.tier-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      state.activeTier = Number(btn.dataset.tier);
      stopSpeech();
      renderStormLab(main);
    });
  });

  document.getElementById('readAloudBtn').addEventListener('click', () => {
    const fullText = `Topic ${topic.id}: ${topic.title}. ${tierText} Key vocabulary: ${topic.keyTerms.map(k => `${k.term}: ${k.def}`).join('. ')}`;
    speakText(fullText);
  });

  main.querySelectorAll('.speed-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      state.speechRate = Number(btn.dataset.rate);
      stopSpeech();
      renderStormLab(main);
    });
  });

  main.querySelectorAll('.qc-opt-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.idx);
      state.quickCheckAnswered[topic.id] = idx;
      if (idx === topic.quickCheck.answer) {
        markTopicMastered(topic.id);
        playTone('good');
        showToast('Topic Mastered!', `You unlocked mastery for Topic #${topic.id}: ${topic.title}!`, '🏅');
      } else {
        recordTopicMiss([topic.id]);
        playTone('bad');
      }
      renderStormLab(main);
    });
  });

  // Start Live Weather Canvas Simulator
  const canvas = document.getElementById('liveWeatherCanvas');
  const teleBox = document.getElementById('liveTelemetryBox');
  if (canvas && teleBox) {
    if (state.liveSim) state.liveSim.stop();
    state.liveSim = new LiveWeatherSimulator(canvas, (info) => {
      teleBox.innerHTML = `
        <strong style="color:${info.color}; font-size:0.95rem;">${info.type}</strong>
        <div style="margin-top:4px; color:var(--text-secondary);">Est. Wind: <strong>~${info.wind} mph</strong></div>
        <div style="margin-top:2px; font-size:0.82rem; color:var(--text-muted);">${info.alert}</div>
      `;
    });
    const slOcean = document.getElementById('slOcean');
    const slPressure = document.getElementById('slPressure');
    const slMoisture = document.getElementById('slMoisture');

    const updateSim = () => {
      document.getElementById('valOcean').textContent = `${slOcean.value}°F`;
      document.getElementById('valPressure').textContent = `${slPressure.value} mb`;
      document.getElementById('valMoisture').textContent = `${slMoisture.value}%`;
      state.liveSim.setParams({
        oceanTemp: slOcean.value,
        pressure: slPressure.value,
        moisture: slMoisture.value
      });
    };

    slOcean.addEventListener('input', updateSim);
    slPressure.addEventListener('input', updateSim);
    slMoisture.addEventListener('input', updateSim);

    main.querySelectorAll('.preset-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const p = btn.dataset.preset;
        if (p === 'fair') { slOcean.value = 72; slPressure.value = 1024; slMoisture.value = 42; }
        else if (p === 'tstorm') { slOcean.value = 78; slPressure.value = 998; slMoisture.value = 84; }
        else if (p === 'hurricane') { slOcean.value = 86; slPressure.value = 962; slMoisture.value = 94; }
        updateSim();
        playTone('good');
      });
    });

    state.liveSim.start();
  }
}

// =========================================================================
// 3. AUTHENTIC 50-MINUTE NCSO 10-STATION SIMULATOR
// =========================================================================
function stopSimTimer() {
  if (state.sim.timerHandle) {
    clearInterval(state.sim.timerHandle);
    state.sim.timerHandle = null;
  }
}

function startSimTimer() {
  stopSimTimer();
  state.sim.timerHandle = setInterval(() => {
    if (!state.sim.active || state.sim.finished) {
      stopSimTimer();
      return;
    }
    state.sim.stationSecondsLeft--;
    state.sim.totalSecondsLeft--;

    const stEl = document.getElementById('simStationClock');
    const totEl = document.getElementById('simTotalClock');
    if (stEl) stEl.textContent = formatMMSS(state.sim.stationSecondsLeft);
    if (totEl) totEl.textContent = formatMMSS(state.sim.totalSecondsLeft);

    if (state.sim.stationSecondsLeft === 30) {
      playTone('bell');
      showToast('30 Seconds Left!', 'Partner A & B: Double-check your answers on this station!', '⏱️');
    }

    if (state.sim.stationSecondsLeft <= 0) {
      advanceStationAutomatically();
    }
  }, 1000);
}

function advanceStationAutomatically() {
  state.sim.stationLockedDone[state.sim.currentStationIdx] = true;
  playTone('bell');
  if (state.sim.currentStationIdx < TOURNAMENT_STATIONS.length - 1) {
    state.sim.currentStationIdx++;
    state.sim.stationSecondsLeft = TOURNAMENT_STATIONS[state.sim.currentStationIdx].durationSec;
    showToast(
      `🔔 Rotation Bell! Station ${state.sim.currentStationIdx + 1}`,
      `Move to Station ${state.sim.currentStationIdx + 1}: ${TOURNAMENT_STATIONS[state.sim.currentStationIdx].title}`,
      '🔄'
    );
    renderSimulator(document.getElementById('appMain'));
  } else {
    finishTournament();
  }
}

function startTournament(coachMode) {
  stopSimTimer();
  state.sim = {
    active: true,
    finished: false,
    coachMode: Boolean(coachMode),
    currentStationIdx: 0,
    stationSecondsLeft: 300,
    totalSecondsLeft: 3000,
    timerHandle: null,
    answers: {},
    revealedHints: {},
    stationLockedDone: {}
  };
  syncNavLockUI();
  startSimTimer();
  playTone('fanfare');
  showToast(
    coachMode ? 'Coach Practice Mode Active' : 'Official NCSO Tournament Started!',
    coachMode
      ? 'Stations unlocked & Socratic hints enabled for team coaching!'
      : 'No-Notes Lock active! 10 Stations × 5:00 each. Good luck, Storm Chasers!',
    coachMode ? '🎓' : '🏆'
  );
  renderSimulator(document.getElementById('appMain'));
}

function finishTournament() {
  stopSimTimer();
  state.sim.active = false;
  state.sim.finished = true;
  syncNavLockUI();

  // Score calculation & mastery update
  let correct = 0;
  let total = 0;
  let tieCorrect = 0;
  let tieTotal = 0;
  TOURNAMENT_STATIONS.forEach(st => {
    st.questions.forEach(q => {
      total++;
      if (q.isTieBreaker) tieTotal++;
      if (state.sim.answers[q.id] === q.answer) {
        correct++;
        if (q.isTieBreaker) tieCorrect++;
        q.topicIds.forEach(id => markTopicMastered(id));
      } else {
        recordTopicMiss(q.topicIds);
      }
    });
  });

  state.progress.tournamentsCompleted++;
  if (correct > state.progress.tournamentBestScore) {
    state.progress.tournamentBestScore = correct;
  }
  if (tieCorrect > state.progress.tournamentBestTieBreakers) {
    state.progress.tournamentBestTieBreakers = tieCorrect;
  }
  saveProgress();
  playTone('fanfare');
  renderSimulator(document.getElementById('appMain'));
}

function renderSimulator(main) {
  if (state.sim.finished) {
    renderTournamentResults(main);
    return;
  }

  if (!state.sim.active) {
    main.innerHTML = `
      <section class="card" style="margin-bottom:18px;">
        <div class="pill-row">
          <span class="badge-pill">⏱️ 10 Stations × 5 Minutes = 50 Minutes</span>
          <span class="badge-pill">👥 2-Student Partner Co-Op</span>
          <span class="source-badge">✓ Verified by ${TOURNAMENT_RULES.source_ref}</span>
        </div>
        <h2 style="margin:4px 0 8px;">⏱️ Authentic NCSO Division A Station Simulator</h2>
        <p style="color:var(--text-secondary);">
          Experience the real North Carolina Science Olympiad <strong>Storm Chasers</strong> competition format! Every station features verified NOAA/NWS/Ready.gov/UCAR problems, visual maps or data tables, Partner A/B co-op roles, and <strong>4 Star Tie-Breaker Questions</strong>.
        </p>

        <div class="grid-2" style="margin:18px 0;">
          <div class="card-subtle" style="border:2px solid var(--accent-coral);">
            <h3 style="margin:0 0 6px; color:var(--accent-coral);">🏆 Official Tournament Mode (No-Notes Lock)</h3>
            <ul style="margin:0 0 14px; padding-left:20px; color:var(--text-secondary); font-size:0.92rem;">
              <li><strong>No-Notes Lock:</strong> Locks Storm Lab &amp; study decks (writing instruments only).</li>
              <li><strong>Strict Station Lock:</strong> Cannot skip ahead or return to past stations until the 5:00 station bell calls rotation—just like real NCSO!</li>
              <li><strong>No Hints:</strong> Tests real tournament readiness across all 20 topics.</li>
            </ul>
            <button id="startOfficialBtn" class="btn btn-danger" style="width:100%;" type="button">🏆 Launch Official 50-Min Tournament</button>
          </div>

          <div class="card-subtle" style="border:2px solid var(--accent-cyan);">
            <h3 style="margin:0 0 6px; color:var(--accent-cyan);">🎓 Coach Practice Mode (Unlocked Training)</h3>
            <ul style="margin:0 0 14px; padding-left:20px; color:var(--text-secondary); font-size:0.92rem;">
              <li><strong>Unlocked Stations:</strong> Jump freely between Stations 1–10 during team practice.</li>
              <li><strong>3-Stage Socratic Hints:</strong> Unlock progressive hints without giving away the answer immediately.</li>
              <li><strong>Study Access:</strong> Switch back to Storm Lab anytime while coaching.</li>
            </ul>
            <button id="startCoachBtn" class="btn btn-primary" style="width:100%;" type="button">🎓 Start Coach Practice Mode</button>
          </div>
        </div>

        <div class="card-subtle">
          <strong>📜 Hard-Coded Official Event Rules:</strong>
          <p style="margin:6px 0 0; color:var(--text-secondary); font-size:0.9rem;">
            ${TOURNAMENT_RULES.allowedMaterials} ${TOURNAMENT_RULES.rotationRule}
          </p>
        </div>
      </section>
    `;

    document.getElementById('startOfficialBtn').addEventListener('click', () => startTournament(false));
    document.getElementById('startCoachBtn').addEventListener('click', () => startTournament(true));
    return;
  }

  // Active Station View
  const stIdx = state.sim.currentStationIdx;
  const st = TOURNAMENT_STATIONS[stIdx];
  const coach = state.sim.coachMode;
  const allAnsweredHere = st.questions.every(q => state.sim.answers[q.id] !== undefined);

  main.innerHTML = `
    <div class="station-hud">
      <div>
        <div style="font-size:0.8rem; color:var(--text-muted); font-weight:700;">
          ${coach ? '🎓 COACH PRACTICE MODE' : '🏆 OFFICIAL TOURNAMENT MODE (STRICT LOCK)'}
        </div>
        <strong style="font-size:1.1rem;">Station ${st.stationNum} of 10: ${st.title}</strong>
      </div>
      <div style="display:flex; gap:18px; align-items:center; flex-wrap:wrap;">
        <div>
          <div style="font-size:0.75rem; color:var(--text-muted);">Station Timer (5:00)</div>
          <div id="simStationClock" class="timer-readout">${formatMMSS(state.sim.stationSecondsLeft)}</div>
        </div>
        <div>
          <div style="font-size:0.75rem; color:var(--text-muted);">Total Clock (50:00)</div>
          <div id="simTotalClock" class="timer-readout" style="color:var(--accent-cyan);">${formatMMSS(state.sim.totalSecondsLeft)}</div>
        </div>
        <button id="finishEarlyBtn" class="btn btn-sm btn-outline" type="button">Finish &amp; Score</button>
      </div>
    </div>

    <!-- Station Rotation Strip -->
    <div class="station-strip" aria-label="10 Tournament Stations">
      ${TOURNAMENT_STATIONS.map((s, idx) => {
        const isCurr = idx === stIdx;
        const done = state.sim.stationLockedDone[idx] || s.questions.every(q => state.sim.answers[q.id] !== undefined);
        const disabled = !coach && !isCurr;
        return `<button class="station-dot ${isCurr ? 'active' : ''} ${done ? 'done' : ''}" data-st="${idx}" type="button" ${disabled ? 'disabled' : ''}>S${s.stationNum}</button>`;
      }).join('')}
    </div>

    <!-- 2-Player Partner Co-Op Prompt -->
    <div class="partner-card">
      <div class="partner-box">
        <strong style="color:var(--accent-cyan);">👤 Partner A Role:</strong>
        <p style="margin:4px 0 0; color:var(--text-secondary);">${st.partnerPrompt.partnerA}</p>
      </div>
      <div class="partner-box">
        <strong style="color:var(--accent-gold);">👤 Partner B Role:</strong>
        <p style="margin:4px 0 0; color:var(--text-secondary);">${st.partnerPrompt.partnerB}</p>
      </div>
    </div>

    <!-- Station Reference Visual / Map / Table -->
    <div class="diagram-frame">
      ${renderStationVisual(st.visualKey)}
    </div>

    <!-- Station Questions -->
    <div style="display:flex; flex-direction:column; gap:16px; margin-top:16px;">
      ${st.questions.map((q, qIndex) => {
        const chosen = state.sim.answers[q.id];
        const hintsCount = state.sim.revealedHints[q.id] || 0;
        return `
          <article class="card">
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:8px;">
              <div style="display:flex; gap:8px; align-items:center; flex-wrap:wrap;">
                <span class="badge-pill">Station ${st.stationNum} • Question ${qIndex + 1}</span>
                ${q.isTieBreaker ? '<span class="tie-breaker-badge">★ STAR TIE-BREAKER</span>' : ''}
              </div>
              <span class="source-badge">✓ ${q.source_ref}</span>
            </div>
            <p style="font-size:1.03rem; font-weight:700; margin:6px 0 12px;">${q.prompt}</p>
            <div class="option-list">
              ${q.options.map((opt, oIdx) => `
                <button class="option-btn sim-opt-btn ${chosen === oIdx ? 'selected' : ''}" data-qid="${q.id}" data-oidx="${oIdx}" type="button">
                  <span class="option-letter">${String.fromCharCode(65 + oIdx)}</span>
                  <span>${opt}</span>
                </button>
              `).join('')}
            </div>

            ${coach ? `
              <div style="margin-top:10px; display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
                <button class="btn btn-sm btn-outline hint-btn" data-qid="${q.id}" type="button" ${hintsCount >= q.hints.length ? 'disabled' : ''}>
                  💡 Coach Socratic Hint (${hintsCount}/${q.hints.length})
                </button>
              </div>
              ${hintsCount > 0 ? `
                <div class="feedback-box" style="margin-top:8px;">
                  ${q.hints.slice(0, hintsCount).map((h, i) => `<div><strong>Hint ${i + 1}:</strong> ${h}</div>`).join('')}
                </div>
              ` : ''}
            ` : ''}
          </article>
        `;
      }).join('')}
    </div>

    <!-- Station Rotation Controls -->
    <div class="card-subtle" style="margin-top:18px; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px;">
      ${coach ? `
        <button id="simPrevBtn" class="btn btn-outline" type="button" ${stIdx === 0 ? 'disabled' : ''}>← Previous Station</button>
        <span style="color:var(--text-secondary); font-size:0.9rem;">Coach Mode: Free navigation enabled.</span>
        ${stIdx < TOURNAMENT_STATIONS.length - 1
          ? `<button id="simNextBtn" class="btn btn-primary" type="button">Next Station (S${stIdx + 2}) →</button>`
          : `<button id="simSubmitBtn" class="btn btn-emerald" type="button">🏁 Submit All 10 Stations</button>`
        }
      ` : `
        <div style="font-size:0.9rem; color:var(--text-secondary);">
          🔒 <strong>Official NCSO Rule:</strong> Navigation forward &amp; backward is locked until the 5:00 bell rings!
          ${allAnsweredHere ? '<span style="color:var(--accent-emerald); font-weight:700;"> Both questions answered—double-check with your partner!</span>' : ''}
        </div>
        <button id="simRingBellBtn" class="btn btn-sm btn-gold" type="button">
          🔔 ${stIdx < TOURNAMENT_STATIONS.length - 1 ? 'Simulate 5:00 Rotation Bell' : 'Ring Final Bell & Score'}
        </button>
      `}
    </div>
  `;

  // Event bindings
  main.querySelectorAll('.sim-opt-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      state.sim.answers[btn.dataset.qid] = Number(btn.dataset.oidx);
      playTone('good');
      renderSimulator(main);
    });
  });

  main.querySelectorAll('.station-dot').forEach(btn => {
    btn.addEventListener('click', () => {
      if (!coach) return;
      state.sim.currentStationIdx = Number(btn.dataset.st);
      state.sim.stationSecondsLeft = TOURNAMENT_STATIONS[state.sim.currentStationIdx].durationSec;
      renderSimulator(main);
    });
  });

  main.querySelectorAll('.hint-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const qid = btn.dataset.qid;
      state.sim.revealedHints[qid] = (state.sim.revealedHints[qid] || 0) + 1;
      renderSimulator(main);
    });
  });

  const prevBtn = document.getElementById('simPrevBtn');
  const nextBtn = document.getElementById('simNextBtn');
  const submitBtn = document.getElementById('simSubmitBtn');
  const ringBellBtn = document.getElementById('simRingBellBtn');
  const finishEarlyBtn = document.getElementById('finishEarlyBtn');

  if (prevBtn) prevBtn.addEventListener('click', () => {
    if (state.sim.currentStationIdx > 0) {
      state.sim.currentStationIdx--;
      state.sim.stationSecondsLeft = 300;
      renderSimulator(main);
    }
  });
  if (nextBtn) nextBtn.addEventListener('click', () => {
    if (state.sim.currentStationIdx < TOURNAMENT_STATIONS.length - 1) {
      state.sim.currentStationIdx++;
      state.sim.stationSecondsLeft = 300;
      renderSimulator(main);
    }
  });
  if (submitBtn) submitBtn.addEventListener('click', () => finishTournament());

  if (ringBellBtn) ringBellBtn.addEventListener('click', () => {
    openModal({
      title: '🔔 Simulate 5:00 Rotation Bell?',
      bodyHtml: `<p>In a real NCSO tournament, you wait until the event supervisor calls "Rotate!" and <strong>cannot return</strong> to Station ${st.stationNum}.</p><p>Advance now to ${stIdx < 9 ? `<strong>Station ${stIdx + 2}</strong>` : '<strong>Final Scoreboard</strong>'}?</p>`,
      actions: [
        { label: 'Keep Checking Station', className: 'btn-outline' },
        { label: 'Rotate Now 🔔', className: 'btn-gold', onClick: () => advanceStationAutomatically() }
      ]
    });
  });

  if (finishEarlyBtn) finishEarlyBtn.addEventListener('click', () => {
    openModal({
      title: '🏁 End Tournament & Score Now?',
      bodyHtml: `<p>You can end the simulator now to review your answers and 4-step science explanations.</p>`,
      actions: [
        { label: 'Continue Testing', className: 'btn-outline' },
        { label: 'Score & Review', className: 'btn-primary', onClick: () => finishTournament() }
      ]
    });
  });
}

function renderTournamentResults(main) {
  let correct = 0;
  let total = 0;
  let tieCorrect = 0;
  let tieTotal = 0;
  const rows = [];

  TOURNAMENT_STATIONS.forEach(st => {
    st.questions.forEach((q, qi) => {
      total++;
      const pick = state.sim.answers[q.id];
      const ok = pick === q.answer;
      if (ok) correct++;
      if (q.isTieBreaker) {
        tieTotal++;
        if (ok) tieCorrect++;
      }
      rows.push({ st, q, qi, pick, ok });
    });
  });

  const pct = Math.round((correct / total) * 100);

  main.innerHTML = `
    <section class="card" style="margin-bottom:18px; border-color:var(--accent-gold);">
      <div class="pill-row">
        <span class="badge-pill">🏁 10-Station Tournament Complete</span>
        <span class="tie-breaker-badge">★ Tie-Breakers: ${tieCorrect} / ${tieTotal}</span>
      </div>
      <h2 style="margin:6px 0;">Team Score: ${correct} / ${total} (${pct}%)</h2>
      <p style="color:var(--text-secondary);">
        ${pct >= 85 ? '🏆 Medal-Ready Storm Chasers! Outstanding scientific reasoning and teamwork!' :
          pct >= 65 ? '⚡ Strong run! Review the 4-step explanations below to climb to gold-medal accuracy.' :
          '🌩️ Great training session! Check the missed explanations below and review those topics in Storm Lab.'}
      </p>
      <div style="display:flex; gap:10px; flex-wrap:wrap; margin-top:12px;">
        <button id="retakeOfficialBtn" class="btn btn-gold" type="button">🔄 New Official Tournament</button>
        <button id="retakeCoachBtn" class="btn btn-primary" type="button">🎓 Coach Practice Mode</button>
        <button id="goBadgesBtn" class="btn btn-outline" type="button">🏅 View Mastery &amp; Badges</button>
      </div>
    </section>

    <h3 style="margin-bottom:12px;">📝 Complete 4-Step Station-by-Station Review</h3>
    <div style="display:flex; flex-direction:column; gap:14px;">
      ${rows.map(({ st, q, qi, pick, ok }) => `
        <article class="card" style="border-left:5px solid ${ok ? 'var(--accent-emerald)' : 'var(--accent-coral)'};">
          <div style="display:flex; justify-content:space-between; flex-wrap:wrap; gap:8px; margin-bottom:6px;">
            <div>
              <strong>Station ${st.stationNum} Q${qi + 1}: ${st.title}</strong>
              ${q.isTieBreaker ? '<span class="tie-breaker-badge" style="margin-left:6px;">★ TIE-BREAKER</span>' : ''}
            </div>
            <span class="source-badge">✓ ${q.source_ref}</span>
          </div>
          <p style="margin:4px 0 8px; font-weight:700;">${q.prompt}</p>
          <p style="margin:0 0 6px; font-size:0.9rem;">
            <strong>Your Answer:</strong> ${pick !== undefined ? q.options[pick] : '<em>No answer selected</em>'} ${ok ? '✅' : '❌'}<br>
            <strong>Verified Answer:</strong> <span style="color:var(--accent-emerald); font-weight:700;">${q.options[q.answer]}</span>
          </p>
          <div class="feedback-box ${ok ? 'is-correct' : 'is-wrong'}" style="font-size:0.88rem;">
            <div><strong>1. Understand:</strong> ${q.explanation.understand}</div>
            <div><strong>2. Model:</strong> ${q.explanation.model}</div>
            <div><strong>3. Solve:</strong> ${q.explanation.solve}</div>
            <div><strong>4. Verify:</strong> ${q.explanation.verify}</div>
          </div>
        </article>
      `).join('')}
    </div>
  `;

  document.getElementById('retakeOfficialBtn').addEventListener('click', () => startTournament(false));
  document.getElementById('retakeCoachBtn').addEventListener('click', () => startTournament(true));
  document.getElementById('goBadgesBtn').addEventListener('click', () => switchView('badges'));
}

// =========================================================================
// 4. WATCH VS. WARNING! LIGHTNING ROUND
// =========================================================================
function clearLightningTimer() {
  if (state.ww.timerHandle) {
    clearInterval(state.ww.timerHandle);
    state.ww.timerHandle = null;
  }
}

function startLightningTimer() {
  clearLightningTimer();
  if (!state.ww.timedMode || state.ww.step === 3) return;
  state.ww.timerSec = 20;
  state.ww.timerHandle = setInterval(() => {
    state.ww.timerSec--;
    const el = document.getElementById('wwTimerNum');
    if (el) el.textContent = `${state.ww.timerSec}s`;
    if (state.ww.timerSec <= 0) {
      clearLightningTimer();
      state.ww.streak = 0;
      state.ww.lastAlertCorrect = false;
      state.ww.lastSafetyCorrect = false;
      state.ww.step = 3;
      playTone('bad');
      showToast('Time Up!', 'Storm alerts move fast—review the verified answer below!', '⏱️');
      renderWatchWarning(document.getElementById('appMain'));
    }
  }, 1000);
}

function renderWatchWarning(main) {
  if (!state.ww.order.length) {
    state.ww.order = shuffleArray(WATCH_WARNING_SCENARIOS);
  }
  const sc = state.ww.order[state.ww.idx % state.ww.order.length];

  main.innerHTML = `
    <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-bottom:14px;">
      <div>
        <h2 style="margin:0;">🌮 Watch vs. Warning! Lightning Round</h2>
        <p style="margin:2px 0 0; color:var(--text-secondary); font-size:0.9rem;">Classify real-time NWS alerts and pick the immediate safety action!</p>
      </div>
      <div style="display:flex; gap:8px; align-items:center; flex-wrap:wrap;">
        <span class="badge-pill">Score: ${state.ww.score}</span>
        <span class="badge-pill" style="border-color:var(--accent-gold);">🔥 Streak: ${state.ww.streak}</span>
        <button id="toggleWwTimerBtn" class="btn btn-sm ${state.ww.timedMode ? 'btn-gold' : 'btn-outline'}" type="button">
          ${state.ww.timedMode ? '⏱️ 20s Lightning Timer: ON' : '⏱️ 20s Timer: OFF'}
        </button>
      </div>
    </div>

    <div class="taco-banner">
      <div class="taco-card taco-watch">
        <strong style="color:var(--accent-gold);">🧀 WATCH = Taco Ingredients on Counter</strong>
        <p style="margin:4px 0 0; font-size:0.86rem; color:var(--text-secondary);">Conditions are favorable over a wide area — <strong>Be Prepared!</strong></p>
      </div>
      <div class="taco-card taco-warning">
        <strong style="color:var(--accent-coral);">🌮 WARNING = Taco Is on Your Plate NOW!</strong>
        <p style="margin:4px 0 0; font-size:0.86rem; color:var(--text-secondary);">Storm is occurring or imminent locally — <strong>Take Action Immediately!</strong></p>
      </div>
      <div class="taco-card taco-advisory">
        <strong style="color:var(--accent-cyan);">ℹ️ ADVISORY = Use Caution</strong>
        <p style="margin:4px 0 0; font-size:0.86rem; color:var(--text-secondary);">Less severe weather that can still be slippery or hazardous.</p>
      </div>
    </div>

    <section class="card">
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:10px;">
        <span class="badge-pill">Scenario ${(state.ww.idx % state.ww.order.length) + 1} of ${state.ww.order.length}</span>
        <div style="display:flex; gap:8px; align-items:center;">
          ${state.ww.timedMode && state.ww.step < 3 ? `<span class="badge-pill" style="border-color:var(--accent-coral);">⏱️ <span id="wwTimerNum">${state.ww.timerSec}s</span></span>` : ''}
          <span class="source-badge">✓ Verified by ${sc.source_ref}</span>
        </div>
      </div>

      <div class="card-subtle" style="font-size:1.08rem; font-weight:700; border-left:4px solid var(--accent-cyan); margin-bottom:14px;">
        📡 Live NWS Bulletin: "${sc.alertText}"
      </div>

      ${state.ww.step === 1 ? `
        <h3 style="margin:0 0 8px;">Step 1: Which official NWS Alert is this?</h3>
        <div class="alert-choice-row">
          <button class="alert-big-btn ww-alert-btn" data-val="Watch" style="border-color:var(--accent-gold);" type="button">👀 WATCH<br><small style="font-weight:600; color:var(--text-muted);">Be Prepared</small></button>
          <button class="alert-big-btn ww-alert-btn" data-val="Warning" style="border-color:var(--accent-coral);" type="button">🚨 WARNING<br><small style="font-weight:600; color:var(--text-muted);">Take Action Now!</small></button>
          <button class="alert-big-btn ww-alert-btn" data-val="Advisory" style="border-color:var(--accent-cyan);" type="button">ℹ️ ADVISORY<br><small style="font-weight:600; color:var(--text-muted);">Use Caution</small></button>
        </div>
      ` : ''}

      ${state.ww.step === 2 ? `
        <div class="feedback-box ${state.ww.lastAlertCorrect ? 'is-correct' : 'is-wrong'}" style="margin-bottom:14px;">
          <strong>${state.ww.lastAlertCorrect ? `✅ Spot on! That is ${sc.correctAlert === 'Advisory' ? 'an' : 'a'} ${sc.correctAlert}!` : `🔎 Actually, that is ${sc.correctAlert === 'Advisory' ? 'an' : 'a'} ${sc.correctAlert}!`}</strong>
        </div>
        <h3 style="margin:0 0 8px;">Step 2: ${sc.safetyQuestion}</h3>
        <div class="option-list">
          ${sc.safetyOptions.map((opt, idx) => `
            <button class="option-btn ww-safety-btn" data-idx="${idx}" type="button">
              <span class="option-letter">${String.fromCharCode(65 + idx)}</span>
              <span>${opt}</span>
            </button>
          `).join('')}
        </div>
      ` : ''}

      ${state.ww.step === 3 ? `
        <div class="feedback-box ${(state.ww.lastAlertCorrect && state.ww.lastSafetyCorrect) ? 'is-correct' : 'is-wrong'}">
          <strong>${(state.ww.lastAlertCorrect && state.ww.lastSafetyCorrect) ? '🏆 Perfect Double-Save! (+20 pts)' : '⚡ Alert Debrief'}</strong>
          <p style="margin:6px 0 4px;"><strong>Official Alert:</strong> ${sc.correctAlert}</p>
          <p style="margin:0 0 6px;"><strong>Best Safety Action:</strong> ${sc.safetyOptions[sc.correctSafety]}</p>
          <p style="margin:0; color:var(--text-secondary);">${sc.explain}</p>
        </div>
        <div style="margin-top:14px; display:flex; justify-content:flex-end;">
          <button id="wwNextBtn" class="btn btn-primary" type="button">Next Weather Bulletin →</button>
        </div>
      ` : ''}
    </section>
  `;

  document.getElementById('toggleWwTimerBtn').addEventListener('click', () => {
    state.ww.timedMode = !state.ww.timedMode;
    clearLightningTimer();
    renderWatchWarning(main);
    if (state.ww.timedMode && state.ww.step < 3) startLightningTimer();
  });

  main.querySelectorAll('.ww-alert-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const ok = btn.dataset.val === sc.correctAlert;
      state.ww.lastAlertCorrect = ok;
      if (ok) { state.ww.score += 10; playTone('good'); }
      else { state.ww.streak = 0; playTone('bad'); }
      state.ww.step = 2;
      renderWatchWarning(main);
    });
  });

  main.querySelectorAll('.ww-safety-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      clearLightningTimer();
      const ok = Number(btn.dataset.idx) === sc.correctSafety;
      state.ww.lastSafetyCorrect = ok;
      if (ok) {
        state.ww.score += 10;
        if (state.ww.lastAlertCorrect) {
          state.ww.streak++;
          markTopicMastered(9);
          markTopicMastered(10);
          playTone('fanfare');
        } else {
          playTone('good');
        }
      } else {
        state.ww.streak = 0;
        playTone('bad');
      }
      if (state.ww.streak > state.progress.lightningBestStreak) {
        state.progress.lightningBestStreak = state.ww.streak;
      }
      if (state.ww.score > state.progress.lightningBestScore) {
        state.progress.lightningBestScore = state.ww.score;
      }
      saveProgress();
      state.ww.step = 3;
      renderWatchWarning(main);
    });
  });

  const nextBtn = document.getElementById('wwNextBtn');
  if (nextBtn) {
    nextBtn.addEventListener('click', () => {
      state.ww.idx++;
      state.ww.step = 1;
      renderWatchWarning(main);
      if (state.ww.timedMode) startLightningTimer();
    });
  }
}

// =========================================================================
// 5. STORM DAMAGE DETECTIVE & BEFORE/AFTER LAB
// =========================================================================
function renderDamageDetective(main) {
  const c = DAMAGE_DETECTIVE_CASES[state.dd.caseIdx];
  if (!state.dd.picks[c.id]) {
    state.dd.picks[c.id] = { stormType: null, impact: null, recovery: null, checked: false };
  }
  const pick = state.dd.picks[c.id];
  const isSolved = state.progress.detectiveSolved.includes(c.id);

  main.innerHTML = `
    <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-bottom:14px;">
      <div>
        <h2 style="margin:0;">🔍 Storm Damage Detective &amp; Before/After Lab</h2>
        <p style="margin:2px 0 0; color:var(--text-secondary); font-size:0.9rem;">Flip between Before &amp; After scenes to identify the storm, landform/habitat impact, and safe recovery step!</p>
      </div>
      <div style="display:flex; gap:6px; flex-wrap:wrap;">
        ${DAMAGE_DETECTIVE_CASES.map((cs, i) => `
          <button class="btn btn-sm ${i === state.dd.caseIdx ? 'btn-primary' : 'btn-outline'} dd-case-btn" data-i="${i}" type="button">
            Case ${i + 1} ${state.progress.detectiveSolved.includes(cs.id) ? '✅' : ''}
          </button>
        `).join('')}
      </div>
    </div>

    <section class="card">
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;">
        <div>
          <span class="badge-pill">📍 ${c.location}</span>
          ${isSolved ? '<span class="badge-pill" style="border-color:var(--accent-emerald); color:var(--accent-emerald);">🔎 Case Solved!</span>' : ''}
          <h3 style="margin:6px 0 0;">Case #${state.dd.caseIdx + 1}: ${c.title}</h3>
        </div>
        <span class="source-badge">✓ Verified by ${c.source_ref}</span>
      </div>

      <div class="before-after-wrap">
        <div class="ba-toggle-bar">
          <strong>📸 Visual Evidence Inspector</strong>
          <div style="display:flex; gap:8px;">
            <button id="baBeforeBtn" class="btn btn-sm ${state.dd.viewMode === 'before' ? 'btn-emerald' : 'btn-outline'}" type="button">🌤️ View BEFORE Storm</button>
            <button id="baAfterBtn" class="btn btn-sm ${state.dd.viewMode === 'after' ? 'btn-danger' : 'btn-outline'}" type="button">🌪️ View AFTER Storm</button>
          </div>
        </div>
        <div style="padding:10px;">
          ${renderBeforeAfterScene(c.sceneKey, state.dd.viewMode)}
        </div>
        <div style="padding:10px 14px; background:var(--bg-surface); border-top:1px solid var(--border-color); font-size:0.93rem;">
          <strong>${state.dd.viewMode === 'before' ? 'BEFORE Clue:' : 'AFTER Evidence:'}</strong>
          ${state.dd.viewMode === 'before' ? c.beforeDesc : c.afterDesc}
        </div>
      </div>

      <div class="grid-3" style="margin-top:16px;">
        ${['stormType', 'impact', 'recovery'].map(field => {
          const qObj = c.questions[field];
          return `
            <div class="card-subtle">
              <strong style="font-size:0.92rem;">${qObj.prompt}</strong>
              <div class="option-list" style="margin-top:10px;">
                ${qObj.options.map((opt, idx) => {
                  let cls = pick[field] === idx ? 'selected' : '';
                  if (pick.checked) {
                    if (idx === qObj.answer) cls = 'correct';
                    else if (pick[field] === idx) cls = 'wrong';
                  }
                  return `
                    <button class="option-btn dd-opt-btn ${cls}" data-field="${field}" data-idx="${idx}" style="font-size:0.86rem; padding:9px 10px;" type="button">
                      <span>${opt}</span>
                    </button>
                  `;
                }).join('')}
              </div>
            </div>
          `;
        }).join('')}
      </div>

      <div style="margin-top:16px; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px;">
        <button id="ddCheckBtn" class="btn btn-gold" type="button">🔎 Submit Detective Report</button>
        ${state.dd.caseIdx < DAMAGE_DETECTIVE_CASES.length - 1 ? `<button id="ddNextCaseBtn" class="btn btn-outline" type="button">Next Case →</button>` : ''}
      </div>

      ${pick.checked ? `
        <div class="feedback-box ${(pick.stormType === c.questions.stormType.answer && pick.impact === c.questions.impact.answer && pick.recovery === c.questions.recovery.answer) ? 'is-correct' : 'is-wrong'}">
          <strong>${(pick.stormType === c.questions.stormType.answer && pick.impact === c.questions.impact.answer && pick.recovery === c.questions.recovery.answer) ? '🏆 Case Solved 100%!' : '📋 Review the highlighted green answers above!'}</strong>
          <p style="margin:6px 0 0; color:var(--text-secondary);"><strong>Verified Field Note:</strong> ${c.scienceNote}</p>
        </div>
      ` : ''}
    </section>
  `;

  main.querySelectorAll('.dd-case-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      state.dd.caseIdx = Number(btn.dataset.i);
      state.dd.viewMode = 'before';
      renderDamageDetective(main);
    });
  });

  document.getElementById('baBeforeBtn').addEventListener('click', () => {
    state.dd.viewMode = 'before';
    renderDamageDetective(main);
  });
  document.getElementById('baAfterBtn').addEventListener('click', () => {
    state.dd.viewMode = 'after';
    renderDamageDetective(main);
  });

  main.querySelectorAll('.dd-opt-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      pick[btn.dataset.field] = Number(btn.dataset.idx);
      pick.checked = false;
      renderDamageDetective(main);
    });
  });

  document.getElementById('ddCheckBtn').addEventListener('click', () => {
    if (pick.stormType === null || pick.impact === null || pick.recovery === null) {
      showToast('Incomplete Report', 'Pick an answer for all 3 detective questions first!', '🔍');
      return;
    }
    pick.checked = true;
    const allGood = pick.stormType === c.questions.stormType.answer &&
                    pick.impact === c.questions.impact.answer &&
                    pick.recovery === c.questions.recovery.answer;
    if (allGood) {
      if (!state.progress.detectiveSolved.includes(c.id)) {
        state.progress.detectiveSolved.push(c.id);
      }
      markTopicMastered(11);
      markTopicMastered(12);
      markTopicMastered(13);
      markTopicMastered(14);
      saveProgress();
      playTone('fanfare');
      showToast('Case Solved!', `Awesome detective work on ${c.title}!`, '🏅');
    } else {
      playTone('bad');
    }
    renderDamageDetective(main);
  });

  const nextCaseBtn = document.getElementById('ddNextCaseBtn');
  if (nextCaseBtn) {
    nextCaseBtn.addEventListener('click', () => {
      state.dd.caseIdx++;
      state.dd.viewMode = 'before';
      renderDamageDetective(main);
    });
  }
}

// =========================================================================
// 6. HURRICANE FORMATION & SEVERE WEATHER CARD SORT
// =========================================================================
function renderCardSort(main) {
  const game = CARD_SORT_GAMES[state.cs.gameIdx];
  const checked = Boolean(state.cs.checked[game.id]);

  if (game.type === 'sequence' && !state.cs.seqOrder[game.id]) {
    let shuffled = shuffleArray(game.items.map(i => i.id));
    if (shuffled.every((id, idx) => id === game.items[idx].id)) {
      shuffled.reverse();
    }
    state.cs.seqOrder[game.id] = shuffled;
  }

  main.innerHTML = `
    <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-bottom:14px;">
      <div>
        <h2 style="margin:0;">🃏 Hurricane Formation &amp; Severe Weather Card Sort</h2>
        <p style="margin:2px 0 0; color:var(--text-secondary); font-size:0.9rem;">Drag cards or use the Up/Down and tap buttons to master storm sequences &amp; emergency kits!</p>
      </div>
      <div style="display:flex; gap:6px; flex-wrap:wrap;">
        ${CARD_SORT_GAMES.map((g, i) => `
          <button class="btn btn-sm ${i === state.cs.gameIdx ? 'btn-primary' : 'btn-outline'} cs-tab-btn" data-i="${i}" type="button">
            ${g.title.split(' ')[0]} ${state.progress.cardSortsSolved.includes(g.id) ? '✅' : ''}
          </button>
        `).join('')}
      </div>
    </div>

    <section class="card">
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;">
        <div>
          <h3 style="margin:0;">${game.title}</h3>
          <p style="margin:4px 0 0; color:var(--text-secondary); font-size:0.92rem;">${game.subtitle}</p>
        </div>
        <span class="source-badge">✓ Verified by ${game.source_ref}</span>
      </div>

      ${game.type === 'sequence' ? renderSequenceBody(game, checked) : renderBucketBody(game, checked)}

      <div style="margin-top:16px; display:flex; gap:10px; flex-wrap:wrap;">
        <button id="csCheckBtn" class="btn btn-gold" type="button">✅ Check My Order / Sort</button>
        <button id="csShuffleBtn" class="btn btn-outline" type="button">🔀 Shuffle &amp; Retry</button>
      </div>
    </section>
  `;

  main.querySelectorAll('.cs-tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      state.cs.gameIdx = Number(btn.dataset.i);
      renderCardSort(main);
    });
  });

  if (game.type === 'sequence') {
    const order = state.cs.seqOrder[game.id];
    let dragFromIdx = null;

    main.querySelectorAll('.sort-card').forEach((card, idx) => {
      card.addEventListener('dragstart', () => {
        dragFromIdx = idx;
        card.classList.add('dragging');
      });
      card.addEventListener('dragend', () => card.classList.remove('dragging'));
      card.addEventListener('dragover', (e) => e.preventDefault());
      card.addEventListener('drop', (e) => {
        e.preventDefault();
        if (dragFromIdx === null || dragFromIdx === idx) return;
        const [moved] = order.splice(dragFromIdx, 1);
        order.splice(idx, 0, moved);
        state.cs.checked[game.id] = false;
        renderCardSort(main);
      });
    });

    main.querySelectorAll('.move-up-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const i = Number(btn.dataset.idx);
        if (i > 0) {
          [order[i - 1], order[i]] = [order[i], order[i - 1]];
          state.cs.checked[game.id] = false;
          renderCardSort(main);
        }
      });
    });

    main.querySelectorAll('.move-down-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const i = Number(btn.dataset.idx);
        if (i < order.length - 1) {
          [order[i + 1], order[i]] = [order[i], order[i + 1]];
          state.cs.checked[game.id] = false;
          renderCardSort(main);
        }
      });
    });
  } else {
    main.querySelectorAll('.bucket-pick-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        state.cs.bucketPicks[btn.dataset.itemid] = btn.dataset.bucket;
        state.cs.checked[game.id] = false;
        renderCardSort(main);
      });
    });
  }

  document.getElementById('csCheckBtn').addEventListener('click', () => {
    state.cs.checked[game.id] = true;
    let allCorrect = false;
    if (game.type === 'sequence') {
      const order = state.cs.seqOrder[game.id];
      allCorrect = order.every((id, idx) => {
        const item = game.items.find(x => x.id === id);
        return item && item.order === idx + 1;
      });
    } else {
      allCorrect = game.items.every(item => state.cs.bucketPicks[item.id] === item.bucket);
    }

    if (allCorrect) {
      if (!state.progress.cardSortsSolved.includes(game.id)) {
        state.progress.cardSortsSolved.push(game.id);
      }
      if (game.id === 'sort-thunderstorm') markTopicMastered(5);
      if (game.id === 'sort-hurricane') markTopicMastered(6);
      if (game.id === 'sort-kit') markTopicMastered(18);
      saveProgress();
      playTone('fanfare');
      showToast('Perfect Sort!', `You nailed 100% of ${game.title}!`, '🏆');
    } else {
      playTone('bad');
      showToast('Almost There!', 'Red cards need adjusting—check the order or bucket and try again!', '🃏');
    }
    renderCardSort(main);
  });

  document.getElementById('csShuffleBtn').addEventListener('click', () => {
    state.cs.checked[game.id] = false;
    if (game.type === 'sequence') {
      state.cs.seqOrder[game.id] = shuffleArray(game.items.map(i => i.id));
    } else {
      game.items.forEach(i => delete state.cs.bucketPicks[i.id]);
    }
    renderCardSort(main);
  });
}

function renderSequenceBody(game, checked) {
  const order = state.cs.seqOrder[game.id];
  return `
    <div class="sort-list">
      ${order.map((id, idx) => {
        const item = game.items.find(x => x.id === id);
        let cls = '';
        if (checked) cls = item.order === idx + 1 ? 'is-right' : 'is-wrong';
        return `
          <div class="sort-card ${cls}" draggable="true">
            <div style="display:flex; align-items:center; gap:10px;">
              <span class="option-letter">${idx + 1}</span>
              <span>${item.text}</span>
            </div>
            <div class="sort-controls">
              <button class="btn btn-sm btn-outline move-up-btn" data-idx="${idx}" type="button" ${idx === 0 ? 'disabled' : ''} aria-label="Move step up">↑</button>
              <button class="btn btn-sm btn-outline move-down-btn" data-idx="${idx}" type="button" ${idx === order.length - 1 ? 'disabled' : ''} aria-label="Move step down">↓</button>
            </div>
          </div>
        `;
      }).join('')}
    </div>
  `;
}

function renderBucketBody(game, checked) {
  return `
    <div class="sort-list">
      ${game.items.map(item => {
        const chosen = state.cs.bucketPicks[item.id];
        let cls = '';
        if (checked) cls = chosen === item.bucket ? 'is-right' : 'is-wrong';
        return `
          <div class="sort-card ${cls}" style="cursor:default; flex-wrap:wrap;">
            <div style="flex:1; min-width:220px;">
              <strong>${item.text}</strong>
              ${checked ? `<div style="font-size:0.84rem; color:var(--text-secondary); margin-top:4px;">${item.why}</div>` : ''}
            </div>
            <div class="sort-controls">
              <button class="btn btn-sm ${chosen === 'pack' ? 'btn-emerald' : 'btn-outline'} bucket-pick-btn" data-itemid="${item.id}" data-bucket="pack" type="button">🎒 Pack in Kit</button>
              <button class="btn btn-sm ${chosen === 'leave' ? 'btn-danger' : 'btn-outline'} bucket-pick-btn" data-itemid="${item.id}" data-bucket="leave" type="button">🚫 Leave Behind</button>
            </div>
          </div>
        `;
      }).join('')}
    </div>
  `;
}

// =========================================================================
// 7. VERIFIED FUN FACTS & "REAL SCIENCE VS. WEATHER MYTH" DECK
// =========================================================================
function renderFunFacts(main) {
  const tab = state.ff.subTab;

  main.innerHTML = `
    <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-bottom:14px;">
      <div>
        <h2 style="margin:0;">⚡ Verified Fun Facts &amp; Real Science vs. Weather Myth</h2>
        <p style="margin:2px 0 0; color:var(--text-secondary); font-size:0.9rem;">Every fact and myth-buster is backed by NOAA/NWS, NHC, Ready.gov, or UCAR SciEd!</p>
      </div>
      <div style="display:flex; gap:8px;">
        <button class="btn btn-sm ${tab === 'myths' ? 'btn-gold' : 'btn-outline'} ff-tab-btn" data-tab="myths" type="button">🧪 Myth Buster Game (${state.progress.mythsSolved.length}/${MYTH_BUSTERS.length})</button>
        <button class="btn btn-sm ${tab === 'facts' ? 'btn-primary' : 'btn-outline'} ff-tab-btn" data-tab="facts" type="button">🌟 Verified Fun Facts (${FUN_FACTS.length})</button>
      </div>
    </div>

    ${tab === 'myths' ? `
      <div class="grid-2">
        ${MYTH_BUSTERS.map((m, idx) => {
          const pick = state.ff.mythPicks[m.id];
          const answered = pick !== undefined;
          const correct = answered && pick === m.isScience;
          return `
            <article class="card">
              <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; margin-bottom:8px;">
                <span class="badge-pill">Claim #${idx + 1}</span>
                <span class="source-badge">✓ Verified by ${m.source_ref}</span>
              </div>
              <p style="font-size:1.02rem; font-weight:700; min-height:60px;">"${m.statement}"</p>
              <div style="display:flex; gap:10px; margin:12px 0;">
                <button class="btn btn-sm ${pick === true ? 'btn-emerald' : 'btn-outline'} myth-vote-btn" data-id="${m.id}" data-vote="true" style="flex:1;" type="button">✅ Real Science</button>
                <button class="btn btn-sm ${pick === false ? 'btn-danger' : 'btn-outline'} myth-vote-btn" data-id="${m.id}" data-vote="false" style="flex:1;" type="button">🚫 Weather Myth</button>
              </div>
              ${answered ? `
                <div class="feedback-box ${correct ? 'is-correct' : 'is-wrong'}">
                  <strong>${correct ? '🎉 Correct! ' : '🔎 Surprise! '} ${m.verdictLabel}</strong>
                  <p style="margin:4px 0 0; font-size:0.89rem; color:var(--text-secondary);">${m.explanation}</p>
                </div>
              ` : ''}
            </article>
          `;
        }).join('')}
      </div>
    ` : `
      <div class="grid-2">
        ${FUN_FACTS.map(f => `
          <article class="card">
            <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; margin-bottom:8px;">
              <span style="font-size:1.8rem;">${f.emoji}</span>
              <span class="source-badge">✓ Verified by ${f.source_ref}</span>
            </div>
            <h3 style="margin:0 0 8px;">${f.title}</h3>
            <p style="margin:0 0 12px; color:var(--text-secondary);">${f.fact}</p>
            <button class="btn btn-sm btn-outline read-fact-btn" data-text="${f.title.replace(/"/g, '')}. ${f.fact.replace(/"/g, '')}" type="button">🔊 Read Fact Aloud</button>
          </article>
        `).join('')}
      </div>
    `}
  `;

  main.querySelectorAll('.ff-tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      state.ff.subTab = btn.dataset.tab;
      stopSpeech();
      renderFunFacts(main);
    });
  });

  main.querySelectorAll('.myth-vote-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.id;
      const vote = btn.dataset.vote === 'true';
      const item = MYTH_BUSTERS.find(x => x.id === id);
      state.ff.mythPicks[id] = vote;
      if (vote === item.isScience) {
        if (!state.progress.mythsSolved.includes(id)) {
          state.progress.mythsSolved.push(id);
          saveProgress();
        }
        playTone('good');
      } else {
        playTone('bad');
      }
      renderFunFacts(main);
    });
  });

  main.querySelectorAll('.read-fact-btn').forEach(btn => {
    btn.addEventListener('click', () => speakText(btn.dataset.text));
  });
}

// =========================================================================
// 8. JUNIOR METEOROLOGIST BADGE TRACKER (LOCALSTORAGE)
// =========================================================================
function getWeakTopics(limit = 5) {
  return CURRICULUM_TOPICS
    .filter(t => !state.progress.masteredTopics.includes(t.id) || (state.progress.topicMisses[t.id] || 0) > 0)
    .sort((a, b) => (state.progress.topicMisses[b.id] || 0) - (state.progress.topicMisses[a.id] || 0))
    .slice(0, limit);
}

function renderBadges(main) {
  const p = state.progress;
  const mastered = p.masteredTopics.length;
  const pct = Math.round((mastered / 20) * 100);
  const weak = getWeakTopics(5);

  const achievements = [
    { icon: '🌤️', name: 'Sky Spotter', desc: 'Master at least 5 of the 20 syllabus topics', unlocked: mastered >= 5 },
    { icon: '🌩️', name: 'Cloud Commander', desc: 'Master at least 12 of the 20 syllabus topics', unlocked: mastered >= 12 },
    { icon: '🏆', name: 'ESS.5.1 Grand Master', desc: 'Master ALL 20 official Storm Chasers topics!', unlocked: mastered >= 20 },
    { icon: '⏱️', name: 'Station Sprinter', desc: 'Complete a 10-station NCSO simulator', unlocked: p.tournamentsCompleted >= 1 },
    { icon: '⭐', name: 'Tie-Breaker Ace', desc: 'Score 3+ Star Tie-Breakers in a tournament', unlocked: p.tournamentBestTieBreakers >= 3 },
    { icon: '🌮', name: 'Alert Captain', desc: 'Hit a streak of 5+ in Watch vs. Warning', unlocked: p.lightningBestStreak >= 5 },
    { icon: '🔍', name: 'Damage Detective', desc: 'Solve 3+ Before/After Damage Cases', unlocked: p.detectiveSolved.length >= 3 },
    { icon: '🧪', name: 'Myth Buster Pro', desc: 'Bust 6+ Weather Myths & Science Claims', unlocked: p.mythsSolved.length >= 6 }
  ];

  main.innerHTML = `
    <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-bottom:14px;">
      <div>
        <h2 style="margin:0;">🏅 Junior Meteorologist Badge Tracker</h2>
        <p style="margin:2px 0 0; color:var(--text-secondary); font-size:0.9rem;">All progress saves privately on your device (LocalStorage) — zero login needed!</p>
      </div>
      <button id="resetProgressBtn" class="btn btn-sm btn-outline" type="button">🗑️ Reset Progress</button>
    </div>

    <section class="card" style="margin-bottom:18px;">
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
        <strong>Overall 20-Topic NCSO Syllabus Mastery</strong>
        <strong style="color:var(--accent-emerald);">${mastered} / 20 Topics (${pct}%)</strong>
      </div>
      <div class="progress-track" style="margin-bottom:16px;">
        <div class="progress-fill" style="width:${pct}%;"></div>
      </div>

      <div class="badge-grid">
        ${achievements.map(a => `
          <div class="achievement-card ${a.unlocked ? 'unlocked' : ''}">
            <div class="achievement-icon">${a.icon}</div>
            <strong>${a.name}</strong>
            <p style="margin:4px 0 6px; font-size:0.82rem; color:var(--text-secondary);">${a.desc}</p>
            <span class="badge-pill">${a.unlocked ? '✅ UNLOCKED' : '🔒 Locked'}</span>
          </div>
        `).join('')}
      </div>
    </section>

    <section class="grid-2">
      <div class="card">
        <h3 style="margin:0 0 10px;">📚 20-Topic Syllabus Checklist</h3>
        <div style="display:flex; flex-direction:column; gap:6px;">
          ${CURRICULUM_TOPICS.map(t => {
            const done = p.masteredTopics.includes(t.id);
            return `
              <button class="topic-item-btn ${done ? 'mastered' : ''} badge-topic-jump" data-id="${t.id}" type="button">
                <span><strong>#${t.id}</strong> ${t.title}</span>
                <span>${done ? '✅ Mastered' : 'Study →'}</span>
              </button>
            `;
          }).join('')}
        </div>
      </div>

      <div class="card">
        <h3 style="margin:0 0 10px;">📊 Stats &amp; Weak Areas Focus</h3>
        <div class="grid-2" style="margin-bottom:14px;">
          <div class="card-subtle"><strong>Best Station Score</strong><div style="font-size:1.3rem; color:var(--accent-gold); font-weight:800;">${p.tournamentBestScore} / 22</div></div>
          <div class="card-subtle"><strong>Best Tie-Breakers</strong><div style="font-size:1.3rem; color:var(--accent-cyan); font-weight:800;">★ ${p.tournamentBestTieBreakers} / 4</div></div>
          <div class="card-subtle"><strong>Lightning High Score</strong><div style="font-size:1.3rem; color:var(--accent-emerald); font-weight:800;">${p.lightningBestScore} pts</div></div>
          <div class="card-subtle"><strong>Cases &amp; Sorts Done</strong><div style="font-size:1.3rem; color:var(--accent-purple); font-weight:800;">${p.detectiveSolved.length}/5 • ${p.cardSortsSolved.length}/3</div></div>
        </div>

        <h4 style="margin:8px 0;">🎯 Focus Next On:</h4>
        ${weak.length ? `
          <div style="display:flex; flex-direction:column; gap:8px;">
            ${weak.map(t => `
              <button class="btn btn-outline badge-topic-jump" style="justify-content:space-between;" data-id="${t.id}" type="button">
                <span>#${t.id} ${t.title}</span>
                <span style="color:var(--accent-amber);">Practice →</span>
              </button>
            `).join('')}
          </div>
        ` : '<p style="color:var(--accent-emerald); font-weight:700;">🌟 Amazing! You have mastered every single syllabus topic!</p>'}
      </div>
    </section>
  `;

  main.querySelectorAll('.badge-topic-jump').forEach(btn => {
    btn.addEventListener('click', () => {
      state.selectedTopicId = Number(btn.dataset.id);
      switchView('storm-lab');
    });
  });

  document.getElementById('resetProgressBtn').addEventListener('click', () => {
    openModal({
      title: '🗑️ Reset Junior Meteorologist Progress?',
      bodyHtml: '<p>This will clear all mastered topics, badges, and high scores stored on this device. Your theme preference will stay saved.</p>',
      actions: [
        { label: 'Cancel', className: 'btn-outline' },
        {
          label: 'Reset Everything',
          className: 'btn-danger',
          onClick: () => {
            const { theme, friendlyFont, soundEnabled } = state.progress;
            localStorage.removeItem(STORAGE_KEY);
            state.progress = { ...loadProgress(), theme, friendlyFont, soundEnabled };
            saveProgress();
            showToast('Progress Reset', 'Fresh storm log ready for a new practice run!', '🔄');
            renderBadges(main);
          }
        }
      ]
    });
  });
}

// =========================================================================
// INTERACTIVE SCRATCHPAD WHITEBOARD OVERLAY
// =========================================================================
function initScratchpad() {
  const overlay = document.getElementById('scratchpadOverlay');
  const canvas = document.getElementById('scratchpadCanvas');
  const ctx = canvas.getContext('2d');
  let tool = 'pen';
  let drawing = false;

  function resize() {
    const rect = canvas.getBoundingClientRect();
    const img = canvas.width > 0 && canvas.height > 0 ? canvas.toDataURL() : null;
    canvas.width = Math.max(300, Math.floor(rect.width));
    canvas.height = Math.max(200, Math.floor(rect.height));
    if (img) {
      const i = new Image();
      i.onload = () => ctx.drawImage(i, 0, 0);
      i.src = img;
    }
  }

  function getPos(e) {
    const r = canvas.getBoundingClientRect();
    const pt = e.touches ? e.touches[0] : e;
    return { x: pt.clientX - r.left, y: pt.clientY - r.top };
  }

  function startDraw(e) {
    drawing = true;
    const p = getPos(e);
    ctx.beginPath();
    ctx.moveTo(p.x, p.y);
  }

  function moveDraw(e) {
    if (!drawing) return;
    e.preventDefault();
    const p = getPos(e);
    const color = document.getElementById('scratchpadColor').value;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    if (tool === 'eraser') {
      ctx.globalCompositeOperation = 'destination-out';
      ctx.lineWidth = 22;
    } else if (tool === 'highlighter') {
      ctx.globalCompositeOperation = 'source-over';
      ctx.strokeStyle = color + '55';
      ctx.lineWidth = 18;
    } else {
      ctx.globalCompositeOperation = 'source-over';
      ctx.strokeStyle = color;
      ctx.lineWidth = 3.5;
    }
    ctx.lineTo(p.x, p.y);
    ctx.stroke();
  }

  function endDraw() { drawing = false; }

  canvas.addEventListener('mousedown', startDraw);
  canvas.addEventListener('mousemove', moveDraw);
  window.addEventListener('mouseup', endDraw);
  canvas.addEventListener('touchstart', startDraw, { passive: false });
  canvas.addEventListener('touchmove', moveDraw, { passive: false });
  window.addEventListener('touchend', endDraw);

  document.getElementById('scratchpadToggleBtn').addEventListener('click', () => {
    overlay.classList.remove('hidden');
    overlay.setAttribute('aria-hidden', 'false');
    resize();
  });

  document.getElementById('scratchpadCloseBtn').addEventListener('click', () => {
    overlay.classList.add('hidden');
    overlay.setAttribute('aria-hidden', 'true');
  });

  document.getElementById('scratchpadClearBtn').addEventListener('click', () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  });

  overlay.querySelectorAll('.tool-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      tool = btn.dataset.tool;
      overlay.querySelectorAll('.tool-btn').forEach(b => b.classList.toggle('active', b === btn));
    });
  });
}

// =========================================================================
// THEME, ACCESSIBILITY & PWA LIFECYCLE (SERVICE WORKER + INSTALL + OFFLINE)
// =========================================================================
function applyThemeAndPrefs() {
  document.documentElement.setAttribute('data-theme', state.progress.theme);
  document.getElementById('themeToggleBtn').textContent = state.progress.theme === 'dark' ? '☀️' : '🌙';
  document.body.classList.toggle('friendly-font', state.progress.friendlyFont);
  document.getElementById('soundToggleBtn').textContent = state.progress.soundEnabled ? '🔊' : '🔇';
  if (state.liveSim) state.liveSim.draw();
}

function updateOnlineIndicator(swReady = false) {
  const pill = document.getElementById('offlineStatusPill');
  const txt = document.getElementById('offlineStatusText');
  if (!navigator.onLine) {
    pill.classList.add('is-offline');
    txt.textContent = 'Offline Mode Active';
  } else {
    pill.classList.remove('is-offline');
    txt.textContent = swReady || ('serviceWorker' in navigator && navigator.serviceWorker.controller)
      ? 'Offline Ready'
      : 'Online';
  }
}

function initPWA() {
  // Online / Offline pill
  updateOnlineIndicator(false);
  window.addEventListener('online', () => {
    updateOnlineIndicator(true);
    showToast('Back Online', 'Connection restored—all storm assets stay cached offline.', '🌐');
  });
  window.addEventListener('offline', () => {
    updateOnlineIndicator(true);
    showToast('Offline Mode Ready', 'No Wi-Fi needed! All 20 topics, stations & games continue working.', '📡');
  });

  // Android / Chrome / Edge Install Prompt
  const installBtn = document.getElementById('installAppBtn');
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    state.deferredInstallPrompt = e;
    installBtn.classList.remove('hidden');
  });

  installBtn.addEventListener('click', async () => {
    if (!state.deferredInstallPrompt) return;
    state.deferredInstallPrompt.prompt();
    const { outcome } = await state.deferredInstallPrompt.userChoice;
    if (outcome === 'accepted') {
      installBtn.classList.add('hidden');
      showToast('App Installed!', 'Storm Chasers Academy is now on your home screen!', '📲');
    }
    state.deferredInstallPrompt = null;
  });

  // iOS Safari Add to Home Screen Tip
  const isIos = /iphone|ipad|ipod/i.test(navigator.userAgent);
  const isStandalone = window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
  const iosBtn = document.getElementById('iosInstallTipBtn');
  if (isIos && !isStandalone) {
    iosBtn.classList.remove('hidden');
  }
  iosBtn.addEventListener('click', () => {
    openModal({
      title: '🍎 Install on iPhone / iPad (Safari)',
      bodyHtml: `
        <ol style="padding-left:20px; line-height:1.7;">
          <li>Tap the <strong>Share</strong> icon (square with upward arrow) in Safari's toolbar.</li>
          <li>Scroll down and tap <strong>Add to Home Screen</strong>.</li>
          <li>Tap <strong>Add</strong> — Storm Chasers Academy will launch full-screen and work offline on tournament buses!</li>
        </ol>
      `,
      actions: [{ label: 'Got It!', className: 'btn-primary' }]
    });
  });

  // Service Worker Registration + Auto-Update Banner
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', async () => {
      try {
        const reg = await navigator.serviceWorker.register('./sw.js', { scope: './' });
        updateOnlineIndicator(true);

        const promptUpdate = (worker) => {
          state.waitingWorker = worker;
          document.getElementById('updateBanner').classList.remove('hidden');
        };

        if (reg.waiting) promptUpdate(reg.waiting);

        reg.addEventListener('updatefound', () => {
          const newWorker = reg.installing;
          if (!newWorker) return;
          newWorker.addEventListener('statechange', () => {
            if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
              promptUpdate(newWorker);
            }
          });
        });

        let refreshing = false;
        navigator.serviceWorker.addEventListener('controllerchange', () => {
          if (refreshing) return;
          refreshing = true;
          window.location.reload();
        });
      } catch {
        // Local file:// preview gracefully skips SW without breaking app
        updateOnlineIndicator(false);
      }
    });
  }

  document.getElementById('refreshAppBtn').addEventListener('click', () => {
    if (state.waitingWorker) {
      state.waitingWorker.postMessage({ type: 'SKIP_WAITING' });
    } else {
      window.location.reload();
    }
  });

  document.getElementById('dismissUpdateBtn').addEventListener('click', () => {
    document.getElementById('updateBanner').classList.add('hidden');
  });
}

// ---------- Bootstrap ----------
function init() {
  applyThemeAndPrefs();

  document.querySelectorAll('.nav-tab').forEach(tab => {
    tab.addEventListener('click', () => switchView(tab.dataset.view));
  });

  document.getElementById('themeToggleBtn').addEventListener('click', () => {
    state.progress.theme = state.progress.theme === 'dark' ? 'light' : 'dark';
    saveProgress();
    applyThemeAndPrefs();
  });

  document.getElementById('fontToggleBtn').addEventListener('click', () => {
    state.progress.friendlyFont = !state.progress.friendlyFont;
    saveProgress();
    applyThemeAndPrefs();
    showToast(
      state.progress.friendlyFont ? 'Friendly Reading Font ON' : 'Standard Font Restored',
      'Typography preference saved.',
      'Aa'
    );
  });

  document.getElementById('soundToggleBtn').addEventListener('click', () => {
    state.progress.soundEnabled = !state.progress.soundEnabled;
    saveProgress();
    applyThemeAndPrefs();
  });

  document.getElementById('toastCloseBtn').addEventListener('click', () => {
    document.getElementById('customToast').classList.remove('visible');
  });

  document.getElementById('modalCloseBtn').addEventListener('click', closeModal);
  document.getElementById('customModalBackdrop').addEventListener('click', (e) => {
    if (e.target.id === 'customModalBackdrop') closeModal();
  });
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });

  document.getElementById('exitTournamentQuickBtn').addEventListener('click', () => {
    openModal({
      title: '🔒 Exit Official Tournament Mode?',
      bodyHtml: '<p>Ending Tournament No-Notes Mode will score your current answers and unlock Storm Lab and practice games.</p>',
      actions: [
        { label: 'Stay in Tournament', className: 'btn-outline' },
        { label: 'Finish & Unlock', className: 'btn-danger', onClick: () => finishTournament() }
      ]
    });
  });

  initScratchpad();
  initPWA();
  renderCurrentView();
}

init();
