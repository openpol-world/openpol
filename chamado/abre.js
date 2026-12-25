// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// The opening comes first: anyone arriving from outside at OpenPOL's address always lands on the screen with the Enter button, in any language.
(() => {
  const { filme, raiz } = document.currentScript.dataset, casa = document.documentElement, nav = navigator, aqui = () => location.pathname + location.search;
  const fica = () => { try { history.replaceState({ ...history.state, casa: true }, '', location.hash === '#inicio' ? aqui() : location.href); } catch { } };
  const chega = () => {
    try {
      if ('indo' in casa.dataset || window !== top) return;
      const veio = document.referrer && new URL(document.referrer), semLingua = new URL(raiz, location.href).pathname;
      const dentro = veio && veio.origin === location.origin && (veio.pathname !== semLingua || location.pathname === semLingua);
      if (location.hash || history.state?.casa || dentro || nav.webdriver || /bot|crawl|spider|slurp|preview|lighthouse|headless/i.test(nav.userAgent)) return fica();
      try { if (casa.dataset.conta && !sessionStorage.getItem('openpol-de')) sessionStorage.setItem('openpol-de', document.referrer); } catch { }
      location.replace(`${filme}#primeira`);
    } catch { }
  };
  if (document.prerendering) document.addEventListener('prerenderingchange', chega, { once: true }); else chega();
  addEventListener('click', e => { const a = e.target.closest?.('a[href]'); if (!a || a.target || a.hash || e.button || e.ctrlKey || e.metaKey || e.shiftKey || a.origin !== location.origin || a.pathname !== location.pathname || a.search) return; e.preventDefault(); history.replaceState({ casa: true }, '', aqui()); scrollTo({ top: 0, behavior: 'instant' }); location.reload(); });
})();
