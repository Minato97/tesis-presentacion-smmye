# Ficha 04b — Modelo de la base de datos ⏱️ ~35 s

## Qué decir
> "Esta es la base de datos real, en MySQL 8: roles y estatus son catálogos compartidos; las áreas geográficas agrupan estaciones; cada estación tiene su propio código MAC y pertenece a un área; los sensores se 'arman' a una estación en la tabla intermedia estaciones_sensores; y cada lectura se guarda en muestras, ligada a ese armado. A la derecha, las tres tablas de soporte para el flujo de enrolamiento de nodos: los tokens de enrolamiento que genera un administrador, las solicitudes pendientes que manda una Pi nueva, y las notificaciones que recibe el administrador para aprobarlas."

## Notación de las líneas
Cada línea trae su cardinalidad: la pata de cuervo (el garabato que se abre en tres) va del lado de "muchos" —la tabla que tiene la llave foránea—; la barra sencilla va del lado de "uno" —la tabla referenciada—. Todas las relaciones dibujadas son 1:N. La única N:M real es estaciones↔sensores, pero se ve como dos 1:N porque pasa por la tabla intermedia estaciones_sensores.

## Por qué esta diapositiva
El director pidió ver el stack con versiones y el modelo de datos justo después de "avance de la implementación".

## Posible pregunta
- *¿Por qué una tabla intermedia (estaciones_sensores) en vez de relacionar directo estaciones-sensores?* → Porque un mismo tipo de sensor puede instalarse en varias estaciones y cada instalación ("armado") tiene su propio estatus (activo/inactivo) independiente del catálogo del sensor; además es justo esa tabla la que vuelve la relación estaciones↔sensores de muchos a muchos.
