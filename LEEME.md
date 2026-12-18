# Portfolio de propuestas · Luano Zoloa y Catalina Paoletti

Web estática (HTML, CSS y JS sin dependencias) para mostrar todas las demos juntas. Lista para GitHub + Vercel: subir esta carpeta tal cual, con index.html en la raíz.

## Qué hay
- `demos/`: copia de cada demo (Via Mare, Termas v2, Monte Pasubio, Las Barrancas, Club del Valle y Ñikén versión 18/12).
- `assets/logos/`: logos de las pestañas y la cinta del hero.
- `feeds/<negocio>.jpg`: el feed de cada negocio en una sola imagen (9 publicaciones en grilla de 3 x 3).

## Links directos
Cada negocio abre con su propio link: `/#via-mare`, `/#termas`, `/#monte-pasubio`, `/#las-barrancas`, `/#club-del-valle`, `/#niken`.

## Cambiar un feed
Armar una imagen de 2160 × 2160 con las 9 publicaciones en grilla de 3 × 3 (cada una de 720 × 720, la primera arriba a la izquierda) y guardarla como `feeds/<negocio>.jpg`. En `assets/main.js`, `feed: 9` lo muestra y `feed: null` lo oculta.

## Antes de mandar
- Feeds cargados el 18/12 (recortados de los tableros de Catalina, 9 publicaciones cuadradas por negocio). Termas y Club del Valle todavía tienen textos "Lorem ipsum" en algunas publicaciones.
- Si cambiás una demo original, volver a copiarla a `demos/`.
