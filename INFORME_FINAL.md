# iPad Hub 1.0 · Informe final

**Publicado y verificado por HTTPS el 29 de diciembre de 2026 (hora local de la prueba).** La validación en iPad mini A1432 con iOS 9.3.5 sigue pendiente.

- [Escritorio público](https://is-yaellopez.github.io/iPadHub/)
- [Diagnóstico independiente](https://is-yaellopez.github.io/iPadHub/diagnostico.html)
- [Repositorio independiente](https://github.com/IS-YaelLopez/iPadHub)
- [Código QR](QR.png) · [Uso y mantenimiento](README.md) · [Prueba física](COMPATIBILIDAD.md)

## Entrega

El proyecto está en `D:\iPadHub`. Se creó el repositorio público iPadHub con rama main y publicación de GitHub Pages desde la raíz. Fides figura únicamente como enlace al sitio público. No se modificaron archivos ni repositorios de Fides.

La interfaz tiene reloj y fecha del dispositivo, buscador con Google, entrada de direcciones, tres fondos, foto temporal, controles para pantallas y botón de inicio. Se incluyen doce destinos externos y seis aplicaciones en el dock. Las muestras incluyen lecturas originales, paisajes ilustrados, una guía, audio de olas sintetizado y video de prueba. No hay analítica, proxy, infraestructura DNS ni servidor de aplicación.

La revisión funcional publicada corresponde a `268cda3`. Se recuperaron por HTTPS y compararon byte a byte los **33 recursos públicos** del escritorio, medios, diagnóstico y QR. Todos coincidieron con la copia local. El dominio devuelve 200 por HTTPS y redirige HTTP a HTTPS con 301. El MP3 respondió 206 a la petición de un intervalo de bytes. La URL del QR se verificó con un decodificador independiente.

El escritorio funciona con la laptop apagada porque los archivos residen en [GitHub Pages](https://docs.github.com/es/pages/getting-started-with-github-pages/what-is-github-pages) y las solicitudes iniciales de red se dirigen al propio sitio. No se apagó físicamente la computadora. El acceso público requiere Internet y que GitHub Pages siga habilitado.

## Pruebas automatizadas

Se usó Playwright en Windows con Edge 159, Chromium 161 y WebKit 27.2. Las pruebas del portal publicado se hicieron en sesiones nuevas. También se usó una copia temporal por HTTP en la propia máquina para Edge y WebKit.

| Comprobación | Resultado |
| --- | --- |
| Sintaxis y carga | Los dos scripts pasaron el análisis ES5 con Acorn. Sin errores de JavaScript en el recorrido principal en los tres motores. |
| Distribución | Controles accesibles en 1024 × 768, 768 × 1024, 1024 × 672, 768 × 928, 390 × 844 y 1366 × 768. Revisión visual de capturas en ambas orientaciones. |
| Escritorio | Se abrieron las doce fichas por toque simulado. Se verificaron creación, reordenación, borrado, favorito, fondo tras recarga y sesión con almacenamiento bloqueado. |
| Navegación | En Edge y WebKit se comprobó la dirección generada para una URL y una búsqueda con destinos simulados. Se rechazó un esquema de script. Se comprobó el acceso al diagnóstico sin JavaScript. |
| MP3 publicado | Al pasar por Inicio, Libros y Fotos, el contador avanzó de 0,3 a 1,2 s en Edge, de 0,2 a 1,1 s en Chromium y de 0,7 a 1,8 s en WebKit. No se evaluó la calidad sonora con una escucha humana. |
| MP3 local | Reproducción observada en Edge y Chromium. WebKit para Windows rechazó la fuente local blob. El enlace MP3 por HTTPS sí avanzó en WebKit. |
| Lectura y galería | Apertura de textos, aumento de letra, selección de imagen, fondo temporal y cambio de fondo incluido. |
| PDF | Renderización del documento de muestra verificada con Poppler y vista incrustada visible en Edge. En WebKit para Windows quedó en blanco. La vista alternativa JPG cargó en los tres motores. |
| Diagnóstico | Se recuperó la marca de almacenamiento, se siguió el enlace interno, se obtuvo el testigo HTTPS 200 y avanzaron el MP3 y el video en los tres motores. HTTP local 200 en Edge y WebKit. |
| Enlaces externos | Se consultaron las doce direcciones sin iniciar sesión. Once respondieron 200 tras seguir redirecciones. Radio Garden devolvió 403 al cliente automático. Los dos enlaces de prueba a example.com devolvieron 200 por sus respectivos protocolos. |

Un código de respuesta web no demuestra que los servicios modernos permitan iniciar sesión, reproducir medios o utilizar sus funciones en iOS 9. El portal muestra una advertencia y una alternativa local antes de salir por un icono. La barra de direcciones navega directamente.

## Validación pendiente

Probar en el iPad físico la confianza de certificados y TLS, el rendimiento con 512 MB, la rotación, el teclado, los gestos, el almacenamiento tras cerrar Safari, los selectores de archivos, el visor PDF, la salida audible, el video, la continuidad real y el acceso desde la pantalla de inicio. También queda pendiente una red propia con ventana cautiva autorizada. El asistente de configuración no garantiza acceso web y la activación permanece intacta.

Para repetir estas pruebas y registrar las diferencias sigue [COMPATIBILIDAD.md](COMPATIBILIDAD.md).
