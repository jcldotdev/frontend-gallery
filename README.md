# Frontend Gallery

Portfolio de siete maquetaciones responsive con CSS nativo, Bootstrap y Tailwind CSS. [Frontend Gallery](index.html) muestra capturas reales de los proyectos, destaca Zenit y permite filtrar por tecnología.

[![Portada del portfolio con Zenit destacado y la primera fila de proyectos](assets/capturas/portada.webp)](assets/capturas/portada.webp)

| Proyecto | Tecnología | Capturas de página completa |
| --- | --- | --- |
| [Horno Real](horno-real/) | CSS nativo | [Escritorio](assets/capturas/horno-real-escritorio.webp) · [Móvil](assets/capturas/horno-real-movil.webp) |
| [Barlovento](barlovento/) | CSS nativo, CSS Grid | [Escritorio](assets/capturas/barlovento-escritorio.webp) · [Móvil](assets/capturas/barlovento-movil.webp) |
| [Vivero Brote](vivero-brote/) | Bootstrap 6 y CSS propio | [Escritorio](assets/capturas/vivero-brote-escritorio.webp) · [Móvil](assets/capturas/vivero-brote-movil.webp) |
| [Nómada Coworking](nomada-coworking/) | Bootstrap 6 y CSS propio | [Escritorio](assets/capturas/nomada-coworking-escritorio.webp) · [Móvil](assets/capturas/nomada-coworking-movil.webp) |
| [Biciclo](biciclo/) | Tailwind CSS 4 | [Escritorio](assets/capturas/biciclo-escritorio.webp) · [Móvil](assets/capturas/biciclo-movil.webp) |
| [Zenit](zenit/) | Tailwind CSS 4 | [Escritorio](assets/capturas/zenit-escritorio.webp) · [Móvil](assets/capturas/zenit-movil.webp) |
| [Brote](brote/) | Tailwind CSS 4 | [Escritorio](assets/capturas/brote-escritorio.webp) · [Móvil](assets/capturas/brote-movil.webp) |

## Origen académico

Las páginas proceden de prácticas de maquetación y entregas académicas. La estructura y las propuestas visuales de partida forman parte de ese contexto. El portfolio conserva las implementaciones del alumno y sus tecnologías, con ajustes de navegación, presentación y accesibilidad. La carpeta principal de Nómada contenía la plantilla inicial y se completó para el portfolio con la rejilla de Bootstrap y CSS propio. La solución docente, los enunciados y las capturas de referencia quedaron fuera del sitio. La edición pública utiliza imágenes creadas para el portfolio y un conjunto de iconos con licencia MIT. Los catálogos, testimonios, servicios y datos de contacto son ilustrativos.

## Uso local

Desde la raíz, ejecuta `python3 -m http.server 8000` y abre `http://localhost:8000/`. El sitio funciona con los archivos incluidos. Los formularios de Barlovento, Biciclo, Zenit y Brote validan localmente, muestran una confirmación y limpian los campos. Los perfiles sociales sin URL verificable se muestran como texto en Biciclo y Nómada.

Para probar con el prefijo de GitHub Pages, ejecuta `python3 -m http.server 8000 --directory ..` desde la raíz y abre `http://localhost:8000/frontend-gallery/`. La carpeta del repositorio debe llamarse `frontend-gallery` para esa prueba.

Para regenerar las tres hojas de Tailwind tras editar sus fuentes o las clases HTML, ejecuta `npm ci` y después `npm run build`. También hay scripts por proyecto, como `npm run build:brote`.

## Estructura

- `index.html`, `assets/galeria.css` y `assets/galeria.js` forman la galería.
- Cada proyecto tiene su propio `index.html`, sus estilos y sus recursos de página.
- `assets/capturas/` reúne las capturas completas a 1440 y 390 px de ancho, los recortes de escritorio para las tarjetas y la portada del portfolio.
- `assets/bootstrap/`, `assets/fonts/` y `assets/iconos/` contienen las dependencias estáticas compartidas. Brote conserva sus fuentes originales dentro de su carpeta.
- `assets/demo.js`, `assets/menus-bootstrap.js` y `assets/menus-checkbox.js` concentran los comportamientos que comparten varias páginas.
- [AGENTS.md](AGENTS.md) documenta el mantenimiento. [DESIGN.md](DESIGN.md) recoge las decisiones visuales.

## GitHub Pages

La fuente de publicación es la raíz del repositorio. Contiene `index.html`, los estilos compilados, los recursos locales y `.nojekyll`. Las rutas relativas sirven las ocho páginas bajo `/frontend-gallery/` sin pasos de compilación en Pages. Solo hace falta Node para regenerar Tailwind durante el desarrollo. [Documentación de GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site)

## Verificación

La galería y las siete páginas se probaron en Chrome a 320, 390, 768 y 1440 px bajo la ruta `/frontend-gallery/`. La revisión incluyó filtros por teclado, anclas, menús móviles, selector de tema, elección de plan, formularios sin envío de datos y una comprobación automatizada con axe. En Biciclo se verificaron los límites de 1280 px para el contenido y de 512 px para la ilustración a un ancho de ventana de 1920 px. Las capturas de proyecto se hicieron a 1440 y 390 px.

## Procedencia y licencias

- Las imágenes principales, ilustraciones, retratos ficticios y productos se generaron expresamente para el portfolio. El [inventario de recursos gráficos](licenses/recursos-graficos.md) vincula cada conjunto con sus archivos y documenta las adaptaciones.
- Los iconos de interfaz proceden de Bootstrap Icons 1.13.1 (MIT) y se alojan localmente con su [aviso de licencia](licenses/bootstrap-icons.txt). Las marcas de texto se componen en HTML y CSS.
- Las licencias de Bootstrap 6.0.0-alpha.1, Floating UI y Vanilla Calendar Pro (incluidos en Bootstrap), Tailwind CSS 4.3.5 y las tipografías se conservan en [`licenses/`](licenses/). Las familias Inter, Outfit, Fraunces, Work Sans, DM Sans y Poppins se distribuyen bajo SIL Open Font License 1.1. [Bootstrap](https://blog.getbootstrap.com/2026/10/08/bootstrap-6-alpha/) · [Tailwind CSS](https://github.com/tailwindlabs/tailwindcss/blob/main/LICENSE) · [Outfit](https://github.com/google/fonts/blob/main/ofl/outfit/OFL.txt)
- Las vistas previas y la portada se capturaron después de sustituir los gráficos. Los avisos de licencia se aplican a sus recursos correspondientes. El origen académico de las maquetaciones se conserva como atribución.
