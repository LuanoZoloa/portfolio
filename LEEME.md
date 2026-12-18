# Portfolio de propuestas · Luano Zoloa y Catalina Paoletti

Web estática (HTML, CSS y JS sin dependencias) para mostrar todas las demos juntas. Lista para GitHub + Vercel: subir esta carpeta tal cual, con index.html en la raíz.

## Qué hay
- `demos/`: copia de cada demo (Via Mare, Termas v2, Monte Pasubio, Las Barrancas, Club del Valle y Ñikén versión 18/12).
- `assets/logos/`: logos de las pestañas y la cinta del hero.
- `feeds/<negocio>/`: acá van las imágenes de los feeds de Catalina.

## Links directos
Cada negocio abre con su propio link: `/#via-mare`, `/#termas`, `/#monte-pasubio`, `/#las-barrancas`, `/#club-del-valle`, `/#niken`.

## Sumar un feed
1. Copiar las imágenes a `feeds/<negocio>/` (por ejemplo 01.jpg, 02.jpg...). Formato 4:5 (1080 × 1350) queda perfecto.
2. En `assets/main.js`, en ese negocio, poner los nombres en `feed: ['01.jpg', '02.jpg', ...]`.
- `feed: null` oculta el Instagram de ese negocio. `feed: []` muestra casillas vacías: solo para revisar, no mandar así.

## Antes de mandar
- Via Mare, Termas y Monte Pasubio todavía muestran "Feed en preparación".
- Si cambiás una demo original, volver a copiarla a `demos/`.
