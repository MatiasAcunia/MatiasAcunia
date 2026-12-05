# Mantenimiento

## Desde GitHub

- Editá [catalog.json](catalog.json) para añadir o cambiar proyectos y su edición destacada. Cada proyecto tiene contenido `es` y `en`, una portada, colores, enlace y un motivo vectorial: `boxes`, `nodes`, `database`, `text` o `flow`.
- Para añadir música propia o autorizada, subí un archivo MP3, WAV, OGG o M4A a `audio/` y añadí un elemento a `playlist`, por ejemplo:

```json
{"id":"nueva-pista","title":"Nueva pista","style":"Jazz instrumental","file":"audio/nueva-pista.mp3"}
```

- Las pistas sin `file` se sintetizan con los parámetros `bpm`, `root` y `mode`. Las tres pistas iniciales son demos instrumentales originales, no canciones de Suno.
- El workflow de regeneración se ejecuta al cambiar el catálogo o generador, o manualmente desde Actions. Si las políticas de la cuenta bloquean su permiso de escritura, ejecutá el generador localmente y subí los cambios.
- No edites a mano los README, las ilustraciones ni las páginas generadas.

## Reproducción interactiva

El README de GitHub no ejecuta JavaScript ni audio automático. La página interactiva incluye una apertura animada, selector de idioma, playlist, avance automático y controles de reproducción. Para publicarla: Settings → Pages → Deploy from a branch → main → / (root). Después de que Pages indique que el despliegue terminó, el sitio estará disponible en la URL que muestre GitHub.

## Ejecución local

Requiere Node.js 20 o superior. No necesita npm ni dependencias externas.

```bash
node "build.mjs"
```

Abrí `index.html` en tu navegador. Se intenta autoplay, pero si el navegador lo bloquea se usa el botón Reproducir. El enlace de LinkedIn heredado todavía necesita confirmación.
