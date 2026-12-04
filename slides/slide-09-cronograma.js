/* Diapositiva 9 — Plan del siguiente semestre + retribución social + créditos de movilidad
   (estos dos últimos van SOLO en la presentación, no en la tesis). */
DECK.register({
  section: 'Siguiente semestre',
  html: `
  <div class="kicker"><span class="num">06</span> Lo que sigue</div>
  <h2 class="title">Plan para el 4.º semestre</h2>
  <p class="subtitle" style="margin-top:4px">Marzo – septiembre de 2027.</p>

  <ul class="ticks mt" data-anim style="--i:0">
    <li><b>Implementación completa de EcoFlow</b> (chatbot + RAG + servidor MCP) y su conexión a producción.</li>
    <li><b>Pruebas automatizadas de extremo a extremo (e2e)</b>.</li>
    <li><b>Pruebas de usabilidad con usuarios</b> (cuestionario SUS).</li>
    <li><b>Despliegue final</b> en infraestructura definitiva.</li>
    <li><b>Revisión final de la tesis, defensa y titulación.</b></li>
  </ul>

  <div class="grid cols-2 mt" data-anim style="--i:1">
    <div class="card slate fancy">
      <span class="iconbox">${icon('handshake')}</span>
      <h3>Retribución social</h3>
      <p>Apoyo en la organización del <b>Concurso de Programación 2026B</b> y en la prueba del sistema juez del concurso.</p>
      <p class="fmeta mt-sm"><span class="status">Realizada este semestre</span></p>
    </div>
    <div class="card teal fancy">
      <span class="iconbox">${icon('globe')}</span>
      <h3>Créditos de movilidad</h3>
      <p>CETis 63: apoyo en el desarrollo de un <b>sistema de control de acceso</b>, ya terminado.</p>
      <p class="fmeta mt-sm"><span class="status">Créditos validados en SIIAU</span></p>
    </div>
  </div>
  `
});
