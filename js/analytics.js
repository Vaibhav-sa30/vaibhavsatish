/*
 * Privacy-conscious portfolio analytics.
 * Replace the placeholder with the PostHog project token from Project Settings.
 * This is a public project token, not a secret. Never put a personal API key here.
 */
(() => {
  const POSTHOG_PROJECT_TOKEN = "YOUR_POSTHOG_PROJECT_TOKEN";
  if (!POSTHOG_PROJECT_TOKEN || POSTHOG_PROJECT_TOKEN === "YOUR_POSTHOG_PROJECT_TOKEN") {
    console.info("[analytics] Add your PostHog project token to js/analytics.js to enable analytics.");
    return;
  }

  (function (d, w) {
    if (w.posthog) return;
    const ph = w.posthog = w.posthog || [];
    ph._i = [];
    ph.init = function (token, config, name) {
      function proxy(target, method) {
        const parts = method.split(".");
        if (parts.length === 2) target = target[parts[0]];
        target[parts[parts.length - 1]] = function () {
          target.push([method].concat(Array.prototype.slice.call(arguments)));
        };
      }
      const script = d.createElement("script");
      script.type = "text/javascript";
      script.async = true;
      script.crossOrigin = "anonymous";
      script.src = config.api_host.replace(/\/$/, "") + "/static/array.js";
      const first = d.getElementsByTagName("script")[0];
      first.parentNode.insertBefore(script, first);
      const methods = "capture identify alias people.set people.set_once people.unset reset opt_in_capturing opt_out_capturing has_opted_in_capturing has_opted_out_capturing clear_opt_in_out_capturing get_distinct_id getGroups get_session_id startSessionRecording stopSessionRecording".split(" ");
      ph._i.push([token, config, name]);
      ph.people = ph.people || [];
      methods.forEach(method => proxy(ph, method));
      ph.init = function (t, c, n) { ph._i.push([t, c, n]); };
    };
  })(document, window);

  window.posthog.init(POSTHOG_PROJECT_TOKEN, {
    api_host: "https://eu.i.posthog.com",
    autocapture: false,
    capture_pageview: true,
    capture_pageleave: true,
    persistence: "localStorage",
    person_profiles: "identified_only",
    disable_session_recording: true,
    respect_dnt: true
  });

  // Track outbound destinations without query strings, fragments, or visitor data.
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
