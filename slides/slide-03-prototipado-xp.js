/* Diapositiva 3 — Prototipado evolutivo este semestre y su relación con XP */
DECK.register({
  section: 'Prototipado y XP',
  html: `
  <div class="kicker"><span class="num">02</span> Cómo se construyó</div>
  <h2 class="title">Prototipado evolutivo, un paso más cerca del sistema final</h2>

  <div class="stepper mt" data-anim style="--i:0">
    <div class="step" style="opacity:.5"><span class="sn">ETAPA 1</span><h4>Baja fidelidad</h4></div>
    <div class="step" style="border:2px solid var(--sage-dark)"><span class="sn">ETAPA 2</span><h4>Prototipo funcional</h4></div>
    <div class="step" style="border:2px dashed var(--orange)"><span class="sn">ETAPA 3</span><h4>Sistema final</h4></div>
  </div>
  <p class="fmeta mt-sm" data-anim style="--i:1">Este semestre avanzamos <b>dentro del prototipo funcional</b>, con incrementos cada vez más cercanos al sistema final.</p>

  <p class="subtitle mt" data-anim style="--i:2;color:var(--heading);font-weight:700">
    En la práctica, el ciclo de incrementos se apoyó en prácticas de Extreme Programming (XP) — aunque XP no es la metodología formal de la tesis:
  </p>

  <div class="grid cols-4 mt" data-anim style="--i:3">
    <div class="card teal fancy"><span class="iconbox">${icon('check')}</span><h3>Pruebas automatizadas</h3><p>Cada incremento se valida con pruebas de código antes de integrarse.</p></div>
    <div class="card brand fancy"><span class="iconbox">${icon('cycle')}</span><h3>Entregas pequeñas y frecuentes</h3><p>Incrementos acotados en vez de un solo lanzamiento grande.</p></div>
    <div class="card accent fancy"><span class="iconbox">${icon('tools')}</span><h3>Refactorización continua</h3><p>El código se reorganiza cuando crece, sin cambiar su comportamiento.</p></div>
    <div class="card slate fancy"><span class="iconbox">${icon('handshake')}</span><h3>Retroalimentación constante</h3><p>Revisión frecuente con el director y con el equipo de hardware.</p></div>
  </div>

  <p class="fmeta mt-sm" data-anim style="--i:4">No se adoptó <i>programación en pareja</i>: el desarrollo lo hace una sola persona.</p>
  `
});
