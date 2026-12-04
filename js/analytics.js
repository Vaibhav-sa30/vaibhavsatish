/*
 * Privacy-conscious portfolio analytics.
 * Replace the placeholder with the PostHog project token from Project Settings.
 * This public project token is safe to expose in browser code. Never put a personal API key here.
 */
(() => {
  const POSTHOG_PROJECT_TOKEN = "phc_pyy8ktrDp2Qpa8LbGZWgYCumvsYr6JoW8JWRMbauTqbZ";
  if (!POSTHOG_PROJECT_TOKEN || POSTHOG_PROJECT_TOKEN === "phc_pyy8ktrDp2Qpa8LbGZWgYCumvsYr6JoW8JWRMbauTqbZ") {
    console.info("[analytics] Add your PostHog project token to js/analytics.js to enable analytics.");
    return;
  }

  !function(t,e){var o,n,p,r;e.__SV||(window.posthog && window.posthog.__loaded)||(window.posthog=e,e._i=[],e.init=function(i,s,a){function g(t,e){var o=e.split(".");2==o.length&&(t=t[o[0]],e=o[1]),t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}}p||(p=t.createElement("script")),p.type="text/javascript",p.crossOrigin="anonymous",p.async=!0,p.src=s.api_host.replace(".i.posthog.com","-assets.i.posthog.com")+"/static/array.js",p.onerror=function(){p=null},(r=t.getElementsByTagName("script")[0]).parentNode.insertBefore(p,r);var u=e;for(void 0!==a?u=e[a]=[]:a="posthog",u.people=u.people||[],o="capture identify alias people.set people.set_once reset get_distinct_id get_session_id opt_in_capturing opt_out_capturing has_opted_in_capturing has_opted_out_capturing clear_opt_in_out_capturing".split(" "),n=0;n<o.length;n++)g(u,o[n]);e._i.push([i,s,a])},e.__SV=1)}(document,window.posthog||[]);

  window.posthog.init(POSTHOG_PROJECT_TOKEN, {
    api_host: "https://eu.i.posthog.com",
    autocapture: false,
    capture_pageview: true,
    capture_pageleave: true,
    persistence: "localStorage",
    person_profiles: "identified_only",
    disable_session_recording: true,
    respect_dnt: true,
    defaults: "2026-08-30"
  });

  // Record outbound destinations without query strings, fragments, or visitor data.
  document.addEventListener("click", event => {
    const anchor = event.target.closest("a[href]");
    if (!anchor || !window.posthog) return;
    let destination;
    try {
      destination = new URL(anchor.href, window.location.href);
    } catch (_) {
      return;
    }
    if (!["http:", "https:", "mailto:", "tel:"].includes(destination.protocol)) return;
    if (destination.protocol.startsWith("http") && destination.hostname === window.location.hostname) return;

    const safeUrl = destination.protocol.startsWith("http")
      ? destination.origin + destination.pathname
      : destination.protocol;
    const text = (anchor.innerText || anchor.getAttribute("aria-label") || "").trim().slice(0, 100);
    const properties = {
      link_text: text || "(unlabelled link)",
      link_url: safeUrl,
      link_domain: destination.hostname || destination.protocol.replace(":", ""),
      page_path: window.location.pathname
    };
    window.posthog.capture("outbound_link_clicked", properties);

    const haystack = (text + " " + safeUrl).toLowerCase();
    if (/\bcv\b|resume/.test(haystack)) window.posthog.capture("cv_clicked", properties);
    if (haystack.includes("linkedin.com")) window.posthog.capture("linkedin_clicked", properties);
    if (haystack.includes("substack.com")) window.posthog.capture("substack_clicked", properties);
    if (haystack.includes("github.com")) window.posthog.capture("github_clicked", properties);
  }, { capture: true });
})();
