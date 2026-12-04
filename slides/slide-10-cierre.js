/* Diapositiva 10 — Cierre: video más grande al centro (Leo y EcoFlow a los costados),
   título centrado justo arriba del video, y el QR compacto en una esquina (no a lo ancho). */
(function () {
  const INVITADO_URL = 'https://smmye.tiraparo.online/invitado/monitoreo-invitado';
  const qr = qrcode(0, 'M');
  qr.addData(INVITADO_URL);
  qr.make();
  const qrSvg = qr.createSvgTag(5, 6);

  DECK.register({
    section: 'Cierre',
    bg: true,
    html: `
    <div class="bgimg campus"></div>
    <div class="veil"></div>

    <div class="center" style="gap:0">
      <h1 class="title center" data-anim style="--i:0;color:#fff;max-width:960px;margin-bottom:34px;font-size:clamp(22px,2.3cqw,32px)">
        De un sistema funcional a un <span style="color:var(--sage)">agente que lo explica</span>
      </h1>

      <div class="row center cierre-row" data-anim="pop" style="--i:1">
        <div class="charfig cierre-char"><img class="charimg" src="assets/leo_saludo.webp" alt="Leo" /></div>

        <div class="device-pair">
          <div class="device-laptop">
            <div class="device-screen"><video src="assets/video/invitado_loop.mp4?v=2" autoplay loop muted playsinline></video></div>
            <div class="device-base"></div>
          </div>
          <div class="device-phone">
            <div class="device-screen"><video src="assets/video/invitado_loop_mobile.mp4?v=1" autoplay loop muted playsinline></video></div>
          </div>
        </div>

        <div class="charfig cierre-char"><img class="charimg" src="assets/ecoflow_wave.png" alt="EcoFlow" /></div>
      </div>

      <p class="fmeta" data-anim style="--i:3;color:#dfe6da;margin-top:10px">Lic. Ignacio Andrade Salazar · Maestría en Ingeniería de Software · CUValles, UDG</p>
    </div>

    <div class="qr-corner" data-anim="pop" style="--i:2">
      <div class="qr-corner-code">${qrSvg}</div>
      <div class="qr-corner-text">
        <div class="qr-corner-title">Pruébalo tú mismo</div>
        <div class="qr-corner-sub">Escanea y entra como invitado al sistema real</div>
      </div>
    </div>
    `,
    onEnter(el) {
      // El motor pre-renderiza todas las diapositivas y solo alterna `.active`: el atributo
      // `autoplay` nunca se dispara solo en ese caso, así que se arrancan los videos a mano.
      el.querySelectorAll('.device-pair video').forEach(v => { v.currentTime = 0; v.play().catch(() => {}); });
    }
  });
})();
