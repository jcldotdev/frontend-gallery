# Diseño de Frontend Gallery

## Galería

La portada combina un título de escala editorial en Georgia con texto e interfaz en Inter. El fondo marfil `#f9f8f3`, el texto `#20241f` y el verde `#335b49` ordenan los controles y dejan que las capturas aporten el color. Las tarjetas muestran una captura real, la tecnología, el nombre y una descripción. Toda la tarjeta abre el proyecto.

En la vista inicial, Zenit ocupa todo el ancho y la captura se muestra al lado del texto en escritorio y tablet. Las otras seis tarjetas forman dos filas de tres en escritorio. La cuadrícula pasa a dos columnas hasta 880 px y a una hasta 550 px, donde la captura de Zenit se apila sobre el texto. Los filtros por tecnología muestran todas las tarjetas con el formato común. Los filtros se ajustan a varias líneas. La galería muestra los siete proyectos si JavaScript está desactivado. Con JavaScript, las tarjetas filtradas se ocultan, el estado del botón se refleja con `aria-pressed` y el recuento se anuncia mediante una región de estado. El enlace de salto y el foco visible facilitan la navegación por teclado.

## Páginas de proyecto

| Página | Rasgos visuales |
| --- | --- |
| Horno Real | Granate, crema y miel, titulares serif y un giro breve del roscón con respeto a la preferencia de movimiento reducido. |
| Barlovento | Catálogo en inglés con mosaico de mobiliario en CSS Grid, fotografías amplias y destacados que cambian de tamaño al reducirse el espacio. |
| Vivero Brote | Fraunces y Work Sans, verdes botánicos y navegación móvil en panel. |
| Nómada Coworking | Poppins e Inter, secciones alternas en blanco y arena, tarjetas de espacios y acentos verdes. |
| Biciclo | DM Sans, azul y amarillo, ilustraciones SVG y un formulario de cita local. Los contenedores centrados alinean la navegación y el contenido, con fondos de sección a todo el ancho y un límite de tamaño para la ilustración principal. |
| Zenit | Inter, acentos esmeralda, menú móvil y conmutador de tema aplicado a la cabecera. |
| Brote | Outfit e Inter, crema y verdes, plan destacado en el centro y un pie con navegación y aviso de demostración. |

Cada página mantiene su estructura y su tecnología. Las capturas completas de escritorio y móvil están en `assets/capturas/`. Las tarjetas usan recortes de esas mismas páginas renderizadas.
