// In-page image zoom for project figures and galleries.
// Clicking a figure or gallery thumbnail opens the full image in a modal <dialog>
// on the same page instead of a new tab. A modal dialog sits in the top layer, so it
// also works inside the homepage project popups (themselves <dialog>s).
// Click anywhere or press Esc to close. Ctrl/Cmd/middle-click still opens a new tab.
(function () {
  var IMG = /\.(webp|jpe?g|png|gif)(\?.*)?$/i;
  var zoom = document.createElement('dialog');
  zoom.className = 'zoom';
  zoom.innerHTML = '<img alt=""><p></p>';
  var img = zoom.querySelector('img'), cap = zoom.querySelector('p');
  zoom.addEventListener('click', function (e) { e.stopPropagation(); zoom.close(); });
  // Esc closes only the zoom, not the project popup underneath.
  zoom.addEventListener('keydown', function (e) { if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); zoom.close(); } });

  document.addEventListener('click', function (e) {
    if (e.defaultPrevented || e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey) return;
    var a = e.target.closest && e.target.closest('a.figure__frame, a.project-gallery__item');
    if (!a || !IMG.test(a.getAttribute('href') || '')) return;
    e.preventDefault();
    e.stopPropagation(); // keep the theme's Magnific lightbox from also opening
    var thumb = a.querySelector('img');
    var fig = a.closest('figure');
    var text = (a.querySelector('.project-gallery__caption') || (fig && fig.querySelector('figcaption')) || {}).textContent || '';
    img.src = a.href;
    img.alt = thumb ? thumb.alt : '';
    cap.textContent = text.replace(/\s+/g, ' ').trim();
    // Mount inside the open popup if there is one, so its close/scroll handling stays intact.
    var host = a.closest('dialog') || document.body;
    if (zoom.parentNode !== host) host.appendChild(zoom);
    zoom.showModal();
  }, true);
})();
