# E.T. N°35 — sitio con base de datos (sin Node.js)

El proyecto es HTML, CSS y JavaScript puro. Guarda novedades, documentos y mesas de examen en **Supabase (PostgreSQL)**. Cualquier persona puede leer; **solo el administrador autorizado** puede crear, editar y borrar. Los datos permanecen en la base y son compartidos por todos los navegadores.

## Configuración necesaria (una sola vez)

No puedo crear un proyecto en tu cuenta sin acceso a ella. Una persona autorizada por la escuela debe hacer lo siguiente:

1. Creá un proyecto en https://supabase.com/dashboard (registrate si hace falta). Guardá la contraseña de tu cuenta de Supabase.
2. En **Authentication > Users > Add user**, creá el **correo y la contraseña del administrador** de la web. Marcá el correo como confirmado si el panel ofrece esa opción. No utilices datos de prueba. En **Authentication > Providers > Email** desactivá los registros públicos (Sign ups) para que solo se creen usuarios desde el panel.
3. En **SQL Editor**, abrí `CONFIGURAR_SUPABASE.sql`. Cambiá `CAMBIAR_POR_EMAIL_ADMIN@EJEMPLO.COM` por el **correo exacto** del administrador creado en el paso anterior. Ejecutá el SQL completo. Crea las tres tablas, los permisos de lectura y escritura y los contenidos iniciales.
4. En **Project Settings > API** (o **Connect > API keys** según el panel), copiá la **Project URL** y la clave **publishable** (`sb_publishable_...`) o la vieja clave **anon**. Pegalas en `assets/js/supabase-config.js` sustituyendo los dos valores `PEGAR_...`.
5. Abrí `index.html` en el navegador o publicá los archivos en cualquier **hosting estático con HTTPS** (sin Node.js y sin GitHub). Ingresá a `ingresar.html` con el **correo y contraseña** creados en el paso 2.

**No pegues la clave `service_role`, `sb_secret_...`, contraseñas ni tokens privados en el sitio web.** La clave publishable/anon sí está destinada a publicarse: RLS controla qué puede hacer cada visitante.

## Funcionamiento

- Novedades, Documentos y Mesas se consultan desde PostgreSQL cada vez que se carga la página.
- Las operaciones de administración se guardan en PostgreSQL y se reflejan a todos los visitantes cuando recargan.
- La sesión se mantiene entre páginas mediante Supabase Auth.
- La fecha de las mesas se almacena en formato DATE; la hora se almacena como TIME.
- Los documentos admiten enlaces HTTPS o rutas a archivos ya alojados. **El formulario no sube PDFs ni imágenes** a Supabase Storage: requiere una ampliación si desean subir archivos desde la página.
- Los ejemplos de novedades y documentos se insertan una única vez (SQL `ON CONFLICT DO NOTHING`).
- El antiguo `server.js` y `package.json` fueron eliminados: **no hay que ejecutar Node.js**.

## Publicación y cuidados

Supabase es la base de datos y autenticación, **no aloja las páginas HTML**. Para que el sitio sea público, necesitás un hosting estático; puede ser el hosting que ya tenga la escuela, sin GitHub. En producción, usá HTTPS. El plan gratuito de Supabase puede pausarse por inactividad; para un sitio institucional importante conviene verificar continuidad del servicio y hacer respaldos periódicos.

El SQL identifica al administrador por su **correo confirmado en Supabase Auth**. Si cambiás ese correo, deberás actualizar la función `et35_es_admin` en la base. Si necesitás más de un administrador, conviene implementar una lista de identificadores autorizados (UID).

## Prueba básica

1. Abrí `novedades.html` sin iniciar sesión: aparecen las publicaciones iniciales, pero no los formularios.
2. Ingresá como admin y creá una novedad. Actualizá la página y abrila desde otro navegador: debe aparecer.
3. Comprobá edición y borrado; cerrá sesión y confirmá que los botones de edición desaparecen.
4. Si aparece un error de conexión, revisá URL, clave publishable, que ejecutaste SQL y que el proyecto no esté pausado.
