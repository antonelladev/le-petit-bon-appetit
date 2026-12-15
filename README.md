# Migas & Mora 🍓

Un pequeño recetario digital para cocinar algo rico, sin apuro. Migas & Mora reúne recetas caseras, ideas de temporada y antojos dulces en una experiencia editorial, cálida y adaptable a cualquier pantalla.

[![Sitio estático](https://img.shields.io/badge/sitio-est%C3%A1tico-f4c5d1?style=flat-square)](#)
[![Sin dependencias](https://img.shields.io/badge/dependencias-ninguna-74816f?style=flat-square)](#)
[![Licencia MIT](https://img.shields.io/badge/licencia-MIT-c88d74?style=flat-square)](LICENSE)

## Capturas

La portada sigue una dirección editorial inspirada en la referencia compartida. La captura final se añadirá al abrir el sitio en un navegador, ya que esta sesión no permite capturar páginas locales.

## Funciones

- Recetas destacadas con tiempo, categoría y descripción.
- Búsqueda instantánea y filtros por tipo de plato.
- Panel de detalle con ingredientes e instrucciones.
- Diseño responsive, animaciones sutiles y soporte para movimiento reducido.
- No requiere instalación, build ni dependencias externas.

## Uso

Abre `index.html` en tu navegador. Para servirlo localmente, puedes ejecutar:

```bash
python3 -m http.server 8000
```

Luego visita <http://localhost:8000>.

## Publicar en GitHub Pages

El proyecto ya está conectado a [`antonelladev/le-petit-bon-appetit`](https://github.com/antonelladev/le-petit-bon-appetit). Para activar Pages:

1. Abre **Settings → Pages** en el repositorio.
2. En **Build and deployment**, elige **Deploy from a branch**, selecciona `main` y `/ (root)`, y guarda.
3. Si haces cambios locales después, súbelos con:
   ```bash
   git add .
   git commit -m "feat: describe el cambio"
   git push origin main
   ```

GitHub Pages publicará el sitio en unos minutos en <https://antonelladev.github.io/le-petit-bon-appetit/>.

## Licencia

Distribuido bajo la licencia MIT. Consulta [LICENSE](LICENSE).
