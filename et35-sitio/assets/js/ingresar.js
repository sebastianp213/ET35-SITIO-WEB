/* Inicio de sesión exclusivo para administradores de Supabase Auth. */
(async function () {
  await window.ET35_AUTH.ready;
  const AUTH=window.ET35_AUTH;
  const form=document.getElementById('form-login');
  const error=document.getElementById('login-error');
  const ok=document.getElementById('login-ok');
  if(AUTH.errorConexion()) { error.textContent=AUTH.errorConexion().message; error.hidden=false; }
  function mostrarSesion(u) {
    form.hidden=true; ok.hidden=false;
    document.getElementById('login-ok-texto').textContent=`Estás como ${u.nombre}, con rol Administrador. Desde Novedades podés publicar, editar y borrar avisos.`;
    document.getElementById('login-ok-ir').textContent='Ir al panel de novedades';
  }
  if(AUTH.actual()) mostrarSesion(AUTH.actual());
  form.addEventListener('submit', async e => {
    e.preventDefault();
    const boton=form.querySelector('[type=submit]'); boton.disabled=true;
    try {
      await AUTH.ingresar(form.usuario.value,form.clave.value);
      location.href='novedades.html';
    } catch(e) {error.textContent=e.message;error.hidden=false;form.clave.value='';form.clave.focus();}
    finally {boton.disabled=false;}
  });
  document.querySelector('[data-salir-pagina]').addEventListener('click', async () => {await AUTH.salir();location.reload();});
})();
