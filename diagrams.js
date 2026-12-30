// Storm Chasers Academy — Theme-Aware SVG Diagrams, Before/After Scenes, Station Visuals & Live Weather Canvas

export function renderTopicDiagram(key) {
  const wrap = (inner, label) => `
    <svg viewBox="0 0 640 240" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">
      <rect width="640" height="240" rx="12" fill="var(--svg-panel)"/>
      ${inner}
    </svg>`;

  switch (key) {
    case 'severe-types':
      return wrap(`
        <text x="320" y="28" text-anchor="middle" fill="var(--text-primary)" font-size="16" font-weight="800">5 Major Severe Weather Types (NCSO Storm Chasers)</text>
        ${[
          { x: 20, emoji: '⛈️', name: 'Thunderstorm', sub: 'Lightning + Rain' },
          { x: 142, emoji: '🌪️', name: 'Tornado', sub: 'Spinning Funnel' },
          { x: 264, emoji: '🌀', name: 'Hurricane', sub: 'Ocean Cyclone' },
          { x: 386, emoji: '❄️', name: 'Blizzard', sub: 'Wind + Blowing Snow' },
          { x: 508, emoji: '🌊', name: 'Flood', sub: 'Rising Water' }
        ].map(t => `
          <rect x="${t.x}" y="52" width="112" height="162" rx="14" fill="var(--bg-card)" stroke="var(--accent-cyan)" stroke-width="2"/>
          <text x="${t.x + 56}" y="114" text-anchor="middle" font-size="40">${t.emoji}</text>
          <text x="${t.x + 56}" y="152" text-anchor="middle" fill="var(--text-primary)" font-size="13" font-weight="800">${t.name}</text>
          <text x="${t.x + 56}" y="176" text-anchor="middle" fill="var(--text-secondary)" font-size="11">${t.sub}</text>
        `).join('')}
      `, 'Five Major Severe Weather Types');

    case 'storm-characteristics':
      return wrap(`
        <text x="320" y="26" text-anchor="middle" fill="var(--text-primary)" font-size="16" font-weight="800">Official NOAA/NWS Severe Weather Thresholds</text>
        <rect x="24" y="46" width="286" height="172" rx="12" fill="var(--bg-card)" stroke="var(--accent-gold)" stroke-width="2"/>
        <text x="167" y="74" text-anchor="middle" fill="var(--accent-gold)" font-size="15" font-weight="800">⛈️ Severe Thunderstorm (Any 1)</text>
        <text x="42" y="108" fill="var(--text-primary)" font-size="13" font-weight="700">• Wind Gusts ≥ 58 mph (50 knots)</text>
        <text x="42" y="136" fill="var(--text-primary)" font-size="13" font-weight="700">• Hail ≥ 1 inch (Quarter-sized)</text>
        <text x="42" y="164" fill="var(--text-primary)" font-size="13" font-weight="700">• Produces a Tornado</text>
        <text x="42" y="196" fill="var(--text-muted)" font-size="11">Note: ALL thunderstorms have lightning!</text>

        <rect x="330" y="46" width="286" height="172" rx="12" fill="var(--bg-card)" stroke="var(--accent-cyan)" stroke-width="2"/>
        <text x="473" y="74" text-anchor="middle" fill="var(--accent-cyan)" font-size="15" font-weight="800">❄️ Blizzard Warning (ALL 3)</text>
        <text x="348" y="108" fill="var(--text-primary)" font-size="13" font-weight="700">• Winds / Gusts ≥ 35 mph</text>
        <text x="348" y="136" fill="var(--text-primary)" font-size="13" font-weight="700">• Visibility ≤ 1/4 mile (snow)</text>
        <text x="348" y="164" fill="var(--text-primary)" font-size="13" font-weight="700">• Lasting ≥ 3 Consecutive Hours</text>
        <text x="348" y="196" fill="var(--text-muted)" font-size="11">Note: Snow depth alone is NOT a blizzard!</text>
      `, 'Official NOAA/NWS Severe Weather Thresholds');

    case 'air-masses-fronts':
      return wrap(`
        <text x="320" y="24" text-anchor="middle" fill="var(--text-primary)" font-size="15" font-weight="800">Cold Front Wedge vs. Warm Front Glide</text>
        <!-- Cold Front side -->
        <rect x="20" y="40" width="290" height="184" rx="10" fill="var(--svg-sky)" stroke="var(--accent-cyan)" stroke-width="1.5"/>
        <path d="M 20 224 L 20 120 Q 120 128 185 224 Z" fill="#0284c7" fill-opacity="0.72"/>
        <text x="86" y="185" text-anchor="middle" fill="#ffffff" font-size="13" font-weight="800">COLD AIR</text>
        <text x="86" y="203" text-anchor="middle" fill="#e0f2fe" font-size="11">Dense wedge →</text>
        <path d="M 215 190 Q 190 120 220 74" fill="none" stroke="#f97316" stroke-width="4" stroke-dasharray="6 4"/>
        <polygon points="220,62 211,79 229,79" fill="#f97316"/>
        <ellipse cx="222" cy="64" rx="44" ry="20" fill="#94a3b8"/>
        <text x="225" y="155" text-anchor="middle" fill="var(--accent-gold)" font-size="12" font-weight="800">Warm Moist Air</text>
        <text x="225" y="170" text-anchor="middle" fill="var(--text-primary)" font-size="11">Pushed UP fast!</text>
        <text x="165" y="56" text-anchor="middle" fill="var(--text-primary)" font-size="12" font-weight="800">Cold Front → Thunderstorms</text>

        <!-- Warm Front side -->
        <rect x="330" y="40" width="290" height="184" rx="10" fill="var(--svg-sky)" stroke="#ef4444" stroke-width="1.5"/>
        <path d="M 420 224 L 620 138 L 620 224 Z" fill="#0284c7" fill-opacity="0.58"/>
        <text x="556" y="202" text-anchor="middle" fill="#ffffff" font-size="12" font-weight="800">Retreating Cool Air</text>
        <path d="M 358 188 Q 450 138 552 94" fill="none" stroke="#ef4444" stroke-width="4"/>
        <polygon points="562,89 544,89 551,105" fill="#ef4444"/>
        <ellipse cx="495" cy="78" rx="68" ry="16" fill="#94a3b8"/>
        <text x="415" y="138" text-anchor="middle" fill="#ef4444" font-size="12" font-weight="800">Warm Air Glides Up</text>
        <text x="475" y="56" text-anchor="middle" fill="var(--text-primary)" font-size="12" font-weight="800">Warm Front → Steady Rain</text>
      `, 'Cold Front and Warm Front Cross Sections');

    case 'atmosphere-layers':
      return wrap(`
        <text x="320" y="24" text-anchor="middle" fill="var(--text-primary)" font-size="15" font-weight="800">Sun-Driven Convection in the Troposphere</text>
        <circle cx="88" cy="78" r="30" fill="#fbbf24"/>
        <text x="88" y="83" text-anchor="middle" fill="#0f172a" font-size="12" font-weight="800">SUN</text>
        <rect x="20" y="185" width="600" height="40" rx="8" fill="var(--svg-land)"/>
        <rect x="330" y="185" width="290" height="40" rx="8" fill="var(--svg-water)"/>
        <text x="175" y="210" text-anchor="middle" fill="var(--text-primary)" font-size="13" font-weight="800">Sun-Heated Land (Warm Air Rises)</text>
        <text x="475" y="210" text-anchor="middle" fill="var(--text-primary)" font-size="13" font-weight="800">Ocean Moisture (Evaporation)</text>
        <path d="M 185 178 C 185 100, 260 66, 330 66" fill="none" stroke="#f97316" stroke-width="5"/>
        <polygon points="340,66 324,57 324,75" fill="#f97316"/>
        <path d="M 465 78 C 465 135, 370 165, 250 165" fill="none" stroke="#38bdf8" stroke-width="5"/>
        <polygon points="240,165 256,156 256,174" fill="#38bdf8"/>
        <text x="335" y="54" text-anchor="middle" fill="var(--accent-gold)" font-size="12" font-weight="800">Cools &amp; Condenses into Clouds</text>
        <text x="365" y="148" text-anchor="middle" fill="var(--accent-cyan)" font-size="12" font-weight="800">Wind flows High (H) → Low (L)</text>
      `, 'Atmospheric Convection Diagram');

    case 'thunderstorm-stages':
      return wrap(`
        <text x="320" y="24" text-anchor="middle" fill="var(--text-primary)" font-size="15" font-weight="800">3 Stages of a Thunderstorm (NOAA/NWS)</text>
        <!-- Stage 1 -->
        <rect x="20" y="42" width="186" height="182" rx="12" fill="var(--bg-card)" stroke="var(--accent-cyan)" stroke-width="1.5"/>
        <text x="113" y="64" text-anchor="middle" fill="var(--accent-cyan)" font-size="13" font-weight="800">1. Cumulus Stage</text>
        <ellipse cx="113" cy="116" rx="44" ry="26" fill="#cbd5e1"/>
        <line x1="113" y1="186" x2="113" y2="118" stroke="#f97316" stroke-width="4"/>
        <polygon points="113,106 105,120 121,120" fill="#f97316"/>
        <text x="113" y="208" text-anchor="middle" fill="var(--text-secondary)" font-size="11">Warm UPDRAFTS only</text>

        <!-- Stage 2 -->
        <rect x="227" y="42" width="186" height="182" rx="12" fill="var(--bg-card)" stroke="var(--accent-gold)" stroke-width="2"/>
        <text x="320" y="64" text-anchor="middle" fill="var(--accent-gold)" font-size="13" font-weight="800">2. Mature Stage (Peak!)</text>
        <path d="M 258 92 Q 320 68 388 92 L 366 132 L 274 132 Z" fill="#64748b"/>
        <line x1="292" y1="184" x2="292" y2="122" stroke="#f97316" stroke-width="4"/>
        <polygon points="292,112 284,126 300,126" fill="#f97316"/>
        <line x1="348" y1="120" x2="348" y2="180" stroke="#38bdf8" stroke-width="4"/>
        <polygon points="348,190 340,176 356,176" fill="#38bdf8"/>
        <polygon points="325,134 313,158 323,158 317,178 334,152 324,152" fill="#fde047"/>
        <text x="320" y="208" text-anchor="middle" fill="var(--text-secondary)" font-size="11">Updrafts + Downdrafts + ⚡</text>

        <!-- Stage 3 -->
        <rect x="434" y="42" width="186" height="182" rx="12" fill="var(--bg-card)" stroke="var(--accent-emerald)" stroke-width="1.5"/>
        <text x="527" y="64" text-anchor="middle" fill="var(--accent-emerald)" font-size="13" font-weight="800">3. Dissipating Stage</text>
        <ellipse cx="527" cy="112" rx="52" ry="20" fill="#94a3b8" fill-opacity="0.7"/>
        <line x1="527" y1="124" x2="527" y2="178" stroke="#38bdf8" stroke-width="4"/>
        <polygon points="527,188 519,174 535,174" fill="#38bdf8"/>
        <text x="527" y="208" text-anchor="middle" fill="var(--text-secondary)" font-size="11">Downdrafts cut off warm air</text>
      `, 'Three Stages of a Thunderstorm');

    case 'tornado-hurricane':
      return wrap(`
        <text x="320" y="24" text-anchor="middle" fill="var(--text-primary)" font-size="15" font-weight="800">Hurricane Structure (Saffir-Simpson) vs. Tornado (EF Scale)</text>
        <rect x="20" y="40" width="320" height="184" rx="12" fill="var(--bg-card)" stroke="var(--accent-cyan)" stroke-width="2"/>
        <text x="180" y="62" text-anchor="middle" fill="var(--accent-cyan)" font-size="13" font-weight="800">🌀 Hurricane Cross-Section (Cat 1–5)</text>
        <rect x="34" y="180" width="292" height="32" rx="6" fill="#0284c7" fill-opacity="0.75"/>
        <text x="180" y="201" text-anchor="middle" fill="#ffffff" font-size="11" font-weight="700">Warm Ocean Fuel (≥ 80°F / 27°C) + Storm Surge</text>
        <path d="M 48 176 L 90 95 L 152 95 L 160 176 Z" fill="#64748b"/>
        <path d="M 200 176 L 208 95 L 270 95 L 312 176 Z" fill="#64748b"/>
        <text x="180" y="138" text-anchor="middle" fill="var(--accent-gold)" font-size="13" font-weight="800">CALM EYE</text>
        <text x="118" y="142" text-anchor="middle" fill="#ffffff" font-size="11" font-weight="800">Eyewall</text>
        <text x="242" y="142" text-anchor="middle" fill="#ffffff" font-size="11" font-weight="800">Eyewall</text>
        <text x="180" y="84" text-anchor="middle" fill="var(--text-secondary)" font-size="10">Strongest winds ring the Eye!</text>

        <rect x="356" y="40" width="264" height="184" rx="12" fill="var(--bg-card)" stroke="var(--accent-coral)" stroke-width="2"/>
        <text x="488" y="62" text-anchor="middle" fill="var(--accent-coral)" font-size="13" font-weight="800">🌪️ Tornado (EF0–EF5)</text>
        <ellipse cx="488" cy="92" rx="88" ry="18" fill="#475569"/>
        <polygon points="448,106 528,106 496,192 480,192" fill="#94a3b8"/>
        <rect x="370" y="192" width="236" height="20" rx="5" fill="var(--svg-land)"/>
        <text x="488" y="150" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="800">Vortex</text>
        <text x="488" y="206" text-anchor="middle" fill="var(--text-primary)" font-size="10" font-weight="700">EF0 (65–85) → EF5 (&gt; 200 mph)</text>
      `, 'Hurricane Cross-Section and Tornado Funnel');

    case 'weather-map':
      return wrap(`
        <text x="320" y="24" text-anchor="middle" fill="var(--text-primary)" font-size="15" font-weight="800">Official NWS Surface Weather Map Symbols</text>
        <rect x="20" y="42" width="290" height="84" rx="10" fill="var(--bg-card)" stroke="var(--border-color)"/>
        <line x1="42" y1="78" x2="265" y2="78" stroke="#3b82f6" stroke-width="5"/>
        <polygon points="88,78 74,60 102,60" fill="#3b82f6"/>
        <polygon points="154,78 140,60 168,60" fill="#3b82f6"/>
        <polygon points="220,78 206,60 234,60" fill="#3b82f6"/>
        <text x="165" y="108" text-anchor="middle" fill="var(--text-primary)" font-size="13" font-weight="800">Cold Front (Triangles point travel direction)</text>

        <rect x="330" y="42" width="290" height="84" rx="10" fill="var(--bg-card)" stroke="var(--border-color)"/>
        <line x1="352" y1="78" x2="575" y2="78" stroke="#ef4444" stroke-width="5"/>
        <path d="M 384 78 A 14 14 0 0 1 412 78 Z" fill="#ef4444"/>
        <path d="M 454 78 A 14 14 0 0 1 482 78 Z" fill="#ef4444"/>
        <path d="M 524 78 A 14 14 0 0 1 552 78 Z" fill="#ef4444"/>
        <text x="475" y="108" text-anchor="middle" fill="var(--text-primary)" font-size="13" font-weight="800">Warm Front (Semicircles point travel direction)</text>

        <rect x="20" y="138" width="290" height="84" rx="10" fill="var(--bg-card)" stroke="var(--border-color)"/>
        <line x1="42" y1="176" x2="265" y2="176" stroke="#8b5cf6" stroke-width="5"/>
        <path d="M 72 176 A 13 13 0 0 1 98 176 Z" fill="#ef4444"/>
        <polygon points="148,176 135,194 161,194" fill="#3b82f6"/>
        <path d="M 196 176 A 13 13 0 0 1 222 176 Z" fill="#ef4444"/>
        <text x="165" y="210" text-anchor="middle" fill="var(--text-primary)" font-size="13" font-weight="800">Stationary Front (Stalled — rain risk!)</text>

        <rect x="330" y="138" width="140" height="84" rx="10" fill="var(--bg-card)" stroke="#3b82f6" stroke-width="2"/>
        <text x="400" y="182" text-anchor="middle" fill="#3b82f6" font-size="34" font-weight="900">H</text>
        <text x="400" y="208" text-anchor="middle" fill="var(--text-secondary)" font-size="11" font-weight="700">High = Fair/Clear</text>

        <rect x="480" y="138" width="140" height="84" rx="10" fill="var(--bg-card)" stroke="#ef4444" stroke-width="2"/>
        <text x="550" y="182" text-anchor="middle" fill="#ef4444" font-size="34" font-weight="900">L</text>
        <text x="550" y="208" text-anchor="middle" fill="var(--text-secondary)" font-size="11" font-weight="700">Low = Clouds/Storm</text>
      `, 'Official NWS Surface Weather Map Symbols');

    case 'watch-warning':
      return wrap(`
        <text x="320" y="26" text-anchor="middle" fill="var(--text-primary)" font-size="16" font-weight="800">NWS Alert Levels — The Famous Taco Rule!</text>
        <rect x="20" y="48" width="188" height="170" rx="12" fill="var(--bg-card)" stroke="var(--accent-cyan)" stroke-width="2"/>
        <text x="114" y="80" text-anchor="middle" fill="var(--accent-cyan)" font-size="15" font-weight="800">ℹ️ ADVISORY</text>
        <text x="114" y="114" text-anchor="middle" font-size="30">⚠️</text>
        <text x="114" y="148" text-anchor="middle" fill="var(--text-primary)" font-size="12" font-weight="700">Use Caution</text>
        <text x="114" y="170" text-anchor="middle" fill="var(--text-secondary)" font-size="11">Less severe hazard;</text>
        <text x="114" y="186" text-anchor="middle" fill="var(--text-secondary)" font-size="11">inconvenience / slippery</text>

        <rect x="226" y="48" width="188" height="170" rx="12" fill="var(--bg-card)" stroke="var(--accent-gold)" stroke-width="2.5"/>
        <text x="320" y="80" text-anchor="middle" fill="var(--accent-gold)" font-size="15" font-weight="800">👀 WATCH</text>
        <text x="320" y="114" text-anchor="middle" font-size="30">🧀🍅🥬</text>
        <text x="320" y="148" text-anchor="middle" fill="var(--text-primary)" font-size="12" font-weight="700">Be Prepared!</text>
        <text x="320" y="170" text-anchor="middle" fill="var(--text-secondary)" font-size="11">Ingredients on counter;</text>
        <text x="320" y="186" text-anchor="middle" fill="var(--text-secondary)" font-size="11">storm POSSIBLE (wide area)</text>

        <rect x="432" y="48" width="188" height="170" rx="12" fill="var(--bg-card)" stroke="var(--accent-coral)" stroke-width="2.5"/>
        <text x="526" y="80" text-anchor="middle" fill="var(--accent-coral)" font-size="15" font-weight="800">🚨 WARNING</text>
        <text x="526" y="114" text-anchor="middle" font-size="30">🌮🚨</text>
        <text x="526" y="148" text-anchor="middle" fill="var(--text-primary)" font-size="12" font-weight="700">Take Action NOW!</text>
        <text x="526" y="170" text-anchor="middle" fill="var(--text-secondary)" font-size="11">Taco is on your plate;</text>
        <text x="526" y="186" text-anchor="middle" fill="var(--text-secondary)" font-size="11">storm HAPPENING / IMMINENT</text>
      `, 'Watch vs Warning vs Advisory Diagram');

    case 'nc-coastal-erosion':
      return wrap(`
        <text x="320" y="24" text-anchor="middle" fill="var(--text-primary)" font-size="15" font-weight="800">NC Outer Banks Barrier Island Erosion (Hurricane Isabel 2003)</text>
        <rect x="20" y="42" width="290" height="178" rx="10" fill="var(--svg-water)"/>
        <path d="M 20 156 Q 110 118 190 144 Q 250 156 310 150 L 310 220 L 20 220 Z" fill="#fcd34d"/>
        <rect x="175" y="148" width="60" height="12" fill="#334155"/>
        <text x="205" y="174" text-anchor="middle" fill="#0f172a" font-size="10" font-weight="800">NC-12 Road</text>
        <text x="165" y="68" text-anchor="middle" fill="#ffffff" font-size="13" font-weight="800">BEFORE: Grassy Dunes Buffer Waves</text>

        <rect x="330" y="42" width="290" height="178" rx="10" fill="var(--svg-water)"/>
        <path d="M 330 164 L 420 164 L 430 220 L 330 220 Z" fill="#fcd34d"/>
        <path d="M 520 164 L 620 164 L 620 220 L 510 220 Z" fill="#fcd34d"/>
        <text x="475" y="170" text-anchor="middle" fill="#ffffff" font-size="12" font-weight="800">2,000-ft Breach</text>
        <text x="475" y="188" text-anchor="middle" fill="#fde047" font-size="11" font-weight="700">("Isabel Inlet")</text>
        <text x="475" y="68" text-anchor="middle" fill="#ffffff" font-size="13" font-weight="800">AFTER: Storm Surge Cuts New Inlet</text>
      `, 'North Carolina Outer Banks Barrier Island Erosion');

    case 'weather-tools':
      return wrap(`
        <text x="320" y="24" text-anchor="middle" fill="var(--text-primary)" font-size="15" font-weight="800">9 Essential Meteorologist Tools (UCAR SciEd &amp; NWS)</text>
        ${[
          { x: 20, y: 40, t: '🌡️ Thermometer', d: 'Temperature' },
          { x: 226, y: 40, t: '⏲️ Barometer', d: 'Air Pressure' },
          { x: 432, y: 40, t: '💨 Anemometer', d: 'Wind Speed' },
          { x: 20, y: 102, t: '🧭 Wind Vane', d: 'Wind Direction' },
          { x: 226, y: 102, t: '💧 Hygrometer', d: 'Humidity' },
          { x: 432, y: 102, t: '🌧️ Rain Gauge', d: 'Liquid Rainfall' },
          { x: 20, y: 164, t: '📡 Doppler Radar', d: 'Rain/Hail & Rotation' },
          { x: 226, y: 164, t: '🛰️ Satellite', d: 'Space Cloud Tracking' },
          { x: 432, y: 164, t: '🎈 Balloon/Radiosonde', d: 'Upper-Air Data' }
        ].map(b => `
          <rect x="${b.x}" y="${b.y}" width="188" height="52" rx="10" fill="var(--bg-card)" stroke="var(--accent-cyan)" stroke-width="1.5"/>
          <text x="${b.x + 94}" y="${b.y + 22}" text-anchor="middle" fill="var(--text-primary)" font-size="12" font-weight="800">${b.t}</text>
          <text x="${b.x + 94}" y="${b.y + 41}" text-anchor="middle" fill="var(--accent-gold)" font-size="11" font-weight="700">${b.d}</text>
        `).join('')}
      `, 'Nine Meteorologist Instruments');

    default:
      return renderGenericTopicVisual(key);
  }
}

function renderGenericTopicVisual(key) {
  const configs = {
    'storm-compare': {
      title: 'Comparing Storms: Size, Duration & Warning Time',
      cols: [
        { icon: '🌪️', h: 'Tornado', l1: 'Width: Narrow (yds–2 mi)', l2: 'Time: Minutes' },
        { icon: '🌀', h: 'Hurricane', l1: 'Width: Hundreds of miles', l2: 'Time: Days to Weeks' },
        { icon: '❄️', h: 'Blizzard', l1: 'Wind ≥ 35 mph + Snow', l2: 'Time: ≥ 3 Hours' }
      ]
    },
    'safety-rules': {
      title: 'Verified Life-Saving Safety Slogans (NOAA & Ready.gov)',
      cols: [
        { icon: '⚡', h: 'Lightning', l1: 'When Thunder Roars,', l2: 'Go Indoors! (Wait 30m)' },
        { icon: '🌪️', h: 'Tornado', l1: 'Go LOW, Go CENTER,', l2: 'Cover Head & Neck!' },
        { icon: '🌊', h: 'Flood', l1: 'Turn Around, Don\'t Drown!', l2: '12 in floats most cars' }
      ]
    },
    'community-impacts': {
      title: 'How Severe Weather Impacts Communities & Homes',
      cols: [
        { icon: '💡', h: 'Power Grid', l1: 'Wind & ice snap lines', l2: 'Use flashlights/radio' },
        { icon: '🏫', h: 'Schools & Roads', l1: 'Floods wash bridges', l2: 'Safe closures & drills' },
        { icon: '🏠', h: 'Resilient Homes', l1: 'Elevated coastal stilts', l2: 'Roof hurricane straps' }
      ]
    },
    'env-effects': {
      title: 'Environmental Impacts of Severe Storms',
      cols: [
        { icon: '🌊', h: 'Flood Runoff', l1: 'Washes topsoil & trash', l2: 'Pollutes creeks/rivers' },
        { icon: '🌬️', h: 'Extreme Wind', l1: 'Uproots forest canopies', l2: 'Snaps large branches' },
        { icon: '🔥', h: 'Lightning', l1: '50,000°F strike heat', l2: 'Can ignite dry woods' }
      ]
    },
    'habitats-wildlife': {
      title: 'Impacts on Plants, Animals & Habitats',
      cols: [
        { icon: '🐦', h: 'Shelter Loss', l1: 'Nests & burrows damaged', l2: 'Animals sense pressure' },
        { icon: '🌿', h: 'Saltwater Surge', l1: 'Harms freshwater marshes', l2: 'Floods drown plant roots' },
        { icon: '🐢', h: 'Coastal Nests', l1: 'Waves erode dune nests', l2: 'Teams monitor beaches' }
      ]
    },
    'community-prep': {
      title: 'Community Preparedness: Before → During → After',
      cols: [
        { icon: '📋', h: 'Before', l1: 'Clear storm drains', l2: 'Map evacuation routes' },
        { icon: '🏥', h: 'During', l1: 'Open public shelters', l2: 'Live NWS radio alerts' },
        { icon: '🚧', h: 'After', l1: 'Inspect bridges & wires', l2: 'Restore power & water' }
      ]
    },
    'data-patterns': {
      title: 'Reading Weather Trends in Data Tables',
      cols: [
        { icon: '📉', h: 'Falling Pressure', l1: 'e.g. 1018 → 1001 mb', l2: 'Storm / Front Coming!' },
        { icon: '📈', h: 'Rising Pressure', l1: 'e.g. 1001 → 1020 mb', l2: 'Fair Skies Returning' },
        { icon: '📅', h: 'Weather vs Climate', l1: 'Weather = Today', l2: 'Climate = 30+ yr Avg' }
      ]
    },
    'emergency-kit': {
      title: 'Ready.gov Kids 3-Day Emergency Supply Kit',
      cols: [
        { icon: '💧', h: 'Water & Food', l1: '1 gal/person/day (3d)', l2: 'Cans + manual opener' },
        { icon: '📻', h: 'Light & Alerts', l1: 'Flashlight + batteries', l2: 'NOAA Weather Radio' },
        { icon: '🩹', h: 'Care & Signal', l1: 'First Aid + Whistle', l2: 'Sturdy shoes + games' }
      ]
    },
    'nc-real-storms': {
      title: 'North Carolina Real Storm Case Studies (NOAA/NWS)',
      cols: [
        { icon: '🌧️', h: 'Florence (2018)', l1: 'Stalled over SE NC', l2: '20–36 in record rain!' },
        { icon: '🏝️', h: 'Isabel (2003)', l1: 'Cat 2 Outer Banks hit', l2: '2,000-ft Hatteras breach' },
        { icon: '🌊', h: 'Gulf Stream', l1: 'Warm Atlantic current', l2: 'Fuels NC coastal storms' }
      ]
    },
    'problem-solving': {
      title: '4-Step NCSO Station Problem-Solving Method',
      cols: [
        { icon: '🔎', h: '1–2. Read & Units', l1: 'Check title & legend', l2: 'Note mph, °F, mb, in' },
        { icon: '📊', h: '3. Find Pattern', l1: 'Compare rows/trends', l2: 'Trace front arrows' },
        { icon: '🤝', h: '4. Partner Check', l1: 'Partner A reads clue', l2: 'Partner B verifies rule' }
      ]
    }
  };

  const c = configs[key] || configs['problem-solving'];
  return `
    <svg viewBox="0 0 640 220" role="img" aria-label="${c.title}" xmlns="http://www.w3.org/2000/svg">
      <rect width="640" height="220" rx="12" fill="var(--svg-panel)"/>
      <text x="320" y="28" text-anchor="middle" fill="var(--text-primary)" font-size="15" font-weight="800">${c.title}</text>
      ${c.cols.map((col, idx) => {
        const x = 22 + idx * 204;
        return `
          <rect x="${x}" y="48" width="188" height="152" rx="12" fill="var(--bg-card)" stroke="var(--accent-cyan)" stroke-width="1.5"/>
          <text x="${x + 94}" y="90" text-anchor="middle" font-size="34">${col.icon}</text>
          <text x="${x + 94}" y="124" text-anchor="middle" fill="var(--accent-gold)" font-size="14" font-weight="800">${col.h}</text>
          <text x="${x + 94}" y="152" text-anchor="middle" fill="var(--text-primary)" font-size="12" font-weight="700">${col.l1}</text>
          <text x="${x + 94}" y="174" text-anchor="middle" fill="var(--text-secondary)" font-size="11.5">${col.l2}</text>
        `;
      }).join('')}
    </svg>`;
}

export function renderStationVisual(visualKey) {
  switch (visualKey) {
    case 'station-weather-map':
      return `
        <svg viewBox="0 0 640 250" role="img" aria-label="North Carolina Surface Weather Map" xmlns="http://www.w3.org/2000/svg">
          <rect width="640" height="250" rx="12" fill="var(--svg-panel)"/>
          <rect x="14" y="14" width="612" height="222" rx="10" fill="var(--svg-sky)"/>
          <!-- Simplified NC silhouette -->
          <path d="M 110 155 L 220 82 L 510 82 L 560 120 L 500 184 L 385 198 L 280 165 L 150 175 Z" fill="var(--svg-land)" fill-opacity="0.7" stroke="var(--border-strong)" stroke-width="2"/>
          <!-- Atlantic Ocean -->
          <text x="565" y="182" text-anchor="middle" fill="var(--accent-cyan)" font-size="12" font-weight="800">Atlantic</text>
          <text x="565" y="198" text-anchor="middle" fill="var(--accent-cyan)" font-size="12" font-weight="800">Ocean</text>
          <!-- Blue H over Tennessee -->
          <text x="72" y="114" text-anchor="middle" fill="#3b82f6" font-size="40" font-weight="900">H</text>
          <text x="72" y="134" text-anchor="middle" fill="var(--text-primary)" font-size="11" font-weight="700">1024 mb</text>
          <!-- Cold Front approaching Raleigh -->
          <path d="M 278 46 Q 294 118 258 202" fill="none" stroke="#3b82f6" stroke-width="5"/>
          <polygon points="295,78 282,70 282,88" fill="#3b82f6"/>
          <polygon points="300,122 287,114 287,132" fill="#3b82f6"/>
          <polygon points="285,166 272,158 272,176" fill="#3b82f6"/>
          <!-- Stationary Front near Wilmington -->
          <path d="M 380 208 Q 455 204 532 178" fill="none" stroke="#8b5cf6" stroke-width="4.5"/>
          <path d="M 412 206 A 10 10 0 0 1 432 206 Z" fill="#ef4444"/>
          <polygon points="468,197 458,211 478,211" fill="#3b82f6"/>
          <path d="M 492 190 A 10 10 0 0 1 512 184 Z" fill="#ef4444"/>
          <!-- Red L -->
          <text x="355" y="62" text-anchor="middle" fill="#ef4444" font-size="34" font-weight="900">L</text>
          <!-- Cities -->
          <circle cx="176" cy="144" r="5" fill="#fbbf24"/><text x="176" y="134" text-anchor="middle" fill="var(--text-primary)" font-size="11" font-weight="800">Asheville</text>
          <circle cx="372" cy="120" r="6" fill="#fbbf24"/><text x="372" y="109" text-anchor="middle" fill="var(--text-primary)" font-size="12" font-weight="800">Raleigh</text>
          <circle cx="468" cy="182" r="5" fill="#fbbf24"/><text x="468" y="172" text-anchor="middle" fill="var(--text-primary)" font-size="11" font-weight="800">Wilmington</text>
          <!-- Compass -->
          <text x="588" y="42" text-anchor="middle" fill="var(--text-primary)" font-size="12" font-weight="800">N ↑</text>
          <text x="588" y="56" text-anchor="middle" fill="var(--text-muted)" font-size="10">W ← → E</text>
        </svg>`;

    case 'station-data-table':
      return `
        <div class="card-subtle">
          <strong style="color:var(--accent-cyan);">📊 Piedmont Elementary Weather Station Log (July 14)</strong>
          <div style="overflow-x:auto;">
            <table class="weather-table">
              <thead>
                <tr><th>Time</th><th>Temp (°F)</th><th>Humidity (%)</th><th>Air Pressure (mb)</th><th>Wind</th><th>Rain (in)</th></tr>
              </thead>
              <tbody>
                <tr><td>9:00 AM</td><td>78°F</td><td>60%</td><td>1018 mb</td><td>6 mph S</td><td>0.0 in</td></tr>
                <tr><td>12:00 PM</td><td>82°F</td><td>74%</td><td>1011 mb</td><td>14 mph SW</td><td>0.0 in</td></tr>
                <tr><td><strong>3:00 PM</strong></td><td><strong>84°F</strong></td><td><strong>86%</strong></td><td><strong>1001 mb</strong></td><td><strong>28 mph SW</strong></td><td>0.1 in</td></tr>
                <tr><td><strong>6:00 PM</strong></td><td><strong>66°F</strong></td><td>58%</td><td><strong>1009 mb</strong></td><td><strong>14 mph NW</strong></td><td><strong>1.4 in</strong></td></tr>
              </tbody>
            </table>
          </div>
        </div>`;

    case 'station-scales':
      return `
        <div class="grid-2">
          <div class="card-subtle">
            <strong style="color:var(--accent-cyan);">🌀 Saffir-Simpson Hurricane Wind Scale (NHC)</strong>
            <table class="weather-table">
              <thead><tr><th>Category</th><th>1-Min Sustained Winds</th><th>Major?</th></tr></thead>
              <tbody>
                <tr><td>Cat 1</td><td>74–95 mph</td><td>No</td></tr>
                <tr><td>Cat 2</td><td>96–110 mph</td><td>No</td></tr>
                <tr><td>Cat 3</td><td>111–129 mph</td><td>Yes</td></tr>
                <tr><td>Cat 4</td><td>130–156 mph</td><td>Yes</td></tr>
                <tr><td>Cat 5</td><td>≥ 157 mph</td><td>Yes</td></tr>
              </tbody>
            </table>
          </div>
          <div class="card-subtle">
            <strong style="color:var(--accent-coral);">🌪️ Enhanced Fujita (EF) Tornado Scale (NWS)</strong>
            <table class="weather-table">
              <thead><tr><th>Rating</th><th>3-Sec Gust Estimate</th><th>Damage</th></tr></thead>
              <tbody>
                <tr><td>EF0</td><td>65–85 mph</td><td>Light</td></tr>
                <tr><td>EF1</td><td>86–110 mph</td><td>Moderate</td></tr>
                <tr><td>EF2</td><td>111–135 mph</td><td>Significant</td></tr>
                <tr><td>EF3</td><td>136–165 mph</td><td>Severe</td></tr>
                <tr><td>EF4 / EF5</td><td>166–200 / &gt; 200 mph</td><td>Devastating+</td></tr>
              </tbody>
            </table>
          </div>
        </div>`;

    case 'station-nc-case':
      return `
        <svg viewBox="0 0 640 220" role="img" aria-label="Hurricane Florence 2018 NC Rainfall Chart" xmlns="http://www.w3.org/2000/svg">
          <rect width="640" height="220" rx="12" fill="var(--svg-panel)"/>
          <text x="320" y="26" text-anchor="middle" fill="var(--text-primary)" font-size="15" font-weight="800">Hurricane Florence (Sept 2018) — Sample NC Rainfall Totals (NOAA/NWS)</text>
          <line x1="80" y1="180" x2="600" y2="180" stroke="var(--text-muted)" stroke-width="2"/>
          <line x1="80" y1="45" x2="80" y2="180" stroke="var(--text-muted)" stroke-width="2"/>
          ${[
            { label: 'Wilmington', val: 23, x: 135, col: '#38bdf8' },
            { label: 'Swansboro', val: 34, x: 300, col: '#0284c7' },
            { label: 'Elizabethtown', val: 36, x: 465, col: '#fbbf24' }
          ].map(b => {
            const h = Math.round((b.val / 40) * 125);
            const y = 180 - h;
            return `
              <rect x="${b.x}" y="${y}" width="86" height="${h}" rx="6" fill="${b.col}"/>
              <text x="${b.x + 43}" y="${y - 8}" text-anchor="middle" fill="var(--text-primary)" font-size="13" font-weight="800">~${b.val} in</text>
              <text x="${b.x + 43}" y="200" text-anchor="middle" fill="var(--text-secondary)" font-size="12" font-weight="700">${b.label}</text>
            `;
          }).join('')}
          <text x="32" y="116" text-anchor="middle" fill="var(--text-muted)" font-size="11" transform="rotate(-90 32 116)">Rainfall (inches)</text>
        </svg>`;

    case 'station-thresholds': return renderTopicDiagram('storm-characteristics');
    case 'station-front-cross': return renderTopicDiagram('air-masses-fronts');
    case 'station-tstorm-lab': return renderTopicDiagram('thunderstorm-stages');
    case 'station-alerts': return renderTopicDiagram('watch-warning');
    case 'station-tools': return renderTopicDiagram('weather-tools');
    case 'station-impacts': return renderTopicDiagram('nc-coastal-erosion');
    default: return '';
  }
}

export function renderBeforeAfterScene(sceneKey, mode = 'before') {
  const isAfter = mode === 'after';
  const scenes = {
    'outer-banks': isAfter
      ? `<rect width="640" height="220" fill="#075985"/>
         <path d="M 0 148 L 210 148 L 228 220 L 0 220 Z" fill="#d97706"/>
         <path d="M 418 148 L 640 148 L 640 220 L 400 220 Z" fill="#d97706"/>
         <path d="M 220 132 Q 318 106 410 132" fill="none" stroke="#bae6fd" stroke-width="6"/>
         <text x="320" y="176" text-anchor="middle" fill="#fde047" font-size="16" font-weight="800">🌊 NEW 2,000-FT INLET BREACH!</text>
         <text x="320" y="34" text-anchor="middle" fill="#ffffff" font-size="15" font-weight="800">AFTER STORM: Dunes Eroded &amp; Highway NC-12 Washed Out</text>`
      : `<rect width="640" height="220" fill="#0ea5e9"/>
         <rect x="0" y="136" width="640" height="84" fill="#fcd34d"/>
         <path d="M 40 136 Q 110 100 180 136 Q 260 106 340 136 Q 430 102 520 136" fill="#16a34a"/>
         <rect x="0" y="168" width="640" height="16" fill="#334155"/>
         <line x1="0" y1="176" x2="640" y2="176" stroke="#fde047" stroke-width="2" stroke-dasharray="16 12"/>
         <text x="320" y="34" text-anchor="middle" fill="#ffffff" font-size="15" font-weight="800">BEFORE STORM: Healthy Grassy Dunes Protect Barrier Island</text>`,

    'tornado-path': isAfter
      ? `<rect width="640" height="220" fill="#334155"/>
         <rect x="0" y="150" width="640" height="70" fill="#3f6212"/>
         <rect x="230" y="150" width="180" height="70" fill="#78350f"/>
         <line x1="255" y1="170" x2="310" y2="142" stroke="#92400e" stroke-width="8"/>
         <line x1="375" y1="175" x2="325" y2="146" stroke="#92400e" stroke-width="8"/>
         <rect x="280" y="122" width="76" height="44" fill="#cbd5e1"/>
         <text x="320" y="106" text-anchor="middle" fill="#fb7185" font-size="13" font-weight="800">Roof Stripped &amp; Twisted Pines</text>
         <rect x="52" y="116" width="70" height="48" fill="#e2e8f0"/><polygon points="44,116 87,88 130,116" fill="#dc2626"/>
         <text x="87" y="182" text-anchor="middle" fill="#bbf7d0" font-size="11" font-weight="700">Intact Neighbor</text>
         <text x="320" y="32" text-anchor="middle" fill="#ffffff" font-size="15" font-weight="800">AFTER STORM: Sharp Narrow Swirl Path of Damage</text>`
      : `<rect width="640" height="220" fill="#38bdf8"/>
         <rect x="0" y="150" width="640" height="70" fill="#22c55e"/>
         ${[90, 210, 320, 440, 545].map(x => `<polygon points="${x},80 ${x-26},150 ${x+26},150" fill="#15803d"/>`).join('')}
         <rect x="275" y="116" width="84" height="48" fill="#f8fafc"/><polygon points="266,116 317,84 368,116" fill="#b91c1c"/>
         <text x="320" y="32" text-anchor="middle" fill="#0f172a" font-size="15" font-weight="800">BEFORE STORM: Calm Pine Forest &amp; Intact Neighborhood</text>`,

    'flash-flood': isAfter
      ? `<rect width="640" height="220" fill="#475569"/>
         <path d="M 0 110 Q 170 120 260 164 L 0 220 Z" fill="#78350f"/>
         <path d="M 640 110 Q 470 120 380 164 L 640 220 Z" fill="#78350f"/>
         <rect x="130" y="148" width="380" height="72" fill="#92400e"/>
         <path d="M 150 176 Q 230 164 310 176 Q 390 188 490 176" fill="none" stroke="#fde68a" stroke-width="4"/>
         <text x="320" y="198" text-anchor="middle" fill="#fef3c7" font-size="14" font-weight="800">Muddy Raging Water + Washed-Out Bridge &amp; Gullies</text>
         <text x="320" y="32" text-anchor="middle" fill="#ffffff" font-size="15" font-weight="800">AFTER STORM: Rapid Flash Flood &amp; Hillside Erosion</text>`
      : `<rect width="640" height="220" fill="#7dd3fc"/>
         <path d="M 0 116 Q 190 132 278 174 L 0 220 Z" fill="#16a34a"/>
         <path d="M 640 116 Q 450 132 362 174 L 640 220 Z" fill="#16a34a"/>
         <rect x="274" y="168" width="92" height="52" fill="#0284c7"/>
         <rect x="258" y="158" width="124" height="12" rx="4" fill="#92400e"/>
         <text x="320" y="32" text-anchor="middle" fill="#0f172a" font-size="15" font-weight="800">BEFORE STORM: Clear Mountain Creek &amp; Grassy Hillsides</text>`,

    'blizzard-town': isAfter
      ? `<rect width="640" height="220" fill="#94a3b8"/>
         <path d="M 0 156 Q 160 118 320 152 Q 490 120 640 158 L 640 220 L 0 220 Z" fill="#f8fafc"/>
         <line x1="60" y1="70" x2="580" y2="120" stroke="#e2e8f0" stroke-width="4" stroke-dasharray="10 10"/>
         <line x1="90" y1="100" x2="600" y2="145" stroke="#ffffff" stroke-width="4" stroke-dasharray="10 10"/>
         <text x="320" y="190" text-anchor="middle" fill="#0f172a" font-size="14" font-weight="800">4-ft Snowdrifts • Visibility &lt; 1/4 Mile • Winds 40 mph</text>
         <text x="320" y="32" text-anchor="middle" fill="#0f172a" font-size="15" font-weight="800">AFTER STORM: Whiteout Snowdrifts &amp; Downed Ice Branches</text>`
      : `<rect width="640" height="220" fill="#38bdf8"/>
         <rect x="0" y="154" width="640" height="66" fill="#475569"/>
         <line x1="0" y1="186" x2="640" y2="186" stroke="#fbbf24" stroke-width="3" stroke-dasharray="18 14"/>
         <polygon points="120,86 85,154 155,154" fill="#15803d"/>
         <polygon points="520,86 485,154 555,154" fill="#15803d"/>
         <text x="320" y="32" text-anchor="middle" fill="#0f172a" font-size="15" font-weight="800">BEFORE STORM: Clear Mountain Highway &amp; Crisp Morning</text>`,

    'hail-lightning': isAfter
      ? `<rect width="640" height="220" fill="#1e293b"/>
         <rect x="0" y="158" width="640" height="62" fill="#4d7c0f"/>
         <polygon points="480,44 452,102 474,102 460,154 504,90 482,90" fill="#fde047"/>
         ${[90, 140, 200, 250, 310, 360].map(x => `<circle cx="${x}" cy="176" r="8" fill="#e2e8f0" stroke="#94a3b8"/>`).join('')}
         <text x="230" y="138" text-anchor="middle" fill="#f8fafc" font-size="13" font-weight="800">1.25-in Hail + 62 mph Wind Shreds Crops</text>
         <text x="320" y="30" text-anchor="middle" fill="#fde047" font-size="15" font-weight="800">AFTER STORM: Quarter-Sized Hail &amp; Split Oak Tree</text>`
      : `<rect width="640" height="220" fill="#60a5fa"/>
         <rect x="0" y="158" width="640" height="62" fill="#22c55e"/>
         ${[80, 130, 180, 230, 280, 330].map(x => `<rect x="${x}" y="122" width="12" height="44" rx="4" fill="#15803d"/>`).join('')}
         <circle cx="490" cy="112" r="38" fill="#166534"/><rect x="482" y="144" width="16" height="30" fill="#78350f"/>
         <text x="320" y="32" text-anchor="middle" fill="#0f172a" font-size="15" font-weight="800">BEFORE STORM: Healthy Summer Crops &amp; Tall Oak Grove</text>`
  };

  return `
    <svg viewBox="0 0 640 220" role="img" aria-label="${sceneKey} ${mode}" xmlns="http://www.w3.org/2000/svg">
      ${scenes[sceneKey] || scenes['outer-banks']}
    </svg>`;
}

// Interactive 2D Live Storm Lab Canvas Simulator (Theme-Synchronized)
export class LiveWeatherSimulator {
  constructor(canvas, onTelemetry) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.onTelemetry = onTelemetry;
    this.oceanTemp = 82;   // °F
    this.pressure = 1004;  // mb
    this.moisture = 78;    // %
    this.rafId = null;
    this.t = 0;
    this.particles = Array.from({ length: 48 }, () => ({
      x: Math.random(),
      y: Math.random(),
      speed: 0.4 + Math.random() * 0.9,
      angle: Math.random() * Math.PI * 2
    }));
  }

  setParams({ oceanTemp, pressure, moisture }) {
    if (oceanTemp !== undefined) this.oceanTemp = Number(oceanTemp);
    if (pressure !== undefined) this.pressure = Number(pressure);
    if (moisture !== undefined) this.moisture = Number(moisture);
    this.emitTelemetry();
  }

  getClassification() {
    // Verified NOAA/NHC/NWS physical relationships
    const pressureDrop = Math.max(0, 1020 - this.pressure);
    const estWind = Math.round(8 + pressureDrop * 2.1 + (this.oceanTemp >= 80 ? (this.oceanTemp - 79) * 2.2 : 0));
    if (this.oceanTemp >= 80 && this.pressure <= 985 && this.moisture >= 75) {
      let cat = 'Category 1';
      if (estWind >= 157) cat = 'Category 5 (Major)';
      else if (estWind >= 130) cat = 'Category 4 (Major)';
      else if (estWind >= 111) cat = 'Category 3 (Major)';
      else if (estWind >= 96) cat = 'Category 2';
      return {
        type: `🌀 Hurricane Engine Active — ${cat}`,
        wind: Math.max(74, estWind),
        alert: 'Hurricane Warning / Watch Conditions (NOAA/NHC)',
        color: '#fb7185'
      };
    }
    if (this.pressure <= 1005 && this.moisture >= 65) {
      const severe = estWind >= 58;
      return {
        type: severe ? '⛈️ Severe Thunderstorm Possible' : '🌩️ Developing / Mature Thunderstorm',
        wind: estWind,
        alert: severe ? 'Gusts ≥ 58 mph meet NWS Severe criteria!' : 'Lightning present — When Thunder Roars, Go Indoors!',
        color: '#fbbf24'
      };
    }
    return {
      type: '☀️ High Pressure / Fair Skies',
      wind: Math.min(15, estWind),
      alert: 'Sinking air suppresses tall storm clouds (NOAA/NWS)',
      color: '#34d399'
    };
  }

  emitTelemetry() {
    if (this.onTelemetry) this.onTelemetry(this.getClassification());
  }

  start() {
    this.stop();
    this.emitTelemetry();
    const loop = () => {
      this.t += 0.025;
      this.draw();
      this.rafId = requestAnimationFrame(loop);
    };
    this.rafId = requestAnimationFrame(loop);
  }

  stop() {
    if (this.rafId) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
  }

  draw() {
    const canvas = this.canvas;
    if (!canvas) return;
    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    const w = Math.max(300, Math.floor(rect.width));
    const h = Math.max(200, Math.floor(rect.height));
    if (canvas.width !== Math.floor(w * dpr) || canvas.height !== Math.floor(h * dpr)) {
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
    }

    const ctx = this.ctx;
    ctx.save();
    ctx.scale(dpr, dpr);

    const styles = getComputedStyle(document.documentElement);
    const bg = styles.getPropertyValue('--canvas-bg').trim() || '#0a1428';
    const grid = styles.getPropertyValue('--canvas-grid').trim() || 'rgba(148,163,184,0.14)';
    const textCol = styles.getPropertyValue('--canvas-text').trim() || '#e2e8f0';

    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    // Subtle radar grid
    ctx.strokeStyle = grid;
    ctx.lineWidth = 1;
    for (let x = 0; x < w; x += 36) {
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke();
    }
    for (let y = 0; y < h; y += 36) {
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
    }

    const status = this.getClassification();
    const isHurricane = status.type.includes('Hurricane');
    const isStorm = status.type.includes('Thunderstorm');

    // Ocean band at bottom
    const oceanY = h - 42;
    ctx.fillStyle = this.oceanTemp >= 80 ? 'rgba(2, 132, 199, 0.72)' : 'rgba(30, 64, 175, 0.55)';
    ctx.fillRect(0, oceanY, w, 42);
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 12px system-ui, sans-serif';
    ctx.fillText(`Ocean Surface: ${this.oceanTemp}°F ${this.oceanTemp >= 80 ? '(≥ 80°F Hurricane Fuel!)' : '(Too cool for hurricanes)'}`, 14, h - 16);

    if (isHurricane) {
      // Spinning top-down/vortex bands
      const cx = w * 0.52;
      const cy = h * 0.44;
      for (let arm = 0; arm < 4; arm++) {
        ctx.beginPath();
        for (let a = 0; a < 2.9; a += 0.1) {
          const r = 18 + a * 26;
          const ang = a * 2.1 + arm * (Math.PI / 2) - this.t * 1.9;
          const px = cx + Math.cos(ang) * r;
          const py = cy + Math.sin(ang) * r * 0.68;
          if (a === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.strokeStyle = 'rgba(56, 189, 248, 0.78)';
        ctx.lineWidth = 7;
        ctx.stroke();
      }
      ctx.beginPath();
      ctx.arc(cx, cy, 14, 0, Math.PI * 2);
      ctx.fillStyle = bg;
      ctx.fill();
      ctx.strokeStyle = '#fb7185';
      ctx.lineWidth = 3;
      ctx.stroke();
      ctx.fillStyle = textCol;
      ctx.font = 'bold 11px system-ui, sans-serif';
      ctx.fillText('EYE', cx - 10, cy + 4);
    } else if (isStorm) {
      // Towering cumulonimbus cloud + animated updrafts & rain/lightning
      const cx = w * 0.5;
      ctx.fillStyle = 'rgba(100, 116, 139, 0.88)';
      ctx.beginPath();
      ctx.ellipse(cx, 66, 98, 28, 0, 0, Math.PI * 2);
      ctx.ellipse(cx - 42, 92, 58, 24, 0, 0, Math.PI * 2);
      ctx.ellipse(cx + 42, 92, 58, 24, 0, 0, Math.PI * 2);
      ctx.fill();

      // Animated raindrops
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 2;
      this.particles.forEach((p) => {
        const px = cx - 80 + p.x * 160;
        const py = 104 + ((p.y * 90 + this.t * 45 * p.speed) % (oceanY - 104));
        ctx.beginPath();
        ctx.moveTo(px, py);
        ctx.lineTo(px - 3, py + 9);
        ctx.stroke();
      });

      // Occasional lightning flash
      if (Math.sin(this.t * 5) > 0.82) {
        ctx.strokeStyle = '#fde047';
        ctx.lineWidth = 3.5;
        ctx.beginPath();
        ctx.moveTo(cx + 8, 108);
        ctx.lineTo(cx - 10, 142);
        ctx.lineTo(cx + 6, 142);
        ctx.lineTo(cx - 8, oceanY - 4);
        ctx.stroke();
      }
    } else {
      // High pressure fair sky + gentle sun
      ctx.beginPath();
      ctx.arc(w - 64, 54, 24, 0, Math.PI * 2);
      ctx.fillStyle = '#fbbf24';
      ctx.fill();
      ctx.fillStyle = '#3b82f6';
      ctx.font = '900 42px system-ui, sans-serif';
      ctx.fillText('H', w * 0.46, 108);
      ctx.fillStyle = textCol;
      ctx.font = 'bold 12px system-ui, sans-serif';
      ctx.fillText('Sinking air → Calm, Clear Skies', w * 0.34, 134);
    }

    // Live HUD overlay top-left
    ctx.fillStyle = textCol;
    ctx.font = 'bold 12px Consolas, monospace';
    ctx.fillText(`P: ${this.pressure} mb | RH: ${this.moisture}% | Est. Wind: ~${status.wind} mph`, 12, 22);

    ctx.restore();
  }
}
