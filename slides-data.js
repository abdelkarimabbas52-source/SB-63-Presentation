const SLIDES_DATA = [
  // SLIDE 1: EXACT FULL-SCREEN COVER MATCHING REFERENCE IMAGE + ROCKET & WHITE CLOUD BEHIND TEXT
  {
    id: 1,
    part: "COVER",
    title: "AETHERON — SB-63 Experimental Rocket",
    type: "cover",
    theme: "",
    render: () => `
      <div class="cover-aerospace-slide" id="coverLaunchZone">
        <!-- Ambient Orbital Arcs & Stars -->
        <svg class="cover-orbital-arcs" viewBox="0 0 1440 810" preserveAspectRatio="none">
          <defs>
            <linearGradient id="arcGlow1" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#38bdf8" stop-opacity="0"/>
              <stop offset="50%" stop-color="#38bdf8" stop-opacity="0.48"/>
              <stop offset="100%" stop-color="#0284c7" stop-opacity="0"/>
            </linearGradient>
            <linearGradient id="arcGlow2" x1="100%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stop-color="#60a5fa" stop-opacity="0"/>
              <stop offset="50%" stop-color="#60a5fa" stop-opacity="0.32"/>
              <stop offset="100%" stop-color="#1d4ed8" stop-opacity="0"/>
            </linearGradient>
          </defs>
          <path d="M-90,620 C340,690 710,310 1130,-50" fill="none" stroke="url(#arcGlow1)" stroke-width="2.6"/>
          <path d="M930,-40 C1060,260 1260,420 1540,460" fill="none" stroke="url(#arcGlow2)" stroke-width="2.8"/>
          <path d="M-60,190 C250,490 430,770 890,860" fill="none" stroke="url(#arcGlow2)" stroke-width="1.8"/>
          <circle cx="1098" cy="242" r="3.5" fill="#bae6fd" opacity="0.85"/>
          <circle cx="295" cy="555" r="2.5" fill="#7dd3fc" opacity="0.75"/>
          <circle cx="810" cy="140" r="2" fill="#e0f2fe" opacity="0.6"/>
          <circle cx="540" cy="610" r="2" fill="#e0f2fe" opacity="0.5"/>
        </svg>

        <!-- TOP LEFT: Official Université Blida 1 Calligraphic Crest + Text -->
        <div class="cover-top-left">
          <div class="blida-crest">
            <svg width="62" height="84" viewBox="0 0 100 135">
              <!-- Calligraphic Arabic/French UB1 Monogram in Crisp White -->
              <g fill="none" stroke="#ffffff" stroke-linecap="round" stroke-linejoin="round">
                <path d="M22,26 C32,12 58,12 68,24" stroke-width="6.5"/>
                <path d="M44,16 C36,36 36,64 56,82 C62,87 68,87 72,84" stroke-width="6"/>
                <path d="M40,34 C22,36 14,52 18,68 C22,82 40,90 64,86" stroke-width="6"/>
                <path d="M24,46 C34,38 48,44 46,56 C44,64 36,66 32,62" stroke-width="4.5"/>
                <circle cx="52" cy="34" r="3.8" fill="#ffffff" stroke="none"/>
                <!-- B & U Intertwined -->
                <path d="M66,28 L66,72" stroke-width="5.5"/>
                <path d="M60,28 L76,28 C86,28 88,42 76,47 C89,50 90,66 76,68 L66,68" stroke-width="5"/>
                <path d="M56,52 L56,66 C56,80 86,80 86,66 L86,52" stroke-width="5"/>
                <line x1="52" y1="52" x2="61" y2="52" stroke-width="4"/>
                <line x1="81" y1="52" x2="90" y2="52" stroke-width="4"/>
              </g>
              <text x="50" y="109" text-anchor="middle" fill="#ffffff" font-family="Georgia, 'Times New Roman', serif" font-weight="bold" font-size="16">Université</text>
              <text x="50" y="128" text-anchor="middle" fill="#ffffff" font-family="Georgia, 'Times New Roman', serif" font-weight="bold" font-size="16">Blida 1</text>
            </svg>
          </div>
          <div class="blida-text">
            <h3>SAAD DAHLEB UNIVERSITY – BLIDA 1</h3>
            <p>Institute of Aeronautics and Space Studies</p>
          </div>
        </div>

        <!-- TOP RIGHT: CIAA-ROCKETRY 2026 + Official Rocket Circle Emblem -->
        <div class="cover-top-right">
          <div class="ciaa-label">
            <span>CIAA-ROCKETRY</span>
            <strong>2026</strong>
          </div>
          <div class="ciaa-circle-icon">
            <svg width="62" height="62" viewBox="0 0 100 100">
              <circle cx="50" cy="50" r="46" fill="rgba(14, 165, 233, 0.08)" stroke="rgba(186, 230, 253, 0.45)" stroke-width="2"/>
              <!-- Outer C-arcs matching logo_aetheron_rocket.png -->
              <path d="M52,14 A36,36 0 0,0 18,64 L29,53" fill="none" stroke="#e2e8f0" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M36,84 A36,36 0 0,0 85,46 L74,57" fill="none" stroke="#e2e8f0" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/>
              <!-- Tilted Rocket Body -->
              <path d="M80,20 C64,20 51,28 45,36 L34,37 L29,46 L42,50 L50,58 L54,71 L63,66 L64,55 C72,49 80,36 80,20 Z" fill="#e2e8f0"/>
              <!-- Porthole -->
              <circle cx="63" cy="37" r="6.5" fill="#0b1f3f"/>
              <!-- Three Exhaust Streaks -->
              <line x1="20" y1="80" x2="43" y2="57" stroke="#e2e8f0" stroke-width="5.5" stroke-linecap="round"/>
              <line x1="36" y1="82" x2="49" y2="69" stroke="#e2e8f0" stroke-width="5" stroke-linecap="round"/>
            </svg>
          </div>
        </div>

        <!-- CENTER HERO LOCKUP (Exact match to reference image, strictly in front of rocket) -->
        <div class="cover-center-hero">
          <div class="aetheron-emblem-block">
            <svg class="aetheron-swoosh-svg" viewBox="0 0 460 135">
              <!-- Blue Orbital Swoosh -->
              <path d="M108 86 C84 106 104 126 164 128" fill="none" stroke="#0284c7" stroke-width="8" stroke-linecap="round"/>
              <path d="M114 76 C154 38 214 24 256 24" fill="none" stroke="#0ea5e9" stroke-width="6.5" stroke-linecap="round"/>
              <!-- White Aerospace Delta Craft -->
              <polygon points="274,8 234,54 256,54 252,68 284,40" fill="#ffffff"/>
              <polygon points="232,56 218,70 240,63" fill="#ffffff"/>
              <polygon points="258,61 250,72 268,65" fill="#38bdf8"/>
              <!-- 4-Point Star -->
              <polygon points="304,26 306,34 314,36 306,38 304,46 302,38 294,36 302,34" fill="#ffffff"/>
              <!-- Wordmark -->
              <text x="230" y="106" text-anchor="middle" fill="#ffffff" font-family="'Segoe UI', Arial, sans-serif" font-weight="900" font-size="46" letter-spacing="6">AETHERON</text>
              <!-- Sub-tagline -->
              <line x1="96" y1="124" x2="138" y2="124" stroke="#64748b" stroke-width="1.2"/>
              <text x="230" y="128" text-anchor="middle" fill="#cbd5e1" font-family="'Segoe UI', Arial, sans-serif" font-weight="600" font-size="11.5" letter-spacing="4">AEROSPACE ENGINEERING TEAM</text>
              <line x1="322" y1="124" x2="364" y2="124" stroke="#64748b" stroke-width="1.2"/>
            </svg>
          </div>

          <h1 class="cover-serif-title">
            TECHNICAL DESIGN REPORT<br/>
            SB-63 EXPERIMENTAL ROCKET
          </h1>

          <!-- Gold-Bordered Hexagonal SB-63 Pill -->
          <div class="sb63-gold-row">
            <span class="gold-line"></span>
            <div class="sb63-hex-pill">S B - 6 3</div>
            <span class="gold-line"></span>
          </div>
          <div class="cover-project-year">2026 ROCKET PROJECT</div>
        </div>

<!-- BOTTOM LEFT: PREPARED BY (Grand encadré avec box-shadow) -->
        <div class="cover-bottom-left">
          <h4>PREPARED BY:</h4>
          <ul>
            <li>1. Boudjemaa Rania</li>
            <li>2. Abbas Abdelkrim</li>
            <li>3. Brahmi Anaïs</li>
            <li>4. Saidi Malak</li>
          </ul>
        </div>

        <!-- BOTTOM CENTER: Promotion + Trapèze exact avec barres horizontales -->
        <div class="cover-bottom-center">
          <div class="promo-gold-text">Promotion: 2026/2027</div>
          <div class="trapezoid-footer-wrapper">
            <svg class="trapezoid-border-svg" viewBox="0 0 1440 110" preserveAspectRatio="none">
              <defs>
                <linearGradient id="trapFill" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stop-color="#1e3a68" stop-opacity="0.92"/>
                  <stop offset="100%" stop-color="#0b1c38" stop-opacity="0.96"/>
                </linearGradient>
                <filter id="trapGlow" x="-10%" y="-20%" width="120%" height="140%">
                  <feDropShadow dx="0" dy="-3" stdDeviation="6" flood-color="#38bdf8" flood-opacity="0.45"/>
                </filter>
              </defs>
              <!-- Forme trapézoïdale reliée aux deux lignes horizontales gauche et droite -->
              <path d="M0,78 L465,78 L508,14 Q514,6 524,6 L916,6 Q926,6 932,14 L975,78 L1440,78 L1440,110 L0,110 Z"
                    fill="url(#trapFill)"/>
              <path d="M0,78 L465,78 L508,14 Q514,6 524,6 L916,6 Q926,6 932,14 L975,78 L1440,78"
                    fill="none" stroke="#60a5fa" stroke-width="2.4" filter="url(#trapGlow)"/>
            </svg>

            <div class="bottom-pillars-dock">
              <div class="dock-item">
                <div class="dock-circle">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/>
                    <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/>
                    <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"/>
                    <path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"/>
                  </svg>
                </div>
                <span>Innovation</span>
              </div>
              <div class="dock-item">
                <div class="dock-circle">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <circle cx="12" cy="12" r="3"/>
                    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>
                  </svg>
                </div>
                <span>Engineering</span>
              </div>
              <div class="dock-item">
                <div class="dock-circle">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <circle cx="12" cy="12" r="6"/>
                    <ellipse cx="12" cy="12" rx="11" ry="4" transform="rotate(-25 12 12)"/>
                  </svg>
                </div>
                <span>Exploration</span>
              </div>
              <div class="dock-item">
                <div class="dock-circle">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/>
                    <circle cx="9" cy="7" r="4"/>
                    <path d="M22 21v-2a4 4 0 0 0-3-3.87"/>
                    <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
                  </svg>
                </div>
                <span>Teamwork</span>
              </div>
            </div>
          </div>
        </div>

        <!-- BOTTOM RIGHT: SUPERVISORS (Grand encadré avec box-shadow) -->
        <div class="cover-bottom-right">
          <h4>SUPERVISORS:</h4>
          <ul>
            <li>Dr. BENTRAD Houcine</li>
            <li>Mr. OUADAH Ilyes</li>
            <li>Mr. ABBA Juba</li>
            <li>Mr. KHODEIFA Abdelmalek</li>
          </ul>
        </div>

        <!-- BACKGROUND RIGHT: REALISTIC ROCKET + WHITE CLOUD (سحابة بيضاء) BEHIND TEXT -->
        <div class="cover-launchpad-stage" id="launchpadStage">
          <div class="launchpad-white-clouds back-clouds">
            <div class="cloud-mound c1"></div>
            <div class="cloud-mound c2"></div>
            <div class="cloud-mound c3"></div>
            <div class="cloud-mound c4"></div>
          </div>

          <div class="smoke-emitter" id="smokeEmitter"></div>

          <div class="realistic-rocket-actor" id="heroRocket" title="Click to Ignite & Launch SB-63">
            <svg width="240" height="490" viewBox="0 0 230 470">
              <defs>
                <linearGradient id="fuselageCyl" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stop-color="#64748b"/>
                  <stop offset="18%" stop-color="#cbd5e1"/>
                  <stop offset="42%" stop-color="#ffffff"/>
                  <stop offset="68%" stop-color="#e2e8f0"/>
                  <stop offset="88%" stop-color="#475569"/>
                  <stop offset="100%" stop-color="#1e293b"/>
                </linearGradient>
                <linearGradient id="carbonBand" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stop-color="#020617"/>
                  <stop offset="35%" stop-color="#1e293b"/>
                  <stop offset="55%" stop-color="#334155"/>
                  <stop offset="100%" stop-color="#020617"/>
                </linearGradient>
                <linearGradient id="finLeftGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stop-color="#0f172a"/>
                  <stop offset="65%" stop-color="#1e3a8a"/>
                  <stop offset="100%" stop-color="#64748b"/>
                </linearGradient>
                <linearGradient id="finRightGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stop-color="#64748b"/>
                  <stop offset="35%" stop-color="#1e3a8a"/>
                  <stop offset="100%" stop-color="#090d16"/>
                </linearGradient>
                <radialGradient id="exhaustGlow" cx="50%" cy="15%" r="65%">
                  <stop offset="0%" stop-color="#ffffff"/>
                  <stop offset="28%" stop-color="#fef08a"/>
                  <stop offset="58%" stop-color="#f97316"/>
                  <stop offset="85%" stop-color="#dc2626" stop-opacity="0.6"/>
                  <stop offset="100%" stop-color="transparent"/>
                </radialGradient>
                <linearGradient id="machDiamonds" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stop-color="#ffffff"/>
                  <stop offset="35%" stop-color="#fde047"/>
                  <stop offset="75%" stop-color="#fb923c"/>
                  <stop offset="100%" stop-color="transparent"/>
                </linearGradient>
              </defs>

              <ellipse class="rocket-flame-halo" cx="115" cy="395" rx="52" ry="68" fill="url(#exhaustGlow)"/>

              <g class="rocket-flame-core">
                <path d="M93 345 L80 448 Q115 468 150 448 L137 345 Z" fill="url(#machDiamonds)"/>
                <path d="M101 345 L95 426 Q115 442 135 426 L129 345 Z" fill="#ffffff" opacity="0.9"/>
                <polygon points="115,356 105,368 115,380 125,368" fill="#fef9c3" opacity="0.95"/>
                <polygon points="115,384 107,395 115,406 123,395" fill="#fde047" opacity="0.85"/>
                <polygon points="115,410 109,419 115,428 121,419" fill="#fb923c" opacity="0.75"/>
              </g>

              <polygon points="89,255 44,322 44,344 89,332" fill="url(#finLeftGrad)" stroke="#94a3b8" stroke-width="1"/>
              <polygon points="141,255 186,322 186,344 141,332" fill="url(#finRightGrad)" stroke="#94a3b8" stroke-width="1"/>
              <rect x="112.5" y="262" width="5" height="74" rx="2" fill="#0f172a" stroke="#cbd5e1" stroke-width="0.8"/>

              <polygon points="98,332 132,332 139,348 91,348" fill="#1e293b" stroke="#94a3b8" stroke-width="1.2"/>
              <line x1="94" y1="340" x2="136" y2="340" stroke="#475569" stroke-width="1"/>

              <rect x="89" y="132" width="52" height="200" fill="url(#fuselageCyl)"/>
              <rect x="89" y="132" width="52" height="22" fill="url(#carbonBand)"/>
              <rect x="89" y="154" width="52" height="4" fill="#f59e0b"/>
              <rect x="89" y="286" width="52" height="16" fill="url(#carbonBand)"/>
              <rect x="89" y="283" width="52" height="3" fill="#0ea5e9"/>

              <path d="M115 16 C94 62, 89 102, 89 132 L141 132 C141 102, 136 62, 115 16 Z" fill="url(#fuselageCyl)"/>
              <path d="M115 16 C109 30, 106 42, 105 52 L125 52 C124 42, 121 30, 115 16 Z" fill="#0f172a"/>
              <line x1="115" y1="4" x2="115" y2="18" stroke="#e2e8f0" stroke-width="2" stroke-linecap="round"/>

              <polygon points="115,82 103,104 115,99 127,104" fill="#0f172a"/>
              <path d="M98 108 Q115 96 132 104" fill="none" stroke="#0284c7" stroke-width="2.5" stroke-linecap="round"/>

              <g transform="translate(115, 220) rotate(-90)">
                <text x="0" y="4" text-anchor="middle" fill="#091836" font-family="'Segoe UI', Arial, sans-serif" font-weight="900" font-size="13" letter-spacing="3.5">AETHERON</text>
              </g>
              <rect x="101" y="264" width="28" height="13" rx="2" fill="#091836"/>
              <text x="115" y="273.5" text-anchor="middle" fill="#fbbf24" font-family="monospace" font-weight="bold" font-size="8.5">SB-63</text>

              <line x1="106" y1="132" x2="106" y2="332" stroke="#ffffff" stroke-width="2" opacity="0.55"/>
              <line x1="89" y1="195" x2="141" y2="195" stroke="#94a3b8" stroke-width="0.8" stroke-dasharray="3,2"/>
              <line x1="89" y1="252" x2="141" y2="252" stroke="#94a3b8" stroke-width="0.8" stroke-dasharray="3,2"/>
            </svg>
          </div>

          <div class="launchpad-white-clouds front-clouds">
            <div class="cloud-mound f1"></div>
            <div class="cloud-mound f2"></div>
            <div class="cloud-mound f3"></div>
            <div class="cloud-mound f4"></div>
            <div class="cloud-mound f5"></div>
          </div>
        </div>
      </div>
    `
  },

  // SLIDE 2: PRESENTATION PLAN (THEME: SPLIT)
  {
    id: 2,
    part: "PART 1 • INTRODUCTION",
    title: "Presentation Roadmap & Defense Structure",
    theme: "theme-split",
    render: () => `
      <div class="part-badge anim-item">PART 1 • MISSION ROADMAP</div>
      <h1 class="slide-heading anim-item">Defense Structure &amp; Technical Narrative (40 Slides)</h1>
      <p class="slide-subtitle anim-item">Click any module to jump directly to its section. Each module uses a distinct visual layout matched to its engineering discipline.</p>
      <div class="roadmap-grid anim-item">
        <div class="roadmap-step" onclick="goToSlide(2)">
          <div class="step-num">01 // SLIDES 03–08</div>
          <div class="step-title">Context, Team &amp; Communication</div>
          <div class="step-desc">Experimental rocketry, AETHERON governance, 28-day comms analytics, marketing &amp; budget.</div>
        </div>
        <div class="roadmap-step" onclick="goToSlide(8)">
          <div class="step-num">02 // SLIDES 09–13</div>
          <div class="step-title">Theoretical Foundations</div>
          <div class="step-desc">Flight mechanics, static/dynamic stability, propulsion &amp; telemetry principles.</div>
        </div>
        <div class="roadmap-step" onclick="goToSlide(13)">
          <div class="step-num">03 // SLIDES 14–16</div>
          <div class="step-title">Problem &amp; Objectives</div>
          <div class="step-desc">Multidisciplinary integration challenges &amp; six core design objectives.</div>
        </div>
        <div class="roadmap-step" onclick="goToSlide(16)">
          <div class="step-num">04 // SLIDES 17–19</div>
          <div class="step-title">Global Architecture</div>
          <div class="step-desc">SB-63 baseline configuration, 7 subsystems &amp; functional interfaces.</div>
        </div>
        <div class="roadmap-step" onclick="goToSlide(19)">
          <div class="step-num">05 // SLIDES 20–32</div>
          <div class="step-title">Subsystem Engineering &amp; Law</div>
          <div class="step-desc">Aero, composites, hybrid engine, thrust bench, dual-FC, LoRa, AES, 3U payload &amp; space law.</div>
        </div>
        <div class="roadmap-step" onclick="goToSlide(32)">
          <div class="step-num">06 // SLIDES 33–35</div>
          <div class="step-title">Engineering Realization</div>
          <div class="step-desc">CAD/FEA/CFD toolchains, hardware prototypes, firmware &amp; bench verification.</div>
        </div>
        <div class="roadmap-step" onclick="goToSlide(35)">
          <div class="step-num">07 // SLIDES 36–38</div>
          <div class="step-title">Results &amp; Technical Audit</div>
          <div class="step-desc">2,000 m apogee, Mach 0.67, 1.73 cal SM, 1.5–2.6 mm precision &amp; open items.</div>
        </div>
        <div class="roadmap-step" onclick="goToSlide(38)">
          <div class="step-num">08 // SLIDES 39–40</div>
          <div class="step-title">Conclusion &amp; Credits</div>
          <div class="step-desc">Synthesis, experimental flight roadmap &amp; cinematic end credits.</div>
        </div>
      </div>
    `
  },

  // SLIDE 3: GENERAL INTRODUCTION (THEME: EDITORIAL LIGHT)
  {
    id: 3,
    part: "PART 1 • INTRODUCTION",
    title: "General Introduction: Aerospace & Experimental Rocketry",
    theme: "theme-editorial",
    render: () => `
      <div class="part-badge anim-item">PART 1 • AEROSPACE CONTEXT</div>
      <h1 class="slide-heading anim-item">Why Experimental Rocketry Matters</h1>
      <p class="slide-subtitle anim-item">Bridging academic aeronautical theory with full-scale multidisciplinary aerospace systems engineering at Blida 1.</p>
      <div class="grid-3 anim-item">
        <div class="card">
          <h3>&#127760; Strategic Aerospace Impact</h3>
          <p>Modern aerospace underpins telecommunications, Earth observation, precision navigation, and atmospheric research.</p>
          <div class="hover-detail">Hands-on student rocketry trains engineers in end-to-end vehicle lifecycle management under strict mass and safety budgets.</div>
        </div>
        <div class="card">
          <h3>&#9881; Multidisciplinary Convergence</h3>
          <p>A sounding rocket integrates aerodynamics, composite structures, chemical propulsion, real-time avionics, RF links, and scientific payloads.</p>
          <div class="hover-detail">Every gram added aft shifts the Centre of Gravity backward, directly reducing aerodynamic static margin.</div>
        </div>
        <div class="card">
          <h3>&#128737; Rigor &amp; Safety Culture</h3>
          <p>Operating energetic propellants and high-velocity vehicles demands formal verification gates, checklists, and regulatory compliance.</p>
          <div class="hover-detail">Hover over technical diagrams and cards throughout this deck to inspect detailed engineering parameters.</div>
        </div>
      </div>
    `
  },

  // SLIDE 4: WHAT IS AN EXPERIMENTAL ROCKET? (THEME: BLUEPRINT CAD)
  {
    id: 4,
    part: "PART 1 • INTRODUCTION",
    title: "Anatomy of an Experimental Sounding Rocket",
    theme: "theme-blueprint",
    render: () => `
      <div class="part-badge anim-item">PART 1 • VEHICLE DEFINITION (CAD BLUEPRINT)</div>
      <h1 class="slide-heading anim-item">What Is an Experimental Rocket?</h1>
      <p class="slide-subtitle anim-item">An unguided or actively stabilized suborbital vehicle designed to carry scientific instruments and validate propulsion/avionics technologies. <strong>Hover the glowing nodes:</strong></p>
      <div class="diagram-container anim-item" style="height: 300px;">
        <svg width="920" height="200" viewBox="0 0 920 200">
          <path d="M50 100 C110 62, 175 58, 220 58 L220 142 C175 142, 110 138, 50 100 Z" fill="rgba(0,210,255,0.15)" stroke="#00d2ff" stroke-width="2"/>
          <rect x="220" y="58" width="160" height="84" fill="rgba(37,99,235,0.18)" stroke="#00d2ff" stroke-width="2"/>
          <rect x="380" y="58" width="110" height="84" fill="rgba(255,107,0,0.22)" stroke="#ff6b00" stroke-width="2"/>
          <rect x="490" y="58" width="310" height="84" fill="rgba(0,210,255,0.12)" stroke="#00d2ff" stroke-width="2"/>
          <polygon points="710,58 795,18 800,58" fill="rgba(255,107,0,0.25)" stroke="#ff6b00" stroke-width="2"/>
          <polygon points="710,142 795,182 800,142" fill="rgba(255,107,0,0.25)" stroke="#ff6b00" stroke-width="2"/>
          <polygon points="800,76 835,66 835,134 800,124" fill="rgba(255,107,0,0.35)" stroke="#ff6b00" stroke-width="2"/>
          <line x1="25" y1="100" x2="865" y2="100" stroke="#94a3b8" stroke-dasharray="6 4" stroke-width="1"/>
        </svg>

        <div class="hotspot" style="left: 15%; top: 44%;">1
          <div class="hotspot-card">
            <strong>Nose Cone (Von Kármán)</strong>
            Shapes supersonic/subsonic airflow to minimize wave and pressure drag while housing forward recovery hardware.
            <span class="metric-pill">LD-Haack Profile</span>
          </div>
        </div>
        <div class="hotspot" style="left: 32%; top: 44%;">2
          <div class="hotspot-card">
            <strong>Payload &amp; Recovery Bay</strong>
            Houses the 3U CubeSat experiment plus dual-event drogue &amp; main parachutes for safe descent.
            <span class="metric-pill">3U CubeSat + Dual Parachute</span>
          </div>
        </div>
        <div class="hotspot" style="left: 47%; top: 44%;">3
          <div class="hotspot-card">
            <strong>Avionics Bay (Av-Bay)</strong>
            Dual redundant flight computers, barometers, IMUs, GPS, and AES-128-GCM LoRa telemetry transmitter.
            <span class="metric-pill">Dual ESP32-S3 Redundancy</span>
          </div>
        </div>
        <div class="hotspot" style="left: 69%; top: 44%;">4
          <div class="hotspot-card">
            <strong>Propulsion &amp; Composite Airframe</strong>
            E-glass epoxy laminated fuselage housing either the COTS L935 motor or custom N2O/Paraffin hybrid engine.
            <span class="metric-pill">Composite GFRP Airframe</span>
          </div>
        </div>
        <div class="hotspot" style="left: 83%; top: 22%;">5
          <div class="hotspot-card flip-down">
            <strong>Stabilizing Fins &amp; Nozzle</strong>
            Aerodynamic surfaces shifting the Centre of Pressure aft of CG, paired with a convergent-divergent nozzle.
            <span class="metric-pill">Static Margin &gt; 1.5 cal</span>
          </div>
        </div>
      </div>
    `
  },

  // SLIDE 5: PRESENTING AETHERON & GOVERNANCE (THEME: GLASS)
  {
    id: 5,
    part: "PART 1 • TEAM & ORGANIZATION",
    title: "Presenting AETHERON & Organizational Architecture",
    theme: "theme-glass",
    render: () => `
      <div class="part-badge anim-item">PART 1 • TEAM &amp; ORGANIZATION</div>
      <h1 class="slide-heading anim-item">AETHERON Aerospace Engineering Team</h1>
      <p class="slide-subtitle anim-item">Multidisciplinary student rocketry unit at Saad Dahleb University – Blida 1 operating under the CIAA-Rocketry 2026 competition framework.</p>
      <div class="grid-3 anim-item">
        <div class="card">
          <h3>&#127963; Institutional Anchoring</h3>
          <ul>
            <li><strong>University:</strong> Saad Dahleb University – Blida 1 (Institute of Aeronautics &amp; Space Studies).</li>
            <li><strong>Academic Supervision:</strong> 4 faculty mentors overseeing aerodynamics, structures, propulsion, and avionics.</li>
            <li><strong>Framework:</strong> CIAA-Rocketry 2026 technical &amp; safety standards.</li>
          </ul>
        </div>
        <div class="card">
          <h3>&#9881; Matrix Engineering Poles</h3>
          <ul>
            <li><strong>Flight Physics &amp; Airframe:</strong> Aerodynamic stability, composite layup, Ansys FEA, ISO CAD.</li>
            <li><strong>Propulsion &amp; Metrology:</strong> Rev C1 N2O/Paraffin hybrid engine &amp; 4-load-cell thrust bench.</li>
            <li><strong>Avionics, RF &amp; Payload:</strong> Dual-ESP32-S3 FC, AES-128-GCM LoRa &amp; 3U impact payload.</li>
          </ul>
        </div>
        <div class="card">
          <h3>&#128227; Operations, Comms &amp; Safety</h3>
          <ul>
            <li><strong>Safety Officer:</strong> Enforces checklists F-01 to F-10 and Stop-Work Authority.</li>
            <li><strong>Communications &amp; Sponsorship:</strong> Digital outreach across 5 platforms &amp; industrial partnerships.</li>
            <li><strong>Documentation Lead:</strong> 429-page unified technical report &amp; open-item tracking.</li>
          </ul>
        </div>
      </div>
    `
  },

  // SLIDE 6: DETAILED INTERNAL COMMUNICATION ANALYTICS (CHAPTER I - EXPANDED)
  {
    id: 6,
    part: "PART 1 • COMMUNICATION & GOVERNANCE (CH. I)",
    title: "Internal Communication & Participation Analytics",
    theme: "theme-editorial",
    render: () => `
      <div class="part-badge anim-item">CHAPTER I • INTERNAL COMMUNICATION AUDIT</div>
      <h1 class="slide-heading anim-item">Quantitative Team Coordination &amp; Workflow Analytics</h1>
      <p class="slide-subtitle anim-item">Empirical audit of AETHERON’s structured Telegram workspace over 28 days (10 November – 7 December 2026) proving disciplined engineering governance.</p>
      <div class="grid-4 anim-item" style="margin-bottom:16px;">
        <div class="card kpi-card">
          <div class="kpi-label">Total Messages Logged</div>
          <div class="kpi-value">1,490</div>
          <div class="kpi-note">53.2 messages / day average</div>
        </div>
        <div class="card kpi-card">
          <div class="kpi-label">Topic-Threaded Rate</div>
          <div class="kpi-value">84.7%</div>
          <div class="kpi-note">1,262 messages in 17 dedicated topics</div>
        </div>
        <div class="card kpi-card">
          <div class="kpi-label">Reply-Linked Traceability</div>
          <div class="kpi-value">89.1%</div>
          <div class="kpi-note">1,328 direct threaded replies</div>
        </div>
        <div class="card kpi-card">
          <div class="kpi-label">Shared Technical Files</div>
          <div class="kpi-value">294</div>
          <div class="kpi-note">52 PDFs, 20 Word docs, CAD &amp; media</div>
        </div>
      </div>
      <div class="grid-2 anim-item">
        <div class="card">
          <h3>&#128202; Activity Distribution Across 17 Workstream Topics</h3>
          <div class="bar-row">
            <div class="bar-label"><span>Sponsorship &amp; Industrial Outreach</span><span>399 msgs (31.6%)</span></div>
            <div class="bar-track"><div class="bar-fill" style="width: 85%;"></div></div>
          </div>
          <div class="bar-row">
            <div class="bar-label"><span>Technical Documentation &amp; Report</span><span>149 msgs (11.8%)</span></div>
            <div class="bar-track"><div class="bar-fill" style="width: 48%;"></div></div>
          </div>
          <div class="bar-row">
            <div class="bar-label"><span>Exhibition Stand &amp; Visual Identity</span><span>127 msgs (10.1%)</span></div>
            <div class="bar-track"><div class="bar-fill" style="width: 40%;"></div></div>
          </div>
          <div class="bar-row">
            <div class="bar-label"><span>Media, Avionics, Propulsion &amp; Structure Poles</span><span>587 msgs (46.5%)</span></div>
            <div class="bar-track"><div class="bar-fill" style="width: 95%;"></div></div>
          </div>
        </div>
        <div class="card">
          <h3>&#9200; Cadence, Peak Hours &amp; Governance Rules</h3>
          <ul>
            <li><strong>Peak Synchronization Window:</strong> <strong>49.7%</strong> of all engineering coordination occurred between <strong>20:00 and 22:59</strong> (post-lecture evening sprints).</li>
            <li><strong>Weekend Delivery Surges:</strong> Peak daily volumes reached <strong>206 messages</strong> (14 Nov) and <strong>173 messages</strong> (21 Nov) ahead of design reviews.</li>
            <li><strong>Decision Traceability:</strong> Every technical file (CAD, Ansys mesh, PCB schematic) is pinned to its topic with explicit version tags and owner sign-off.</li>
          </ul>
        </div>
      </div>
    `
  },

  // SLIDE 7: EXTERNAL COMMUNICATION, MARKETING & BUDGET (CHAPTER II - EXPANDED)
  {
    id: 7,
    part: "PART 1 • EXTERNAL COMMUNICATION & SPONSORSHIP (CH. II)",
    title: "External Outreach, Brand Identity & Operational Budget",
    theme: "theme-glass",
    render: () => `
      <div class="part-badge anim-item">CHAPTER II • MARKETING, MEDIA &amp; SPONSORSHIP</div>
      <h1 class="slide-heading anim-item">External Communication Strategy &amp; Budget Allocation</h1>
      <p class="slide-subtitle anim-item">Building institutional credibility, industrial partnerships, and public scientific outreach around the SB-63 program.</p>
      <div class="grid-3 anim-item">
        <div class="card">
          <h3>&#127760; 5-Channel Digital Ecosystem</h3>
          <ul>
            <li><strong>Official Website:</strong> Technical showcase, team roster, mission milestones &amp; sponsor portal.</li>
            <li><strong>LinkedIn:</strong> B2B engineering updates targeting aerospace &amp; industrial sponsors.</li>
            <li><strong>Instagram &amp; Facebook:</strong> Visual CAD renders, behind-the-scenes lab reels &amp; student engagement.</li>
            <li><strong>Telegram Channel:</strong> Instant community announcements &amp; competition live updates.</li>
          </ul>
        </div>
        <div class="card">
          <h3>&#129309; Sponsorship &amp; Institutional Pipeline</h3>
          <ul>
            <li><strong>Structured Prospecting:</strong> Standardized sponsorship dossier (Bronze, Silver, Gold tiers) with clear logo visibility on rocket airframe, team apparel, and exhibition stand.</li>
            <li><strong>Exhibition Readiness:</strong> Custom 3D stand layout, roll-up banners, and physical PCB/composite demonstrators for CIAA-Rocketry 2026.</li>
            <li><strong>Media Kit:</strong> Unified navy/white/orange visual charter &amp; delta-wing emblem.</li>
          </ul>
        </div>
        <div class="card">
          <h3>&#128176; Operational Budget (150,000 DZD)</h3>
          <div style="margin-top:8px;">
            <div class="bar-row">
              <div class="bar-label"><span>Technical Hardware (Motor, Avionics, Paint)</span><span>45,000 DZD (30%)</span></div>
              <div class="bar-track"><div class="bar-fill" style="width: 30%;"></div></div>
            </div>
            <div class="bar-row">
              <div class="bar-label"><span>Team Apparel (25 Branded Hoodies)</span><span>62,500 DZD (41.7%)</span></div>
              <div class="bar-track"><div class="bar-fill" style="width: 42%;"></div></div>
            </div>
            <div class="bar-row">
              <div class="bar-label"><span>Exhibition Stand, Banner &amp; Roll-Up</span><span>42,500 DZD (28.3%)</span></div>
              <div class="bar-track"><div class="bar-fill" style="width: 28%;"></div></div>
            </div>
          </div>
          <p style="margin-top:8px; color:var(--amber-orange); font-weight:700;">100% itemized &amp; justified in Chapter II.</p>
        </div>
      </div>
    `
  },

  // SLIDE 8: OUR MISSION (THEME: SPLIT)
  {
    id: 8,
    part: "PART 1 • MISSION",
    title: "Our Mission: SB-63 Flight Profile & Objectives",
    theme: "theme-split",
    render: () => `
      <div class="part-badge anim-item">PART 1 • MISSION DEFINITION</div>
      <h1 class="slide-heading anim-item">SB-63 Mission Profile &amp; Engineering Scope</h1>
      <p class="slide-subtitle anim-item">Baseline suborbital flight profile to 2,000 m apogee paired with parallel hybrid propulsion and 3U CubeSat payload validation.</p>
      <div class="grid-2 anim-item">
        <div class="diagram-container" style="height:310px; flex-direction:column;">
          <svg width="420" height="260" viewBox="0 0 420 260">
            <path d="M35 230 Q180 15, 385 230" fill="none" stroke="#00d2ff" stroke-width="3" stroke-dasharray="6 4"/>
            <line x1="20" y1="230" x2="400" y2="230" stroke="#475569" stroke-width="2"/>
            <circle cx="35" cy="230" r="6" fill="#ff6b00"/>
            <circle cx="95" cy="128" r="6" fill="#00d2ff"/>
            <circle cx="205" cy="46" r="8" fill="#ff6b00"/>
            <circle cx="315" cy="138" r="6" fill="#34d399"/>
            <circle cx="385" cy="230" r="6" fill="#34d399"/>
            <text x="205" y="28" fill="#ff6b00" font-size="12" font-weight="bold" text-anchor="middle">APOGEE: 2,000 m</text>
            <text x="35" y="248" fill="#94a3b8" font-size="10" text-anchor="middle">LIFTOFF (11.79 kg)</text>
            <text x="95" y="114" fill="#00d2ff" font-size="10" text-anchor="middle">MAX MACH 0.67</text>
            <text x="315" y="124" fill="#34d399" font-size="10" text-anchor="middle">DUAL RECOVERY</text>
            <text x="385" y="248" fill="#94a3b8" font-size="10" text-anchor="middle">TOUCHDOWN</text>
          </svg>
        </div>
        <div class="grid-2" style="gap:14px;">
          <div class="card">
            <h3>&#128640; Baseline Airframe</h3>
            <p>Single-stage composite rocket: <strong>1.834 m</strong> length, <strong>128.7 mm</strong> diameter, <strong>11.79 kg</strong> lift-off mass on a commercial <strong>L935</strong> motor.</p>
            <div class="hover-detail">Static margin of 1.73 calibers at launch ensures weathercock stability without over-sensitivity.</div>
          </div>
          <div class="card">
            <h3>&#128293; Hybrid R&amp;D Track</h3>
            <p>Parallel development of a <strong>N2O / Paraffin hybrid engine</strong> (Rev C1) delivering <strong>1,139 N·s</strong> J-class impulse with a 90% parabolic bell nozzle.</p>
            <div class="hover-detail">Validated with 4-load-cell static thrust bench (~1% uncertainty) and axisymmetric CFD.</div>
          </div>
          <div class="card">
            <h3>&#128225; Redundant Avionics</h3>
            <p>Dual-ESP32-S3 flight computers + receive-only LoRa ground station secured with <strong>AES-128-GCM</strong> authenticated encryption.</p>
            <div class="hover-detail">Zero unsafe events across 176 simulated fault-injection flight runs.</div>
          </div>
          <div class="card">
            <h3>&#128752; 3U CubeSat Payload</h3>
            <p>Autonomous impact detection, localization, and energy quantification using piezoelectric sensors, ADXL375 (±200g), and IMU.</p>
            <div class="hover-detail">Simulated TDOA spatial impact localization accuracy: 1.5 to 2.6 mm.</div>
          </div>
        </div>
      </div>
    `
  },

  // SLIDE 9: GENERAL ROCKET ARCHITECTURE (THEORY - GLASS)
  {
    id: 9,
    part: "PART 2 • THEORETICAL FOUNDATIONS",
    title: "General Architecture of a Sounding Rocket",
    theme: "theme-glass",
    render: () => `
      <div class="part-badge anim-item">PART 2 • FUNDAMENTALS</div>
      <h1 class="slide-heading anim-item">Functional Architecture of an Experimental Rocket</h1>
      <p class="slide-subtitle anim-item">Every subsystem fulfills a coupled physical and operational role across the flight envelope.</p>
      <div class="grid-4 anim-item">
        <div class="card">
          <h3>01. Aerostructure</h3>
          <p>Nose cone, composite fuselage tubes, bulkheads, centering rings, and fins.</p>
          <div class="hover-detail">Transfers axial thrust and transverse aerodynamic bending loads while minimizing structural mass fraction.</div>
        </div>
        <div class="card">
          <h3>02. Propulsion</h3>
          <p>Solid motor or hybrid oxidizer tank, injector, combustion chamber, and nozzle.</p>
          <div class="hover-detail">Converts chemical enthalpy into supersonic exhaust momentum via isentropic nozzle expansion.</div>
        </div>
        <div class="card">
          <h3>03. Avionics &amp; RF</h3>
          <p>Inertial/barometric sensors, state-machine flight computer, pyrotechnic drivers, and LoRa radio.</p>
          <div class="hover-detail">Detects apogee &amp; altitude gates to trigger separation and stream encrypted health telemetry.</div>
        </div>
        <div class="card">
          <h3>04. Recovery &amp; Payload</h3>
          <p>Drogue &amp; main parachutes, black-powder ejection charges, and scientific instrumentation.</p>
          <div class="hover-detail">Reduces kinetic energy at touchdown while protecting onboard experimental data.</div>
        </div>
      </div>
    `
  },

  // SLIDE 10: PRINCIPLES OF ROCKET FLIGHT (BLUEPRINT)
  {
    id: 10,
    part: "PART 2 • THEORETICAL FOUNDATIONS",
    title: "Principles of Rocket Flight & Governing Equations",
    theme: "theme-blueprint",
    render: () => `
      <div class="part-badge anim-item">PART 2 • FLIGHT MECHANICS</div>
      <h1 class="slide-heading anim-item">Forces &amp; Equations of Motion</h1>
      <p class="slide-subtitle anim-item">Hover over the force vectors on the free-body diagram to inspect their aerodynamic and propulsive laws.</p>
      <div class="grid-2 anim-item">
        <div class="diagram-container" style="height:300px;">
          <svg width="360" height="260" viewBox="0 0 360 260">
            <g transform="translate(180,130) rotate(18)">
              <path d="M0 -85 C-14 -50, -15 -25, -15 -10 L-15 65 L15 65 L15 -10 C15 -25, 14 -50, 0 -85 Z" fill="#1e293b" stroke="#00d2ff" stroke-width="2"/>
              <polygon points="-15,35 -34,65 -15,65" fill="#0284c7"/>
              <polygon points="15,35 34,65 15,65" fill="#0284c7"/>
              <line x1="0" y1="65" x2="0" y2="118" stroke="#ff6b00" stroke-width="4"/>
              <polygon points="-6,72 6,72 0,58" fill="#ff6b00"/>
              <text x="12" y="105" fill="#ff6b00" font-size="12" font-weight="bold">THRUST (T)</text>
              <line x1="0" y1="-85" x2="0" y2="-122" stroke="#38bdf8" stroke-width="3"/>
              <text x="12" y="-105" fill="#38bdf8" font-size="12" font-weight="bold">DRAG (D)</text>
              <line x1="0" y1="25" x2="-55" y2="25" stroke="#a855f7" stroke-width="3"/>
              <text x="-85" y="18" fill="#c084fc" font-size="11" font-weight="bold">Normal (FN)</text>
            </g>
            <line x1="180" y1="130" x2="180" y2="230" stroke="#f43f5e" stroke-width="3" stroke-dasharray="4 3"/>
            <text x="190" y="220" fill="#fb7185" font-size="12" font-weight="bold">WEIGHT (mg)</text>
          </svg>
          <div class="hotspot" style="left: 58%; top: 72%;">T
            <div class="hotspot-card">
              <strong>Propulsive Thrust</strong>
              Generated by mass ejection and nozzle exit pressure differential: F = ṁ·ve + (pe - pa)·Ae.
            </div>
          </div>
          <div class="hotspot" style="left: 55%; top: 20%;">D
            <div class="hotspot-card flip-down">
              <strong>Aerodynamic Drag</strong>
              Opposes velocity: D = ½·ρ·V²·Aref·CD(M), combining skin friction, base drag, and wave drag.
            </div>
          </div>
        </div>
        <div class="card">
          <h3>&#128208; 1-DOF &amp; 6-DOF Ascent Dynamics</h3>
          <p>Along the flight path, longitudinal acceleration and mass depletion obey:</p>
          <div style="background:rgba(0,0,0,0.45); padding:12px; border-radius:8px; font-family:monospace; color:var(--electric-blue); margin:10px 0;">
            m · (dv/dt) = T(t) - ½·ρ·v²·CD(M)·Aref - m·g(h)<br/>
            dm/dt = -(mp / It) · T(t)<br/>
            ΔV = ve · ln(m0 / mf) &nbsp;[Tsiolkovsky]
          </div>
          <ul>
            <li><strong>Rail Exit Velocity:</strong> Must exceed ~25–30 m/s so aerodynamic fin forces dominate crosswinds.</li>
            <li><strong>Max Dynamic Pressure (Max q):</strong> Peak structural bending and buckling load point during ascent.</li>
          </ul>
        </div>
      </div>
    `
  },

  // SLIDE 11: AERODYNAMICS & STABILITY THEORY (BLUEPRINT)
  {
    id: 11,
    part: "PART 2 • THEORETICAL FOUNDATIONS",
    title: "Aerodynamic Stability: Static & Dynamic Criteria",
    theme: "theme-blueprint",
    render: () => `
      <div class="part-badge anim-item">PART 2 • STABILITY THEORY</div>
      <h1 class="slide-heading anim-item">Centre of Gravity (CG) vs. Centre of Pressure (CP)</h1>
      <p class="slide-subtitle anim-item">A rocket requires both a restoring aerodynamic moment (static stability) and sufficient damping (dynamic stability).</p>
      <div class="grid-2 anim-item">
        <div class="diagram-container" style="height:290px; flex-direction:column;">
          <svg width="440" height="170" viewBox="0 0 440 170">
            <path d="M40 85 C95 55, 130 55, 160 55 L360 55 L360 115 L160 115 C130 115, 95 115, 40 85 Z" fill="#0f172a" stroke="#00d2ff" stroke-width="2"/>
            <polygon points="300,55 365,20 365,55" fill="#0284c7"/>
            <polygon points="300,115 365,150 365,115" fill="#0284c7"/>
            <circle cx="215" cy="85" r="10" fill="#ff6b00" stroke="#fff" stroke-width="2"/>
            <text x="215" y="42" fill="#ff6b00" font-size="12" font-weight="bold" text-anchor="middle">CG (XCG)</text>
            <circle cx="295" cy="85" r="10" fill="#00d2ff" stroke="#fff" stroke-width="2"/>
            <text x="295" y="42" fill="#00d2ff" font-size="12" font-weight="bold" text-anchor="middle">CP (XCP)</text>
            <line x1="215" y1="130" x2="295" y2="130" stroke="#34d399" stroke-width="2"/>
            <text x="255" y="148" fill="#34d399" font-size="12" font-weight="bold" text-anchor="middle">SM = (XCP - XCG) / d</text>
          </svg>
          <div class="hotspot" style="left: 48%; top: 47%;">CG
            <div class="hotspot-card">
              <strong>Centre of Gravity (CG)</strong>
              The vehicle's mass balance point. Shifts forward during motor burn as aft propellant is consumed.
            </div>
          </div>
          <div class="hotspot" style="left: 66%; top: 47%;">CP
            <div class="hotspot-card">
              <strong>Centre of Pressure (CP)</strong>
              Point where resultant normal aerodynamic force FN acts (computed via Barrowman equations in subsonic flow).
            </div>
          </div>
        </div>
        <div class="card">
          <h3>&#9878; Stability Design Rules (Chapter III)</h3>
          <table class="tech-table">
            <thead><tr><th>Static Margin (SM)</th><th>Flight Behavior</th></tr></thead>
            <tbody>
              <tr><td>SM &lt; 0 cal</td><td><span class="badge-warn">UNSTABLE</span> Divergent pitch/tumbling</td></tr>
              <tr><td>0 &le; SM &lt; 1 cal</td><td>Weakly stable (insufficient gust margin)</td></tr>
              <tr><td><strong>1.0 &le; SM &le; 2.0 cal</strong></td><td><span class="badge-pass">OPTIMAL</span> Target design envelope</td></tr>
              <tr><td>SM &gt; 2.0 cal</td><td>Over-stable (strong weathercocking)</td></tr>
            </tbody>
          </table>
          <p style="margin-top:10px;"><strong>Dynamic Damping:</strong> Pitch oscillation obeys α'' + 2ζωn·α' + ωn²·α = 0, requiring damping ratio ζ &gt; 0.05 and roll-pitch separation (p &ne; ωn).</p>
        </div>
      </div>
    `
  },

  // SLIDE 12: PROPULSION & THRUST MEASUREMENT THEORY (GLASS)
  {
    id: 12,
    part: "PART 2 • THEORETICAL FOUNDATIONS",
    title: "Propulsion & Static Thrust Measurement Principles",
    theme: "theme-glass",
    render: () => `
      <div class="part-badge anim-item">PART 2 • PROPULSION &amp; METROLOGY</div>
      <h1 class="slide-heading anim-item">Hybrid Propulsion &amp; Force Metrology</h1>
      <p class="slide-subtitle anim-item">Combining liquid/gas oxidizer control with solid fuel safety, verified on a calibrated load-cell test stand.</p>
      <div class="grid-2 anim-item">
        <div class="card">
          <h3>&#128293; Hybrid Rocket Engine Principle</h3>
          <p>Propellants are stored in two distinct phases: liquid/vapor <strong>Nitrous Oxide (N2O)</strong> oxidizer and solid <strong>Paraffin</strong> fuel grain.</p>
          <ul>
            <li><strong>Throttling &amp; Safety:</strong> Non-explosive fuel grain; combustion stops immediately when run valve V3 closes.</li>
            <li><strong>Regression Law:</strong> Fuel burn rate scales with oxidizer mass flux: ṙ = a · Gox^n.</li>
            <li><strong>Supersonic Nozzle:</strong> Accelerates combustion gases to Mach 1 at throat (A*) and M &gt; 2.5 at exit (Ae).</li>
          </ul>
          <div class="hover-detail">Parabolic bell nozzles achieve higher thrust efficiency in a shorter length than 15° conical nozzles.</div>
        </div>
        <div class="card">
          <h3>&#9879; Thrust &amp; Total Impulse Metrology</h3>
          <p>Static firing quantifies motor class via time-integrated thrust:</p>
          <div style="background:rgba(0,0,0,0.4); padding:10px; border-radius:8px; font-family:monospace; color:var(--amber-orange); margin:8px 0;">
            It = ∫ F(t) dt &nbsp;[N·s] &nbsp;|&nbsp; Isp = It / (mp · g0) &nbsp;[s]
          </div>
          <ul>
            <li><strong>Wheatstone Bridge Load Cells:</strong> Convert axial mechanical strain into mV/V differential signals.</li>
            <li><strong>24-bit Sigma-Delta ADC (HX711):</strong> High-resolution digitization with anti-aliasing and dead-weight calibration.</li>
          </ul>
          <div class="hover-detail">Sampling rate must exceed structural ringing frequencies to capture ignition transients accurately.</div>
        </div>
      </div>
    `
  },

  // SLIDE 13: AVIONICS & TELEMETRY THEORY (TERMINAL)
  {
    id: 13,
    part: "PART 2 • THEORETICAL FOUNDATIONS",
    title: "Avionics, State Estimation & Secure Telemetry",
    theme: "theme-terminal",
    render: () => `
      <div class="part-badge anim-item">PART 2 • AVIONICS &amp; RF ARCHITECTURE</div>
      <h1 class="slide-heading anim-item">Flight Avionics &amp; Ground Telemetry Pipeline</h1>
      <p class="slide-subtitle anim-item">Real-time sensor fusion, deterministic pyrotechnic sequencing, and authenticated radio links.</p>
      <div class="diagram-container anim-item" style="height:280px;">
        <svg width="880" height="210" viewBox="0 0 880 210">
          <rect x="20" y="55" width="170" height="100" rx="10" fill="rgba(52,211,153,0.12)" stroke="#34d399" stroke-width="2"/>
          <text x="105" y="95" fill="#fff" font-size="13" font-weight="bold" text-anchor="middle">MEMS SENSORS</text>
          <text x="105" y="118" fill="#94a3b8" font-size="11" text-anchor="middle">IMU • Baro • GPS</text>

          <line x1="190" y1="105" x2="250" y2="105" stroke="#34d399" stroke-width="2"/>

          <rect x="250" y="45" width="190" height="120" rx="10" fill="rgba(0,210,255,0.16)" stroke="#00d2ff" stroke-width="2"/>
          <text x="345" y="88" fill="#00d2ff" font-size="13" font-weight="bold" text-anchor="middle">FLIGHT COMPUTER</text>
          <text x="345" y="110" fill="#fff" font-size="11" text-anchor="middle">Sensor Fusion + FSM</text>
          <text x="345" y="130" fill="#ff6b00" font-size="11" text-anchor="middle">Pyro &amp; AES-128-GCM</text>

          <line x1="440" y1="105" x2="510" y2="105" stroke="#ff6b00" stroke-width="2" stroke-dasharray="5 4"/>
          <text x="475" y="92" fill="#ff6b00" font-size="10" text-anchor="middle">433 MHz LoRa</text>

          <rect x="510" y="55" width="165" height="100" rx="10" fill="rgba(255,107,0,0.14)" stroke="#ff6b00" stroke-width="2"/>
          <text x="592" y="95" fill="#fff" font-size="13" font-weight="bold" text-anchor="middle">GROUND STATION</text>
          <text x="592" y="118" fill="#94a3b8" font-size="11" text-anchor="middle">RX-Only • Replay Check</text>

          <line x1="675" y1="105" x2="725" y2="105" stroke="#34d399" stroke-width="2"/>

          <rect x="725" y="55" width="135" height="100" rx="10" fill="rgba(16,185,129,0.14)" stroke="#34d399" stroke-width="2"/>
          <text x="792" y="95" fill="#34d399" font-size="13" font-weight="bold" text-anchor="middle">OPERATOR UI</text>
          <text x="792" y="118" fill="#94a3b8" font-size="11" text-anchor="middle">Live Telemetry &amp; Log</text>
        </svg>
        <div class="hotspot" style="left: 39%; top: 22%;">FC
          <div class="hotspot-card flip-down">
            <strong>Dual-Redundant State Machine</strong>
            Detects launch, burnout, apogee, and main deployment with hardware interlocks and automatic backup takeover.
          </div>
        </div>
        <div class="hotspot" style="left: 54%; top: 68%;">RF
          <div class="hotspot-card">
            <strong>Authenticated LoRa Link</strong>
            65-byte encrypted frames prevent spoofing or replay attacks against ground recovery tracking.
          </div>
        </div>
      </div>
    `
  },

  // SLIDE 14: CONTEXT & ENGINEERING CHALLENGES (SAFETY THEME)
  {
    id: 14,
    part: "PART 3 • PROBLEM & OBJECTIVES",
    title: "Project Context & Multidisciplinary Challenges",
    theme: "theme-safety",
    render: () => `
      <div class="part-badge anim-item">PART 3 • ENGINEERING CHALLENGES</div>
      <h1 class="slide-heading anim-item">Technical Constraints &amp; Integration Risks</h1>
      <p class="slide-subtitle anim-item">Developing SB-63 within CIAA-Rocketry 2026 required balancing performance, manufacturability, and strict safety margins.</p>
      <div class="grid-2 anim-item">
        <div class="card">
          <h3>&#9888; Coupled Physics &amp; Mass Constraints</h3>
          <ul>
            <li><strong>Structural vs. Mass Trade-off:</strong> Composite airframe must resist Max-q bending and motor thrust without exceeding mass targets.</li>
            <li><strong>Stress Concentration:</strong> Fastener holes and eye-bolt bulkheads amplify local stress 2× to 3× over thin-plate theory.</li>
            <li><strong>Transonic/Supersonic Shifts:</strong> CP migration and fin flutter boundaries must be bounded across all speeds.</li>
          </ul>
        </div>
        <div class="card">
          <h3>&#128274; Operational &amp; Avionics Reliability</h3>
          <ul>
            <li><strong>Single-Point Failure Elimination:</strong> Recovery ejection cannot depend on a single microcontroller or battery rail.</li>
            <li><strong>Propulsion Transient Control:</strong> N2O vapor-pressure sensitivity to ambient temperature and ignition start-up transients.</li>
            <li><strong>Resource &amp; Regulatory Scope:</strong> Strict workshop safety gates (F-01 to F-10) and national airspace authorization.</li>
          </ul>
        </div>
      </div>
    `
  },

  // SLIDE 15: CENTRAL PROBLEMATIC (EDITORIAL LIGHT)
  {
    id: 15,
    part: "PART 3 • PROBLEM & OBJECTIVES",
    title: "Central Engineering Problematic",
    theme: "theme-editorial",
    render: () => `
      <div class="part-badge anim-item">PART 3 • PROBLEMATIC</div>
      <h1 class="slide-heading anim-item">Core Research &amp; Engineering Question</h1>
      <div class="card anim-item" style="border-left: 6px solid #ff6b00; background: #091836; color: #ffffff; text-align:center; padding: 24px; margin-bottom: 20px;">
        <p style="font-size: 1.3rem; font-weight: 700; color: #ffffff; line-height: 1.5;">
          “How can we design a coherent, safe, and thoroughly documented experimental rocket system that integrates composite structures, hybrid propulsion, redundant avionics, secure telemetry, and scientific payload instrumentation under limited resources?”
        </p>
      </div>
      <div class="grid-4 anim-item">
        <div class="card">
          <h3>&#127919; Coherence</h3>
          <p>Unified CAD, mass budgets, and interface tolerances across all 12 technical chapters.</p>
        </div>
        <div class="card">
          <h3>&#128737; Safety First</h3>
          <p>Mandatory safety factor SF &ge; 1.5, dual-pyro redundancy, and Stop-Work Authority.</p>
        </div>
        <div class="card">
          <h3>&#128300; Verification</h3>
          <p>Cross-checking analytical formulas with Ansys FEA, CFD, MATLAB, and hardware-in-the-loop tests.</p>
        </div>
        <div class="card">
          <h3>&#128214; Traceability</h3>
          <p>Complete ISO drawing packages, open-item registers, and operational checklists.</p>
        </div>
      </div>
    `
  },

  // SLIDE 16: PROJECT OBJECTIVES (SPLIT)
  {
    id: 16,
    part: "PART 3 • PROBLEM & OBJECTIVES",
    title: "Strategic & Technical Objectives",
    theme: "theme-split",
    render: () => `
      <div class="part-badge anim-item">PART 3 • OBJECTIVES</div>
      <h1 class="slide-heading anim-item">Six Pillars of the SB-63 Design Baseline</h1>
      <p class="slide-subtitle anim-item">Hover each pillar to view the concrete deliverable established in the technical report.</p>
      <div class="grid-3 anim-item">
        <div class="card">
          <h3>1. Aerodynamic Sizing</h3>
          <p>Guarantee positive static and dynamic stability across launch, powered ascent, and coasting.</p>
          <div class="hover-detail">Target: 1.73 calibers static margin at liftoff on SB-63 baseline; full damping analysis.</div>
        </div>
        <div class="card">
          <h3>2. Composite Airframe</h3>
          <p>Size GFRP tubes, couplers, fins, and 6061-T6 aluminum bulkheads via CLT and Ansys FEA.</p>
          <div class="hover-detail">Deliverable: Complete ISO 2768 drawing set and step-by-step composite layup procedures.</div>
        </div>
        <div class="card">
          <h3>3. Hybrid Propulsion &amp; Bench</h3>
          <p>Model and design the Rev C1 N2O/Paraffin motor plus a 4-load-cell static test chain.</p>
          <div class="hover-detail">Target: 1,139 N·s J-class impulse and ~1% total impulse measurement uncertainty.</div>
        </div>
        <div class="card">
          <h3>4. Fault-Tolerant Avionics</h3>
          <p>Develop dual-ESP32-S3 flight computers with deterministic state transitions and pyro interlocks.</p>
          <div class="hover-detail">Validated across 176 fault-injection runs with zero unsafe deployments.</div>
        </div>
        <div class="card">
          <h3>5. Encrypted Telemetry</h3>
          <p>Implement a receive-only LoRa ground station with AES-128-GCM and anti-replay counters.</p>
          <div class="hover-detail">Verified in Python and ESP32-S3 hardware over 2,000 test packets.</div>
        </div>
        <div class="card">
          <h3>6. 3U CubeSat Payload &amp; Safety</h3>
          <p>Design an impact-characterizing 3U payload and enforce 10 operational safety checklists (F-01–F-10).</p>
          <div class="hover-detail">Includes launch dispersion zones, airspace coordination, and Algerian regulatory roadmap.</div>
        </div>
      </div>
    `
  },

  // SLIDE 17: GLOBAL OVERVIEW OF SB-63 (SPLIT)
  {
    id: 17,
    part: "PART 4 • GLOBAL ARCHITECTURE",
    title: "SB-63 Vehicle Baseline & Reference Specifications",
    theme: "theme-split",
    render: () => `
      <div class="part-badge anim-item">PART 4 • VEHICLE OVERVIEW</div>
      <h1 class="slide-heading anim-item">SB-63 Reference Baseline Specifications</h1>
      <p class="slide-subtitle anim-item">Single-stage composite sounding rocket baseline (with parallel two-stage architectural studies documented in Chapter IV).</p>
      <div class="grid-4 anim-item" style="margin-bottom:20px;">
        <div class="card kpi-card">
          <div class="kpi-label">Airframe Length</div>
          <div class="kpi-value">1.834 m</div>
          <div class="kpi-note">Slender L/D ratio: 14.25</div>
        </div>
        <div class="card kpi-card">
          <div class="kpi-label">Body Diameter</div>
          <div class="kpi-value">128.7 mm</div>
          <div class="kpi-note">Woven E-glass / Epoxy composite</div>
        </div>
        <div class="card kpi-card">
          <div class="kpi-label">Lift-Off Mass</div>
          <div class="kpi-value">11.79 kg</div>
          <div class="kpi-note">Burnout mass: 10.05 kg</div>
        </div>
        <div class="card kpi-card">
          <div class="kpi-label">Baseline Motor</div>
          <div class="kpi-value">L935</div>
          <div class="kpi-note">Commercial reload (2,000 m apogee)</div>
        </div>
      </div>
      <div class="card anim-item">
        <h3>&#128269; Architectural Dual-Track Engineering</h3>
        <p>The report establishes the <strong>SB-63 single-stage baseline</strong> (1.834 m, Ø128.7 mm, 11.79 kg, L935 motor, 2,000 m apogee, Mach 0.67, SM 1.73 cal) for immediate flight qualification, while also executing complete structural, two-stage (Ø153.5 mm, 4.138 m, O3400/M795), and Rev C1 hybrid engine studies for advanced capability growth.</p>
      </div>
    `
  },

  // SLIDE 18: SUBSYSTEM ARCHITECTURE (GLASS)
  {
    id: 18,
    part: "PART 4 • GLOBAL ARCHITECTURE",
    title: "SB-63 Subsystem Breakdown",
    theme: "theme-glass",
    render: () => `
      <div class="part-badge anim-item">PART 4 • SUBSYSTEMS</div>
      <h1 class="slide-heading anim-item">Seven Integrated Engineering Subsystems</h1>
      <p class="slide-subtitle anim-item">Hover over any subsystem module to reveal its primary hardware and performance parameters.</p>
      <div class="grid-3 anim-item">
        <div class="card">
          <h3>&#128736; Structures &amp; Composites</h3>
          <p>Hand-laid woven 0/90° E-glass/epoxy tubes on custom mandrels, Bambu PPA-CF printed cores, and 6061-T6 aluminum bulkheads.</p>
          <div class="hover-detail">Verified against Tsai-Wu first-ply failure and NASA SP-8007 shell buckling.</div>
        </div>
        <div class="card">
          <h3>&#128293; Hybrid Propulsion (Rev C1)</h3>
          <p>Self-pressurized N2O tank, ball run valve V3, pyrotechnic igniter, paraffin grain, and Bakelite bell nozzle insert.</p>
          <div class="hover-detail">Predicted J-class total impulse: 1,139 N·s at 25°C N2O saturation.</div>
        </div>
        <div class="card">
          <h3>&#9879; Thrust Test Bench</h3>
          <p>Four independent 20 kg load cells read by four HX711 24-bit ADCs synchronized on an ESP32 acquisition board.</p>
          <div class="hover-detail">1% simulated total impulse uncertainty; immune to off-axis thrust misalignment.</div>
        </div>
        <div class="card">
          <h3>&#129504; Flight Controller (Avionics)</h3>
          <p>Dual redundant ESP32-S3 flight computers with separated power domains, dual barometers, IMUs, and optical-isolated pyro board.</p>
          <div class="hover-detail">Supports active roll-control canard module and dual-event parachute deployment.</div>
        </div>
        <div class="card">
          <h3>&#128225; Ground Station &amp; Crypto</h3>
          <p>Receive-only SX1278 433 MHz LoRa station with dual USB/battery power rail and AES-128-GCM authenticated decryption.</p>
          <div class="hover-detail">12-byte header serves simultaneously as GCM nonce and Additional Authenticated Data (AAD).</div>
        </div>
        <div class="card">
          <h3>&#128752; 3U CubeSat Payload</h3>
          <p>TPU 95A damped 3U structure with 4 piezoelectric sensors, ADXL375 high-g accelerometer, and 9-axis IMU.</p>
          <div class="hover-detail">Detects, localizes (1.5–2.6 mm accuracy), and quantifies mechanical impacts.</div>
        </div>
      </div>
    `
  },

  // SLIDE 19: INTERACTION BETWEEN SUBSYSTEMS (BLUEPRINT)
  {
    id: 19,
    part: "PART 4 • GLOBAL ARCHITECTURE",
    title: "Subsystem Interfaces & Mission Coupling",
    theme: "theme-blueprint",
    render: () => `
      <div class="part-badge anim-item">PART 4 • SYSTEM INTERFACES</div>
      <h1 class="slide-heading anim-item">How Subsystems Interact During Flight</h1>
      <p class="slide-subtitle anim-item">End-to-end physical, electrical, and data coupling across the SB-63 mission timeline.</p>
      <div class="diagram-container anim-item" style="height:300px;">
        <svg width="880" height="240" viewBox="0 0 880 240">
          <rect x="330" y="85" width="220" height="70" rx="12" fill="rgba(0,210,255,0.2)" stroke="#00d2ff" stroke-width="2.5"/>
          <text x="440" y="117" fill="#fff" font-size="14" font-weight="bold" text-anchor="middle">FLIGHT CONTROLLER</text>
          <text x="440" y="137" fill="#00d2ff" font-size="11" text-anchor="middle">State Machine &amp; Power Bus</text>

          <rect x="40" y="20" width="200" height="55" rx="8" fill="rgba(255,107,0,0.16)" stroke="#ff6b00"/>
          <text x="140" y="45" fill="#ff6b00" font-size="12" font-weight="bold" text-anchor="middle">PROPULSION / MOTOR</text>
          <text x="140" y="62" fill="#cbd5e1" font-size="10" text-anchor="middle">Axial Thrust &amp; CG Shift</text>
          <line x1="240" y1="55" x2="330" y2="100" stroke="#ff6b00" stroke-width="2"/>

          <rect x="40" y="165" width="200" height="55" rx="8" fill="rgba(37,99,235,0.18)" stroke="#38bdf8"/>
          <text x="140" y="190" fill="#38bdf8" font-size="12" font-weight="bold" text-anchor="middle">AIRFRAME &amp; FINS</text>
          <text x="140" y="207" fill="#cbd5e1" font-size="10" text-anchor="middle">Restoring Moment &amp; Venting</text>
          <line x1="240" y1="185" x2="330" y2="140" stroke="#38bdf8" stroke-width="2"/>

          <rect x="640" y="20" width="200" height="55" rx="8" fill="rgba(168,85,247,0.18)" stroke="#c084fc"/>
          <text x="740" y="45" fill="#c084fc" font-size="12" font-weight="bold" text-anchor="middle">3U CUBESAT PAYLOAD</text>
          <text x="740" y="62" fill="#cbd5e1" font-size="10" text-anchor="middle">Shock Data &amp; Telemetry Packet</text>
          <line x1="640" y1="55" x2="550" y2="100" stroke="#c084fc" stroke-width="2"/>

          <rect x="640" y="165" width="200" height="55" rx="8" fill="rgba(16,185,129,0.18)" stroke="#34d399"/>
          <text x="740" y="190" fill="#34d399" font-size="12" font-weight="bold" text-anchor="middle">PYRO RECOVERY &amp; GS</text>
          <text x="740" y="207" fill="#cbd5e1" font-size="10" text-anchor="middle">E-Matches &amp; Encrypted LoRa</text>
          <line x1="640" y1="185" x2="550" y2="140" stroke="#34d399" stroke-width="2"/>
        </svg>
        <div class="hotspot" style="left: 29%; top: 32%;">1
          <div class="hotspot-card">
            <strong>Propulsion-Structure-Avionics Coupling</strong>
            Motor burn produces high-g acceleration detected by FC IMUs to arm apogee logic while shifting CG forward.
          </div>
        </div>
        <div class="hotspot" style="left: 68%; top: 64%;">2
          <div class="hotspot-card">
            <strong>Pyrotechnic &amp; Telemetry Interface</strong>
            At apogee and main altitude, FC fires dual redundant e-matches to shear M3 nylon pins and streams AES-encrypted GPS coordinates.
          </div>
        </div>
      </div>
    `
  },

  // SLIDE 20: SUBSYSTEM 1 - AERODYNAMIC STABILITY (GLASS)
  {
    id: 20,
    part: "PART 5 • SUBSYSTEM ENGINEERING",
    title: "Aerodynamic Design: Static Stability & Barrowman Analysis",
    theme: "theme-glass",
    render: () => `
      <div class="part-badge anim-item">PART 5 • AERODYNAMICS (CH. III)</div>
      <h1 class="slide-heading anim-item">Static Stability &amp; Barrowman Modeling</h1>
      <p class="slide-subtitle anim-item">Ensuring restoring pitching moments across all flight phases without excessive weathercocking.</p>
      <div class="grid-2 anim-item">
        <div class="card">
          <h3>&#128200; SB-63 Static Stability Performance</h3>
          <ul>
            <li><strong>Launch Static Margin:</strong> <strong>1.73 calibers</strong> (well inside the 1.0–2.0 cal optimal zone).</li>
            <li><strong>Nose Cone Contribution:</strong> Von Kármán (LD-Haack) profile eliminates corner discontinuity, CNα = 2.0, XCP ≈ 0.50 L.</li>
            <li><strong>Fin Interference Factor:</strong> Includes body-carryover factor K = 1 + R/(s + R) in Barrowman normal-force synthesis.</li>
            <li><strong>Experimental Verification:</strong> Pre-flight CG balance string test and swing test mandated before launch.</li>
          </ul>
          <div class="hover-detail">As propellant burns, CG shifts forward, increasing static margin further during coasting.</div>
        </div>
        <div class="card">
          <h3>&#9888; Two-Stage Configuration Finding</h3>
          <p>In the parallel two-stage study (Chapter IV):</p>
          <ul>
            <li><strong>Full Stack at Liftoff:</strong> SM = <strong>2.13 calibers</strong> (Pass).</li>
            <li><strong>Sustainer Alone at Ignition:</strong> SM drops to <strong>0.80 calibers</strong> (0.83 cal in OpenRocket) at Mach 0.39.</li>
          </ul>
          <div style="margin-top:12px; padding:10px; border-left:3px solid var(--amber-orange); background:rgba(255,107,0,0.12);">
            <strong>Engineering Action:</strong> Sustainer fin span enlargement or forward ballast adjustment identified to bring upper-stage SM above 1.0 cal.
          </div>
        </div>
      </div>
    `
  },

  // SLIDE 21: SUBSYSTEM 1B - DYNAMIC STABILITY & SUPERSONIC FLOW (GLASS)
  {
    id: 21,
    part: "PART 5 • SUBSYSTEM ENGINEERING",
    title: "Dynamic Stability, Roll Resonance & Supersonic Effects",
    theme: "theme-glass",
    render: () => `
      <div class="part-badge anim-item">PART 5 • AERODYNAMICS (CH. III)</div>
      <h1 class="slide-heading anim-item">Dynamic Damping &amp; Compressible Flow</h1>
      <p class="slide-subtitle anim-item">Evaluating transient angle-of-attack decay, roll-pitch coupling, and transonic/supersonic wave phenomena.</p>
      <div class="grid-3 anim-item">
        <div class="card">
          <h3>&#127754; Three Damping Sources</h3>
          <ul>
            <li><strong>Normal Force &amp; Thrust (Z):</strong> Turns velocity vector toward rocket axis.</li>
            <li><strong>Aerodynamic Pitch Damping (Mq):</strong> Fins generate counter-torque proportional to (xf - xCG)².</li>
            <li><strong>Jet Damping (Mjd):</strong> Exhaust gas carries away angular momentum (-ṁ·le²).</li>
          </ul>
          <div class="hover-detail">Minimum damping ratio remains positive (ζ &ge; 0.084), ensuring rapid gust decay.</div>
        </div>
        <div class="card">
          <h3>&#128260; Roll-Pitch Resonance Guard</h3>
          <p>Small fin cant angles induce steady roll rate pss. If p approaches pitch natural frequency ωn, resonant amplification occurs.</p>
          <div class="hover-detail">Active canard roll-control module captures roll within 0.3 s after staging and holds roll angle at 0°.</div>
        </div>
        <div class="card">
          <h3>&#9992; Compressible &amp; Supersonic Flow</h3>
          <ul>
            <li><strong>SB-63 Baseline:</strong> Peak Mach <strong>0.67</strong> (subsonic compressible regime, no bow shocks).</li>
            <li><strong>Two-Stage Study:</strong> Peaks at <strong>Mach 1.08</strong> (5.5 km altitude), requiring Taylor-Maccoll cone &amp; Prandtl-Meyer expansion analysis.</li>
          </ul>
          <div class="hover-detail">CFD bell-nozzle validation covers Nozzle Pressure Ratios (NPR) from 2 up to 30 (Mach 5.06).</div>
        </div>
      </div>
    `
  },

  // SLIDE 22: SUBSYSTEM 2A - STRUCTURAL DESIGN & MATERIALS (GLASS)
  {
    id: 22,
    part: "PART 5 • SUBSYSTEM ENGINEERING",
    title: "Structural Design: Composite Airframe & Materials",
    theme: "theme-glass",
    render: () => `
      <div class="part-badge anim-item">PART 5 • STRUCTURES (CH. IV)</div>
      <h1 class="slide-heading anim-item">Composite Laminate &amp; Hardware Architecture</h1>
      <p class="slide-subtitle anim-item">Custom mandrel hand-layup GFRP airframe combined with carbon-reinforced 3D printed cores and 6061-T6 aluminum bulkheads.</p>
      <div class="grid-2 anim-item">
        <div class="card">
          <h3>&#129521; Material System &amp; Micromechanics</h3>
          <table class="tech-table">
            <thead><tr><th>Component</th><th>Material &amp; Layup</th><th>Properties</th></tr></thead>
            <tbody>
              <tr><td>Airframe Tubes</td><td>8 plies E-glass 0/90° [0/45]×4</td><td>t = 2.68 mm, Ex = 12.74 GPa</td></tr>
              <tr><td>Nose Cone</td><td>6 plies E-glass [0/45]×3</td><td>Von Kármán, R3 blunted tip</td></tr>
              <tr><td>Fin Cores &amp; Sleds</td><td>Bambu PPA-CF (100% infill)</td><td>NACA 0004/0010 + E-glass skins</td></tr>
              <tr><td>Bulkheads &amp; Rings</td><td>Aluminium 6061-T6</td><td>Yield/Design strength 276 MPa</td></tr>
            </tbody>
          </table>
        </div>
        <div class="card">
          <h3>&#128295; Manufacturing &amp; Fit Tolerances</h3>
          <ul>
            <li><strong>Slit-and-Close Couplers:</strong> Laminated on main mandrel, slit axially (17.8 mm strip removed), and bonded over an internal 2-ply butt strap for a 0.30 mm slip fit.</li>
            <li><strong>Motor Tubes:</strong> Laid up directly over wrapped motor cases for a 0.20 mm radial clearance.</li>
            <li><strong>Adhesive Bonding:</strong> Granitex MEDAPOXY REP structural epoxy backed up by fail-safe M4 radial screws.</li>
          </ul>
          <div class="hover-detail">All cut composite edges are sealed with epoxy; joints use M3 button-head screws into threaded inserts for serviceability.</div>
        </div>
      </div>
    `
  },

  // SLIDE 23: SUBSYSTEM 2B - STRUCTURAL ANALYSIS (FEA & VERIFICATIONS)
  {
    id: 23,
    part: "PART 5 • SUBSYSTEM ENGINEERING",
    title: "Structural Verification: CLT, Buckling & Ansys FEA",
    theme: "theme-glass",
    render: () => `
      <div class="part-badge anim-item">PART 5 • STRUCTURAL FEA (CH. IV)</div>
      <h1 class="slide-heading anim-item">Finite-Element Analysis &amp; Margin Audit (SF = 1.5)</h1>
      <p class="slide-subtitle anim-item">Solved in Ansys Mechanical APDL (33,017 shell elements; up to 244,229 solid tetrahedra per bulkhead) with mesh convergence &lt; 3.4%.</p>
      <div class="grid-2 anim-item">
        <div class="card">
          <h3>&#9989; Airframe &amp; Fin Structural Margins</h3>
          <table class="tech-table">
            <thead><tr><th>Verification Case</th><th>Load Factor</th><th>Status</th></tr></thead>
            <tbody>
              <tr><td>Airframe Tsai-Wu First-Ply (Max q)</td><td>14.9× (Ansys)</td><td><span class="badge-pass">PASS</span></td></tr>
              <tr><td>Shell Buckling (NASA SP-8007)</td><td>28.5× – 34.0×</td><td><span class="badge-pass">PASS</span></td></tr>
              <tr><td>Sustainer &amp; Booster Fin Flutter</td><td>1.96× / 1.73× Vflight</td><td><span class="badge-pass">PASS</span></td></tr>
              <tr><td>Aerodynamic Heating (Peak Skin)</td><td>27°C avg (Tg 60°C)</td><td><span class="badge-pass">PASS</span></td></tr>
            </tbody>
          </table>
        </div>
        <div class="card">
          <h3>&#9888; Solid FEA Stress Concentrations (Action Items)</h3>
          <p>3D solid Ansys models revealed local stress concentration around M12 eye-bolt and M4 insert holes under simply-supported assumptions:</p>
          <ul>
            <li><strong>Booster Aft Centering Ring:</strong> 1,055 MPa peak at M4 hole (SF = 0.26) &rarr; <em>Thicken ring from 3 mm to 8–10 mm or relocate inserts.</em></li>
            <li><strong>Booster Forward Bulkhead:</strong> SF = 0.69 under failed thrust ring &rarr; <em>Add forward centering ring support.</em></li>
            <li><strong>Nose Bulkhead:</strong> SF = 1.03 under 3,273 N opening shock &rarr; <em>Increase thickness from 6 mm to 8 mm.</em></li>
          </ul>
        </div>
      </div>
    `
  },

  // SLIDE 24: SUBSYSTEM 3 - HYBRID ENGINE REV C1 (BLUEPRINT)
  {
    id: 24,
    part: "PART 5 • SUBSYSTEM ENGINEERING",
    title: "Hybrid Propulsion System: N2O / Paraffin Engine (Rev C1)",
    theme: "theme-blueprint",
    render: () => `
      <div class="part-badge anim-item">PART 5 • PROPULSION (CH. VI)</div>
      <h1 class="slide-heading anim-item">Hybrid Engine Rev C1 Architecture</h1>
      <p class="slide-subtitle anim-item">Self-pressurized Nitrous Oxide &amp; Paraffin engine featuring a 90% parabolic bell nozzle. <strong>Hover the glowing points:</strong></p>
      <div class="diagram-container anim-item" style="height:290px;">
        <svg width="880" height="190" viewBox="0 0 880 190">
          <rect x="40" y="45" width="250" height="100" rx="16" fill="rgba(0,210,255,0.16)" stroke="#00d2ff" stroke-width="2.5"/>
          <text x="165" y="90" fill="#00d2ff" font-size="14" font-weight="bold" text-anchor="middle">N2O OXIDIZER TANK</text>
          <text x="165" y="112" fill="#cbd5e1" font-size="11" text-anchor="middle">Self-Pressurized (~55 bar @ 25°C)</text>

          <rect x="290" y="62" width="110" height="66" fill="rgba(255,107,0,0.18)" stroke="#ff6b00" stroke-width="2"/>
          <text x="345" y="92" fill="#ff6b00" font-size="12" font-weight="bold" text-anchor="middle">VALVE BAY</text>
          <text x="345" y="110" fill="#fff" font-size="10" text-anchor="middle">Run Valve V3</text>

          <rect x="400" y="52" width="45" height="86" fill="#334155" stroke="#94a3b8" stroke-width="2"/>
          <circle cx="422" cy="40" r="10" fill="#ff6b00"/>
          <text x="422" y="22" fill="#ff6b00" font-size="10" font-weight="bold" text-anchor="middle">2.0g BP IGNITER</text>

          <rect x="445" y="48" width="255" height="94" fill="rgba(37,99,235,0.16)" stroke="#00d2ff" stroke-width="2.5"/>
          <rect x="455" y="56" width="235" height="22" fill="rgba(251,191,36,0.35)" stroke="#fbbf24"/>
          <rect x="455" y="112" width="235" height="22" fill="rgba(251,191,36,0.35)" stroke="#fbbf24"/>
          <text x="572" y="99" fill="#fff" font-size="13" font-weight="bold" text-anchor="middle">PARAFFIN FUEL GRAIN</text>

          <path d="M700 55 L735 76 Q785 52 825 46 L825 144 Q785 138 735 114 L700 135 Z" fill="rgba(255,107,0,0.25)" stroke="#ff6b00" stroke-width="2.5"/>
          <text x="775" y="99" fill="#fff" font-size="11" font-weight="bold" text-anchor="middle">BELL</text>
        </svg>

        <div class="hotspot" style="left: 19%; top: 47%;">1
          <div class="hotspot-card">
            <strong>Oxidizer Tank &amp; Feed</strong>
            Liquid N2O at bottom with forward vapor ullage; O-ring sealed with FKM rings across 6 threaded joints.
          </div>
        </div>
        <div class="hotspot" style="left: 39%; top: 47%;">2
          <div class="hotspot-card">
            <strong>Run Valve V3 &amp; Pyrotechnic Igniter</strong>
            Servo-actuated ball valve V3 feeds injector bulkhead; 2.0 g FFFFg black-powder igniter initiates combustion.
          </div>
        </div>
        <div class="hotspot" style="left: 65%; top: 47%;">3
          <div class="hotspot-card">
            <strong>Combustion &amp; 90% Bell Nozzle</strong>
            Chamber Pc = 30.6 bar; Bakelite bell insert P8 saves 4.74 mm length and increases thrust efficiency over a 15° cone.
            <span class="metric-pill">It = 1,139 N·s (Class J)</span>
          </div>
        </div>
      </div>
    `
  },

  // SLIDE 25: SUBSYSTEM 4 - THRUST MEASUREMENT SYSTEM (GLASS)
  {
    id: 25,
    part: "PART 5 • SUBSYSTEM ENGINEERING",
    title: "Static Thrust Measurement Chain (Chapter VII)",
    theme: "theme-glass",
    render: () => `
      <div class="part-badge anim-item">PART 5 • METROLOGY (CH. VII)</div>
      <h1 class="slide-heading anim-item">Four-Load-Cell Thrust Acquisition System</h1>
      <p class="slide-subtitle anim-item">Designed to characterize both solid KNSB and N2O/Paraffin hybrid motors with ~1% total impulse uncertainty.</p>
      <div class="grid-2 anim-item">
        <div class="card">
          <h3>&#9879; Architecture: 4 Cells × 4 Independent Modules</h3>
          <ul>
            <li><strong>Sensors:</strong> Four 20 kg (196 N each, 784 N total capacity) Wheatstone bridge load cells arranged symmetrically.</li>
            <li><strong>Independent Digitization:</strong> Each load cell feeds its own <strong>HX711 24-bit ADC</strong> (gain 128, 3.3 V excitation), avoiding parallel bridge impedance mismatch.</li>
            <li><strong>MCU &amp; Logging:</strong> Synchronized on an <strong>ESP32</strong> streaming timestamped CSV frames to a real-time operator display.</li>
          </ul>
          <div class="hover-detail">Reading all four channels independently detects eccentric thrust alignment and prevents single-cell overload.</div>
        </div>
        <div class="card">
          <h3>&#128202; Monte Carlo Uncertainty &amp; Sampling Audit</h3>
          <ul>
            <li><strong>2,000-Run Monte Carlo Simulation:</strong> Evaluates impulse error across sampling rates (10 Hz vs. 80 Hz) and structural ringing.</li>
            <li><strong>Combined Standard Uncertainty:</strong> <strong>~1.0%</strong> on total impulse It after dead-weight multi-point calibration.</li>
            <li><strong>Hot-Fire DAQ Expansion:</strong> Annex A defines high-speed pressure channels (PT1 tank, PT2 chamber, 20 kS/s igniter check).</li>
          </ul>
          <div class="hover-detail">Verified against both Class J solid KNSB and Rev C1 hybrid thrust-time profiles.</div>
        </div>
      </div>
    `
  },

  // SLIDE 26: SUBSYSTEM 5A - FLIGHT CONTROLLER HARDWARE (TERMINAL)
  {
    id: 26,
    part: "PART 5 • SUBSYSTEM ENGINEERING",
    title: "Avionics: Dual-Redundant Flight Controller (Chapter VIII)",
    theme: "theme-terminal",
    render: () => `
      <div class="part-badge anim-item">PART 5 • AVIONICS HARDWARE (CH. VIII)</div>
      <h1 class="slide-heading anim-item">Redundant Flight Computer &amp; Pyrotechnic Boards</h1>
      <p class="slide-subtitle anim-item">Zero single-point-of-failure architecture separating logic processing from high-current pyrotechnic actuation.</p>
      <div class="grid-2 anim-item">
        <div class="card">
          <h3>&#128187; Dual-Computer &amp; Power Separation</h3>
          <ul>
            <li><strong>Main + Backup Flight Computers:</strong> Two independent <strong>ESP32-S3</strong> MCUs running parallel state estimation and health cross-checks.</li>
            <li><strong>Isolated Power Domains:</strong> Dedicated logic LiPo packs isolated from pyrotechnic firing batteries so ignition surge cannot brown out MCUs.</li>
            <li><strong>Sensor Suite:</strong> Dual barometric altimeters (BMP280), 6-axis IMUs (MPU-6050), GPS receiver, and 433 MHz LoRa transceiver.</li>
          </ul>
          <div class="hover-detail">Includes a secondary Mini Rocket Logger for independent black-box flight data recording.</div>
        </div>
        <div class="card">
          <h3>&#9889; Dedicated Pyrotechnic Driver Board</h3>
          <ul>
            <li><strong>Physical Separation:</strong> Connected via keyed headers (JPY / JPYB) with hardware arming screw-switches accessible externally.</li>
            <li><strong>4 Pyro Channels:</strong> Drogue primary/backup and Main primary/backup e-match drivers with continuity sensing.</li>
            <li><strong>Hardware Acceptance Tested:</strong> Built PCBs verified for power rail stability, continuity thresholds, and MOSFET switching.</li>
          </ul>
          <div class="hover-detail">Active roll-control canard module connects via 4-pin UART/CAN + hardware arm line.</div>
        </div>
      </div>
    `
  },

  // SLIDE 27: SUBSYSTEM 5B - EMBEDDED FLIGHT SOFTWARE (TERMINAL)
  {
    id: 27,
    part: "PART 5 • SUBSYSTEM ENGINEERING",
    title: "Embedded Flight Software & Fault-Injection Validation",
    theme: "theme-terminal",
    render: () => `
      <div class="part-badge anim-item">PART 5 • FLIGHT SOFTWARE (CH. VIII)</div>
      <h1 class="slide-heading anim-item">Dual-Core Task Allocation &amp; Fault Tolerance</h1>
      <p class="slide-subtitle anim-item">Deterministic real-time execution across ESP32-S3 Core 0 and Core 1 with automated backup takeover.</p>
      <div class="grid-3 anim-item">
        <div class="card">
          <h3>&#9881; Dual-Core Partitioning</h3>
          <ul>
            <li><strong>Core 0 (Control &amp; Pyro):</strong> High-frequency sensor fusion, Kalman/complementary filtering, FSM phase transitions, and pyro interlocks.</li>
            <li><strong>Core 1 (Telemetry &amp; Log):</strong> Non-blocking Flash/SD logging, AES-128-GCM packet encryption, and LoRa radio transmission.</li>
          </ul>
        </div>
        <div class="card">
          <h3>&#128737; Sensor Fault Guards</h3>
          <ul>
            <li><strong>Transonic Baro Lockout:</strong> Rejects pressure shock anomalies near Mach 1 using inertial vertical velocity integration.</li>
            <li><strong>Tilt Lockout:</strong> Inhibits upper-stage ignition if vehicle tilt exceeds <strong>20°</strong> from vertical (nominal wind tilt: 5.5°).</li>
          </ul>
        </div>
        <div class="card">
          <h3>&#129514; 176 Fault-Injection Flights</h3>
          <p>Simulated main-computer crashes, sensor dropouts, and contact chatter across 176 virtual flight campaigns:</p>
          <p style="margin-top:10px; font-size:1.1rem; font-weight:800; color:#34d399;">0 Unsafe Events Recorded</p>
          <div class="hover-detail">Backup flight computer seamlessly assumes recovery control within milliseconds of a main MCU fault.</div>
        </div>
      </div>
    `
  },

  // SLIDE 28: SUBSYSTEM 6 - GROUND STATION DESIGN (TERMINAL)
  {
    id: 28,
    part: "PART 5 • SUBSYSTEM ENGINEERING",
    title: "Receive-Only LoRa Ground Station (Chapter IX)",
    theme: "theme-terminal",
    render: () => `
      <div class="part-badge anim-item">PART 5 • GROUND SEGMENT (CH. IX)</div>
      <h1 class="slide-heading anim-item">Ground Station Hardware &amp; Operator Interface</h1>
      <p class="slide-subtitle anim-item">Portable, fail-safe telemetry receiver engineered for range operations and rapid recovery tracking.</p>
      <div class="grid-2 anim-item">
        <div class="card">
          <h3>&#128225; RF Link &amp; Hardware Architecture</h3>
          <ul>
            <li><strong>Receive-Only Safety Architecture:</strong> Eliminates inadvertent RF uplink interference with range pyrotechnics.</li>
            <li><strong>Radio Front-End:</strong> ESP32-S3 paired with <strong>SX1278 LoRa module</strong> receiving 65-byte authenticated telemetry frames.</li>
            <li><strong>Dual-Source 5 V Power Rail:</strong> Automatic seamless switchover between USB laptop power and internal LiPo battery with voltage divider monitoring.</li>
          </ul>
          <div class="hover-detail">Housed in a ruggedized field enclosure with external high-gain antenna mast.</div>
        </div>
        <div class="card">
          <h3>&#128187; Operator Feedback &amp; Telemetry Stream</h3>
          <ul>
            <li><strong>Real-Time USB Serial Stream:</strong> Outputs decrypted GPS coordinates, altitude, vertical speed, attitude, battery state, and RSSI/SNR.</li>
            <li><strong>Local Multimodal Indicators:</strong> High-brightness status LEDs and piezo buzzer provide instant packet-lock and fault alerts without looking at a screen.</li>
            <li><strong>Strict Packet Filtering:</strong> Any packet failing authentication or replay verification is discarded and zeroed in memory.</li>
          </ul>
        </div>
      </div>
    `
  },

  // SLIDE 29: SUBSYSTEM 7 - TELEMETRY ENCRYPTION (TERMINAL)
  {
    id: 29,
    part: "PART 5 • SUBSYSTEM ENGINEERING",
    title: "Telemetry Security: AES-128-GCM & Anti-Replay (Chapter X)",
    theme: "theme-terminal",
    render: () => `
      <div class="part-badge anim-item">PART 5 • CYBERSECURITY (CH. X)</div>
      <h1 class="slide-heading anim-item">Authenticated Telemetry Encryption</h1>
      <p class="slide-subtitle anim-item">Protecting live flight and recovery telemetry against spoofing, tampering, and packet replay.</p>
      <div class="grid-2 anim-item">
        <div class="card">
          <h3>&#128272; Cryptographic Packet Layout (65 Bytes)</h3>
          <div style="display:flex; gap:6px; margin:14px 0; font-family:monospace; font-size:0.82rem; text-align:center;">
            <div style="flex:1.2; background:rgba(0,210,255,0.2); border:1px solid #00d2ff; padding:10px; border-radius:6px;">
              <strong>HEADER (12 B)</strong><br/>Nonce + AAD
            </div>
            <div style="flex:2.2; background:rgba(52,211,153,0.22); border:1px solid #34d399; padding:10px; border-radius:6px;">
              <strong>CIPHERTEXT (37 B)</strong><br/>Encrypted Telemetry
            </div>
            <div style="flex:1.4; background:rgba(255,107,0,0.22); border:1px solid #ff6b00; padding:10px; border-radius:6px;">
              <strong>GCM TAG (16 B)</strong><br/>128-bit Auth MAC
            </div>
          </div>
          <ul>
            <li><strong>Persistent NVS Boot Counter:</strong> Stored in non-volatile flash so nonces never repeat across power cycles.</li>
            <li><strong>Anti-Replay Window:</strong> Ground station rejects duplicate or out-of-window sequence numbers (<code>AGT_ERR_REPLAY</code>).</li>
          </ul>
        </div>
        <div class="card">
          <h3>&#9989; Cross-Platform Validation Campaign</h3>
          <ul>
            <li><strong>Python Reference Suite:</strong> Verified Known-Answer Tests (KAT) and bit-flip tamper rejection (<code>agt.py -selftest</code>).</li>
            <li><strong>ESP32-S3 Hardware Stress Test:</strong> 2,000 consecutive encrypted packets verified for zero nonce collision and secure buffer wiping on decryption failure.</li>
            <li><strong>Bidirectional Compatibility:</strong> Confirmed live ESP32-to-Python and Python-to-ESP32 interoperability for both 37-byte (FC) and 24-byte (Payload) packets.</li>
          </ul>
        </div>
      </div>
    `
  },

  // SLIDE 30: SUBSYSTEM 8 - 3U CUBESAT PAYLOAD (GLASS)
  {
    id: 30,
    part: "PART 5 • SUBSYSTEM ENGINEERING",
    title: "Scientific Payload: 3U CubeSat Impact Characterization (Chapter XI)",
    theme: "theme-glass",
    render: () => `
      <div class="part-badge anim-item">PART 5 • PAYLOAD SYSTEM (CH. XI)</div>
      <h1 class="slide-heading anim-item">3U CubeSat Structural Impact Detection &amp; Localization</h1>
      <p class="slide-subtitle anim-item">Simulating orbital micrometeoroid/debris impact sensing via multi-sensor fusion and Time-Difference-of-Arrival (TDOA).</p>
      <div class="grid-2 anim-item">
        <div class="card">
          <h3>&#128752; Hardware &amp; Mechanical Design</h3>
          <ul>
            <li><strong>3U CubeSat Form Factor:</strong> 100 × 100 × 300 mm chassis with a <strong>TPU 95A</strong> shock-damping shell.</li>
            <li><strong>4 Piezoelectric Sensors:</strong> Mounted on lateral faces (32 kSPS sampling) to capture acoustic stress wave arrival times (ti).</li>
            <li><strong>High-g Shock &amp; Attitude:</strong> <strong>ADXL375 (±200 g)</strong> triggers at 5 g threshold to quantify peak impulse &amp; restitution without clipping (unlike standard ±16 g IMUs).</li>
          </ul>
          <div class="hover-detail">Staggered vertical sensor placement eliminates blind spots across the 400 × 300 mm unfolded lateral surface.</div>
        </div>
        <div class="card">
          <h3>&#127919; MATLAB / Simulink Simulation Results</h3>
          <div class="kpi-card" style="background:rgba(0,210,255,0.08); border-radius:10px; padding:16px; margin-bottom:12px;">
            <div class="kpi-label">Spatial Impact Localization Accuracy</div>
            <div class="kpi-value">1.5 – 2.6 mm</div>
            <div class="kpi-note">Across 3U lateral surface at 32 kSPS</div>
          </div>
          <ul>
            <li><strong>Face Identification:</strong> Triaxial ADXL375 polarity identifies the struck CubeSat face and dissipated energy balance.</li>
            <li><strong>Orbital Extension:</strong> Chapter XI also establishes LEO circular orbit mechanics (400–600 km) and perturbation budgets.</li>
          </ul>
        </div>
      </div>
    `
  },

  // SLIDE 31: WORKSHOP & OPERATIONAL SAFETY GOVERNANCE (CHAPTER V - EXPANDED)
  {
    id: 31,
    part: "PART 5 • SAFETY & REGULATIONS (CH. V)",
    title: "Workshop & Test Safety Pack: Checklists F-01 to F-10",
    theme: "theme-safety",
    render: () => `
      <div class="part-badge anim-item">CHAPTER V • OPERATIONAL SAFETY GOVERNANCE</div>
      <h1 class="slide-heading anim-item">Mandatory Safety Pack &amp; Ten Decision Gates (F-01 to F-10)</h1>
      <p class="slide-subtitle anim-item">Formal safety architecture enforcing <strong>unconditional Stop-Work Authority</strong> across composite fabrication, electronics, propulsion tests, and flight.</p>
      <div class="grid-2 anim-item">
        <div class="card">
          <h3>&#128736; Workshop &amp; Fabrication Gates (F-01 to F-05)</h3>
          <table class="tech-table">
            <thead><tr><th>Form</th><th>Verification Scope &amp; Controls</th></tr></thead>
            <tbody>
              <tr><td><strong>F-01</strong></td><td>Workshop Daily PPE, active exhaust ventilation &amp; fire extinguisher check</td></tr>
              <tr><td><strong>F-02</strong></td><td>Machinery &amp; rotary/cutting tool guarding, chuck key &amp; emergency stop audit</td></tr>
              <tr><td><strong>F-03</strong></td><td>Chemical &amp; GHS Safety Data Sheet (SDS) register (epoxy resin, solvents, N2O)</td></tr>
              <tr><td><strong>F-04</strong></td><td>LiPo battery charging containment, cell voltage balance &amp; fireproof bag log</td></tr>
              <tr><td><strong>F-05</strong></td><td>Pre-Assembly airframe, fastener torque &amp; avionics continuity inspection</td></tr>
            </tbody>
          </table>
        </div>
        <div class="card">
          <h3>&#128640; Static Test &amp; Launch Gates (F-06 to F-10)</h3>
          <table class="tech-table">
            <thead><tr><th>Form</th><th>Verification Scope &amp; Controls</th></tr></thead>
            <tbody>
              <tr><td><strong>F-06</strong></td><td>Test Risk Assessment (TRA) &amp; blast-shield / exclusion perimeter sign-off</td></tr>
              <tr><td><strong>F-07</strong></td><td><strong>Test Readiness Review (TRR):</strong> Mandatory GO/NO-GO before hot-fire or launch</td></tr>
              <tr><td><strong>F-08</strong></td><td>Post-Test depressurization, safe-disarm &amp; hardware anomaly inspection</td></tr>
              <tr><td><strong>F-09</strong></td><td>Launch Pad Safety Checklist (rail angle, pyro shunt removal, range clear)</td></tr>
              <tr><td><strong>F-10</strong></td><td>Incident, Anomaly &amp; Near-Miss Reporting Register (non-punitive feedback)</td></tr>
            </tbody>
          </table>
        </div>
      </div>
    `
  },

  // SLIDE 32: REGULATORY FRAMEWORK, DISPERSION & SPACE LAW (CHAPTER XII - EXPANDED)
  {
    id: 32,
    part: "PART 5 • REGULATIONS & RANGE SAFETY (CH. XII)",
    title: "Range Safety, Airspace Coordination & Regulatory Compliance",
    theme: "theme-safety",
    render: () => `
      <div class="part-badge anim-item">CHAPTER XII • LAUNCH REGULATIONS &amp; SPACE LAW</div>
      <h1 class="slide-heading anim-item">Legal Framework, Dispersion Zones &amp; Flight Authorization</h1>
      <p class="slide-subtitle anim-item">Comprehensive regulatory compliance covering Algerian national authorities, international aerospace standards, and range hazard modeling.</p>
      <div class="grid-3 anim-item">
        <div class="card">
          <h3>&#127465;&#127487; Algerian Regulatory Pathway</h3>
          <ul>
            <li><strong>National Airspace &amp; Defense Coordination:</strong> Formal flight authorization request, trajectory dossier, and <strong>NOTAM</strong> (Notice to Airmen) publication prior to launch window.</li>
            <li><strong>Energetic Materials Compliance:</strong> Controlled storage, transport, and Pyrotechnic Operator licensing for solid reloads and black-powder charges.</li>
            <li><strong>Spectrum Compliance:</strong> License-exempt 433 MHz ISM band power &amp; duty-cycle compliance.</li>
          </ul>
        </div>
        <div class="card">
          <h3>&#127919; Range Safety &amp; Dispersion Modeling</h3>
          <ul>
            <li><strong>Ground Hazard Area (GHA):</strong> Minimum spectator &amp; personnel standoff radius scaled to motor total impulse class (Class J / L).</li>
            <li><strong>2σ Wind-Dispersion Ellipses:</strong> Monte Carlo landing footprint computed for nominal (2,000 m) and ballistic failure trajectories.</li>
            <li><strong>Weather Launch Ceilings:</strong> Surface wind &lt; 20 kt (10 m/s), cloud base above apogee, and visual line-of-sight rule.</li>
          </ul>
        </div>
        <div class="card">
          <h3>&#127757; International Standards &amp; Space Law</h3>
          <ul>
            <li><strong>Technical Benchmarks:</strong> Aligned with <strong>FAA 14 CFR Part 101</strong> (Class 2 High-Power Rockets) and <strong>NAR / Tripoli</strong> safety codes.</li>
            <li><strong>Orbital Debris Mitigation (3U Payload):</strong> Chapter XI–XII aligns CubeSat concepts with UN COPUOS &amp; IADC 25-year post-mission disposal guidelines.</li>
            <li><strong>Liability &amp; Insurance:</strong> Event third-party liability coverage under CIAA-Rocketry 2026 governance.</li>
          </ul>
        </div>
      </div>
    `
  },

  // SLIDE 33: REALIZATION - DESIGN TOOLS & ENVIRONMENT (GLASS)
  {
    id: 33,
    part: "PART 6 • ENGINEERING REALIZATION",
    title: "Design Environment & Engineering Toolchains",
    theme: "theme-glass",
    render: () => `
      <div class="part-badge anim-item">PART 6 • TOOLS &amp; WORKFLOW</div>
      <h1 class="slide-heading anim-item">Multidisciplinary Digital Engineering Stack</h1>
      <p class="slide-subtitle anim-item">Every analytical calculation was cross-verified using industry-standard CAD, FEA, CFD, and embedded toolchains.</p>
      <div class="grid-4 anim-item">
        <div class="card">
          <h3>&#128208; CAD &amp; Drawings</h3>
          <p>3D parametric STEP assemblies and <strong>ISO 2768 / ISO 1101</strong> manufacturing drawings with full BOMs and GD&amp;T tolerances.</p>
        </div>
        <div class="card">
          <h3>&#128187; FEA &amp; CFD Solvers</h3>
          <p><strong>Ansys Mechanical APDL 25.1</strong> (SHELL181 &amp; SOLID187) for structural stress/buckling; axisymmetric Euler/RANS CFD for nozzle flow.</p>
        </div>
        <div class="card">
          <h3>&#128202; Flight &amp; Control</h3>
          <p><strong>OpenRocket</strong>, <strong>RASAero II</strong>, custom Python 1-DOF/6-DOF Monte Carlo solvers, and <strong>MATLAB/Simulink</strong> for payload &amp; PID loops.</p>
        </div>
        <div class="card">
          <h3>&#128268; PCB &amp; Firmware</h3>
          <p>Custom dual-layer PCBs (FC, Pyro, Ground Station), <strong>ESP-IDF / C++</strong> firmware, and Python cryptographic test harnesses.</p>
        </div>
      </div>
    `
  },

  // SLIDE 34: REALIZATION - ARTIFACTS PRODUCED (GLASS)
  {
    id: 34,
    part: "PART 6 • ENGINEERING REALIZATION",
    title: "Concrete Deliverables Produced by the Team",
    theme: "theme-glass",
    render: () => `
      <div class="part-badge anim-item">PART 6 • DELIVERABLES</div>
      <h1 class="slide-heading anim-item">What AETHERON Designed &amp; Built</h1>
      <p class="slide-subtitle anim-item">Clear distinction between completed engineering packages, hardware prototypes, and upcoming test phases.</p>
      <div class="grid-2 anim-item">
        <div class="card">
          <h3>&#128230; Completed Engineering &amp; CAD Packages</h3>
          <ul>
            <li><strong>48 ISO Structural Sheets</strong> + <strong>21 Hybrid Engine Drawings</strong> ready for machining and composite layup.</li>
            <li><strong>Composite Shop Book:</strong> Ply cutting schedules, custom Ø148 mm mandrel sizing, and step-by-step assembly instructions.</li>
            <li><strong>429-Page Technical Design Report:</strong> Complete theoretical derivations, risk registers, and safety forms F-01 to F-10.</li>
          </ul>
        </div>
        <div class="card">
          <h3>&#128295; Fabricated Electronics &amp; Software</h3>
          <ul>
            <li><strong>Built &amp; Inspected Avionics PCBs:</strong> Main/backup Flight Controller boards and Pyrotechnic driver boards passed hardware acceptance checks.</li>
            <li><strong>Flight &amp; Ground Firmware:</strong> Dual-core ESP32-S3 state machine, SX1278 LoRa driver, and <code>agt.py</code> / C++ AES-128-GCM library.</li>
            <li><strong>4-Channel Thrust Acquisition Chain:</strong> Designed and simulated with HX711 modules and calibration routines.</li>
          </ul>
        </div>
      </div>
    `
  },

  // SLIDE 35: REALIZATION - VERIFICATIONS & TESTS PERFORMED (SPLIT)
  {
    id: 35,
    part: "PART 6 • ENGINEERING REALIZATION",
    title: "Verification & Testing Campaign Summary",
    theme: "theme-split",
    render: () => `
      <div class="part-badge anim-item">PART 6 • VERIFICATION STATUS</div>
      <h1 class="slide-heading anim-item">Executed Verifications vs. Remaining Validations</h1>
      <p class="slide-subtitle anim-item">Rigorous engineering transparency separating verified bench results from numerical simulations.</p>
      <div class="grid-2 anim-item">
        <div class="card" style="border-left: 4px solid #34d399;">
          <h3>&#9989; Executed &amp; Verified</h3>
          <ul>
            <li><strong>Avionics Hardware Acceptance:</strong> Power rails, continuity sensing, and board-to-board headers verified on built PCBs.</li>
            <li><strong>Fault-Injection Campaign:</strong> 176 simulated dual-computer flights executed with 0 unsafe events.</li>
            <li><strong>Cryptographic Interoperability:</strong> 2,000-packet ESP32-S3 stress test + Python bidirectional replay rejection verified.</li>
            <li><strong>FEA &amp; CFD Mesh Convergence:</strong> Converged below 3.4% (shell) and 1.0% (solid) error thresholds.</li>
          </ul>
        </div>
        <div class="card" style="border-left: 4px solid var(--amber-orange);">
          <h3>&#9203; Next Experimental Milestones</h3>
          <ul>
            <li><strong>Composite Coupon &amp; Ejection Ground Tests:</strong> Lap-shear testing of MEDAPOXY REP and ground black-powder separation tests (+30–50% margin tuning).</li>
            <li><strong>Cold-Flow &amp; Hot-Fire Static Tests:</strong> Run valve V3 pressure-drop check, igniter bench test, and Rev C1 hybrid static firing.</li>
            <li><strong>Integrated Range Flight:</strong> Full avionics-in-the-loop rehearsal and SB-63 launch campaign.</li>
          </ul>
        </div>
      </div>
    `
  },

  // SLIDE 36: RESULTS - KEY DESIGN METRICS (GLASS)
  {
    id: 36,
    part: "PART 7 • RESULTS & ANALYSIS",
    title: "Key Design & Performance Results",
    theme: "theme-glass",
    render: () => `
      <div class="part-badge anim-item">PART 7 • KEY RESULTS</div>
      <h1 class="slide-heading anim-item">SB-63 Predicted Flight &amp; Payload Performance</h1>
      <p class="slide-subtitle anim-item">Headline analytical and numerical simulation results documented in the technical report (pre-flight estimates).</p>
      <div class="grid-4 anim-item" style="margin-bottom:20px;">
        <div class="card kpi-card">
          <div class="kpi-label">Computed Apogee</div>
          <div class="kpi-value">2,000 m</div>
          <div class="kpi-note">Above launch site (L935 motor)</div>
        </div>
        <div class="card kpi-card">
          <div class="kpi-label">Maximum Mach</div>
          <div class="kpi-value">0.67</div>
          <div class="kpi-note">Subsonic compressible regime</div>
        </div>
        <div class="card kpi-card">
          <div class="kpi-label">Static Margin</div>
          <div class="kpi-value">1.73 cal</div>
          <div class="kpi-note">At liftoff (optimal 1–2 cal band)</div>
        </div>
        <div class="card kpi-card">
          <div class="kpi-label">Payload Accuracy</div>
          <div class="kpi-value">1.5–2.6 mm</div>
          <div class="kpi-note">3U impact localization @ 32 kSPS</div>
        </div>
      </div>
      <div class="grid-3 anim-item">
        <div class="card">
          <h3>&#128293; Hybrid Rev C1 Impulse</h3>
          <p><strong>1,139 N·s</strong> J-class total impulse predicted at 25°C N2O saturation (Pc = 30.6 bar, 90% parabolic bell nozzle).</p>
        </div>
        <div class="card">
          <h3>&#9879; Thrust Bench Precision</h3>
          <p><strong>~1.0%</strong> combined standard uncertainty on total impulse across 4 independent 20 kg load-cell channels.</p>
        </div>
        <div class="card">
          <h3>&#128274; Telemetry Integrity</h3>
          <p><strong>100%</strong> packet authentication &amp; replay rejection across 2,000 hardware test frames (65-byte AES-128-GCM).</p>
        </div>
      </div>
    `
  },

  // SLIDE 37: RESULTS - SIMULATION DEEP DIVE (GLASS)
  {
    id: 37,
    part: "PART 7 • RESULTS & ANALYSIS",
    title: "Simulation Insights Across Subsystems",
    theme: "theme-glass",
    render: () => `
      <div class="part-badge anim-item">PART 7 • SIMULATION ANALYSIS</div>
      <h1 class="slide-heading anim-item">Numerical Simulation Highlights</h1>
      <p class="slide-subtitle anim-item">Cross-disciplinary insights extracted from Ansys, CFD, MATLAB/Simulink, and Python flight models.</p>
      <div class="grid-2 anim-item">
        <div class="card">
          <h3>&#128736; Structures &amp; Aerodynamics</h3>
          <ul>
            <li><strong>Composite Shell Safety:</strong> Minimum Tsai-Wu load factor of <strong>14.9×</strong> at coupler joint and <strong>28.5×</strong> buckling factor (well above 1.5× requirement).</li>
            <li><strong>Thermal Margin:</strong> Peak mean skin temperature reaches <strong>27°C</strong> (nose tip 55°C), safely below the 60°C epoxy resin Tg.</li>
            <li><strong>Bell Nozzle CFD:</strong> Clean supersonic expansion verified up to NPR 30 (exit Mach 5.06) with no flow separation at design Pc.</li>
          </ul>
        </div>
        <div class="card">
          <h3>&#128225; Avionics &amp; Payload</h3>
          <ul>
            <li><strong>Sensor Dynamic Range:</strong> Standard ±16 g IMU saturates on high-g impacts, whereas <strong>ADXL375 (±200 g)</strong> captures full half-sine shock pulses cleanly.</li>
            <li><strong>Staggered Piezo Array:</strong> Reduces worst-case TDOA localization error across the 3U shell to <strong>1.5–2.6 mm</strong>.</li>
            <li><strong>Active Roll Loop:</strong> Suppresses a 0.5° fin-cant spin (2.9 rev/s uncontrolled) to <strong>0° roll error</strong> within 0.3 s.</li>
          </ul>
        </div>
      </div>
    `
  },

  // SLIDE 38: RESULTS - TECHNICAL AUDIT & OPEN ITEMS (SAFETY)
  {
    id: 38,
    part: "PART 7 • RESULTS & ANALYSIS",
    title: "Engineering Synthesis & Open Items Register",
    theme: "theme-safety",
    render: () => `
      <div class="part-badge anim-item">PART 7 • TECHNICAL AUDIT</div>
      <h1 class="slide-heading anim-item">Validated Strengths &amp; Open Closure Items</h1>
      <p class="slide-subtitle anim-item">Honest engineering assessment identifying residual design items prior to manufacturing freeze.</p>
      <div class="card anim-item">
        <table class="tech-table">
          <thead>
            <tr><th>Subsystem</th><th>Open Item / Finding</th><th>Planned Corrective Action</th><th>Priority</th></tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Structures (Ch. IV)</strong></td>
              <td>Aft centering rings &amp; forward bulkhead show SF &lt; 1.5 at bolt/insert holes in solid FEA</td>
              <td>Increase ring thickness (3 &rarr; 8 mm), add forward thrust ring, re-run Ansys SOLID187</td>
              <td><span class="badge-warn">HIGH</span></td>
            </tr>
            <tr>
              <td><strong>Two-Stage Stability</strong></td>
              <td>Sustainer-alone static margin is 0.80 cal at ignition (below 1.0 cal target)</td>
              <td>Increase sustainer fin semi-span or adjust nose ballast prior to two-stage build</td>
              <td><span class="badge-warn">HIGH</span></td>
            </tr>
            <tr>
              <td><strong>Hybrid Engine (Ch. VI)</strong></td>
              <td>Start-up transient losses and low-temperature (16 bar) N2O sensitivity</td>
              <td>Execute cold-flow V3 characterization and igniter pocket pressure bench test</td>
              <td><span class="badge-pass">PLANNED</span></td>
            </tr>
            <tr>
              <td><strong>Ground Station (Ch. IX)</strong></td>
              <td>Polyfuse F1 rating (1 A) and enclosure antenna waterproofing</td>
              <td>Confirm trip current under peak LoRa + buzzer load; finalize gasket seal</td>
              <td><span class="badge-pass">PLANNED</span></td>
            </tr>
          </tbody>
        </table>
      </div>
    `
  },


  // SLIDE 39: GENERAL CONCLUSION & FUTURE PERSPECTIVES (CLICK TO REVEAL PERSPECTIVES -> CLICK TO FINALE)
  {
    id: 39,
    part: "PART 8 • CONCLUSION & PERSPECTIVES",
    title: "General Conclusion & Future Perspectives",
    type: "conclusion-interactive",
    theme: "theme-glass",
    render: () => `
      <div class="conclusion-stage" id="conclusionInteractiveZone" data-stage="0">
        <div class="part-badge anim-item">PART 8 • CONCLUSION &amp; FUTURE PERSPECTIVES</div>
        <h1 class="slide-heading anim-item">General Conclusion &amp; Experimental Horizon</h1>

        <!-- Stage 1: Executive Conclusion Paragraph -->
        <div class="conclusion-paragraph-box anim-item">
          <div class="conclusion-tag">SYNTHESIS OF THE SB-63 ENGINEERING BASELINE</div>
          <p>
            Through the <strong>SB-63 Experimental Rocket</strong> program, the <strong>AETHERON</strong> Aerospace Engineering Team at Saad Dahleb University – Blida 1 has established a rigorous, safety-governed, and quantitatively validated engineering baseline across twelve multidisciplinary chapters. By unifying high-stability Von Kármán aerodynamics, filament-wound GFRP composite structures verified under Ansys FEA, a Rev C1 hybrid propulsion architecture backed by a four-load-cell static test stand, dual-redundant flight computers secured via AES-128-GCM LoRa telemetry, and a 3U CubeSat scientific payload under Algerian and international space law, SB-63 demonstrates how student-led engineering transforms theoretical aerospace models into flight-ready hardware.
          </p>
        </div>

        <!-- Stage 2: Future Perspectives (Hidden until first click anywhere on screen) -->
        <div class="perspectives-reveal-wrapper" id="perspectivesContainer">
          <div class="perspectives-header-bar">
            <span class="persp-dot"></span>
            <h3>FUTURE PERSPECTIVES &amp; DEVELOPMENT ROADMAP</h3>
          </div>
          <div class="grid-4">
            <div class="card persp-card">
              <h3>01 • Structural &amp; Composite Closure</h3>
              <p>Finalize thickened 6061-T6 centering rings and bulkheads, complete MEDAPOXY REP lap-shear coupon qualification, and wind GFRP airframe tubes on the Ø148 mm mandrel.</p>
            </div>
            <div class="card persp-card">
              <h3>02 • Static Hot-Fire Qualification</h3>
              <p>Execute black-powder separation ground trials, calibrate the 4-load-cell thrust stand, and conduct full-duration Rev C1 hybrid cold-flow and static hot-fire campaigns.</p>
            </div>
            <div class="card persp-card">
              <h3>03 • Avionics &amp; Payload HIL</h3>
              <p>Integrate dual Flight Computers, receive-only LoRa Ground Station, and the 3U CubeSat payload for hardware-in-the-loop (HIL), RF range, and drop-shock testing.</p>
            </div>
            <div class="card persp-card">
              <h3>04 • Flight &amp; Next-Gen Evolution</h3>
              <p>Secure Algerian airspace NOTAM clearance under Forms F-01 to F-10 for SB-63 launch, paving the way toward active roll control and higher-altitude recovery systems.</p>
            </div>
          </div>
        </div>

        <div class="conclusion-click-prompt" id="conclusionPromptText">
          &#128433; Click anywhere on the screen to reveal <strong>Future Perspectives</strong>
        </div>
      </div>
    `
  },

  // SLIDE 40: CINEMATIC SCROLLING CREDITS -> RADIANT CENTERPIECE FINALE
  {
    id: 40,
    part: "CREDITS",
    title: "Acknowledgments & Radiant Finale",
    type: "credits",
    theme: "theme-glass",
    render: () => `
      <div class="cinematic-finale-stage">
        <!-- Ambient Celestial Spotlight & Rotating Light Rays -->
        <div class="finale-spotlight-aura"></div>
        <div class="finale-light-rays"></div>

        <!-- Scrolling Credits Track (Scrolls upward and fades out completely) -->
        <div class="credits-scroll-mask">
          <div class="credits-ascending-track">
            <div class="credit-block">
              <span class="credit-kicker">SAAD DAHLEB UNIVERSITY – BLIDA 1</span>
              <h2>INSTITUTE OF AERONAUTICS &amp; SPACE STUDIES</h2>
              <p>CIAA-Rocketry 2026 Framework • Promotion 2026/2027 • Blida, Algeria</p>
            </div>

            <div class="credit-block">
              <h3>PROJECT AUTHORS &amp; ENGINEERING TEAM</h3>
              <p>
                Boudjemaa Rania<br/>
                Abbas Abdelkrim<br/>
                Brahmi Anaïs<br/>
                Saidi Malak
              </p>
            </div>

            <div class="credit-block">
              <h3>ACADEMIC SUPERVISORS</h3>
              <p>
                Dr. BENTRAD Houcine<br/>
                Mr. OUADAH Ilyes<br/>
                Mr. ABBA Juba<br/>
                Mr. KHODEIFA Abdelmalek
              </p>
            </div>

            <div class="credit-block">
              <h3>ENGINEERING DIVISIONS (CHAPTERS I – XII)</h3>
              <p>
                Communication &amp; Sponsorship • Von Kármán Aerodynamics<br/>
                GFRP Composite Structures &amp; Ansys FEA • Safety Governance F-01–F-10<br/>
                Hybrid Propulsion Rev C1 • Static Thrust Metrology<br/>
                Dual-Redundant Flight Avionics • AES-128-GCM LoRa Telemetry<br/>
                3U CubeSat Impact Payload • Launch Operations &amp; Space Law
              </p>
            </div>
          </div>
        </div>

        <!-- Persistent Finale Centerpiece: Descends gently to center with glowing light while credits vanish -->
        <div class="finale-centerpiece-lockup">
          <div class="finale-logo-glow">
            <svg width="340" height="104" viewBox="0 0 420 120">
              <path d="M98 78 C78 96 95 112 145 114" fill="none" stroke="#0284c7" stroke-width="7" stroke-linecap="round"/>
              <path d="M104 68 C140 34 195 22 232 22" fill="none" stroke="#38bdf8" stroke-width="6" stroke-linecap="round"/>
              <polygon points="248,8 212,48 232,48 228,60 256,36" fill="#ffffff"/>
              <polygon points="210,50 198,62 218,56" fill="#ffffff"/>
              <polygon points="234,54 226,64 242,58" fill="#38bdf8"/>
              <polygon points="274,24 276,31 283,33 276,35 274,42 272,35 265,33 272,31" fill="#fde047"/>
              <text x="210" y="96" text-anchor="middle" fill="#ffffff" font-family="'Segoe UI', Arial, sans-serif" font-weight="900" font-size="42" letter-spacing="5">AETHERON</text>
              <text x="210" y="115" text-anchor="middle" fill="#bae6fd" font-family="'Segoe UI', Arial, sans-serif" font-weight="600" font-size="10.5" letter-spacing="3.5">AEROSPACE ENGINEERING TEAM • SB-63</text>
            </svg>
          </div>

          <h1 class="thank-you-radiant-title">THANK YOU FOR YOUR ATTENTION</h1>
          <div class="thank-you-divider"></div>
          <p class="thank-you-sub">Engineering today, exploring tomorrow.</p>
        </div>
      </div>
    `
  }
];
