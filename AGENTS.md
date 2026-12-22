# Mantenimiento de Frontend Gallery

## Puntos de entrada

- `index.html` abre la galería estática. Los filtros y estilos viven en `assets/galeria.js` y `assets/galeria.css`.
- `horno-real/` y `barlovento/` usan CSS nativo. `vivero-brote/` y `nomada-coworking/` comparten Bootstrap 6 y conservan sus propios estilos.
- `biciclo/`, `zenit/` y `brote/` usan Tailwind CSS. Edita `biciclo/input.css`, `zenit/src/input.css` o `brote/input.css` si necesitas modificar estilos base. Ejecuta `npm ci` y `npm run build` para regenerar las salidas enlazadas desde cada HTML.
- Los scripts reutilizables y las fuentes de uso común están en `assets/`. Los recursos propios de cada página viven junto a su HTML. Conserva los avisos de `licenses/`.

## Revisión de cambios

- Sirve la raíz por HTTP y usa rutas relativas compatibles con el subdirectorio de un repositorio en GitHub Pages.
- Comprueba cada página modificada a 1440 y 390 px. Si cambias una rejilla, revisa también 768 y 320 px.
- Comprueba los destinos de las anclas, el teclado y el cierre de los menús móviles. Verifica los dos estados del encabezado de Zenit y la selección de plan en Brote.
- Para un formulario, prueba los campos obligatorios, el correo inválido y la confirmación. Verifica que el envío simulado no hace peticiones de red ni añade valores a la URL.
- Actualiza las capturas completas de las páginas que cambien y el recorte de tarjeta correspondiente en `assets/capturas/`. Los recortes son WebP de 960 × 600 px.
- Consulta el [README](README.md) al cambiar imágenes, fuentes, licencias o atribuciones.
