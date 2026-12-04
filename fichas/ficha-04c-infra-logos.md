# Ficha 04c — Infraestructura de despliegue (con logos) ⏱️ ~45 s

## Qué decir
> "Así se ve desplegado: el cliente —computadora o celular, es responsivo— carga la SPA, hecha con Vue 3.5 y Vite 5, desde Cloudflare Pages, en el dominio smmye.tiraparo.online. Esa SPA y los nodos IoT llaman a la API a través de un Cloudflare Tunnel, en el dominio api-smmye.tiraparo.online; ambos son dominios de prueba, el oficial lo va a dar la universidad. Detrás del túnel está el servidor del CUValles, orquestado con Docker Compose: nginx como proxy inverso, el contenedor app con Laravel 10 sobre PHP 8.2 que expone la API REST y las rutas del MCP, y MySQL como base de datos.
>
> Abajo, lo que orquesta n8n para EcoFlow: el chatbot EcoFlow es el widget que ve el usuario en la SPA; el LLM todavía no está decidido, puede ser en la nube con Groq o un modelo local con Ollama; el servidor MCP son rutas de solo lectura que ya viven dentro del contenedor app, no un contenedor aparte; y el RAG genera sus embeddings con Ollama y los compara contra la tabla chatbot_documentos."

## Fuente de los logos
Logos oficiales de cada tecnología (proyecto Simple Icons; Chrome y Microsoft Edge, a color completo, de Wikimedia Commons), descargados y coloreados con el color de marca de cada una; no se usó generación de imágenes por IA. EcoFlow usa el avatar real del sistema (el mismo PNG que aparece en portada y cierre).

## Posible pregunta
- *¿Por qué Docker Compose y no Kubernetes?* → La escala actual (un servidor, un solo nodo de cómputo) no justifica la complejidad de un orquestador de clústeres; Docker Compose es suficiente y más simple de mantener para una sola persona.
- *¿Por qué el servidor MCP no es su propio contenedor?* → Sus herramientas son simplemente rutas adicionales de la misma API de Laravel; separarlo en otro servicio no aportaría nada hoy y sumaría complejidad operativa.
