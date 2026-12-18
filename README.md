# Lineartec — sitio web

Nueva web de [Lineartec](https://lineartec.com.ar/) — *Un mundo de soluciones*.

**Vista previa:** https://jsolaresc.github.io/lineartec/

## Estructura

- `index.html` — página única con scroll continuo y secciones: Bienvenido, Productos (líneas + catálogo con filtros y búsqueda), Marcas, Empresa, División didáctica y Contacto.
- `assets/js/data.js` — **todo el contenido editable**: productos, textos, listas, catálogos PDF, marcas y datos de contacto.
- `assets/js/app.js` — slider, filtros, fichas de producto (`#producto/<id>`), formulario.
- `assets/css/styles.css` — estilos.
- `contacto.php` — envío del formulario por mail en el hosting con PHP. En GitHub Pages (sin PHP) el formulario abre el correo con la consulta armada.

## Pendientes para pasar a producción

- Las imágenes de productos, marcas y los catálogos PDF se cargan desde el hosting actual (`ss-cnt-001c.esmsv.com`). Antes de dar de baja la tienda actual hay que descargarlos a `assets/` y actualizar las rutas en `data.js`.
- Configurar `contacto.php` (casilla remitente) en el hosting definitivo.

Diseño y desarrollo [Solares Consultores](http://www.solaresconsultores.com.ar/).
