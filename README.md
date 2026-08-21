# ¡Oye, tú! — Cafetería (Alicante)

Web estática de una sola página. Sin dependencias ni build: se abre con doble clic o se sube tal cual a cualquier hosting.

## Archivos

```
index.html        Estructura y contenido
styles.css        Diseño completo (blanco / negro / mármol / verde planta)
script.js         Nav, menú móvil, filtros de la carta, galería y "abierto ahora"
local.webp        Foto real de la fachada (aportada)
local2.webp       Foto real del interior con el neón (aportada)
logo.png          Logo original (blanco, fondo transparente)
assets/           Logos recortados, favicons, texturas de mármol y fotografías
```

## Lo que hay que revisar antes de publicar

1. **Precios de la carta** — `index.html`, sección `#carta`. Son **precios de ejemplo**: sustitúyelos por los reales.
2. **Platos** — están basados en lo que mencionan las reseñas (tostada de hummus de menta, gofre salado, pancakes…), pero conviene contrastarlos con la carta real.
3. **Fotos de stock** — las imágenes de `assets/` que no son `local.webp` / `local2.webp` son fotos genéricas de Unsplash (licencia libre). Lo ideal es reemplazarlas por fotos reales del local y de los platos: mismos nombres de archivo y listo.
4. **Aviso legal / Privacidad / Cookies** — los enlaces del pie apuntan a `#`. Hay que crear esas páginas (obligatorio en España si se recogen datos o se usan cookies de terceros; el mapa de Google ya carga contenido externo).
5. **Reseñas** — son citas reales resumidas de Google. Si se quiere, se pueden sustituir por reseñas verificadas con nombre.

## Datos que ya están configurados

- Teléfono `+34 865 68 58 07`, email `cafeteria@oyetu.es`
- Avd. Doctor Gadea, 16 · 03001 Alicante
- Horario: L–V 08:00–20:00 · S 09:00–21:00 · D 10:00–20:00

El horario está en **dos sitios** y hay que cambiarlo en ambos si varía:
- `index.html` → lista `#hoursList` y el pie
- `script.js` → objeto `HOURS` (el que calcula el "Abierto ahora")
- `index.html` → bloque `application/ld+json` (SEO / Google)

## Detalles técnicos

- Fuentes: Fraunces + DM Sans + DM Mono (Google Fonts).
- Texturas de mármol generadas a medida (`assets/marmol.jpg`, `assets/marmol-oscuro.jpg`).
- Datos estructurados `CafeOrCoffeeShop` para que Google muestre horario, teléfono y dirección.
- Accesible: navegación por teclado, `prefers-reduced-motion`, textos alternativos y enlace de salto.
- Responsive a 4 / 3 / 2 columnas y menú a pantalla completa en móvil.

## Probar en local

```bash
python -m http.server 8000
# → http://127.0.0.1:8000
```
