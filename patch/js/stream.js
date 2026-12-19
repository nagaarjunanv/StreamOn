/**
 * StreamOn IndStream adapter.
 * The upstream player endpoint is a third-party dependency and is not controlled
 * by this application. This adapter only creates and sizes its iframe safely.
 */
(function () {
  "use strict";

  const config = window.IndStreamPlayerConfigs;
  const providerOrigin = "https://vino332gptk.com";

  if (!config || !config.src || !/^tt\d{5,12}$/.test(String(config.src))) {
    console.error("IndStream: missing or invalid IMDb ID.");
    return;
  }

  const container = typeof config.selector === "string"
    ? document.querySelector(config.selector)
    : document.getElementById(config.id || "IndStreamPlayer");

  if (!container) {
    console.error("IndStream: player container not found.");
    return;
  }

  const iframeId = btoa(String(config.src) + "-" + Date.now());
  const tracking = config.tr !== false && Number(config.tr) > 0
    ? "?tr=" + Math.floor(Number(config.tr))
    : "";
  const iframe = document.createElement("iframe");

  iframe.title = "IndStream video player";
  iframe.src = providerOrigin + "/pb/" + encodeURIComponent(iframeId) + tracking;
  iframe.setAttribute("allowfullscreen", "");
  iframe.setAttribute("webkitallowfullscreen", "");
  iframe.setAttribute("allow", "autoplay; encrypted-media; picture-in-picture; fullscreen");
  iframe.setAttribute("referrerpolicy", "no-referrer-when-downgrade");
  iframe.setAttribute("frameborder", "0");
  iframe.style.cssText = "display:block;width:100%;height:100%;min-height:180px;border:0;background:#000;";
  container.replaceChildren(iframe);

  let initialized = false;
  const timeout = window.setTimeout(function () {
    if (!initialized) {
      console.error("IndStream: provider did not send its initialization message.");
      const status = document.getElementById("status");
      if (status) {
        status.textContent = "Option 1 provider did not respond. Try Option 2 or retry later.";
        status.classList.add("visible");
      }
    }
  }, 20000);

  function onMessage(event) {
    if (event.origin !== providerOrigin || !event.data ||
        typeof event.data !== "object" || typeof event.data.event !== "string") {
      return;
    }

    if (event.data.event === "init") {
      initialized = true;
      window.clearTimeout(timeout);
      const status = document.getElementById("status");
      if (status) status.classList.remove("visible");
    } else if (event.data.event === "error") {
      window.clearTimeout(timeout);
      const status = document.getElementById("status");
      if (status) {
        status.textContent = "Option 1 provider reported a playback error. Try Option 2.";
        status.classList.add("visible");
      }
    }
  }

  window.addEventListener("message", onMessage);
  window.addEventListener("pagehide", function () {
    window.clearTimeout(timeout);
    window.removeEventListener("message", onMessage);
    iframe.src = "about:blank";
  }, { once: true });
})();
