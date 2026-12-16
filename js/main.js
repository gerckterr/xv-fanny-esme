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
    if (el.dataset.field === "festejadas.frase") { el.textContent = v || ""; return; }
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
    .map((g, i) => `<div class="family__group reveal" style="transition-delay:${i * 120}ms"><h4>${esc(g.titulo || "")}</h4>${namesHTML(g.nombres)}</div>`)
    .join("");

  $("[data-padrinos]").innerHTML = (C.padrinos || [])
    .map((g) => `<div class="godparents__item"><h4>${esc(g.rol || "")}</h4>${namesHTML(g.nombres)}</div>`)
    .join("");

  /* ---------- Google Maps ---------- */
  $$("[data-maps]").forEach((a) => {
    const v = C[a.dataset.maps] || {};
    const place = v.templo || v.salon;
    let url = v.mapsUrl && v.mapsUrl.trim();
    if (!url) {
      const q = [place, v.direccion].filter((x) => !isPending(x)).join(", ");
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

  /* ---------- Confirmación por WhatsApp ---------- */
  const rsvp = C.confirmacion || {};
  const phone = String(rsvp.telefonoWhatsApp || "").replace(/\D/g, "");
  const rsvpForm = $("[data-rsvp-form]");
  const rsvpBtn = $("[data-rsvp-btn]");
  if (!isPending(rsvp.fechaLimite)) {
    $("[data-rsvp-note]").textContent = `Por favor confirma antes del ${rsvp.fechaLimite}. Tu presencia hará esta noche aún más especial.`;
  }
  if (isPending(rsvp.telefonoWhatsApp) || phone.length < 10) {
    rsvpBtn.disabled = true;
    rsvpBtn.querySelector("span").textContent = "Teléfono pendiente";
  }
  rsvpForm.addEventListener("submit", (e) => {
    e.preventDefault();
    if (rsvpBtn.disabled) return;
    const name = rsvpForm.nombre.value.trim();
    if (!name) { rsvpForm.nombre.classList.add("invalid"); rsvpForm.nombre.focus(); return; }
    rsvpForm.nombre.classList.remove("invalid");
    const n = rsvpForm.personas.value;
    const text = `${rsvp.mensaje || "¡Hola! Confirmo mi asistencia."}\n\nNombre: ${name}\nNúmero de personas: ${n}`;
    openLink(`https://wa.me/${phone}?text=${encodeURIComponent(text)}`);
  });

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

  /* ---------- Música ---------- */
  const music = C.musica || {};
  const audio = $("#bgMusic");
  const musicBtn = $("#musicBtn");
  const hasMusic = !isPending(music.archivo);
  if (hasMusic) {
    audio.src = music.archivo;
    audio.volume = Math.max(0, Math.min(1, music.volumen ?? 0.5));
  }
  function setPlaying(on) {
    musicBtn.classList.toggle("is-playing", on);
    musicBtn.setAttribute("aria-label", on ? "Pausar música" : "Reproducir música");
  }
  musicBtn.addEventListener("click", () => {
    if (audio.paused) audio.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
    else { audio.pause(); setPlaying(false); }
  });

  /* ---------- Animación al desplazarse ---------- */
  function initReveal() {
    const els = $$(".reveal");
    if (!("IntersectionObserver" in window) || reduceMotion) { els.forEach((e) => e.classList.add("in-view")); return; }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in-view"); io.unobserve(e.target); } });
    }, { threshold: 0.15, rootMargin: "0px 0px -8% 0px" });
    els.forEach((e) => io.observe(e));
  }

  /* ---------- Abrir invitación ---------- */
  const welcome = $("#welcome");
  const main = $("#invitation");
  $("#openBtn").addEventListener("click", () => {
    welcome.classList.add("is-opening");
    main.setAttribute("aria-hidden", "false");
    main.classList.add("is-visible");
    document.body.classList.remove("is-locked");
    window.scrollTo(0, 0);
    setTimeout(initReveal, 650);
    if (hasMusic) {
      musicBtn.hidden = false;
      if (music.reproducirAlAbrir !== false) audio.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
    }
    setTimeout(() => { welcome.style.display = "none"; }, 1800);
  });
})();
