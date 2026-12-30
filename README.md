# iPad Hub 1.0

Escritorio web en español pensado para un iPad mini A1432 con iOS 9.3.5. Se sirve como archivos estáticos desde GitHub Pages. La laptop puede estar apagada. Se necesita una conexión a Internet para cargar el sitio publicado.

[Abrir iPad Hub](https://is-yaellopez.github.io/iPadHub/) · [Diagnóstico independiente](https://is-yaellopez.github.io/iPadHub/diagnostico.html) · [Repositorio](https://github.com/IS-YaelLopez/iPadHub)

<img src="QR.png" alt="Código QR de la dirección pública de iPad Hub" width="190">

## Primer uso

1. En el iPad ya activado, abre Safari y escribe `https://is-yaellopez.github.io/iPadHub/`. También puedes usar un lector QR compatible. Si Safari ofrece **Compartir → Añadir a pantalla de inicio**, puedes crear un acceso. Prueba primero desde Safari.
2. Toca un icono y elige **Abrir** para salir al sitio oficial, o elige la alternativa del dock. Para regresar desde otro sitio usa Atrás. La barra superior abre una dirección directamente o busca el texto en Google. Las direcciones sin protocolo usan HTTPS.
3. Toca **+** para agregar enlaces, moverlos o eliminarlos. Desliza horizontalmente o toca los puntos. A partir del segundo escritorio aparecen tus enlaces. También puedes usar las flechas del teclado.
4. En la ficha de cada sitio, toca **Guardar en Favoritos**. En el dock, **Favoritos** permite ordenar, quitar o agregar otras direcciones.
5. En **Ajustes**, elige Lago azul, Aurora u Ocaso. Desde **Fotos** puedes aplicar una imagen privada como fondo temporal. El botón redondo vuelve a la primera pantalla. **Cerrar** conserva la pantalla actual.
6. En **Música**, reproduce Olas, elige un MP3 o pega un enlace HTTPS directo. El botón de música vuelve al reproductor mientras suena. Prueba **Libros** y cambia el tamaño de letra. Abrir un sitio, un archivo aparte, el diagnóstico o un video puede interrumpir el audio.
7. **Archivos** muestra los recursos incluidos. **PDF** ofrece la guía, una copia como imagen y un selector de documentos cuando el navegador lo permite.

Los enlaces, favoritos y el fondo incluido se guardan en el almacenamiento local del navegador, clave `ipadHub.v1`. Borrar los datos del sitio puede eliminarlos. En modo privado o con almacenamiento bloqueado podrían durar solo durante la sesión. Evita guardar enlaces con tokens o datos privados. Los archivos elegidos se usan en el dispositivo y la aplicación no los sube al repositorio.

## Mantenimiento

El proyecto reside en `D:\iPadHub`, con su propio Git y remoto `https://github.com/IS-YaelLopez/iPadHub.git`. GitHub Pages publica `main` desde la raíz. Se conserva `.nojekyll`. No requiere compilación, servidor Windows, paquetes de ejecución, cuentas de usuario del portal ni claves API.

- Edita `sites` en `hub.js` para actualizar un destino, su icono y la herramienta alternativa. Coloca las imágenes de los iconos en `icons/`. Las marcas identifican a sus respectivos titulares.
- Añade una entrada a `texts` para una lectura. El primer elemento es el título y los siguientes son párrafos que se insertan como texto en el HTML.
- Para ampliar la galería agrega un JPG optimizado en `media/` y una entrada al final de `scenes`. Actualiza la lista de índices que admite la restauración del fondo. Para cambiar las muestras revisa también `index.html`, `hub.js` y `diagnostico.html`. Mantén sincronizadas la guía PDF y su vista JPG.
- Usa ES5, CSS tradicional y rutas relativas. Revisa vertical, horizontal, almacenamiento y audio antes de publicar. Si cambias el dominio o nombre del proyecto, actualiza el QR, la guía, el diagnóstico y los enlaces de la documentación.
- El repositorio es público. Publica únicamente materiales que puedas distribuir. Para archivos personales utiliza los selectores locales.

Para revisar una copia en Windows con Python instalado, abre PowerShell en la carpeta y ejecuta `python -m http.server 8080 --bind 127.0.0.1`. Abre `http://127.0.0.1:8080/` y detén la prueba con Ctrl+C. El servidor local sirve para revisión básica. Comprueba la reproducción y las peticiones parciales en Pages.

Ejemplo para publicar un cambio en los enlaces desde PowerShell

```powershell
Set-Location D:\iPadHub
git remote -v
git status --short
git diff -- hub.js
git add -- hub.js
git diff --cached
git commit -m "Actualizar accesos de iPad Hub"
git push origin main
```

Incluye individualmente los demás archivos que hayas modificado. Espera el despliegue en [Actions](https://github.com/IS-YaelLopez/iPadHub/actions), recarga el sitio y abre Diagnóstico. Para deshacer una actualización publicada, identifica su confirmación con `git log --oneline`, usa `git revert` con el identificador correspondiente y vuelve a publicar.

Consulta [Compatibilidad y prueba física](COMPATIBILIDAD.md) y el [Informe final](INFORME_FINAL.md).
