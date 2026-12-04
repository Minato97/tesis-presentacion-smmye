/* Diapositiva 4 — Avance de la implementación: stack tecnológico y arquitectura de despliegue */
DECK.register({
  section: 'Avance de la implementación',
  html: `
  <div class="kicker"><span class="num">03</span> Avance de la implementación</div>
  <h2 class="title" style="margin-bottom:4px">Con qué se construyó: stack y despliegue</h2>

  <div class="layers mt-sm" style="max-width:min(980px,86cqw)" data-anim style="--i:0">
    <div class="layer l1"><span class="iconbox">${icon('sensor')}</span><div><h4>Nodo IoT</h4><p>Raspberry Pi 4 / 5 · agente en Python como servicio del sistema.</p></div></div>
    <div class="flowarrow">▼ &nbsp; POST /api/guardarMuestras (JWT)</div>
    <div class="layer l2"><span class="iconbox">${icon('gear')}</span><div><h4>Backend / API</h4><p>Laravel 10 sobre PHP 8.2 · autenticación con tymon/jwt-auth 2.0.</p></div></div>
    <div class="flowarrow">▼</div>
    <div class="layer l3"><span class="iconbox">${icon('database')}</span><div><h4>Base de datos</h4><p>MySQL 8.0.</p></div></div>
    <div class="flowarrow">▲ REST /api (Axios 1.6 + JWT)</div>
    <div class="layer l4"><span class="iconbox">${icon('screen')}</span><div><h4>Frontend</h4><p>SPA Vue 3.5 · Vite 5 · Pinia 3 (con persistencia).</p></div></div>
    <div class="flowarrow">▼ Docker Compose</div>
    <div class="layer l5"><span class="iconbox">${icon('server')}</span><div><h4>Infraestructura</h4><p>Nginx (proxy) · contenedores Docker · n8n como orquestador de EcoFlow.</p></div></div>
  </div>

  <p class="fmeta mt-sm" data-anim style="--i:1">Versiones principales del stack:</p>
  <div class="techrow mt-sm" data-anim style="--i:2">
    <span class="techbadge" style="background:#777BB4">PHP <span class="v">8.2</span></span>
    <span class="techbadge" style="background:#FF2D20">Laravel <span class="v">10</span></span>
    <span class="techbadge" style="background:#00758F">MySQL <span class="v">8.0</span></span>
    <span class="techbadge" style="background:#42b883">Vue <span class="v">3.5</span></span>
    <span class="techbadge" style="background:#646CFF">Vite <span class="v">5</span></span>
    <span class="techbadge" style="background:#f7c72c;color:#2a2a2a">Pinia <span class="v" style="color:#5a5a30">3</span></span>
    <span class="techbadge" style="background:#2496ED">Docker <span class="v">Compose</span></span>
    <span class="techbadge" style="background:#009639">Nginx <span class="v">alpine</span></span>
    <span class="techbadge" style="background:#EA4B71">n8n</span>
  </div>
  `
});
