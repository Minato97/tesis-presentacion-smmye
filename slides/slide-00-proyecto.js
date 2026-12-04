/* Diapositiva 0 — Contexto del proyecto, en breve (antes de la portada) */
DECK.register({
  section: 'El proyecto',
  html: `
  <div class="kicker">El proyecto, en breve</div>
  <h2 class="title">¿De qué trata SMMyE?</h2>

  <p class="lead mt" data-anim style="--i:0">
    SMMyE es una <strong>plataforma web</strong> que monitorea, en tiempo real, variables ambientales y edafológicas
    —temperatura, humedad, lluvia, calidad del aire, nutrientes del suelo— captadas por <strong>nodos IoT</strong>
    (Raspberry Pi con sensores) distribuidos en la Región Valles de Jalisco.
  </p>
  <p class="lead mt-sm" data-anim style="--i:1">
    Los datos se validan y se ponen a disposición de productores, investigadores y el público mediante paneles,
    historial y reportes; a futuro, un <strong>agente inteligente</strong> (EcoFlow) permitirá consultarlos en lenguaje natural.
  </p>

  <div class="row mt" data-anim style="--i:2;gap:14px">
    <span class="chip">Nodos IoT · Raspberry Pi</span>
    <span class="chip">Monitoreo en tiempo real</span>
    <span class="chip">Región Valles, Jalisco</span>
    <span class="chip orange">Agente inteligente (EcoFlow)</span>
  </div>
  `
});
