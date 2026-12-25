// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// The symbols of the conversation buttons: simple lines, no words. The name always goes in the aria-label of whoever uses them.
const D = {
  mais: 'M12 5v14M5 12h14', enviar: 'M12 19V5.5M6 11l6-6 6 6', parar: 'M7.5 7.5h9v9h-9Z', fechar: 'M6 6l12 12M18 6L6 18', certo: 'M5 12.5l4.6 4.6L19 7.6',
  microfone: 'M12 3a3 3 0 0 0-3 3v5.5a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3ZM5.5 11.2a6.5 6.5 0 0 0 13 0M12 17.8V21M8.6 21h6.8', vivo: 'M4 10v4M8 6.6v10.8M12 3.6v16.8M16 7.4v9.2M20 10v4',
  foto: 'M4 5h16v14H4ZM4 16l4.6-4.6 3.6 3.6 2.6-2.6L20 17M15.4 9.2h.1', camera: 'M3.5 7.5h4L9 5h6l1.5 2.5h4v11h-17ZM12 9.6a3.4 3.4 0 1 0 0 6.8 3.4 3.4 0 0 0 0-6.8Z', som: 'M9 18V6l10-2v12M9 18a2.6 2.6 0 1 1-5.2 0A2.6 2.6 0 0 1 9 18ZM19 16a2.6 2.6 0 1 1-5.2 0 2.6 2.6 0 0 1 5.2 0Z', documento: 'M6 3h8l4 4v14H6ZM14 3v4h4M9 12h6M9 16h4',
  tocar: 'M8 5.5v13l10.5-6.5Z', pausa: 'M8.5 6v12M15.5 6v12', adiantar: 'M5 6l7 6-7 6ZM13 6l7 6-7 6Z', mudo: 'M12 3a3 3 0 0 0-3 3v5.5a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3ZM5.5 11.2a6.5 6.5 0 0 0 13 0M12 17.8V21M4 4l16 16'
};
export function simbolo(nome) { const e = document.createElement('span'); e.className = `jn-simbolo jn-s-${nome}`; e.setAttribute('aria-hidden', 'true'); e.innerHTML = `<svg viewBox="0 0 24 24"><path d="${D[nome]}"/></svg>`; return e; }
