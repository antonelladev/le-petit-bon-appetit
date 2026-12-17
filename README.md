# Bon Appetit

Un recetario digital para cocinar y compartir. Bon Appetit reúne postres clásicos y platos salados caseros, con instrucciones paso a paso preparadas por Linda.

[![Sitio estático](https://img.shields.io/badge/sitio-est%C3%A1tico-f4c5d1?style=flat-square)](#)
[![Sin dependencias](https://img.shields.io/badge/dependencias-ninguna-74816f?style=flat-square)](#)
[![GitHub Pages](https://img.shields.io/badge/publicado-GitHub%20Pages-c88d74?style=flat-square)](https://antonelladev.github.io/le-petit-bon-appetit/)
[![Licencia MIT](https://img.shields.io/badge/licencia-MIT-c88d74?style=flat-square)](LICENSE)

## Captura

Vista previa del sitio: [Bon Appetit en GitHub Pages](https://antonelladev.github.io/le-petit-bon-appetit/).

<img width="1280" height="640" alt="Screenshot1" src="https://github.com/user-attachments/assets/5a392f87-4821-4393-995f-4697fdf6efaa" />


## Funciones

- Doce recetas dulces y nueve saladas, con ingredientes, preparación y tiempo estimado.
- Búsqueda instantánea y filtros para explorar los postres.
- Recetas favoritas guardadas en el navegador.
- Carrusel automático con control visible de pausa, navegación por teclado y respeto por movimiento reducido.
- Descubrimiento al azar, listas de ingredientes marcables, progreso de preparación y opciones para copiar o compartir cada receta.
- Búsqueda para todo el recetario, filtros de categoría combinables y límite de tiempo de preparación.
- Ajuste de ingredientes según porciones, vista de impresión y planificador semanal persistente por día.
- Diseño responsive con crema, rosa pastel y acentos salvia, microinteracciones y soporte para movimiento reducido.
- Identidad Bon Appétit integrada en la navegación, el pie de página y el favicon.
- No requiere instalación, build ni dependencias externas.

## Identidad visual

Los recursos de marca compartidos en `Documentos/BonAppetit` se optimizaron y se incorporaron en `assets/brand/`: el isotipo acompaña el nombre en la navegación y genera el favicon; el imagotipo completo cierra la página en el pie. El logotipo tipográfico y el isologo quedan como alternativas en la carpeta original; no los dupliqué en las zonas compactas de la interfaz.

## Uso local

Abre `index.html` en tu navegador. Para servir el sitio localmente, ejecuta:

```bash
python3 -m http.server 8000
```

Luego visita <http://localhost:8000>.

## Publicar en GitHub Pages

El proyecto está conectado a [`antonelladev/le-petit-bon-appetit`](https://github.com/antonelladev/le-petit-bon-appetit) y publicado en <https://antonelladev.github.io/le-petit-bon-appetit/>. GitHub Pages sirve el contenido de la rama `main` desde la raíz del repositorio.

Para publicar cambios:

```bash
git add .
git commit -m "feat: describe el cambio"
git push origin main
```

## Créditos de imágenes

- La imagen de portada y la del postre chajá fueron proporcionadas para el proyecto por su autora.
- Torta tres leches y mousse de chocolate: fotografías de Unsplash ([tres leches](https://unsplash.com/photos/a-slice-of-cake-topped-with-almonds-on-a-plate-maqrnb2wOYE), [mousse](https://unsplash.com/photos/slice-of-chocolate-mousse-on-saucer-VjsypADmzl8)).
- Alfajores de maicena: Sara McCleary, [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Alfajores-de-maicena-biscuits-recipe.jpg), CC BY-SA 4.0.
- Pascualina: Diosverde, [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Pascualina_(Uruguay).jpg), CC BY-SA 4.0.
- Torta de fiambre: [James Harris en Unsplash](https://unsplash.com/photos/sliced-pie-on-white-ceramic-plate-vrNs8Y8exAQ).
- Empanadas de carne: Gmartin87, [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Empanadas_argentinas.jpg), CC BY-SA 4.0. Pastel de papas: Marco Antonio Correa Flores, [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Pastel_de_Papas.jpg), CC BY-SA 4.0.
- Lasaña y tarta salada: fotografías de [Anbinh Pho](https://unsplash.com/photos/lasagna-with-tomato-sauce-and-cheese-on-a-plate-5r4vIPqb6GA) y [David B Townsend](https://unsplash.com/photos/cooked-food-on-black-cooking-pan-lJLXlh7KT38), respectivamente.
- Las demás fotografías gastronómicas de Unsplash se usan bajo la [licencia de Unsplash](https://unsplash.com/license).

## Licencia

Distribuido bajo la licencia MIT. Consulta [LICENSE](LICENSE).
