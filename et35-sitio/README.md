# ET35 — Sitio web institucional

Portal de la Escuela Técnica N.º 35 D.E. 18 “Ing. Eduardo Latzina”.

- Sitio: https://et35-latzina.netlify.app/
- Código: https://github.com/sebastianp213/ET35-SITIO-WEB
- Estado: versión publicada con Netlify y datos persistentes en Supabase.

## Funciones

Páginas institucionales; módulos independientes de Novedades, Documentos y Mesas de examen; consulta pública sin inicio de sesión; CRUD de contenidos reservado al administrador autorizado. Los documentos se incorporan mediante enlaces, no con carga directa a Storage.

## Tecnologías

HTML, CSS, JavaScript, Supabase JS v2, Supabase PostgreSQL y Auth, RLS, Netlify. No requiere Node.js propio.

## Estructura

El sitio reside en la carpeta `et35-sitio/`. Allí están `index.html`, `novedades.html`, `documentos.html`, `mesas.html`, `ingresar.html`, `assets/css`, `assets/js`, `assets/data` y `assets/img`.

## Configuración existente

`assets/js/supabase-config.js` contiene la URL del proyecto y la clave **publishable**. Son datos públicos del cliente: su uso seguro depende de que RLS esté correctamente configurado. **No agregar secretos, service_role, passwords ni tokens privados al repositorio.** El correo administrador autorizado se configura en la función SQL `et35_es_admin()`, no en el HTML.

## Publicación

La versión publicada usa Netlify. Para cambios de diseño/código, subir una nueva versión de los archivos estáticos o configurar despliegue continuo expresamente. La conexión con GitHub no debe presumirse automática. Las publicaciones del administrador se escriben en Supabase y **no requieren redesplegar el sitio**.

## Documentación

Consultar el paquete `ET35_Documentacion_2026.zip`: manual de usuario, documento técnico, documentación general y el SQL de implementación de referencia. **No ejecutar el SQL de referencia sobre producción sin comparar el esquema vigente y revisar riesgos.**

## Recomendaciones

Establecer backups externos, controlar accesos, revisar permisos RLS y enlaces de documentos, y probar en un ambiente de ensayo antes de introducir cambios de base de datos.

**Integrantes:** Sebastián Tobías Lafflitto; Benicio Pacheco; Ali Cigno Juan.
**Actualizado:** diciembre 2026.
