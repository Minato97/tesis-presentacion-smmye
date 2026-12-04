# Ficha 10 — Cierre ⏱️ ~30 s

## Qué decir
> "En resumen: SMMyE ya opera de punta a punta —enrolamiento, monitoreo, historial y roles—; el siguiente paso es sumarle el asistente EcoFlow y validar todo con usuarios reales. Y para quien quiera probarlo ahora mismo: en el código QR pueden entrar como invitados al sistema real, con datos reales de nuestros nodos en CUValles y Ameca. Gracias por su atención, quedo atento a sus preguntas."

## Sobre el QR y los videos
- Apunta a `https://smmye.tiraparo.online/invitado/monitoreo-invitado` — el sistema **real** en producción (no la demo simulada), con datos reales de los nodos "Nodo SMM" (CUValles) y "Nodo SMMyE" (Ameca).
- El QR se genera localmente con una librería JS (`qrcode-generator`, MIT, sin internet necesario para la presentación).
- Dos videos en bucle de ese mismo portal de invitado, en vivo, montados en un mockup de **laptop** y uno de **celular** uno junto al otro: muestran que el diseño es responsivo (funciona igual en escritorio y en móvil). Ambos incluyen el cambio de modo oscuro a claro.
- Si no hay internet en la sala el día de la defensa, el QR no va a cargar: avisarlo de antemano o tener el dato de que es opcional.

## Posible pregunta
- *¿Por qué los datos del QR no coinciden con el video de la demo?* → El video de la demo usa datos simulados para explicar el flujo completo sin depender de que un nodo real esté reportando en ese momento; el QR, en cambio, lleva al sistema real con los nodos que de verdad existen hoy.
