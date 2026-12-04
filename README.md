# Presentación — Avances de Tesis (3.er seminario) · SMMyE

**En línea:** https://minato97.github.io/tesis-presentacion-smmye/

Presentación en HTML para los avances de tesis de **Ignacio Andrade Salazar** —
Maestría en Ingeniería de Software, CUValles (UDG). Reutiliza el motor y el
estilo de `Presentacion_Avances` (2.º semestre) con contenido nuevo.

## ▶️ Cómo abrirla
**Doble clic en `index.html`** no funciona aquí porque el video no carga por `file://`
en algunos navegadores. Sirve la carpeta con un servidor local, por ejemplo:
```
python -m http.server 8765
```
y abre `http://localhost:8765/`.

## 🎮 Controles
| Acción | Cómo |
|---|---|
| **Pantalla completa** | **Doble clic** en cualquier parte (o tecla `F`, o el botón ⛶) |
| Siguiente / anterior | `→` `Espacio` / `←` (o flechas táctiles / swipe) |
| Ir al inicio / final | `Inicio` / `Fin` |
| **Modo claro / oscuro** | Tecla `T` o el botón ◐ (se recuerda tu preferencia; puede abrir en oscuro si tu sistema lo prefiere) |
| Saltar a una diapositiva | Clic en los puntos de la derecha |

> Consejo para presentar: pon pantalla completa (doble clic) **antes** de empezar.

## 🗂️ Estructura (13 diapositivas)
1. El proyecto, en breve (qué es SMMyE, para quien no vio los seminarios anteriores)
2. Portada
3. Contexto + fase del DSR actual (Fase 3 consolidada → Fase 4: demostración)
4. Prototipado evolutivo este semestre y su relación con XP
5. Avance de la implementación — stack tecnológico con versiones (diagrama de capas)
6. Infraestructura de despliegue — diagrama con los logos reales de cada tecnología
7. Modelo de la base de datos (esquema real, MySQL 8.0, incluye tablas de enrolamiento)
8. Demostración — antes del video (aclaraciones)
9. Demostración — el video (`assets/video/demo.mp4`)
10. Estado real del proyecto (qué está hecho / qué falta)
11. Atención a observaciones del seminario anterior
12. Plan del 4.º semestre + retribución social + créditos de movilidad
13. Cierre — con QR + video en loop para entrar al **sistema real** como invitado

## 📱 QR del cierre (requiere internet)
La diapositiva 13 genera un QR (con `js/qrcode-lib.js`, local, sin internet) hacia
`https://smmye.tiraparo.online/invitado/monitoreo-invitado` — el sistema **real**
en producción, no la demo simulada. Dos videos en bucle de ese mismo portal
(`assets/video/invitado_loop.mp4` en un mockup de laptop y
`assets/video/invitado_loop_mobile.mp4` en uno de celular, uno junto al otro)
muestran que el diseño es responsivo; ambos incluyen el cambio de modo
oscuro/claro. Si el día de la defensa no hay internet en la sala, el QR no
cargará para el público (los videos sí, porque son archivos locales) — tenlo
presente.

## 🖼️ Logos de tecnologías
`assets/logos/*.svg` son los logos oficiales de cada tecnología (proyecto
Simple Icons, licencia CC0), descargados y coloreados con el color de marca
de cada una. No se generaron con IA.

## 🎬 Video de la demostración
`assets/video/demo.mp4` (~3:52, sin audio, tema claro) tiene portada y una
tarjeta de título por paso: 1) enrolamiento de nodos (sin mostrar la terminal
de instalación), 2) monitoreo en tiempo real + pantalla completa (modo
kiosco), 3) agregar un sensor (CRUD completo), 4) reportes y estadísticas —
incluye el **PDF real generado** (renderizado a imagen con PyMuPDF, ya que
Chromium headless no trae visor de PDF) y sus gráficas — y cierra abriendo el
asistente EcoFlow como adelanto del siguiente paso. Grabado contra el entorno
Docker aislado `smmye_video` (no la base real), con Playwright + CDP
screencast. La versión anterior queda como respaldo en
`assets/video/demo_anterior_bak.mp4`.

## ⚠️ Pendientes de personalizar
- **Diapositiva 12:** retribución social y créditos de movilidad ya tienen la
  información real (concurso de programación 2026B · CETis 63) — van **solo
  en la presentación**, no en la tesis.

## 📚 Fichas de estudio
En `fichas/` hay una ficha por diapositiva con lo que decir, por qué se incluyó
y posibles preguntas del jurado. No se proyectan, son para repasar.

## ⏱️ Tiempo objetivo
13 diapositivas en ~14-15 minutos (el video por sí solo ocupa ~3:52). Si el
tiempo del seminario es estrictamente 10 min, las diapositivas de stack,
infraestructura y modelo de datos (5, 6 y 7) son las más fáciles de acortar
o fusionar al presentar.
