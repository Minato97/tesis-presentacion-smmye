/* Diapositiva 4b — Modelo de la base de datos (esquema real, MySQL 8.0), incluye tablas de soporte.
   Las tablas están acomodadas por capas de dependencia (cada una solo mira a su izquierda),
   para que casi todas las líneas conecten columnas vecinas y se crucen lo menos posible. */
DECK.register({
  section: 'Modelo de datos',
  html: `
  <div class="kicker"><span class="num">03</span> Avance de la implementación</div>
  <h2 class="title" style="margin-bottom:2px">Modelo de la base de datos</h2>
  <p class="subtitle" style="margin-top:0;margin-bottom:10px">Esquema real en MySQL 8.0: tablas núcleo del monitoreo + soporte de enrolamiento.</p>

  <div class="erd-wrap" style="width:1700px;height:600px" data-anim style="--i:0">
    <svg class="erd-svg" viewBox="0 0 1700 600">
      <line x1="495.0" y1="248.0" x2="140.0" y2="43.5"/>
      <line x1="495.0" y1="248.0" x2="140.0" y2="180.5"/>
      <line x1="495.0" y1="57.0" x2="140.0" y2="180.5"/>
      <line x1="495.0" y1="452.5" x2="140.0" y2="180.5"/>
      <line x1="850.0" y1="84.0" x2="495.0" y2="57.0"/>
      <line x1="850.0" y1="84.0" x2="140.0" y2="180.5"/>
      <line x1="850.0" y1="302.0" x2="495.0" y2="248.0"/>
      <line x1="850.0" y1="302.0" x2="495.0" y2="57.0"/>
      <line x1="1205.0" y1="70.5" x2="850.0" y2="84.0"/>
      <line x1="1205.0" y1="70.5" x2="495.0" y2="452.5"/>
      <line x1="1205.0" y1="288.5" x2="850.0" y2="302.0"/>
      <line x1="1205.0" y1="288.5" x2="850.0" y2="84.0"/>
      <line x1="1560.0" y1="57.0" x2="1205.0" y2="70.5"/>
      <line x1="1560.0" y1="234.5" x2="1205.0" y2="288.5"/>
      <!-- Pata de cuervo ("muchos", al salir de la tabla con la FK) -->
      <line class="mark" x1="339.4" y1="158.4" x2="359.0" y2="160.4"/>
      <line class="mark" x1="339.4" y1="158.4" x2="351.0" y2="174.3"/>
      <line class="mark" x1="337.3" y1="218.0" x2="356.5" y2="213.5"/>
      <line class="mark" x1="337.3" y1="218.0" x2="353.5" y2="229.2"/>
      <line class="mark" x1="338.0" y1="111.6" x2="352.4" y2="98.1"/>
      <line class="mark" x1="338.0" y1="111.6" x2="357.6" y2="113.3"/>
      <line class="mark" x1="388.7" y1="371.1" x2="407.9" y2="375.6"/>
      <line class="mark" x1="388.7" y1="371.1" x2="398.1" y2="388.4"/>
      <line class="mark" x1="692.1" y1="72.0" x2="710.6" y2="65.4"/>
      <line class="mark" x1="692.1" y1="72.0" x2="709.4" y2="81.3"/>
      <line class="mark" x1="692.2" y1="105.5" x2="708.9" y2="95.1"/>
      <line class="mark" x1="692.2" y1="105.5" x2="711.1" y2="111.0"/>
      <line class="mark" x1="692.2" y1="278.0" x2="711.2" y2="272.8"/>
      <line class="mark" x1="692.2" y1="278.0" x2="708.8" y2="288.6"/>
      <line class="mark" x1="713.5" y1="207.8" x2="732.8" y2="211.4"/>
      <line class="mark" x1="713.5" y1="207.8" x2="723.7" y2="224.6"/>
      <line class="mark" x1="1047.0" y1="76.5" x2="1064.7" y2="67.8"/>
      <line class="mark" x1="1047.0" y1="76.5" x2="1065.3" y2="83.8"/>
      <line class="mark" x1="1058.1" y1="149.5" x2="1070.2" y2="134.0"/>
      <line class="mark" x1="1058.1" y1="149.5" x2="1077.8" y2="148.0"/>
      <line class="mark" x1="1047.0" y1="294.5" x2="1064.7" y2="285.8"/>
      <line class="mark" x1="1047.0" y1="294.5" x2="1065.3" y2="301.8"/>
      <line class="mark" x1="1049.4" y1="198.9" x2="1069.0" y2="200.9"/>
      <line class="mark" x1="1049.4" y1="198.9" x2="1061.0" y2="214.8"/>
      <line class="mark" x1="1402.0" y1="63.0" x2="1419.7" y2="54.3"/>
      <line class="mark" x1="1402.0" y1="63.0" x2="1420.3" y2="70.3"/>
      <line class="mark" x1="1402.2" y1="258.5" x2="1418.8" y2="247.9"/>
      <line class="mark" x1="1402.2" y1="258.5" x2="1421.2" y2="263.7"/>
      <!-- Barra única ("uno", al salir de la tabla referenciada) -->
      <line class="mark" x1="230.4" y1="85.2" x2="221.4" y2="100.8"/>
      <line class="mark" x1="293.5" y1="200.5" x2="290.1" y2="218.2"/>
      <line class="mark" x1="273.4" y1="124.6" x2="279.3" y2="141.6"/>
      <line class="mark" x1="211.8" y1="224.2" x2="200.8" y2="238.4"/>
      <line class="mark" x1="647.6" y1="59.6" x2="646.3" y2="77.5"/>
      <line class="mark" x1="290.7" y1="150.9" x2="293.1" y2="168.8"/>
      <line class="mark" x1="648.2" y1="262.2" x2="645.5" y2="280.0"/>
      <line class="mark" x1="592.6" y1="113.4" x2="582.4" y2="128.2"/>
      <line class="mark" x1="1001.6" y1="69.2" x2="1002.3" y2="87.2"/>
      <line class="mark" x1="632.3" y1="368.4" x2="640.9" y2="384.2"/>
      <line class="mark" x1="1001.6" y1="287.2" x2="1002.3" y2="305.2"/>
      <line class="mark" x1="1004.9" y1="162.8" x2="995.9" y2="178.4"/>
      <line class="mark" x1="1356.6" y1="55.7" x2="1357.3" y2="73.7"/>
      <line class="mark" x1="1355.5" y1="256.5" x2="1358.2" y2="274.3"/>
    </svg>

    <div class="erd-box" style="left:0;top:0;width:280px">
      <div class="erd-title">roles</div>
      <div class="erd-field pk">id</div>
      <div class="erd-field">nombre</div>
    </div>

    <div class="erd-box" style="left:0;top:137px;width:280px">
      <div class="erd-title">estatus</div>
      <div class="erd-field pk">id</div>
      <div class="erd-field">nombre</div>
    </div>

    <div class="erd-box" style="left:355px;top:0;width:280px">
      <div class="erd-title">areas_geograficas</div>
      <div class="erd-field pk">id</div>
      <div class="erd-field">nombre</div>
      <div class="erd-field fk">id_estatus → FK</div>
    </div>

    <div class="erd-box" style="left:355px;top:164px;width:280px">
      <div class="erd-title">users</div>
      <div class="erd-field pk">id</div>
      <div class="erd-field">usuario · email</div>
      <div class="erd-field fk">id_roles → FK</div>
      <div class="erd-field fk">id_estatus → FK</div>
      <div class="erd-field" style="font-style:italic">+ 4 campos</div>
    </div>

    <div class="erd-box" style="left:355px;top:382px;width:280px">
      <div class="erd-title">sensores</div>
      <div class="erd-field pk">id</div>
      <div class="erd-field">nombre · unidad_medida</div>
      <div class="erd-field fk">id_estatus → FK</div>
      <div class="erd-field" style="font-style:italic">+ 5 campos</div>
    </div>

    <div class="erd-box" style="left:710px;top:0;width:280px">
      <div class="erd-title">estaciones</div>
      <div class="erd-field pk">id</div>
      <div class="erd-field">mac (único) · nombre</div>
      <div class="erd-field fk">id_areas_geograficas → FK</div>
      <div class="erd-field fk">id_estatus → FK</div>
      <div class="erd-field" style="font-style:italic">+ 2 campos</div>
    </div>

    <div class="erd-box" style="left:710px;top:218px;width:280px">
      <div class="erd-title">tokens_enrolamiento</div>
      <div class="erd-field pk">id</div>
      <div class="erd-field fk">id_usuario → FK users</div>
      <div class="erd-field fk">id_areas_geograficas → FK</div>
      <div class="erd-field">expira_en</div>
      <div class="erd-field" style="font-style:italic">+ 3 campos</div>
    </div>

    <div class="erd-box" style="left:1065px;top:0;width:280px">
      <div class="erd-title">estaciones_sensores</div>
      <div class="erd-field pk">id</div>
      <div class="erd-field fk">mac_estaciones → FK estaciones</div>
      <div class="erd-field fk">id_sensores → FK</div>
      <div class="erd-field fk">id_estatus → FK</div>
    </div>

    <div class="erd-box" style="left:1065px;top:191px;width:280px">
      <div class="erd-title">estaciones_pendientes</div>
      <div class="erd-field pk">id</div>
      <div class="erd-field">mac</div>
      <div class="erd-field fk">id_token → FK</div>
      <div class="erd-field">estado</div>
      <div class="erd-field fk">id_estacion → FK estaciones</div>
      <div class="erd-field" style="font-style:italic">+ 2 campos</div>
    </div>

    <div class="erd-box" style="left:1420px;top:0;width:280px">
      <div class="erd-title">muestras</div>
      <div class="erd-field pk">id</div>
      <div class="erd-field">valor · created_at</div>
      <div class="erd-field fk">id_estaciones_sensores → FK</div>
    </div>

    <div class="erd-box" style="left:1420px;top:164px;width:280px">
      <div class="erd-title">notificaciones</div>
      <div class="erd-field pk">id</div>
      <div class="erd-field">tipo</div>
      <div class="erd-field fk">id_estacion_pendiente → FK</div>
      <div class="erd-field">leida_en</div>
    </div>

    <p class="fmeta" style="position:absolute;left:0;top:548px;width:1680px">Pata de cuervo = "muchos" (lado con la llave foránea) · barra = "uno" (lado referenciado). Todas las relaciones dibujadas son 1:N; estaciones↔sensores es N:M a través de la tabla intermedia estaciones_sensores.</p>
  </div>
  `
});
