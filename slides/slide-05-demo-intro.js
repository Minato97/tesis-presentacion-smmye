/* Diapositiva 5 — Antes de la demo: qué van a ver y qué no afirmar */
DECK.register({
  section: 'Demostración · antes',
  html: `
  <div class="kicker"><span class="num">04</span> Demostración</div>
  <h2 class="title">Lo que van a ver a continuación</h2>
  <p class="subtitle" style="margin-top:4px">
    Grabado con una Raspberry Pi <b>simulada</b>; el panel, la API y el agente son el sistema real, corriendo en una computadora local.
  </p>

  <div class="grid cols-4 mt" data-anim style="--i:0">
    <div class="card brand fancy"><span class="iconbox">${icon('chip')}</span><h3>1. Enrolamiento de nodos</h3><p>La estación se anuncia sola; el administrador revisa y aprueba.</p></div>
    <div class="card teal fancy"><span class="iconbox">${icon('screen')}</span><h3>2. Monitoreo y pantalla completa</h3><p>Lecturas por categoría, terminal en vivo y modo kiosco.</p></div>
    <div class="card accent fancy"><span class="iconbox">${icon('sensor')}</span><h3>3. Agregar sensores</h3><p>Alta, edición y baja de un sensor del catálogo.</p></div>
    <div class="card brand fancy"><span class="iconbox">${icon('chart')}</span><h3>4. Reportes y estadísticas</h3><p>Historial, promedios por periodo y el PDF real generado.</p></div>
  </div>

  <div class="row mt" data-anim style="--i:1;gap:18px">
    ${character('eco', 'Dos cosas antes de empezar: los datos son de demostración, no mediciones reales; y aunque me ven en pantalla, todavía no estoy en operación.', { side: 'left', i: 2 })}
  </div>
  <p class="fmeta mt-sm" data-anim style="--i:3">Tampoco hay todavía resultados de usabilidad con usuarios: eso se evalúa el próximo semestre.</p>
  `
});
