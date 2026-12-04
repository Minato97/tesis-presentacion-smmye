/* Diapositiva 4c — Diagrama de infraestructura con logos reales + Cloudflare/dominios + desglose de n8n/EcoFlow
   La fila de servicios usa flujo normal (flexbox), no coordenadas a mano, para que ninguna
   tarjeta se corte ni el texto se salga, sin importar cuánto crezca su contenido. */
DECK.register({
  section: 'Infraestructura',
  html: `
  <div class="kicker"><span class="num">03</span> Avance de la implementación</div>
  <h2 class="title" style="margin-bottom:2px">Infraestructura de despliegue</h2>
  <p class="subtitle" style="margin-top:0;margin-bottom:6px">Servidor del CUValles con Docker Compose, publicado por Cloudflare.</p>

  <div class="erd-wrap" style="width:1580px;height:450px" data-anim style="--i:0">
    <svg class="erd-svg" viewBox="0 0 1580 450">
      <line x1="150" y1="170" x2="150" y2="200"/>
      <line x1="300" y1="85" x2="640" y2="195"/>
      <line x1="1280" y1="85" x2="980" y2="195"/>
    </svg>

    <div class="infra-arrow" style="left:158px;top:178px;width:120px">carga SPA</div>
    <div class="infra-arrow" style="left:350px;top:122px;width:150px">llamadas API (HTTPS)</div>
    <div class="infra-arrow" style="left:995px;top:122px;width:260px">POST /api/guardarMuestras</div>
    <div class="infra-arrow" style="left:778px;top:294px;width:70px;font-size:22px">▼</div>

    <div class="infra-box" style="left:0;top:0;width:300px;min-height:180px">
      <div class="it-logos">
        <img src="assets/logos/chrome.svg" alt="Chrome" style="height:40px">
        <img src="assets/logos/firefoxbrowser.svg" alt="Firefox" style="height:40px">
        <img src="assets/logos/edge.svg" alt="Microsoft Edge" style="height:40px">
      </div>
      <div class="it-name">Cliente</div>
      <div class="it-sub">Diseño responsivo:<br>computadora y celular</div>
    </div>

    <div class="infra-box" style="left:0;top:200px;width:300px;min-height:230px">
      <div class="it-logos"><img src="assets/logos/cloudflare.svg" alt="Cloudflare"><img src="assets/logos/vue.svg" alt="Vue.js"><img src="assets/logos/vite.svg" alt="Vite"></div>
      <div class="it-name">Cloudflare Pages</div>
      <div class="it-domain">smmye.tiraparo.online</div>
      <div class="it-sub">SPA Vue 3.5 + Vite 5 (estática)</div>
    </div>

    <div class="infra-box" style="left:640px;top:100px;width:340px;min-height:210px">
      <div class="it-logos"><img src="assets/logos/cloudflare.svg" alt="Cloudflare"></div>
      <div class="it-name">Cloudflare Tunnel</div>
      <div class="it-domain">api-smmye.tiraparo.online</div>
      <div class="it-sub">dominio de prueba · HTTPS<br>(oficial, pendiente de la universidad)</div>
    </div>

    <div class="infra-box" style="left:1280px;top:0;width:300px;min-height:190px">
      <div class="it-logos"><img src="assets/logos/raspberrypi.svg" alt="Raspberry Pi"></div>
      <div class="it-name">Nodo IoT</div>
      <div class="it-sub">Raspberry Pi 4 / 5<br>agente en Python</div>
    </div>
  </div>

  <div class="infra-group-flow" data-anim style="--i:1">
    <div class="ig-label">Servidor · Docker Compose</div>

    <div class="infra-flexrow">
      <div class="infra-box flow">
        <div class="it-logos"><img src="assets/logos/nginx.svg" alt="Nginx"></div>
        <div class="it-name">nginx</div>
        <div class="it-sub">proxy inverso · alpine</div>
      </div>
      <div class="infra-box flow">
        <div class="it-logos"><img src="assets/logos/laravel.svg" alt="Laravel"><img src="assets/logos/php.svg" alt="PHP"></div>
        <div class="it-name">app</div>
        <div class="it-sub">Laravel 10 · PHP 8.2 · API REST + MCP</div>
      </div>
      <div class="infra-box flow">
        <div class="it-logos"><img src="assets/logos/mysql.svg" alt="MySQL"></div>
        <div class="it-name">mysql</div>
        <div class="it-sub">MySQL 8.0</div>
      </div>
    </div>

    <div class="infra-flexrow">
      <div class="infra-box flow">
        <div class="it-logos"><img src="assets/ecoflow_idle.png" alt="EcoFlow" style="height:58px"></div>
        <div class="it-name">EcoFlow</div>
        <div class="it-sub">chatbot (widget en la SPA)</div>
      </div>
      <div class="infra-box flow">
        <div class="it-logos"><img src="assets/logos/ollama.svg" alt="Ollama"><span class="it-pill">Groq</span></div>
        <div class="it-name">LLM</div>
        <div class="it-sub">nube (Groq) o local (Ollama) — por definir</div>
      </div>
      <div class="infra-box flow">
        <div class="it-logos" style="font-size:38px;color:var(--slate-2)">${icon('network')}</div>
        <div class="it-name">Servidor MCP</div>
        <div class="it-sub">rutas de solo lectura, dentro de <b>app</b></div>
      </div>
      <div class="infra-box flow">
        <div class="it-logos" style="font-size:38px;color:var(--teal)">${icon('search')}</div>
        <div class="it-name">RAG</div>
        <div class="it-sub">embeddings (Ollama) sobre <b>chatbot_documentos</b></div>
      </div>
    </div>
  </div>
  `
});
