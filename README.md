# ByteFix Streme — sitio web

Sitio estático multipágina (HTML + CSS + JS). Sin build ni servidor. Three.js, GSAP (+ScrollTrigger, Flip) y Lenis se cargan por CDN con versión fija.

## Publicar en GitHub Pages
1. Sube **todo el contenido de esta carpeta** a la raíz de tu repositorio (rama `main`).
2. En GitHub: **Settings → Pages → Build and deployment → Source: Deploy from a branch → Branch: `main` / `/ (root)` → Save**.
3. En 1–2 minutos estará en `https://USUARIO.github.io/REPOSITORIO/`.
4. Reemplaza `USUARIO` y `REPOSITORIO` en `sitemap.xml` y `robots.txt` por los tuyos.

Todas las rutas son relativas (`./hardware.html`), por eso funcionan con o sin nombre de repositorio en la URL. Para probar en local usa un servidor, por ejemplo `python3 -m http.server` y abre `http://localhost:8000`.

## Estructura
- `index.html`, `servicios.html`, `licencias.html`, `hardware.html`, `recuperacion.html`, `proceso.html`, `contacto.html`
- `assets/css/` → `base.css` (diseño base), `components.css` (componentes), `themes.css` (acento por página)
- `assets/js/`
  - `main.js`: navbar/footer, transiciones de página, cursor, scroll, pantalla de carga, modo turbo (código Konami)
  - `scene.js`: escenas 3D (laptop, torre, escudo, SSD, chip, globo, hub)
  - `widgets.js`: filtros, FAQ, diagnóstico, monitor, comparador, calculadora, línea de tiempo, formulario
  - `terminal.js`, `configurator.js`

## Cómo editar
- **Precios y textos**: busca el texto en el `.html` de la página (por ejemplo `Desde $17`) y cámbialo. Los precios del terminal están en `assets/js/terminal.js` y los del diagnóstico en `assets/js/widgets.js`. Los del configurador no llevan precio: cotiza por WhatsApp.
- **Cifras reales**: en `index.html`, cada `<b data-count="">[DATO]</b>` se anima cuando pones un número, por ejemplo `data-count="150"` (y cambia `[DATO]` por `0`).
- **Marcadores a completar**: `[DATO]`, `[TESTIMONIO REAL]`, `[DIRECCIÓN]`, `[HORARIO]`. Búscalos con la búsqueda global.
- **Colores por página**: `PAGES` en `assets/js/main.js` y `assets/css/themes.css`.
- **WhatsApp**: el número está en `BF.WA` (`main.js`) y en los enlaces de cada página.
- **Favicon**: `favicon.ico` es uno genérico; reemplázalo por el tuyo.

## Notas
- Los datos del monitor y los medidores del comparador son ilustrativos y están rotulados así.
- Con `prefers-reduced-motion` se desactivan las animaciones pesadas.
