/* Event hooks only: no external analytics, cookies or personal information collected.
   Connect these events to an approved analytics property after consent configuration. */
(() => {
  const tracked = new Set(["reservation_click", "phone_click", "menu_click", "group_inquiry_click", "map_click"]);
  window.dataLayer = window.dataLayer || [];
  document.addEventListener("click", (event) => {
    const a = event.target.closest("a[href]");
    if (!a) return;
    const href = a.getAttribute("href");
    let name = a.dataset.astraEvent;
    if (!name && /^tel:/i.test(href)) name = "phone_click";
    if (!name && /^https:\/\/app\.catchtable\.co\.kr\/ct\/shop\/astra(?:\/|$)/i.test(href)) name = "reservation_click";
    if (!name && /^astra-menu\.html(?:[?#]|$)/.test(href)) name = "menu_click";
    if (!name && href === "#reservation-contact") name = "group_inquiry_click";
    if (!tracked.has(name)) return;
    window.dataLayer.push({
      event: name,
      page_path: location.pathname,
      ...(name === "map_click" ? { map_provider: a.dataset.mapProvider || "unknown" } : {}),
      placement: a.closest(".astra-mobile-actions") ? "mobile_bar" : a.closest(".astra-footer") ? "footer" : a.closest(".hero-panel,.astra-reservation-hero,.astra-landing-hero") ? "hero" : "content"
    });
  });
})();
