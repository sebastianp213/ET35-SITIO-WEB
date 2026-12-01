/* Datos compartidos en Supabase PostgreSQL. Sin servidor Node.js propio. */
(function () {
  'use strict';
  const cfg = window.ET35_SUPABASE || {};
  const cache = { novedades: [], documentos: [], mesas: [] };
  let usuarioActual = null;
  let errorConexion = null;
  const configurado = /^https:\/\/[a-z0-9-]+\.supabase\.co\/?$/i.test(cfg.url || '') &&
    cfg.publishableKey && !cfg.publishableKey.startsWith('PEGAR_');
  const client = configurado && window.supabase?.createClient
    ? window.supabase.createClient(cfg.url, cfg.publishableKey, {
        auth: { autoRefreshToken: true, persistSession: true, detectSessionInUrl: true }
      }) : null;
  // Las políticas de seguridad de PostgreSQL deciden quién puede escribir.
  // La interfaz consulta además el permiso real para mostrar el panel.
  async function cargarPerfil() {
    const { data: { user }, error } = await client.auth.getUser();
    if (error && !/session missing/i.test(error.message || '')) throw error;
    if (!user) { usuarioActual = null; return; }
    const { data, error: roleError } = await client.rpc('et35_es_admin');
    if (roleError) throw roleError;
    usuarioActual = data === true ? { usuario: user.email, nombre: 'Administración', rol: 'administrador' } : null;
  }
  async function cargarListas() {
    const tablas = ['novedades','documentos','mesas'];
    const resultados = await Promise.all(tablas.map(t => client.from('et35_'+t).select('*').limit(1000)));
    resultados.forEach((r,i) => { if (r.error) throw r.error; cache[tablas[i]] = r.data || []; });
  }
  const ready = (async () => {
    try {
      if (!client) throw new Error('Falta conectar Supabase. Revisá assets/js/supabase-config.js y README.md.');
      await Promise.all([cargarPerfil(), cargarListas()]);
    } catch (e) { errorConexion=e; console.error('ET35:',e); }
  })();
  const Auth = {
    ROLES: {administrador:'Administrador'}, ready,
    actual(){ return usuarioActual; },
    esAdmin(){ return usuarioActual?.rol === 'administrador'; },
    async ingresar(email, clave){
      if (!client) throw new Error('Falta configurar la conexión a Supabase.');
      const { error } = await client.auth.signInWithPassword({email:email.trim(), password:clave});
      if (error) throw new Error('Correo o contraseña incorrectos.');
      try {
        await cargarPerfil();
        if (!usuarioActual) { await client.auth.signOut(); throw new Error('Esta cuenta no tiene permiso de administrador.'); }
        return usuarioActual;
      } catch(e) { usuarioActual=null; throw e; }
    },
    async salir(){ if(client) await client.auth.signOut(); usuarioActual=null; },
    errorConexion(){return errorConexion;}
  };
  function lista(tipo) {
    const tabla='et35_'+tipo;
    async function mutar(consulta) {
      if (!client) throw new Error('Falta configurar Supabase.');
      const {error}=await consulta;
      if (error) throw new Error(error.code === '42501' ? 'No tenés permiso para modificar estos datos.' : error.message);
      const {data,error:lecturaError}=await client.from(tabla).select('*').limit(1000);
      if(lecturaError) throw lecturaError;
      cache[tipo]=data||[];
    }
    return {
      todas(){ return cache[tipo].slice().sort(tipo==='novedades' ? (a,b)=>b.fecha.localeCompare(a.fecha) : tipo==='mesas' ? (a,b)=>(a.fecha+a.hora).localeCompare(b.fecha+b.hora) : ()=>0); },
      crear(datos){return mutar(client.from(tabla).insert(datos));},
      editar(id,datos){return mutar(client.from(tabla).update(datos).eq('id',id));},
      eliminar(id){return mutar(client.from(tabla).delete().eq('id',id));}
    };
  }
  window.ET35_AUTH=Auth;
  window.ET35_NOV=lista('novedades');
  window.ET35_DOCS=lista('documentos');
  window.ET35_MESAS_LISTA=lista('mesas');
})();
