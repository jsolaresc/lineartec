# Lineartec — sitio web

Nueva web de [Lineartec](https://lineartec.com.ar/) — *Un mundo de soluciones*.

**Vista previa:** https://jsolaresc.github.io/lineartec/

## Estructura

- `index.html` — página única con scroll continuo y secciones: Bienvenido, Productos (líneas + catálogo con filtros y búsqueda), Marcas, Empresa, División didáctica y Contacto.
- `assets/js/data.js` — **todo el contenido editable**: productos, textos, listas, catálogos PDF, marcas y datos de contacto.
- `assets/js/app.js` — slider, filtros, fichas de producto (`#producto/<id>`), formulario.
- `assets/css/styles.css` — estilos.
- `contacto.php` — envío del formulario por mail en el hosting con PHP. En GitHub Pages (sin PHP) el formulario abre el correo con la consulta armada.

## Publicar en el hosting (Donweb — Plan Emprendedor Linux)

1. Subir por FTP / administrador de archivos todo el contenido del repo a `public_html/` (incluye `contacto.php`).
2. Crear la carpeta `public_html/catalogos/` y subir ahí los PDFs del backup (`catalogos-pdf/`). La web los busca en `catalogos/<archivo>.pdf`.
   En la vista previa de GitHub Pages los PDFs se leen todavía del hosting anterior.
3. Formulario de contacto:
   - Crear la casilla `web@lineartec.com.ar` en el panel de Donweb.
   - Copiar `contacto-config.example.php` como `contacto-config.php` y completar servidor SMTP, usuario y contraseña de esa casilla (los datos SMTP los muestra Donweb en la configuración de la casilla).
   - Sin `contacto-config.php` el formulario intenta enviar con `mail()` de PHP.
   - Los mensajes llegan a `info@lineartec.com.ar` (se cambia en `destino`) y responder contesta directo a quien escribió.
   - Verificar que el dominio tenga SPF/DKIM activos para que los mails no caigan en spam.

Imágenes: optimizadas en WebP dentro de `assets/img/` (originales en el backup).

Diseño y desarrollo [Solares Consultores](http://www.solaresconsultores.com.ar/).
