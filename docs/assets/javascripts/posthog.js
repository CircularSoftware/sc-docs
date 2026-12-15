/* PostHog para el centro de ayuda.

   Proyecto "Sitio web" (id 661732), el mismo del sitio público y NO el del producto:
   la configuración de un sitio estático público no tiene nada que ver con la del
   backoffice. La project key es pública por diseño: va en el HTML y solo permite
   escribir eventos, no leer datos.

   Cada evento sale con `sitio: "ayuda"` para poder separar (o sumar) el centro de
   ayuda del resto del sitio en cualquier insight.

   Privacidad: no capturamos valores de inputs (maskAllInputs) y respetamos
   Do-Not-Track. Campos sensibles: clase `ph-no-capture` en el markup.

   Los $pageview los manda document$ (el stream de Material) y no posthog: con
   `navigation.instant` el navegador no recarga la página al cambiar de artículo,
   así que el pageview automático solo contaría la primera. */
(function () {
  // En localhost las pruebas no ensucian los datos.
  if (/^(localhost|127\.0\.0\.1)$/.test(location.hostname)) return;

  !function(t,e){var o,n,p,r;e.__SV||(window.posthog=e,e._i=[],e.init=function(i,s,a){function g(t,e){var o=e.split(".");2==o.length&&(t=t[o[0]],e=o[1]),t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}}(p=t.createElement("script")).type="text/javascript",p.async=!0,p.src=s.api_host+"/static/array.js",(r=t.getElementsByTagName("script")[0]).parentNode.insertBefore(p,r);var u=e;for(void 0!==a?u=e[a]=[]:a="posthog",u.people=u.people||[],u.toString=function(t){var e="posthog";return"posthog"!==a&&(e+="."+a),t||(e+=" (stub)"),e},u.people.toString=function(){return u.toString(1)+".people (stub)"},o="init capture register register_once register_for_session unregister unregister_for_session getFeatureFlag getFeatureFlagPayload isFeatureEnabled reloadFeatureFlags updateEarlyAccessFeatureEnrollment getEarlyAccessFeatures on onFeatureFlags onSessionId getSurveys getActiveMatchingSurveys renderSurvey canRenderSurvey getNextSurveyStep identify setPersonProperties group resetGroups setPersonPropertiesForFlags resetPersonPropertiesForFlags setGroupPropertiesForFlags resetGroupPropertiesForFlags reset get_distinct_id getGroups get_session_id get_session_replay_url alias set_config startSessionRecording stopSessionRecording sessionRecordingStarted captureException loadToolbar get_property getSessionProperty createPersonProfile opt_in_capturing opt_out_capturing has_opted_in_capturing has_opted_out_capturing clear_opt_in_out_capturing debug".split(" "),n=0;n<o.length;n++)g(u,o[n]);e._i.push([i,s,a])},e.__SV=1)}(document,window.posthog||[]);

  // Tráfico interno (equipo): abrir el sitio una vez con ?interno=1 en cada navegador
  // marca todos sus eventos con interno=true, y el filtro de "test accounts" del
  // proyecto los saca. ?interno=0 lo desmarca. Mismo mecanismo que el sitio público.
  var interno = false;
  try {
    var flag = new URLSearchParams(location.search).get("interno");
    if (flag === "1") localStorage.setItem("sc:interno", "1");
    if (flag === "0") localStorage.removeItem("sc:interno");
    interno = localStorage.getItem("sc:interno") === "1";
  } catch (e) { /* sin storage no se puede marcar */ }

  posthog.init("phc_tLuo7rCXLLXUHC2u2kTvtzXbVJRgK2w6bTp7gkMpQxSv", {
    api_host: "https://us.i.posthog.com",
    session_recording: { maskAllInputs: true },
    autocapture: true,
    // Lo manda document$ más abajo, no el init (ver el comentario de arriba).
    capture_pageview: false,
    capture_pageleave: true,
    respect_dnt: true,
    persistence: "localStorage+cookie",
    // Solo crea perfil de persona cuando identificamos a alguien; el tráfico
    // anónimo igual cuenta en los eventos y embudos.
    person_profiles: "identified_only",
    before_send: function (ev) {
      if (!ev) return ev;
      ev.properties.sitio = "ayuda";
      if (interno) ev.properties.interno = true;
      return ev;
    },
  });

  // Un $pageview por artículo visto. La URL va explícita porque el primero puede
  // quedar en la cola del stub y salir recién cuando array.js terminó de cargar.
  document$.subscribe(function () {
    posthog.capture("$pageview", {
      $current_url: location.href,
      $pathname: location.pathname,
      titulo: document.title,
    });
  });

  /* Qué busca la gente en el buscador, y si encuentra algo.

     Es lo que dice qué artículo falta escribir: un término que se busca seguido
     y vuelve vacío es un agujero de la documentación, y eso no se ve en las
     lecturas (si no existe el artículo, nadie lo abre).

     El evento sale 1,2 s después de la última tecla, no por tecla, así no se
     cuentan términos a medio escribir ("alq", "alqu", "alquil"). El buscador del
     hero escribe en este mismo input, así que escucharlo cubre los dos.

     Los resultados los llena un worker que además baja el índice la primera vez
     que alguien busca. Si todavía no cargó, contar daría 0 y la tabla de "lo que
     nadie encuentra" se llenaría de búsquedas que sí tenían resultado, que es
     justo lo que no queremos medir mal. Por eso un 0 no se da por bueno de una:
     se reintenta hasta 4 s antes de mandarlo. */
  function contarResultados() {
    var items = document.querySelectorAll(".md-search-result__item");
    var n = 0;
    items.forEach(function (item) {
      var a = item.querySelector(".md-search-result__link");
      if (!a) return;
      // La portada indexa las tarjetas de categoría y aparece en casi toda
      // búsqueda sin aportar nada; el hero ya la esconde, acá tampoco cuenta.
      var ruta = new URL(a.getAttribute("href"), location.href).pathname;
      if (ruta !== "/" && !ruta.endsWith("/index.html")) n++;
    });
    return n;
  }

  document$.subscribe(function () {
    var input = document.querySelector(".md-search__input");
    // El input del header sobrevive a la navegación instantánea: se enlaza una
    // sola vez por sesión, no una vez por artículo visto.
    if (!input || input.dataset.phBusqueda) return;
    input.dataset.phBusqueda = "1";

    var timer = null;
    var ultimo = "";
    // Sube con cada tecla: una espera que arrancó para un término viejo se
    // descarta sola cuando la persona siguió escribiendo.
    var gen = 0;

    var mandarCuandoHayaResultados = function (mio, termino, intentos) {
      if (mio !== gen) return;
      var n = contarResultados();
      if (n === 0 && intentos < 12) {
        setTimeout(function () {
          mandarCuandoHayaResultados(mio, termino, intentos + 1);
        }, 300);
        return;
      }
      ultimo = termino;
      posthog.capture("busqueda_ayuda", {
        termino: termino,
        resultados: n,
        sin_resultados: n === 0,
        ruta: location.pathname,
      });
    };

    // Dos eventos a propósito: Material escucha keyup, y el buscador del hero
    // reenvía lo tecleado al input real con un keyup sintético (sin "input").
    // Escuchar los dos cubre el header y la portada; el debounce y `ultimo`
    // evitan que se duplique el evento.
    var alTeclear = function () {
      clearTimeout(timer);
      gen++;
      var termino = input.value.trim().toLowerCase().slice(0, 80);
      if (termino.length < 3 || termino === ultimo) return;

      var mio = gen;
      timer = setTimeout(function () {
        mandarCuandoHayaResultados(mio, termino, 0);
      }, 1200);
    };

    input.addEventListener("input", alTeclear);
    input.addEventListener("keyup", alTeclear);
  });
})();
