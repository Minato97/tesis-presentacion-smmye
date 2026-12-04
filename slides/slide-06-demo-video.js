/* Diapositiva 6 — El video de la demostración (de fondo mientras se explica en vivo) */
DECK.register({
  section: 'Demostración · video',
  html: `
  <div class="kicker"><span class="num">04</span> Demostración</div>
  <h2 class="title" style="margin-bottom:10px">Demostración en video</h2>

  <div class="video-frame" data-anim style="--i:0">
    <video src="assets/video/demo.mp4" controls preload="metadata"></video>
  </div>

  <div class="row center mt-sm" data-anim style="--i:1;gap:12px;flex-wrap:wrap">
    <span class="chip">1. Enrolamiento de nodos</span>
    <span class="chip">2. Monitoreo en tiempo real y pantalla completa</span>
    <span class="chip">3. Agregar más sensores</span>
    <span class="chip">4. Reportes y estadísticas</span>
    <span class="chip">Cierre: EcoFlow, el siguiente paso</span>
  </div>
  `,
  onEnter(el) {
    // Si se vuelve a esta diapositiva, el video no se reanuda solo: lo arranca quien presenta.
    const v = el.querySelector('video');
    if (v) v.currentTime = 0;
  }
});
