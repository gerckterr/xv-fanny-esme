/* =====================================================================
   XV AÑOS · FANNY & ESME — Lógica de la invitación
   No necesitas editar este archivo: los datos están en event-config.js
   ===================================================================== */
(function () {
  "use strict";

  const C = window.EVENT_CONFIG || {};
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Utilidades ---------- */
  const openLink = (url) => { const w = window.open(url, "_blank", "noopener"); if (!w) location.href = url; };
  const isPending = (v) =>
    v === undefined || v === null || String(v).trim() === "" || /^PENDIENTE/i.test(String(v).trim());

  const pendingHTML = (label = "Por confirmar") => `<span class="pending">${label}</span>`;

  const esc = (s) =>
    String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  const get = (path) => path.split(".").reduce((o, k) => (o ? o[k] : undefined), C);

  // "19:00" -> "7:00 p.m."; otros textos se muestran tal cual
  function formatTime(v) {
    const m = String(v).trim().match(/^(\d{1,2}):(\d{2})$/);
    if (!m) return String(v);
    let h = +m[1];
    const suf = h >= 12 ? "p.m." : "a.m.";
    h = h % 12 || 12;
    return `${h}:${m[2]} ${suf}`;
  }

  const ev = C.evento || {};
  const hasDate = !isPending(ev.fecha) && /^\d{4}-\d{2}-\d{2}$/.test(ev.fecha);
  const hasTime = !isPending(ev.hora) && /^\d{1,2}:\d{2}$/.test(ev.hora);

  function eventDate() {
    if (!hasDate) return null;
    const hora = hasTime ? ev.hora.padStart(5, "0") : "00:00";
    const d = new Date(`${ev.fecha}T${hora}:00${ev.zonaHoraria || "-06:00"}`);
    return isNaN(d) ? null : d;
  }
  const target = eventDate();

  /* ---------- Nombres ---------- */
  const f = C.festejadas || {};
  const n1 = esc(f.nombre1 || "Fanny");
  const n2 = esc(f.nombre2 || "Esme");
  $$("[data-names]").forEach((el) => (el.innerHTML = `<span class="nm">${n1}</span> <span class="amp">&amp;</span> <span class="nm">${n2}</span>`));
  document.title = `XV Años · ${f.nombre1 || "Fanny"} & ${f.nombre2 || "Esme"}`;

  /* ---------- Campos simples ---------- */
  $$("[data-field]").forEach((el) => {
    const v = get(el.dataset.field);
    if (["festejadas.frase", "festejadas.nombresCompletos"].includes(el.dataset.field)) { el.textContent = v || ""; return; }
    if (el.dataset.field === "tituloPadrinos") { if (!isPending(v)) el.textContent = v; return; }
    if (isPending(v)) { el.innerHTML = pendingHTML(); return; }
    el.textContent = el.dataset.format === "time" ? formatTime(v) : v;
  });

  /* ---------- Fecha larga ---------- */
  const dateEl = $("[data-date-long]");
  if (hasDate) {
    const [y, m, d] = ev.fecha.split("-").map(Number);
    const txt = new Intl.DateTimeFormat("es-MX", { weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: "UTC" })
      .format(new Date(Date.UTC(y, m - 1, d)));
    dateEl.textContent = txt.replace(/,/g, " ·") ;
  } else {
    dateEl.innerHTML = pendingHTML("Fecha por confirmar");
  }

  /* ---------- Foto ---------- */
  if (!isPending(f.foto)) {
    const img = new Image();
    img.src = f.foto;
    img.alt = f.fotoAlt || `${f.nombre1} y ${f.nombre2}`;
    img.loading = "lazy";
    img.decoding = "async";
    img.onload = () => { const box = $("[data-photo]"); box.innerHTML = ""; box.appendChild(img); };
  }

  /* ---------- Listas de nombres ---------- */
  function namesHTML(list) {
    const arr = (Array.isArray(list) ? list : [list]).filter((x) => x !== undefined);
    if (!arr.length || arr.every(isPending)) return `<p class="person">${pendingHTML()}</p>`;
    return arr.filter((x) => !isPending(x)).map((x) => `<p class="person">${esc(x)}</p>`).join("");
  }

  $("[data-padres]").innerHTML = (C.padres || [])
    .map((g, i) => `<div class="family__group reveal" style="transition-delay:${i * 120}ms">${g.titulo ? `<h4>${esc(g.titulo)}</h4>` : ""}${namesHTML(g.nombres)}</div>`)
    .join("");

  $("[data-padrinos]").innerHTML = (C.padrinos || [])
    .map((g) => `<div class="godparents__item">${g.rol ? `<h4>${esc(g.rol)}</h4>` : ""}${namesHTML(g.nombres)}</div>`)
    .join("");

  /* ---------- Google Maps ---------- */
  $$("[data-maps]").forEach((a) => {
    const v = C[a.dataset.maps] || {};
    const place = v.templo || v.salon;
    let url = v.mapsUrl && v.mapsUrl.trim();
    if (!url) {
      const q = [place, v.direccion, "México"].filter((x) => !isPending(x)).join(", ");
      if (!isPending(v.direccion)) url = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(q);
    }
    if (url) a.href = url;
    else {
      a.removeAttribute("href");
      a.setAttribute("aria-disabled", "true");
      a.querySelector("span").textContent = "Por confirmar";
    }
  });

  /* ---------- Vestimenta ---------- */
  if (!isPending(C.vestimenta)) $("[data-dresscode]").hidden = false;

  /* ---------- Google Calendar ---------- */
  const calBtn = $("[data-calendar]");
  if (target && hasTime) {
    const end = new Date(target.getTime() + (ev.duracionHoras || 6) * 3600e3);
    const fmt = (d) => d.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
    const r = C.recepcion || {}, c = C.ceremonia || {};
    const loc = [r.salon, r.direccion].filter((x) => !isPending(x)).join(", ");
    const details = [
      `XV Años de ${f.nombre1} & ${f.nombre2}`,
      !isPending(c.templo) ? `Misa: ${c.templo}${!isPending(c.horaMisa) ? " · " + formatTime(c.horaMisa) : ""}${!isPending(c.direccion) ? " · " + c.direccion : ""}` : "",
      loc ? `Recepción: ${loc}` : "",
      location.href.split("#")[0],
    ].filter(Boolean).join("\n");
    const url = "https://calendar.google.com/calendar/render?action=TEMPLATE" +
      "&text=" + encodeURIComponent(`XV Años · ${f.nombre1} & ${f.nombre2}`) +
      "&dates=" + fmt(target) + "/" + fmt(end) +
      "&details=" + encodeURIComponent(details) +
      (loc ? "&location=" + encodeURIComponent(loc) : "");
    calBtn.addEventListener("click", () => openLink(url));
  } else {
    calBtn.disabled = true;
    calBtn.querySelector("span").textContent = "Fecha por confirmar";
  }

  /* ---------- Contador regresivo ---------- */
  const cdEls = { days: $('[data-cd="days"]'), hours: $('[data-cd="hours"]'), minutes: $('[data-cd="minutes"]'), seconds: $('[data-cd="seconds"]') };
  const cdTag = $("[data-cd-tag]");
  const cdGrid = $("[data-cd-grid]");
  const cdDone = $("[data-cd-done]");
  let cdTarget = target;

  if (!cdTarget) {
    cdTag.hidden = false;
    if (C.vistaPrevia !== false) {
      cdTag.textContent = "Vista previa · fecha por confirmar";
      cdTarget = new Date(Date.now() + ((45 * 24 + 7) * 60 + 23) * 60e3 + 9e3);
    } else {
      cdTag.textContent = "Fecha por confirmar";
    }
  }

  const pad = (n) => String(n).padStart(2, "0");
  function setNum(el, val) {
    if (el.textContent === val) return;
    el.textContent = val;
    if (!reduceMotion) { el.classList.remove("tick"); void el.offsetWidth; el.classList.add("tick"); }
  }
  function tickCountdown() {
    if (!cdTarget) return;
    const diff = cdTarget - Date.now();
    if (diff <= 0) {
      cdGrid.hidden = true;
      cdTag.hidden = true;
      $("#cd-title").hidden = true;
      cdDone.hidden = false;
      cdDone.textContent = ev.mensajeDiaDelEvento || "¡Hoy es el gran día!";
      clearInterval(cdTimer);
      return;
    }
    const s = Math.floor(diff / 1000);
    setNum(cdEls.days, pad(Math.floor(s / 86400)));
    setNum(cdEls.hours, pad(Math.floor((s % 86400) / 3600)));
    setNum(cdEls.minutes, pad(Math.floor((s % 3600) / 60)));
    setNum(cdEls.seconds, pad(s % 60));
  }
  tickCountdown();
  const cdTimer = setInterval(tickCountdown, 1000);

  /* ---------- Pedrería del vestido ---------- */
  const NS = "http://www.w3.org/2000/svg";
  function star(cx, cy, r) {
    const p = document.createElementNS(NS, "path");
    const k = r * 0.28;
    p.setAttribute("d", `M${cx} ${cy - r}L${cx + k} ${cy - k}L${cx + r} ${cy}L${cx + k} ${cy + k}L${cx} ${cy + r}L${cx - k} ${cy + k}L${cx - r} ${cy}L${cx - k} ${cy - k}Z`);
    return p;
  }
  $$(".dress__gems").forEach((g, gi) => {
    const count = gi === 0 ? 90 : 34;
    // Más brillos en el corset y la parte alta de la falda, como pedrería que se degrada
    for (let i = 0; i < count; i++) {
      const t = Math.pow(Math.random(), 1.6);
      const y = 44 + t * 206;
      const halfW = y < 104 ? 15 : 12 + (y - 104) * 0.62;
      const x = 100 + (Math.random() * 2 - 1) * halfW;
      const big = Math.random() < 0.18;
      const el = big ? star(x, y, 2.6 + Math.random() * 2.4) : document.createElementNS(NS, "circle");
      if (!big) { el.setAttribute("cx", x.toFixed(1)); el.setAttribute("cy", y.toFixed(1)); el.setAttribute("r", (0.5 + Math.random() * 0.9).toFixed(2)); }
      el.setAttribute("fill", Math.random() < 0.7 ? "#ffffff" : "#d8f0ff");
      el.setAttribute("class", "gem");
      el.style.setProperty("--d", (1.6 + Math.random() * 2.6).toFixed(2) + "s");
      el.style.setProperty("--delay", (-Math.random() * 4).toFixed(2) + "s");
      g.appendChild(el);
    }
  });

  /* ---------- Partículas brillantes (canvas) ---------- */
  const canvas = $("#sparkles");
  const ctx = canvas.getContext("2d");
  let W = 0, H = 0, DPR = 1, parts = [], running = true;

  function resize() {
    DPR = Math.min(window.devicePixelRatio || 1, 2);
    W = window.innerWidth; H = window.innerHeight;
    canvas.width = W * DPR; canvas.height = H * DPR;
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    const n = Math.round(Math.min(120, Math.max(45, (W * H) / 9000)) * (reduceMotion ? 0.4 : 1));
    parts = Array.from({ length: n }, () => spawn(true));
  }
  function spawn(anywhere) {
    const glint = Math.random() < 0.16;
    return {
      x: Math.random() * W,
      y: anywhere ? Math.random() * H : H + 10,
      r: glint ? 2.5 + Math.random() * 3.5 : 0.4 + Math.random() * 1.4,
      vy: -(0.08 + Math.random() * 0.35),
      vx: (Math.random() - 0.5) * 0.12,
      ph: Math.random() * Math.PI * 2,
      sp: 0.01 + Math.random() * 0.035,
      glint,
      hue: Math.random() < 0.72 ? "143,211,255" : "235,242,250",
    };
  }
  function drawGlint(p, a) {
    const r = p.r * (0.6 + a * 0.6);
    ctx.strokeStyle = `rgba(${p.hue},${a})`;
    ctx.lineWidth = 0.8;
    ctx.beginPath();
    ctx.moveTo(p.x - r * 2.2, p.y); ctx.lineTo(p.x + r * 2.2, p.y);
    ctx.moveTo(p.x, p.y - r * 2.2); ctx.lineTo(p.x, p.y + r * 2.2);
    ctx.stroke();
    ctx.fillStyle = `rgba(255,255,255,${a})`;
    ctx.beginPath(); ctx.arc(p.x, p.y, r * 0.45, 0, 6.283); ctx.fill();
  }
  function frame() {
    if (!running) return;
    ctx.clearRect(0, 0, W, H);
    for (let i = 0; i < parts.length; i++) {
      const p = parts[i];
      p.ph += p.sp;
      if (!reduceMotion) { p.y += p.vy; p.x += p.vx; }
      if (p.y < -12) parts[i] = spawn(false);
      const a = 0.15 + 0.85 * Math.pow((Math.sin(p.ph) + 1) / 2, 2);
      if (p.glint) drawGlint(p, a);
      else {
        ctx.fillStyle = `rgba(${p.hue},${a * 0.9})`;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.283); ctx.fill();
      }
    }
    requestAnimationFrame(frame);
  }
  let rT;
  window.addEventListener("resize", () => { clearTimeout(rT); rT = setTimeout(resize, 150); });
  document.addEventListener("visibilitychange", () => {
    running = !document.hidden;
    if (running) requestAnimationFrame(frame);
  });
  resize();
  requestAnimationFrame(frame);

  /* ---------- Efectos de sonido (sintetizados con Web Audio) ---------- */
  const sfxCfg = C.efectosSonido || {};
  const SFX = (() => {
    const enabled = sfxCfg.activado !== false;
    const AC = window.AudioContext || window.webkitAudioContext;
    let ctx = null, out = null, muted = false, last = 0;
    const PENTA = [523.25, 587.33, 659.25, 783.99, 880, 1046.5, 1174.66, 1318.51, 1567.98, 1760, 2093, 2349.32, 2637.02];

    function init() {
      if (!enabled || !AC) return false;
      if (ctx) { if (ctx.state === "suspended") ctx.resume(); return true; }
      ctx = new AC();
      out = ctx.createGain();
      out.gain.value = Math.max(0, Math.min(1, sfxCfg.volumen ?? 0.6));
      // Reverberación sintética para un sonido de salón amplio
      const len = Math.floor(ctx.sampleRate * 2.4);
      const ir = ctx.createBuffer(2, len, ctx.sampleRate);
      for (let ch = 0; ch < 2; ch++) {
        const d = ir.getChannelData(ch);
        for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3.2);
      }
      const verb = ctx.createConvolver(); verb.buffer = ir;
      const wet = ctx.createGain(); wet.gain.value = 0.45;
      out.connect(ctx.destination); out.connect(verb); verb.connect(wet); wet.connect(ctx.destination);
      return true;
    }
    const ok = () => ctx && !muted && !document.hidden;

    // Campanita tipo celesta: fundamental + parcial metálico que se apaga rápido
    function bell(f, t, dur = 1.6, gain = 0.18) {
      [[1, gain, dur], [2.76, gain * 0.35, dur * 0.35], [5.4, gain * 0.12, dur * 0.18]].forEach(([m, g, d]) => {
        const o = ctx.createOscillator(), v = ctx.createGain();
        o.type = "sine"; o.frequency.value = f * m;
        v.gain.setValueAtTime(0.0001, t);
        v.gain.exponentialRampToValueAtTime(g, t + 0.006);
        v.gain.exponentialRampToValueAtTime(0.0001, t + d);
        o.connect(v); v.connect(out); o.start(t); o.stop(t + d + 0.05);
      });
    }
    // Brillo de fondo: ruido filtrado en agudos que crece y se desvanece
    function shimmer(t, dur = 1.8, gain = 0.06) {
      const len = Math.floor(ctx.sampleRate * dur);
      const buf = ctx.createBuffer(1, len, ctx.sampleRate), d = buf.getChannelData(0);
      for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
      const src = ctx.createBufferSource(); src.buffer = buf;
      const bp = ctx.createBiquadFilter(); bp.type = "bandpass"; bp.Q.value = 0.9;
      bp.frequency.setValueAtTime(3500, t); bp.frequency.exponentialRampToValueAtTime(9000, t + dur);
      const v = ctx.createGain();
      v.gain.setValueAtTime(0.0001, t);
      v.gain.exponentialRampToValueAtTime(gain, t + dur * 0.45);
      v.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      src.connect(bp); bp.connect(v); v.connect(out); src.start(t); src.stop(t + dur);
    }

    return {
      unlock: init,
      setMuted(m) { muted = m; },
      get available() { return enabled && !!AC; },
      open() {
        if (sfxCfg.alAbrir === false || !init() || !ok()) return;
        const t = ctx.currentTime + 0.03;
        shimmer(t, 2.2, 0.07);
        PENTA.forEach((f, i) => bell(f, t + i * 0.065 + Math.random() * 0.01, 1.4, 0.11));
        const end = t + PENTA.length * 0.065 + 0.08;
        [1046.5, 1318.51, 1567.98, 2093].forEach((f, i) => bell(f, end + i * 0.012, 2.6, 0.12));
      },
      tap() {
        if (sfxCfg.alTocarBotones === false || !ok()) return;
        const t = ctx.currentTime + 0.01;
        bell(1567.98, t, 0.9, 0.14); bell(2349.32, t + 0.07, 1.1, 0.1);
      },
      reveal() {
        if (sfxCfg.alAparecerSecciones === false || !ok()) return;
        const now = performance.now();
        if (now - last < 700) return;
        last = now;
        const t = ctx.currentTime + 0.02;
        const base = 6 + Math.floor(Math.random() * 4);
        [0, 2, 4].forEach((k, i) => bell(PENTA[Math.min(base + k, PENTA.length - 1)], t + i * 0.09, 1.2, 0.05));
        shimmer(t, 1, 0.018);
      },
    };
  })();

  // "Ting" al tocar botones y enlaces activos
  document.addEventListener("pointerdown", (e) => {
    const b = e.target.closest(".btn, .music");
    if (b && b.id !== "openBtn" && b.getAttribute("aria-disabled") !== "true" && !b.disabled) SFX.tap();
  });

  /* ---------- Música y botón de sonido ---------- */
  const music = C.musica || {};
  const audio = $("#bgMusic");
  const musicBtn = $("#musicBtn");
  const hasMusic = !isPending(music.archivo);
  let soundOn = true;
  if (hasMusic) {
    audio.src = music.archivo;
    audio.volume = Math.max(0, Math.min(1, music.volumen ?? 0.5));
  }
  function refreshSoundBtn() {
    musicBtn.classList.toggle("is-muted", !soundOn);
    musicBtn.classList.toggle("is-playing", soundOn && hasMusic && !audio.paused);
    musicBtn.setAttribute("aria-pressed", String(!soundOn));
    musicBtn.setAttribute("aria-label", soundOn ? "Silenciar sonido" : "Activar sonido");
  }
  audio.addEventListener("play", refreshSoundBtn);
  audio.addEventListener("pause", refreshSoundBtn);
  musicBtn.addEventListener("click", () => {
    soundOn = !soundOn;
    SFX.setMuted(!soundOn);
    if (soundOn) { SFX.unlock(); if (hasMusic) audio.play().catch(() => {}); }
    else if (hasMusic) audio.pause();
    refreshSoundBtn();
  });

  /* ---------- Animación al desplazarse ---------- */
  function initReveal() {
    const els = $$(".reveal");
    if (!("IntersectionObserver" in window) || reduceMotion) { els.forEach((e) => e.classList.add("in-view")); return; }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        e.target.classList.add("in-view");
        io.unobserve(e.target);
        if (e.target.matches(".section__title, .godparents__card, .venue, .photo")) SFX.reveal();
      });
    }, { threshold: 0.15, rootMargin: "0px 0px -8% 0px" });
    els.forEach((e) => io.observe(e));
  }

  /* ---------- Abrir invitación ---------- */
  const welcome = $("#welcome");
  const main = $("#invitation");
  $("#openBtn").addEventListener("click", () => {
    SFX.unlock();
    SFX.open();
    welcome.classList.add("is-opening");
    main.setAttribute("aria-hidden", "false");
    main.classList.add("is-visible");
    document.body.classList.remove("is-locked");
    window.scrollTo(0, 0);
    setTimeout(initReveal, 650);
    if (hasMusic || SFX.available) musicBtn.hidden = false;
    if (hasMusic && music.reproducirAlAbrir !== false) audio.play().catch(() => {});
    refreshSoundBtn();
    setTimeout(() => { welcome.style.display = "none"; }, 1800);
  });
})();
