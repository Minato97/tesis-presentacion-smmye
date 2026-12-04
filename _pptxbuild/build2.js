/* Genera la version PowerPoint de la presentacion de avances de tesis (3er seminario) - SMMyE. */
const pptxgen = require("pptxgenjs");
const path = require("path");

const ASSETS = path.resolve(__dirname, "..", "assets");
const RENDERS = path.resolve(__dirname, "renders");
const A = (f) => path.join(ASSETS, f);
const R2 = (f) => path.join(RENDERS, f);

const C = {
  sage: "AAC27F", sageDk: "7D9A4E", sageDkr: "5A7233",
  slate: "3F4F59", slate2: "5D7180", orange: "F26B1D", accent: "E85D0C",
  teal: "1FAFBF", green: "2D8C31", yellow: "F2C037", red: "DC4A3F",
  bg: "EEF2E6", bg2: "F6F8F0", surface: "FFFFFF",
  text: "2A323A", textSoft: "5D7180", heading: "3F4F59", brand: "5A7233",
  cardLine: "DDE3D0", chip: "EAF0DD",
};
const FONT = "Calibri";

const pptx = new pptxgen();
pptx.defineLayout({ name: "W", width: 13.333, height: 7.5 });
pptx.layout = "W";
pptx.theme = { headFontFace: FONT, bodyFontFace: FONT };
const W = 13.333, H = 7.5, MX = 0.55;

function R(str) {
  const out = [];
  const re = /(\*\*[^*]+\*\*|__[^_]+__)/g;
  let last = 0, m;
  while ((m = re.exec(str))) {
    if (m.index > last) out.push({ text: str.slice(last, m.index) });
    const t = m[0];
    if (t.startsWith("**")) out.push({ text: t.slice(2, -2), options: { bold: true } });
    else out.push({ text: t.slice(2, -2), options: { bold: true, color: C.accent } });
    last = re.lastIndex;
  }
  if (last < str.length) out.push({ text: str.slice(last) });
  return out.length ? out : [{ text: str }];
}

function bgSlide(bgImg) {
  const s = pptx.addSlide();
  s.background = { color: C.bg };
  if (bgImg) {
    s.addImage({ path: bgImg, x: 0, y: 0, w: W, h: H, sizing: { type: "cover", w: W, h: H } });
    s.addShape("rect", { x: 0, y: 0, w: W, h: H, fill: { color: "1E2A1E", transparency: 38 } });
  }
  return s;
}
function contentSlide() {
  const s = pptx.addSlide();
  s.background = { color: C.bg };
  s.slideNumber = { x: 0.28, y: 0.16, w: 1.0, h: 0.3, fontFace: FONT, fontSize: 12, bold: true, color: C.textSoft, align: "left" };
  return s;
}
function imageSlide(img) {
  const s = pptx.addSlide();
  s.background = { color: C.bg };
  s.addImage({ path: img, x: 0, y: 0, w: W, h: H, sizing: { type: "cover", w: W, h: H } });
  return s;
}

function kicker(s, num, text) {
  s.addShape("roundRect", { x: MX, y: 0.42, w: 0.46, h: 0.36, rectRadius: 0.06, fill: { color: C.sageDkr } });
  s.addText(String(num), { x: MX, y: 0.42, w: 0.46, h: 0.36, align: "center", valign: "middle", color: "FFFFFF", bold: true, fontSize: 13, fontFace: FONT, isTextBox: true });
  s.addText(text.toUpperCase(), { x: MX + 0.58, y: 0.42, w: 11.6, h: 0.36, valign: "middle", color: C.textSoft, bold: true, fontSize: 11.5, charSpacing: 1, fontFace: FONT, isTextBox: true });
}
function title(s, text, opts = {}) {
  s.addText(R(text), { x: MX, y: opts.y ?? 0.9, w: opts.w ?? 12.2, h: opts.h ?? 0.85, color: C.heading, bold: true, fontSize: opts.size ?? 26, fontFace: FONT, valign: "top", lineSpacingMultiple: 1.0, isTextBox: true });
}
function subtitle(s, text, y, w) {
  s.addText(R(text), { x: MX, y, w: w || 12.2, h: 0.4, color: C.textSoft, fontSize: 13, fontFace: FONT, isTextBox: true });
}
function card(s, o) {
  const accent = o.accent || C.sageDkr;
  s.addShape("roundRect", { x: o.x, y: o.y, w: o.w, h: o.h, rectRadius: 0.09, fill: { color: o.fill || C.surface }, line: { color: C.cardLine, width: 1 }, shadow: { type: "outer", color: "B9C3A8", blur: 6, offset: 2, angle: 90, opacity: 0.35 } });
  const ib = o.ib ?? 0.5;
  if (o.icon !== null) {
    s.addShape("roundRect", { x: o.x + 0.18, y: o.y + 0.18, w: ib, h: ib, rectRadius: 0.08, fill: { color: accent } });
    if (o.icon) s.addText(o.icon, { x: o.x + 0.18, y: o.y + 0.18, w: ib, h: ib, align: "center", valign: "middle", fontSize: ib > 0.55 ? 20 : 16, color: "FFFFFF", fontFace: FONT, isTextBox: true });
  }
  const hx = o.icon === null ? o.x + 0.22 : o.x + 0.18 + ib + 0.14;
  if (o.title) s.addText(R(o.title), { x: hx, y: o.y + 0.16, w: o.x + o.w - hx - 0.15, h: ib + 0.04, valign: "middle", color: o.headColor || C.heading, bold: true, fontSize: o.titleSize || 13, fontFace: FONT, isTextBox: true });
  if (o.body) s.addText(typeof o.body === "string" ? R(o.body) : o.body, { x: o.x + 0.22, y: o.y + 0.18 + ib + 0.12, w: o.w - 0.44, h: o.h - (0.18 + ib + 0.2), valign: "top", color: C.text, fontSize: o.bodySize || 10.5, fontFace: FONT, lineSpacingMultiple: 1.04, isTextBox: true });
}
function ticks(s, items, o) {
  const runs = [];
  items.forEach((it, i) => {
    R(it).forEach((r, j) => runs.push({ text: r.text, options: Object.assign({ bullet: j === 0 ? { code: "2713", indent: 18 } : false, color: r.options?.color || C.text, bold: r.options?.bold || false, paraSpaceBefore: j === 0 && i > 0 ? 7 : 0 }, {}) }));
  });
  s.addText(runs, { x: o.x, y: o.y, w: o.w, h: o.h, fontSize: o.size || 13, color: C.text, fontFace: FONT, valign: "top", lineSpacingMultiple: 1.05, isTextBox: true });
}
const AV = { leo: A("leo_saludo.png"), eco: A("ecoflow_idle.png") };
function bubble(s, who, text, o) {
  const isEco = who === "eco";
  const accent = isEco ? C.teal : C.orange;
  const av = 0.72;
  s.addShape("roundRect", { x: o.x, y: o.y, w: o.w, h: o.h, rectRadius: 0.12, fill: { color: C.surface }, line: { color: accent, width: 1.25 } });
  s.addShape("ellipse", { x: o.x + 0.12, y: o.y + o.h / 2 - av / 2, w: av, h: av, fill: { color: isEco ? "E7F6F8" : "FCEDE1" }, line: { color: accent, width: 1 } });
  const aR = isEco ? 484 / 658 : 1, ih = 0.6, iw = ih * aR;
  const cX = o.x + 0.12, cY = o.y + o.h / 2 - av / 2;
  s.addImage({ path: AV[who], x: cX + (av - iw) / 2, y: cY + (av - ih) / 2, w: iw, h: ih });
  s.addText([{ text: (isEco ? "EcoFlow" : "Leo") + "  ", options: { bold: true, color: accent } }, ...R(text)], { x: o.x + 0.12 + av + 0.14, y: o.y + 0.1, w: o.w - (0.12 + av + 0.26), h: o.h - 0.2, valign: "middle", fontSize: o.size || 11, color: C.text, fontFace: FONT, lineSpacingMultiple: 1.03, isTextBox: true });
}
function stepper(s, steps, x0, y0, w0, h0) {
  const gap = 0.2, sw = (w0 - gap * (steps.length - 1)) / steps.length;
  steps.forEach((st, i) => {
    const x = x0 + i * (sw + gap);
    const line = st.line || { color: C.cardLine, width: 1 };
    s.addShape("roundRect", { x, y: y0, w: sw, h: h0, rectRadius: 0.08, fill: { color: st.fill || C.bg2 }, line, transparency: st.faded ? 45 : 0 });
    s.addText(st.n, { x, y: y0 + 0.1, w: sw, h: 0.3, align: "center", color: st.faded ? C.textSoft : C.accent, bold: true, fontSize: 11, fontFace: FONT, isTextBox: true });
    s.addText(st.t, { x: x + 0.06, y: y0 + 0.36, w: sw - 0.12, h: h0 - 0.42, align: "center", valign: "top", color: C.heading, bold: true, fontSize: 11, fontFace: FONT, lineSpacingMultiple: 0.98, isTextBox: true });
  });
}
function chipsRow(s, items, x0, y0, opts = {}) {
  let cx = x0;
  items.forEach((c) => {
    const solid = c.solid;
    const txt = typeof c === "string" ? c : c.t;
    const w = 0.3 + txt.length * (opts.charW || 0.082);
    s.addShape("roundRect", { x: cx, y: y0, w, h: opts.h || 0.46, rectRadius: (opts.h || 0.46) / 2, fill: { color: solid ? C.sageDkr : C.chip } });
    s.addText(txt, { x: cx, y: y0, w, h: opts.h || 0.46, align: "center", valign: "middle", color: solid ? "FFFFFF" : C.brand, bold: true, fontSize: opts.size || 11.5, fontFace: FONT, isTextBox: true });
    cx += w + (opts.gap || 0.18);
  });
  return cx;
}
// =====================================================================
// SLIDE 1 — Portada
// =====================================================================
(function () {
  const s = bgSlide(A("Fondo.jpg"));
  s.addImage({ path: A("LogoUdG.png"), x: 0.4, y: 0.4, w: 1.3, h: 1.3, sizing: { type: "contain", w: 1.3, h: 1.3 } });
  s.addShape("roundRect", { x: 10.0, y: 0.45, w: 2.78, h: 1.0, rectRadius: 0.1, fill: { color: "FFFFFF" } });
  s.addText("SECIHTI", { x: 10.0, y: 0.53, w: 2.78, h: 0.42, align: "center", valign: "middle", color: "9D2449", bold: true, fontSize: 22, charSpacing: 2, fontFace: "Cambria", isTextBox: true });
  s.addText("SECRETARÍA DE CIENCIA, HUMANIDADES,\nTECNOLOGÍA E INNOVACIÓN", { x: 10.0, y: 0.95, w: 2.78, h: 0.45, align: "center", valign: "top", color: "B0883B", bold: true, fontSize: 6.5, charSpacing: 0.5, fontFace: "Cambria", lineSpacingMultiple: 1.0, isTextBox: true });

  s.addText("Universidad de Guadalajara · Centro Universitario de los Valles", { x: 1, y: 1.95, w: 11.33, h: 0.4, align: "center", color: "E7ECE3", fontSize: 14, fontFace: FONT, isTextBox: true });
  s.addText("Desarrollo de una plataforma web con la integración de un agente inteligente para la interpretación de datos del sistema de monitoreo medioambiental y edafológico",
    { x: 1.3, y: 2.4, w: 10.73, h: 1.65, align: "center", color: "FFFFFF", bold: true, fontSize: 23, fontFace: FONT, lineSpacingMultiple: 1.05, isTextBox: true });
  s.addText([{ text: "Maestría en Ingeniería de Software · " }, { text: "Avances de Tesis — 3.er seminario", options: { color: C.sage, bold: true } }],
    { x: 1, y: 4.15, w: 11.33, h: 0.4, align: "center", color: "FFFFFF", fontSize: 14, fontFace: FONT, isTextBox: true });

  const chips = [
    { t: "Presenta: Lic. Ignacio Andrade Salazar", solid: true },
    { t: "Director: Dr. Rodolfo Omar Domínguez García" },
    { t: "Codirector: Dr. Salvador Cervantes Álvarez" },
  ];
  let cx = 1.1;
  const cy = 4.75;
  chips.forEach((c) => {
    const w = 0.18 + c.t.length * 0.082;
    s.addShape("roundRect", { x: cx, y: cy, w, h: 0.46, rectRadius: 0.23, fill: { color: c.solid ? C.sageDkr : "FFFFFF", transparency: c.solid ? 0 : 80 }, line: c.solid ? undefined : { color: "FFFFFF", width: 1 } });
    s.addText(c.t, { x: cx, y: cy, w, h: 0.46, align: "center", valign: "middle", color: "FFFFFF", bold: c.solid, fontSize: 11, fontFace: FONT, isTextBox: true });
    cx += w + 0.2;
  });

  bubble(s, "leo", "Oye **EcoFlow**, ¿qué traemos de nuevo en este avance?", { x: 1.7, y: 5.4, w: 4.8, h: 1.0 });
  bubble(s, "eco", "Un sistema funcionando de verdad, con una demo en video. ¡Vamos a verlo! 🌎", { x: 6.8, y: 5.4, w: 4.8, h: 1.0 });

  const lurl = "https://minato97.github.io/tesis-presentacion-smmye/";
  const surl = "https://smmye.tiraparo.online/invitado/monitoreo-invitado";
  s.addShape("roundRect", { x: 2.67, y: 6.55, w: 8.0, h: 0.8, rectRadius: 0.16, fill: { color: "FFFFFF", transparency: 86 }, line: { color: "FFFFFF", width: 0.75 } });
  s.addText([
    { text: "Presentación en línea:  ", options: { color: "E7ECE3" } },
    { text: lurl, options: { color: C.sage, bold: true, hyperlink: { url: lurl }, breakLine: true } },
    { text: "Sistema real (modo invitado):  ", options: { color: "E7ECE3" } },
    { text: surl, options: { color: C.sage, bold: true, hyperlink: { url: surl } } },
  ], { x: 2.67, y: 6.55, w: 8.0, h: 0.8, align: "center", valign: "middle", fontSize: 11, fontFace: FONT, lineSpacingMultiple: 1.25, isTextBox: true });
})();

// =====================================================================
// SLIDE 2 — El proyecto, en breve
// =====================================================================
(function () {
  const s = contentSlide();
  kicker(s, "00", "El proyecto, en breve");
  title(s, "¿De qué trata SMMyE?");
  s.addText(R("SMMyE es una **plataforma web** que monitorea, en tiempo real, variables ambientales y edafológicas —temperatura, humedad, lluvia, calidad del aire, nutrientes del suelo— captadas por **nodos IoT** (Raspberry Pi con sensores) distribuidos en la Región Valles de Jalisco."),
    { x: MX, y: 2.0, w: W - 2 * MX, h: 1.5, fontSize: 16, color: C.text, fontFace: FONT, lineSpacingMultiple: 1.2, isTextBox: true });
  s.addText(R("Los datos se validan y se ponen a disposición de productores, investigadores y el público mediante paneles, historial y reportes; a futuro, un **agente inteligente** (EcoFlow) permitirá consultarlos en lenguaje natural."),
    { x: MX, y: 3.5, w: W - 2 * MX, h: 1.5, fontSize: 16, color: C.text, fontFace: FONT, lineSpacingMultiple: 1.2, isTextBox: true });
  chipsRow(s, [
    "Nodos IoT · Raspberry Pi", "Monitoreo en tiempo real", "Región Valles, Jalisco",
    { t: "Agente inteligente (EcoFlow)", solid: true },
  ], MX, 5.5, { h: 0.5, size: 12.5 });
})();

// =====================================================================
// SLIDE 3 — Contexto y DSR
// =====================================================================
(function () {
  const s = contentSlide();
  kicker(s, "01", "Contexto");
  title(s, "¿En qué íbamos y dónde estamos hoy?");
  subtitle(s, "El seminario anterior cubrió el problema, los objetivos y el estado del arte (RSL). Esta vez nos enfocamos en lo que se **construyó** y en demostrarlo.", 1.75, W - 2 * MX);
  s.addText(R("Seguimos trabajando bajo Design Science Research (DSR) — seis fases de Peffers:"), { x: MX, y: 2.75, w: W - 2 * MX, h: 0.4, color: C.heading, bold: true, fontSize: 14, fontFace: FONT, isTextBox: true });

  stepper(s, [
    { n: "FASE 1", t: "Problema", faded: true },
    { n: "FASE 2", t: "Objetivos", faded: true },
    { n: "FASE 3", t: "Diseño y desarrollo", line: { color: C.sageDkr, width: 2 } },
    { n: "FASE 4", t: "Demostración", line: { color: C.orange, width: 2 } },
    { n: "FASE 5", t: "Evaluación", faded: true },
    { n: "FASE 6", t: "Comunicación", faded: true },
  ], MX, 3.3, W - 2 * MX, 1.1);

  chipsRow(s, [
    { t: "Fase 3 consolidada: sistema funcionando", solid: true },
    "Entramos a la Fase 4: demostración en video",
    "Fase 5 (evaluación con usuarios): siguiente semestre",
  ], MX, 5.0, { h: 0.5, size: 12 });

  s.addText(R("El sistema SMMyE ya opera de punta a punta: enrolamiento de nodos, monitoreo en tiempo real, historial, estadísticas y roles de acceso. El siguiente paso es sumarle el asistente **EcoFlow** y validar todo con usuarios reales."),
    { x: MX, y: 5.9, w: W - 2 * MX, h: 1.0, fontSize: 13.5, color: C.text, fontFace: FONT, lineSpacingMultiple: 1.15, isTextBox: true });
})();

// =====================================================================
// SLIDE 4 — Prototipado y XP
// =====================================================================
(function () {
  const s = contentSlide();
  kicker(s, "02", "Cómo se construyó");
  title(s, "Prototipado evolutivo, un paso más cerca del sistema final", { size: 24 });

  stepper(s, [
    { n: "ETAPA 1", t: "Baja fidelidad", faded: true },
    { n: "ETAPA 2", t: "Prototipo funcional", line: { color: C.sageDkr, width: 2 } },
    { n: "ETAPA 3", t: "Sistema final", line: { color: C.orange, width: 1.5, dashType: "dash" } },
  ], MX, 1.85, 6.5, 0.95);
  s.addText(R("Este semestre avanzamos **dentro del prototipo funcional**, con incrementos cada vez más cercanos al sistema final."),
    { x: MX, y: 2.95, w: W - 2 * MX, h: 0.4, fontSize: 12, color: C.textSoft, italic: true, fontFace: FONT, isTextBox: true });

  s.addText(R("En la práctica, el ciclo de incrementos se apoyó en prácticas de Extreme Programming (XP) — aunque XP no es la metodología formal de la tesis:"),
    { x: MX, y: 3.45, w: W - 2 * MX, h: 0.5, color: C.heading, bold: true, fontSize: 13.5, fontFace: FONT, isTextBox: true });

  const items = [
    ["Pruebas automatizadas", "Cada incremento se valida con pruebas de código antes de integrarse.", C.teal],
    ["Entregas pequeñas y frecuentes", "Incrementos acotados en vez de un solo lanzamiento grande.", C.sageDkr],
    ["Refactorización continua", "El código se reorganiza cuando crece, sin cambiar su comportamiento.", C.accent],
    ["Retroalimentación constante", "Revisión frecuente con el director y con el equipo de hardware.", C.slate],
  ];
  const cols = 4, gap = 0.3, cw = (W - 2 * MX - gap * (cols - 1)) / cols, ch = 1.9, y0 = 4.05;
  items.forEach((it, i) => card(s, { x: MX + i * (cw + gap), y: y0, w: cw, h: ch, accent: it[2], icon: null, title: it[0], body: it[1], titleSize: 12.5 }));

  s.addText(R("No se adoptó __programación en pareja__: el desarrollo lo hace una sola persona."),
    { x: MX, y: y0 + ch + 0.25, w: W - 2 * MX, h: 0.4, fontSize: 12, italic: true, color: C.textSoft, fontFace: FONT, isTextBox: true });
})();

// =====================================================================
// SLIDE 5 — Avance de la implementación (stack + capas)
// =====================================================================
(function () {
  const s = contentSlide();
  kicker(s, "03", "Avance de la implementación");
  title(s, "Con qué se construyó: stack y despliegue", { size: 24 });

  const layers = [
    ["Nodo IoT", "Raspberry Pi 4 / 5 · agente en Python como servicio del sistema.", C.teal, "▼  POST /api/guardarMuestras (JWT)"],
    ["Backend / API", "Laravel 10 sobre PHP 8.2 · autenticación con tymon/jwt-auth 2.0.", C.sageDk, "▼"],
    ["Base de datos", "MySQL 8.0.", C.sageDkr, "▲  REST /api (Axios 1.6 + JWT)"],
    ["Frontend", "SPA Vue 3.5 · Vite 5 · Pinia 3 (con persistencia).", C.slate, "▼  Docker Compose"],
    ["Infraestructura", "Nginx (proxy) · contenedores Docker · n8n como orquestador de EcoFlow.", C.accent, null],
  ];
  let y = 1.85;
  const lx = MX, lw = 7.6, lh = 0.74;
  layers.forEach((l) => {
    s.addShape("roundRect", { x: lx, y, w: lw, h: lh, rectRadius: 0.08, fill: { color: C.surface }, line: { color: l[2], width: 1.4 } });
    s.addShape("rect", { x: lx, y, w: 0.1, h: lh, fill: { color: l[2] }, line: { type: "none" } });
    s.addText([{ text: l[0], options: { bold: true, color: C.heading, fontSize: 12.5 } }, { text: "\n" + l[1], options: { color: C.text, fontSize: 10 } }],
      { x: lx + 0.28, y, w: lw - 0.45, h: lh, valign: "middle", fontFace: FONT, lineSpacingMultiple: 1.0, isTextBox: true });
    y += lh;
    if (l[3]) { s.addText(l[3], { x: lx, y: y - 0.02, w: lw, h: 0.26, align: "center", color: C.textSoft, fontSize: 9, italic: true, fontFace: FONT, isTextBox: true }); y += 0.26; }
  });

  s.addText(R("Versiones principales del stack:"), { x: 8.4, y: 1.85, w: 4.4, h: 0.35, color: C.textSoft, bold: true, fontSize: 12.5, fontFace: FONT, isTextBox: true });
  const badges = [
    ["PHP", "8.2", "777BB4", "FFFFFF"], ["Laravel", "10", "FF2D20", "FFFFFF"], ["MySQL", "8.0", "00758F", "FFFFFF"],
    ["Vue", "3.5", "42B883", "FFFFFF"], ["Vite", "5", "646CFF", "FFFFFF"], ["Pinia", "3", "F7C72C", "2A2A2A"],
    ["Docker", "Compose", "2496ED", "FFFFFF"], ["Nginx", "alpine", "009639", "FFFFFF"], ["n8n", "", "EA4B71", "FFFFFF"],
  ];
  let bx = 8.4, by = 2.3, bw0 = 4.4;
  badges.forEach((b) => {
    const label = b[1] ? `${b[0]} ${b[1]}` : b[0];
    const w = 0.3 + label.length * 0.1;
    if (bx + w > 8.4 + bw0) { bx = 8.4; by += 0.56; }
    s.addShape("roundRect", { x: bx, y: by, w, h: 0.44, rectRadius: 0.1, fill: { color: b[2] } });
    s.addText([{ text: b[0] + " ", options: { bold: true } }, { text: b[1], options: { color: b[3], transparency: 25 } }],
      { x: bx, y: by, w, h: 0.44, align: "center", valign: "middle", color: b[3], fontSize: 11, fontFace: FONT, isTextBox: true });
    bx += w + 0.14;
  });

  s.addShape("roundRect", { x: 8.4, y: 4.7, w: bw0, h: 2.35, rectRadius: 0.1, fill: { color: C.surface }, line: { color: C.cardLine, width: 1 } });
  s.addText(R("El agente lee el catálogo de sensores, el estado de los nodos y el historial **solo en modo lectura**, a través del servidor MCP — nunca controla el hardware ni modifica datos."),
    { x: 8.6, y: 4.85, w: bw0 - 0.4, h: 2.1, fontSize: 12, color: C.text, fontFace: FONT, lineSpacingMultiple: 1.15, isTextBox: true });
})();

// =====================================================================
// SLIDE 6 — Infraestructura (imagen del deck real)
// =====================================================================
imageSlide(R2("slide-06-infra.png"));

// =====================================================================
// SLIDE 7 — Modelo de datos (imagen del deck real)
// =====================================================================
imageSlide(R2("slide-07-modelo.png"));

// =====================================================================
// SLIDE 8 — Demostración · antes
// =====================================================================
(function () {
  const s = contentSlide();
  kicker(s, "04", "Demostración");
  title(s, "Lo que van a ver a continuación");
  subtitle(s, "Grabado con una Raspberry Pi **simulada**; el panel, la API y el agente son el sistema real, corriendo en una computadora local.", 1.75, W - 2 * MX);

  const items = [
    ["1. Enrolamiento de nodos", "La estación se anuncia sola; el administrador revisa y aprueba.", C.sageDkr],
    ["2. Monitoreo y pantalla completa", "Lecturas por categoría, terminal en vivo y modo kiosco.", C.teal],
    ["3. Agregar sensores", "Alta, edición y baja de un sensor del catálogo.", C.accent],
    ["4. Reportes y estadísticas", "Historial, promedios por periodo y el PDF real generado.", C.sageDk],
  ];
  const cols = 4, gap = 0.3, cw = (W - 2 * MX - gap * (cols - 1)) / cols, ch = 2.0, y0 = 2.5;
  items.forEach((it, i) => card(s, { x: MX + i * (cw + gap), y: y0, w: cw, h: ch, accent: it[2], icon: null, title: it[0], body: it[1], titleSize: 12.5 }));

  bubble(s, "eco", "Dos cosas antes de empezar: los datos son de demostración, no mediciones reales; y aunque me ven en pantalla, todavía no estoy en operación.",
    { x: MX, y: y0 + ch + 0.3, w: 10.5, h: 1.0 });
  s.addText(R("Tampoco hay todavía resultados de usabilidad con usuarios: eso se evalúa el próximo semestre."),
    { x: MX, y: y0 + ch + 1.4, w: W - 2 * MX, h: 0.4, fontSize: 11.5, color: C.textSoft, fontFace: FONT, isTextBox: true });
})();

// =====================================================================
// SLIDE 9 — Demostración · video (embebido, reproducible en PowerPoint)
// =====================================================================
(function () {
  const s = contentSlide();
  kicker(s, "04", "Demostración");
  title(s, "Demostración en video");
  const vw = 7.9, vh = vw * 9 / 16;
  const vx = (W - vw) / 2, vy = 1.75;
  s.addShape("roundRect", { x: vx - 0.08, y: vy - 0.08, w: vw + 0.16, h: vh + 0.16, rectRadius: 0.08, fill: { color: "000000" }, line: { type: "none" } });
  s.addMedia({ type: "video", path: path.join(ASSETS, "video", "demo.mp4"), x: vx, y: vy, w: vw, h: vh });

  chipsRow(s, [
    "1. Enrolamiento de nodos", "2. Monitoreo y pantalla completa", "3. Agregar sensores",
    "4. Reportes y estadísticas", { t: "Cierre: EcoFlow, el siguiente paso", solid: true },
  ], MX, vy + vh + 0.3, { h: 0.42, size: 10.5, charW: 0.075, gap: 0.14 });
  s.addText("Haz doble clic en el video para reproducirlo (requiere PowerPoint de escritorio).",
    { x: MX, y: vy + vh + 0.78, w: W - 2 * MX, h: 0.3, align: "center", fontSize: 10, italic: true, color: C.textSoft, fontFace: FONT, isTextBox: true });
})();

// =====================================================================
// SLIDE 10 — Estado real del proyecto
// =====================================================================
(function () {
  const s = contentSlide();
  kicker(s, "05", "Estado real del proyecto");
  title(s, "Qué está hecho y qué falta todavía");

  const rows = [
    ["Sistema web funcional (panel, API, agente IoT)", true],
    ["Pruebas automatizadas de código (backend 201 pruebas · agente 119 pruebas)", true],
    ["Asistente EcoFlow (IA) en operación", false],
    ["Pruebas automatizadas de extremo a extremo (e2e)", false],
    ["Pruebas de usabilidad con usuarios (SUS)", false],
  ];
  const head = [
    { text: "Punto", options: { bold: true, color: "FFFFFF", fill: C.slate, valign: "middle", margin: [6, 6, 6, 6], fontSize: 12.5 } },
    { text: "Estatus", options: { bold: true, color: "FFFFFF", fill: C.slate, valign: "middle", margin: [6, 6, 6, 6], fontSize: 12.5, align: "center" } },
  ];
  const body2 = rows.map((r, i) => [
    { text: r[0], options: { color: C.text, fill: i % 2 ? "FFFFFF" : C.bg2, valign: "middle", margin: [6, 6, 6, 6], fontSize: 12 } },
    { text: r[1] ? "Hecho" : "Pendiente", options: { color: "FFFFFF", fill: r[1] ? C.green : C.orange, align: "center", valign: "middle", bold: true, fontSize: 11, margin: [2, 6, 2, 6] } },
  ]);
  s.addTable([head, ...body2], { x: MX, y: 2.0, w: W - 2 * MX, colW: [8.6, 3.63], rowH: 0.62, border: { type: "solid", color: C.cardLine, pt: 0.5 }, fontFace: FONT, valign: "middle" });

  s.addText(R("La validación hasta ahora fue manual, con nodos reales: la prueba de laboratorio del 6 de octubre y la demostración en InnovaFest."),
    { x: MX, y: 6.0, w: W - 2 * MX, h: 0.5, fontSize: 12.5, italic: true, color: C.textSoft, fontFace: FONT, isTextBox: true });
})();

// =====================================================================
// SLIDE 11 — Observaciones atendidas
// =====================================================================
(function () {
  const s = contentSlide();
  kicker(s, "★", "Seguimiento · seminario anterior");
  title(s, "Atención a las observaciones del seminario anterior", { size: 24 });
  subtitle(s, "Solo se recibieron dos observaciones; ambas ya están atendidas en el manuscrito.", 1.75, W - 2 * MX);

  const head = [
    { text: "Observación", options: { bold: true, color: "FFFFFF", fill: C.slate, valign: "middle", margin: [6, 6, 6, 6], fontSize: 13 } },
    { text: "Cómo se atendió", options: { bold: true, color: "FFFFFF", fill: C.slate, valign: "middle", margin: [6, 6, 6, 6], fontSize: 13 } },
  ];
  const pairs = [
    ["Ajustar un poco el título de la tesis.", "Título revisado y ajustado."],
    ["Evitar párrafos muy extensos.", "Párrafos largos **divididos** a lo largo de todo el documento."],
  ];
  const body = pairs.map((p, i) => [
    { text: p[0], options: { color: C.text, fill: i % 2 ? "FFFFFF" : C.bg2, valign: "middle", margin: [6, 6, 6, 6], fontSize: 12.5 } },
    { text: [{ text: "✓ ", options: { color: C.green, bold: true } }, ...R(p[1])], options: { color: C.text, fill: i % 2 ? "FFFFFF" : C.bg2, valign: "middle", margin: [6, 6, 6, 6], fontSize: 12.5 } },
  ]);
  s.addTable([head, ...body], { x: MX, y: 2.6, w: W - 2 * MX, colW: [5.3, 6.93], rowH: 1.1, border: { type: "solid", color: C.cardLine, pt: 0.5 }, fontFace: FONT, valign: "middle" });
})();

// =====================================================================
// SLIDE 12 — Plan del 4.º semestre
// =====================================================================
(function () {
  const s = contentSlide();
  kicker(s, "06", "Lo que sigue");
  title(s, "Plan para el 4.º semestre");
  subtitle(s, "Marzo – septiembre de 2027.", 1.7);

  ticks(s, [
    "**Implementación completa de EcoFlow** (chatbot + RAG + servidor MCP) y su conexión a producción.",
    "**Pruebas automatizadas de extremo a extremo (e2e)**.",
    "**Pruebas de usabilidad con usuarios** (cuestionario SUS).",
    "**Despliegue final** en infraestructura definitiva.",
    "**Revisión final de la tesis, defensa y titulación.**",
  ], { x: MX, y: 2.2, w: W - 2 * MX, h: 2.3, size: 14 });

  const cards = [
    ["Retribución social", "Apoyo en la organización del **Concurso de Programación 2026B** y en la prueba del sistema juez del concurso.", "Realizada este semestre", C.slate],
    ["Créditos de movilidad", "CETis 63: apoyo en el desarrollo de un **sistema de control de acceso**, ya terminado.", "Créditos validados en SIIAU", C.teal],
  ];
  const cw = (W - 2 * MX - 0.3) / 2, cy = 4.75, ch = 2.1;
  cards.forEach((c, i) => {
    card(s, { x: MX + i * (cw + 0.3), y: cy, w: cw, h: ch, accent: c[3], icon: null, title: c[0], body: c[1], titleSize: 14, bodySize: 12 });
    s.addShape("roundRect", { x: MX + i * (cw + 0.3) + 0.22, y: cy + ch - 0.55, w: 2.6, h: 0.38, rectRadius: 0.19, fill: { color: C.chip } });
    s.addText(c[2], { x: MX + i * (cw + 0.3) + 0.22, y: cy + ch - 0.55, w: 2.6, h: 0.38, align: "center", valign: "middle", color: C.brand, bold: true, fontSize: 10, fontFace: FONT, isTextBox: true });
  });
})();

// =====================================================================
// SLIDE 13 — Cierre
// =====================================================================
(function () {
  const s = imageSlide(R2("slide-13-cierre.png"));
  const lurl = "https://smmye.tiraparo.online/invitado/monitoreo-invitado";
  s.addText([{ text: "Pruébalo tú mismo (sistema real): ", options: { color: "FFFFFF", bold: true } }, { text: lurl, options: { color: C.sage, bold: true, hyperlink: { url: lurl } } }],
    { x: MX, y: 7.08, w: 7.0, h: 0.3, align: "left", fontSize: 11, fontFace: FONT, isTextBox: true });
})();

(async () => {
  await pptx.writeFile({ fileName: path.resolve(__dirname, "..", "Presentacion_Tesis_SMMyE_3er_seminario.pptx") });
  console.log("DONE");
})();
