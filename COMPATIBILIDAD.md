# Compatibilidad y prueba física

**Objetivo** · iPad mini de primera generación, A1432, iOS 9.3.5 y 512 MB de RAM. La verificación automatizada usa motores actuales. El funcionamiento en el equipo físico queda pendiente.

## Diseño para WebKit antiguo

La interfaz usa HTML5, JavaScript ES5, elementos con posición tradicional, bloques en línea y consultas de medios CSS. La navegación interna cambia el contenido de la misma página y conserva un único elemento de audio. No requiere fuentes remotas, bibliotecas externas, CSS Grid ni Service Workers. La carga inicial no pide el video ni necesita reproducir el MP3. Los archivos multimedia usan controles nativos.

- **Memoria.** Los tres fondos JPEG tienen 1600 × 1200 píxeles cada uno. El tamaño comprimido es inferior al tamaño en memoria. Elige fotos pequeñas y cierra pestañas pesadas. Los límites del selector son 4 MiB para JPEG/PNG, 12 MiB para PDF y 64 MiB para MP3. Son límites de la aplicación y no garantizan que el dispositivo pueda decodificar cada archivo.
- **Audio y video.** Toca Reproducir para iniciar. La muestra de ruido filtrado simula olas. El video de prueba contiene un patrón H.264 Constrained Baseline nivel 3.0, 480 × 270, con AAC-LC. El sistema puede interrumpir audio en segundo plano, al bloquearse, al cambiar de página o al iniciar otro medio. Consulta las [consideraciones históricas de Apple sobre audio y video](https://developer.apple.com/library/archive/documentation/AudioVideo/Conceptual/Using_HTML5_Audio_Video/Device-SpecificConsiderations/Device-SpecificConsiderations.html).
- **Archivos.** El directorio enumera muestras del portal. El selector del sistema determina qué archivos privados están disponibles. Si un MP3 local falla, usa Olas o una dirección directa HTTPS a un MP3 de confianza. Si el PDF aparece vacío o incompleto, prueba abrirlo aparte, consultar la guía en imagen o leer la versión HTML. La vista aparte de un archivo local depende de la compatibilidad con direcciones blob.
- **Sitios externos.** Se navega al destino oficial. Los servicios pueden exigir JavaScript reciente, nuevos certificados, formatos no disponibles, DRM o una cuenta. Tras salir del escritorio, iPad Hub no puede detectar los errores de otro dominio. Usa Atrás y prueba Música, Libros, Fotos o Archivos. La alternativa local no reproduce el catálogo del proveedor.
- **Seguridad.** Evita introducir datos sensibles en un navegador antiguo. Las búsquedas se envían a Google y las direcciones se abren en su sitio. El almacenamiento local pertenece al origen web y no debe usarse como almacén de secretos. No se recopilan contraseñas en iPad Hub.

## Desde un navegador convencional

1. Abre [Diagnóstico](https://is-yaellopez.github.io/iPadHub/diagnostico.html). Comprueba JavaScript, pulsa **Probar conexión con el sitio** y espera la confirmación de la respuesta 200. Esto comprueba un recurso conocido del mismo origen. Si el sitio no abre por HTTPS, su JavaScript tampoco podrá diagnosticar ese fallo.
2. Recarga y comprueba la marca anterior. El botón para borrarla solo elimina `ipadHub.diag.v1`. Prueba el enlace al final de la página y verifica el resaltado.
3. Toca los enlaces HTTP y HTTPS a example.com y revisa el dominio y protocolo finales. Vuelve con Atrás. Una redirección automática a HTTPS deja la prueba HTTP sin confirmar. GitHub Pages fuerza HTTPS para este proyecto.
4. Ante cualquier aviso de certificado, detente. Revisa la fecha y la zona horaria. Prueba en otra red de confianza y compara con un navegador actualizado. El navegador comprueba la confianza TLS. El código de la página no inspecciona certificados, no modifica HTTPS y no puede actualizar las autoridades de confianza del iPad.
5. Inicia el MP3, entra en la lectura de prueba y regresa tras tres segundos antes de que termine. Comprueba el avance y escucha si hubo pausas. Prueba el video por separado. Registra el resultado de sonido e imagen.

## Desde tu propia red Wi-Fi

Con el iPad activado, conéctalo a tu red habitual con Internet. Apaga la laptop, abre Safari e introduce la URL pública. Recarga y ejecuta los cinco pasos anteriores. Repite en vertical y horizontal. Abre Música, reproduce Olas y pasa por Inicio, Libros y Fotos. Agrega un enlace, marca un favorito y cambia de fondo. Cierra Safari, vuelve a abrirlo y comprueba los cambios. Repite desde el icono de inicio si lo agregaste.

Si administras una red de invitados con portal cautivo y su panel permite añadir un enlace de bienvenida, usa la URL HTTPS de Diagnóstico como enlace voluntario. Desde un dispositivo activado, entra a esa red y utiliza el enlace solo si se ofrece de forma normal. No hace falta configurar un portal para probar Safari. No cambies DNS, no instales certificados, no captures credenciales y no redirijas tráfico del dispositivo.

La ventana cautiva puede impedir enlaces externos, multimedia, archivos o almacenamiento, o cerrarse cuando reconoce la conexión. Si no ofrece navegación, registra **no disponible** y utiliza Safari después de conectarte. Para interpretar el flujo de conexión consulta la [guía de Apple sobre redes cautivas](https://support.apple.com/es-mx/102554).

## Asistente de configuración

El asistente puede limitarse a las funciones de configuración, conexión y activación. No hay garantía de barra de direcciones, acceso al portal ni persistencia. iPad Hub requiere acceso web normal y no cambia el estado de activación. Si aparece Bloqueo de activación, sigue el [procedimiento oficial de Apple](https://support.apple.com/es-mx/108794) con la cuenta autorizada. Las pruebas del escritorio se realizan después de activar el equipo.

## Registro sugerido

Anota modelo, versión, navegador, tipo de red, orientación, fecha y resultado por prueba. Distingue entre **correcto**, **falló** y **no disponible**. Incluye el mensaje exacto si hay error, sin copiar credenciales ni datos personales.
