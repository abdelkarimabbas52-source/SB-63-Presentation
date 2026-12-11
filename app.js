let currentSlide = 0;
let isLaunching = false;
let atmosphereOn = true;

const deckEl = document.getElementById("deck");
const counterEl = document.getElementById("counter");
const progressFillEl = document.getElementById("progressFill");
const titleIndicatorEl = document.getElementById("slideTitleIndicator");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const toggleLightingBtn = document.getElementById("toggleLighting");
const toggleOverviewBtn = document.getElementById("toggleOverview");
const overviewModal = document.getElementById("overviewModal");
const overviewGrid = document.getElementById("overviewGrid");
const closeOverviewBtn = document.getElementById("closeOverview");

// =========================================================================
// INTERACTIVE MOUSE-REACTIVE AEROSPACE PARTICLE & CONSTELLATION BACKGROUND
// =========================================================================
function initInteractiveBackground() {
  const canvas = document.getElementById("interactiveBg");
  const ctx = canvas.getContext("2d");
  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  const mouse = { x: width / 2, y: height / 2, active: false };
  const trail = [];

  window.addEventListener("resize", () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  window.addEventListener("mousemove", (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
    mouse.active = true;
    trail.push({ x: mouse.x, y: mouse.y, alpha: 0.85, r: 5 });
    if (trail.length > 26) trail.shift();
  });

  window.addEventListener("mouseleave", () => {
    mouse.active = false;
  });

  const nodes = Array.from({ length: 75 }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    vx: (Math.random() - 0.5) * 0.55,
    vy: (Math.random() - 0.5) * 0.55,
    size: Math.random() * 2 + 1.1,
    isOrange: Math.random() > 0.72
  }));

  function animate() {
    ctx.clearRect(0, 0, width, height);

    if (!atmosphereOn) {
      requestAnimationFrame(animate);
      return;
    }

    // Dynamic ambient radial spotlight following mouse cursor
    const grad = ctx.createRadialGradient(mouse.x, mouse.y, 10, mouse.x, mouse.y, 340);
    grad.addColorStop(0, "rgba(0, 210, 255, 0.16)");
    grad.addColorStop(0.5, "rgba(255, 107, 0, 0.06)");
    grad.addColorStop(1, "rgba(4, 9, 22, 0)");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);

    // Draw cursor telemetry wake trail
    for (let i = 0; i < trail.length; i++) {
      const t = trail[i];
      ctx.beginPath();
      ctx.arc(t.x, t.y, t.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255, 107, 0, ${t.alpha * 0.38})`;
      ctx.fill();
      t.alpha *= 0.92;
      t.r *= 0.96;
    }

    // Update and draw interactive constellation nodes
    for (let i = 0; i < nodes.length; i++) {
      const n = nodes[i];
      n.x += n.vx;
      n.y += n.vy;

      if (n.x < 0 || n.x > width) n.vx *= -1;
      if (n.y < 0 || n.y > height) n.vy *= -1;

      // Mouse attraction / gentle orbital swirl
      const dx = mouse.x - n.x;
      const dy = mouse.y - n.y;
      const dist = Math.hypot(dx, dy);
      if (mouse.active && dist < 190 && dist > 1) {
        n.x += (dx / dist) * 0.45;
        n.y += (dy / dist) * 0.45;
      }

      ctx.beginPath();
      ctx.arc(n.x, n.y, n.size, 0, Math.PI * 2);
      ctx.fillStyle = n.isOrange ? "rgba(255, 107, 0, 0.85)" : "rgba(0, 210, 255, 0.8)";
      ctx.fill();

      // Connect nearby nodes
      for (let j = i + 1; j < nodes.length; j++) {
        const m = nodes[j];
        const d = Math.hypot(n.x - m.x, n.y - m.y);
        if (d < 120) {
          ctx.beginPath();
          ctx.moveTo(n.x, n.y);
          ctx.lineTo(m.x, m.y);
          ctx.strokeStyle = `rgba(0, 210, 255, ${(1 - d / 120) * 0.22})`;
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }
      }

      // Connect node to mouse cursor
      if (mouse.active && dist < 175) {
        ctx.beginPath();
        ctx.moveTo(n.x, n.y);
        ctx.lineTo(mouse.x, mouse.y);
        ctx.strokeStyle = `rgba(255, 107, 0, ${(1 - dist / 175) * 0.48})`;
        ctx.lineWidth = 1.1;
        ctx.stroke();
      }
    }

    requestAnimationFrame(animate);
  }

  animate();
}

// =========================================================================
// SMOKE PLUME GENERATOR FOR COVER ROCKET LAUNCH
// =========================================================================
let idleSmokeInterval = null;

function startIdleSmoke() {
  const emitter = document.getElementById("smokeEmitter");
  if (!emitter) return;
  if (idleSmokeInterval) clearInterval(idleSmokeInterval);
  idleSmokeInterval = setInterval(() => {
    if (currentSlide !== 0 || isLaunching) return;
    spawnSmokePuff(emitter, false);
  }, 280);
}

function spawnSmokePuff(emitter, isLaunch) {
  const puff = document.createElement("div");
  puff.className = "smoke-puff " + (isLaunch ? "launch-smoke" : "idle-smoke");
  const size = isLaunch ? Math.random() * 55 + 35 : Math.random() * 28 + 18;
  const dx = (Math.random() - 0.5) * (isLaunch ? 240 : 70);
  const dy = isLaunch ? Math.random() * 70 + 25 : 40;
  puff.style.width = `${size}px`;
  puff.style.height = `${size}px`;
  puff.style.setProperty("--dx", `${dx}px`);
  puff.style.setProperty("--dy", `${dy}px`);
  emitter.appendChild(puff);
  setTimeout(() => puff.remove(), isLaunch ? 1400 : 2400);
}

function triggerLaunchSmokeBurst() {
  const emitter = document.getElementById("smokeEmitter");
  if (!emitter) return;
  for (let i = 0; i < 28; i++) {
    setTimeout(() => spawnSmokePuff(emitter, true), i * 25);
  }
}

// =========================================================================
// BUILD SLIDES & NAVIGATION
// =========================================================================
function buildDeck() {
  deckEl.innerHTML = "";
  overviewGrid.innerHTML = "";

  SLIDES_DATA.forEach((s, idx) => {
    const section = document.createElement("section");
    section.className = `slide ${s.theme || ""}` + (idx === 0 ? " active" : "");
    section.id = `slide-${idx}`;
    section.innerHTML = s.render();

    const animItems = section.querySelectorAll(".anim-item");
    animItems.forEach((el, i) => {
      el.style.animationDelay = `${i * 0.1}s`;
    });

    deckEl.appendChild(section);

    const ov = document.createElement("div");
    ov.className = "overview-item" + (idx === 0 ? " current" : "");
    ov.innerHTML = `<span>SLIDE ${String(s.id).padStart(2, "0")} • ${s.part}</span><h5>${s.title}</h5>`;
    ov.onclick = () => {
      overviewModal.classList.add("hidden");
      goToSlide(idx);
    };
    overviewGrid.appendChild(ov);
  });

  // Cover slide click -> Ignite rocket + blast smoke + transition to Slide 2 (Plan)
  const coverZone = document.getElementById("coverLaunchZone");
  if (coverZone) {
    coverZone.addEventListener("click", () => {
      if (isLaunching || currentSlide !== 0) return;
      isLaunching = true;
      const rocket = document.getElementById("heroRocket");
      const pad = document.getElementById("launchpadStage");
      triggerLaunchSmokeBurst();
      if (pad) pad.classList.add("launching-shake");
      if (rocket) rocket.classList.add("ignited");

      setTimeout(() => {
        goToSlide(1);
        setTimeout(() => {
          if (rocket) rocket.classList.remove("ignited");
          if (pad) pad.classList.remove("launching-shake");
          isLaunching = false;
        }, 500);
      }, 1250);
    });
  }


  // Slide 39 two-stage click: first click reveals Future Perspectives, second click goes to Slide 40
  const conclZone = document.getElementById("conclusionInteractiveZone");
  if (conclZone) {
    conclZone.addEventListener("click", (e) => {
      if (e.target.closest("button")) return;
      const stage = conclZone.getAttribute("data-stage");
      if (stage === "0") {
        conclZone.setAttribute("data-stage", "1");
        conclZone.classList.add("perspectives-open");
        const prompt = document.getElementById("conclusionPromptText");
        if (prompt) {
          prompt.innerHTML = "&#128640; Click anywhere again to launch the <strong>Cinematic Finale</strong>";
        }
      } else {
        goToSlide(currentSlide + 1);
      }
    });
  }

  startIdleSmoke();
  updateHUD();
}

function goToSlide(index) {
  if (index < 0 || index >= SLIDES_DATA.length) return;
  const oldSlide = document.getElementById(`slide-${currentSlide}`);
  if (oldSlide) oldSlide.classList.remove("active");

  currentSlide = index;
  const newSlide = document.getElementById(`slide-${currentSlide}`);
  if (newSlide) {
    if (SLIDES_DATA[currentSlide].type === "credits") {
      newSlide.innerHTML = SLIDES_DATA[currentSlide].render();
    }
    if (SLIDES_DATA[currentSlide].type === "conclusion-interactive") {
      const cz = newSlide.querySelector("#conclusionInteractiveZone");
      if (cz) {
        cz.setAttribute("data-stage", "0");
        cz.classList.remove("perspectives-open");
        const pr = newSlide.querySelector("#conclusionPromptText");
        if (pr) pr.innerHTML = "&#128433; Click anywhere on the screen to reveal <strong>Future Perspectives</strong>";
      }
    }
    newSlide.classList.add("active");
  }
  updateHUD();
}

function updateHUD() {
  const total = SLIDES_DATA.length;
  const s = SLIDES_DATA[currentSlide];
  counterEl.textContent = `${String(currentSlide + 1).padStart(2, "0")} / ${total}`;
  titleIndicatorEl.textContent = `${String(s.id).padStart(2, "0")} // ${s.part}`;
  progressFillEl.style.width = `${((currentSlide + 1) / total) * 100}%`;

  document.body.classList.toggle("on-cover-slide", currentSlide === 0);
  document.querySelectorAll(".overview-item").forEach((el, idx) => {
    el.classList.toggle("current", idx === currentSlide);
  });
}

prevBtn.onclick = () => goToSlide(currentSlide - 1);
nextBtn.onclick = () => {
  if (currentSlide === 0 && !isLaunching) {
    document.getElementById("coverLaunchZone").click();
  } else {
    goToSlide(currentSlide + 1);
  }
};

toggleLightingBtn.onclick = () => {
  atmosphereOn = !atmosphereOn;
  toggleLightingBtn.textContent = atmosphereOn ? "Atmosphere: ON" : "Atmosphere: OFF";
};

toggleOverviewBtn.onclick = () => overviewModal.classList.remove("hidden");
closeOverviewBtn.onclick = () => overviewModal.classList.add("hidden");

document.addEventListener("keydown", (e) => {
  if (e.key === "ArrowRight" || e.key === " " || e.key === "PageDown") {
    if (overviewModal.classList.contains("hidden")) {
      e.preventDefault();
      nextBtn.click();
    }
  } else if (e.key === "ArrowLeft" || e.key === "PageUp") {
    if (overviewModal.classList.contains("hidden")) {
      e.preventDefault();
      prevBtn.click();
    }
  } else if (e.key.toLowerCase() === "g") {
    overviewModal.classList.toggle("hidden");
  } else if (e.key.toLowerCase() === "l") {
    toggleLightingBtn.click();
  } else if (e.key === "Escape") {
    overviewModal.classList.add("hidden");
  }
});

initInteractiveBackground();
buildDeck();
