// Obre els projectes (.work) dins d'un diàleg amb un iframe.
// Sense JavaScript, o amb Ctrl/clic central, l'enllaç funciona com sempre.
(function () {
  const dialog = document.getElementById('viewer');
  const title = document.getElementById('viewerTitle');
  const full = document.getElementById('viewerFull');
  const body = document.getElementById('viewerBody');
  let frame = null;

  function open(link) {
    const subject = link.closest('.subject').querySelector('h2').textContent;
    title.textContent = link.querySelector('h3').textContent + ' · ' + subject;
    full.href = link.href;

    // Un iframe nou cada vegada: així no s'afegeixen passos a l'historial.
    frame = document.createElement('iframe');
    frame.title = title.textContent;
    frame.src = link.href;
    frame.addEventListener('load', prepare);
    body.append(frame);
    dialog.showModal();
  }

  function prepare() {
    this.classList.add('ready');
    const doc = this.contentDocument;
    if (!doc) return;

    // Els enllaços que surten del projecte s'obren en una pestanya nova;
    // els de l'índex (#apartat) es queden dins del diàleg.
    const here = doc.location.href.split('#')[0];
    for (const a of doc.links) {
      if (a.href.split('#')[0] !== here) {
        a.target = '_blank';
        a.rel = 'noopener';
      }
    }
    // Esc també ha de tancar quan el focus és dins de l'iframe.
    doc.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') dialog.close();
    });
  }

  for (const link of document.querySelectorAll('.work')) {
    link.setAttribute('aria-haspopup', 'dialog');
    link.addEventListener('click', function (e) {
      if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      open(link);
    });
  }

  document.getElementById('viewerClose').addEventListener('click', function () { dialog.close(); });
  // Un clic al fons fosc (fora del contingut) també tanca.
  dialog.addEventListener('click', function (e) { if (e.target === dialog) dialog.close(); });
  dialog.addEventListener('close', function () {
    if (frame) frame.remove();
    frame = null;
  });
})();
