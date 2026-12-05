# Mantenimiento

## Desde GitHub

- Editá [catalog.json](catalog.json) para añadir o cambiar proyectos y su edición destacada. Cada proyecto tiene contenido `es` y `en`, una portada, colores, enlace y un motivo vectorial: `boxes`, `nodes`, `database`, `text` o `flow`.
- Para añadir música propia o autorizada, subí un archivo MP3, WAV, OGG o M4A a `audio/` y añadí un elemento a `playlist`, por ejemplo:

```json
{"id":"nueva-pista","title":"Nueva pista","style":"Jazz instrumental","file":"audio/nueva-pista.mp3"}
```

- Las pistas sin `file` se sintetizan con los parámetros `bpm`, `root` y `mode`. Las tres pistas iniciales son demos instrumentales originales, no canciones de Suno.
- El workflow de regeneración se ejecuta al cambiar el catálogo o generador, o manualmente desde Actions. Si las políticas de la cuenta bloquean su permiso de escritura, ejecutá el generador localmente y subí los cambios.
- Los README de perfil (ES/EN) son ahora superficies editoriales mantenidas directamente. Los recursos de la colección están en `assets/edition-refined/`. El generador sigue manteniendo la landing y sus ilustraciones originales; no sobrescribe los README salvo que se invoque explícitamente con `--legacy-readme`.

## Reproducción interactiva

El README de GitHub no ejecuta JavaScript ni audio automático. La página interactiva incluye una apertura animada, selector de idioma, playlist, avance automático y controles de reproducción. Para publicarla: Settings → Pages → Deploy from a branch → main → / (root). Después de que Pages indique que el despliegue terminó, el sitio estará disponible en la URL que muestre GitHub.

## Ejecución local

Requiere Node.js 20 o superior. No necesita npm. Para regenerar la apertura GIF localmente, instalá Python 3.12 y las dependencias de animación.

```bash
node "build.mjs"
python -m pip install Pillow==11.3.0 CairoSVG==2.8.2
python "animate.py"
```

Abrí `index.html` en tu navegador. Se intenta autoplay, pero si el navegador lo bloquea se usa el botón Reproducir. El enlace de LinkedIn heredado todavía necesita confirmación.

## Banda sonora integrada en GitHub

El campo `soundtrackAttachment` de `catalog.json` acepta la URL de un video adjuntado mediante el editor de GitHub (https://github.com/user-attachments/assets/...). Subí únicamente una composición propia o autorizada. Con esa URL se genera un reproductor nativo mediante una URL aislada en Markdown. Sin URL, la banda sonora se mantiene desplegable y sus enlaces son opcionales. El reproductor nativo requiere interacción del visitante; no se promete autoplay. Los detalles técnicos de cada proyecto se mantienen en `liner`, y los objetivos futuros en `future`. No añadir repositorios privados ni nombres privados a estos campos públicos.

## Interacciones y banda sonora

Las contraportadas son textos largos en `liner.es.full` / `liner.en.full`. La landing usa `assets/landing.css` y `assets/landing.js`, fuentes mantenibles no generadas. Las seis pistas se construyen con `node build.mjs`. El adjunto actual del README sigue siendo el anterior hasta reemplazar `soundtrackAttachment` y `soundtrackAttachmentTracks` (no falsear el número de pistas). La landing reproduce las seis pistas. El README de GitHub no admite JavaScript, por lo que los efectos de cursor y los controles de la landing no se pueden insertar allí.

## Portadas animadas en el README

El generador produce SVG `assets/release-*.svg` bilingües con giro temporal de una sola vez, escalonado por edición. Los enlaces conservan el destino del repositorio y `title` contiene la contraportada completa para el tooltip nativo del navegador. La animación se dispara por tiempo; no se afirma que GitHub entregue eventos hover al SVG. La landing conserva el giro real mediante CSS. Los textos se obtienen de `liner.*.full`; el generador rechaza textos que desborden la superficie.

## Contraportadas carbón / edición vinilo

El README utiliza `assets/sleeve-*.svg` (giro temporal) y la landing utiliza `assets/liner-*.svg` (reverso estático con hover CSS). Ambos derivan del mismo diseño, descripción íntegra y acentos del catálogo. Las portadas originales y enlaces se mantienen. Los nombres nuevos evitan reutilizar el SVG anterior almacenado por la caché de imágenes.
