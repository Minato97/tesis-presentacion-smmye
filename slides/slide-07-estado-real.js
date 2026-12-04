/* Diapositiva 7 — Estado real del proyecto (honestidad explícita) */
DECK.register({
  section: 'Estado real',
  html: `
  <div class="kicker"><span class="num">05</span> Estado real del proyecto</div>
  <h2 class="title">Qué está hecho y qué falta todavía</h2>

  <table class="mini obs mt" data-anim style="--i:0">
    <thead><tr><th style="width:55%">Punto</th><th>Estatus</th></tr></thead>
    <tbody>
      <tr><td>Sistema web funcional (panel, API, agente IoT)</td><td><span class="status">Hecho</span></td></tr>
      <tr><td>Pruebas automatizadas de código <span class="fmeta">(backend 201 pruebas · agente 119 pruebas)</span></td><td><span class="status">Hecho</span></td></tr>
      <tr><td>Asistente EcoFlow (IA) en operación</td><td><span class="status pend">Pendiente</span></td></tr>
      <tr><td>Pruebas automatizadas de extremo a extremo (e2e)</td><td><span class="status pend">Pendiente</span></td></tr>
      <tr><td>Pruebas de usabilidad con usuarios (SUS)</td><td><span class="status pend">Pendiente</span></td></tr>
    </tbody>
  </table>

  <p class="fmeta mt" data-anim style="--i:1">La validación hasta ahora fue manual, con nodos reales: la prueba de laboratorio del 6 de octubre y la demostración en InnovaFest.</p>
  `
});
