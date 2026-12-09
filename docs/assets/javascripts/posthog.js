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
})();
