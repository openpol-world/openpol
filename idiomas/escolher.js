// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// An address with no language takes each person to their device's language; whoever chooses in the menu decides.
(() => {
  try {
    const { linguas, aqui, raiz, pasta } = document.currentScript.dataset, ha = linguas.split(' '), u = new URL(location.href), GUARDA = 'openpol-lingua'; let quis = u.searchParams.get('l');
    if (quis) { u.searchParams.delete('l'); history.replaceState(null, '', u); }
    try { if (ha.includes(quis)) localStorage.setItem(GUARDA, quis); else quis = localStorage.getItem(GUARDA); } catch { }
    if (aqui !== 'en') return;
    const vai = (quis ? [quis] : navigator.languages ?? [navigator.language]).map(x => x.slice(0, 2).toLowerCase()).find(x => ha.includes(x)) ?? 'en';
    if (vai !== 'en' && document.documentElement.dataset.conta) try { sessionStorage.setItem('openpol-de', document.referrer); } catch { }
    if (vai !== 'en') { document.documentElement.dataset.indo = ''; location.replace(`${raiz}${vai}/${pasta}${u.hash}`); }
  } catch { }
})();
