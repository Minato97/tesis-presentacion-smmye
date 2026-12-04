/* Diapositiva 2 — Contexto breve + en qué fase del DSR estamos (se menciona al inicio) */
DECK.register({
  section: 'Contexto y DSR',
  html: `
  <div class="kicker"><span class="num">01</span> Contexto</div>
  <h2 class="title">¿En qué íbamos y dónde estamos hoy?</h2>
  <p class="subtitle" style="margin-top:4px">
    El seminario anterior cubrió el problema, los objetivos y el estado del arte (RSL). Esta vez nos enfocamos en lo que se <b>construyó</b> y en demostrarlo.
  </p>

  <p class="subtitle" style="margin-top:22px;color:var(--heading);font-weight:700">
    Seguimos trabajando bajo Design Science Research (DSR) — seis fases de Peffers:
  </p>

  <div class="stepper mt" data-anim style="--i:0">
    <div class="step" style="opacity:.55"><span class="sn">FASE 1</span><h4>Problema</h4></div>
    <div class="step" style="opacity:.55"><span class="sn">FASE 2</span><h4>Objetivos</h4></div>
    <div class="step" style="border:2px solid var(--sage-dark)"><span class="sn">FASE 3</span><h4>Diseño y desarrollo</h4></div>
    <div class="step" style="border:2px solid var(--orange)"><span class="sn">FASE 4</span><h4>Demostración</h4></div>
    <div class="step" style="opacity:.55"><span class="sn">FASE 5</span><h4>Evaluación</h4></div>
    <div class="step" style="opacity:.55"><span class="sn">FASE 6</span><h4>Comunicación</h4></div>
  </div>

  <div class="row mt" data-anim style="--i:1;gap:18px">
    <span class="chip solid">Fase 3 consolidada: sistema funcionando</span>
    <span class="chip orange">Entramos a la Fase 4: demostración en video</span>
    <span class="chip">Fase 5 (evaluación con usuarios): siguiente semestre</span>
  </div>
  `
});
