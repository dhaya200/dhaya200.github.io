// Inline <video controls> figures:
// 1. Large centred play button (the browser's own control is tiny on a ~380px clip).
//    It hides while playing and returns on pause/end; the native control bar stays
//    usable underneath for seek, volume and fullscreen.
// 2. Only one player at a time: starting one pauses any other that is playing.
// 3. Closing a homepage project popup (<dialog>) pauses its videos, so the sound
//    stops with it. A dialog fires `close` for every route out (× button, Esc,
//    backdrop click), so one listener covers all of them.
(function () {
  var players = Array.prototype.slice.call(document.querySelectorAll('video[controls]'));

  players.forEach(function (video) {
    var frame = video.parentElement;
    if (frame && frame.classList.contains('figure__frame')) {
      frame.classList.add('figure__frame--player');

      var button = document.createElement('button');
      button.type = 'button';
      button.className = 'figure__play';
      button.setAttribute('aria-label', 'Play video');
      button.addEventListener('click', function () { video.play(); });
      frame.appendChild(button);

      var sync = function () { frame.classList.toggle('is-playing', !video.paused && !video.ended); };
      video.addEventListener('play', sync);
      video.addEventListener('pause', sync);
      video.addEventListener('ended', sync);
    }

    video.addEventListener('play', function () {
      players.forEach(function (other) {
        if (other !== video && !other.paused) other.pause();
      });
    });
  });

  // 4. Muted autoplay loops inside a popup (not the .ba before/after clips, which
  //    before-after.js drives): held paused at frame 0 while the popup is closed, and
  //    restarted from the beginning each time it opens. Otherwise every popup's clips
  //    play hidden in the background, and the browser may stall or drop them.
  //    <dialog> has no `open` event, so watch its `open` attribute.
  var loopsIn = function (dlg) {
    return Array.prototype.filter.call(dlg.querySelectorAll('video[autoplay]:not([controls]), video[data-autoplay]:not([controls])'),
      function (v) { return !v.closest('.ba'); });
  };
  var restart = function (v) {
    v.loop = true; v.currentTime = 0;
    var pr = v.play(); if (pr && pr.catch) pr.catch(function () {});
  };
  var hold = function (v) { v.pause(); v.currentTime = 0; };

  document.querySelectorAll('dialog').forEach(function (dlg) {
    var loops = loopsIn(dlg);
    if (!dlg.open) loops.forEach(hold);

    // Safety net: if a loop ever ends instead of wrapping, start it again.
    loops.forEach(function (v) {
      v.addEventListener('ended', function () { if (dlg.open) restart(v); });
    });

    // Popup copies carry data-autoplay + preload="none" (see project-detail.html), so
    // nothing downloads until the popup opens; the .ba before/after clips start here too.
    var baClips = dlg.querySelectorAll('.ba video[data-autoplay]');
    // Posters are held as data-poster in popup copies (a <video poster> downloads on page
    // load even with preload="none"); attach them the first time the popup opens.
    var posters = dlg.querySelectorAll('video[data-poster]');
    new MutationObserver(function () {
      if (!dlg.open) return;
      posters.forEach(function (v) { if (!v.getAttribute('poster')) v.setAttribute('poster', v.dataset.poster); });
      loops.forEach(restart);
      baClips.forEach(function (v) {
        v.muted = true; v.loop = true;
        var pr = v.play(); if (pr && pr.catch) pr.catch(function () {});
      });
    }).observe(dlg, { attributes: true, attributeFilter: ['open'] });

    dlg.addEventListener('close', function () {
      // Players with controls (the ones with sound) just pause; loops rewind to frame 0.
      dlg.querySelectorAll('video[controls]').forEach(function (v) { if (!v.paused) v.pause(); });
      loops.forEach(hold);
    });
  });

  // 5. Standalone pages: muted loops also arrive as data-autoplay + preload="none"
  //    (project-detail.html), so none download with the page. Each one starts when it
  //    comes within ~300px of the viewport, then loops as before. The .ba clips started
  //    here are the same ones before-after.js drives on click.
  var startLoop = function (v) {
    v.muted = true; v.loop = true; v.preload = 'auto';
    var pr = v.play(); if (pr && pr.catch) pr.catch(function () {});
  };
  var lazyLoops = Array.prototype.filter.call(document.querySelectorAll('video[data-autoplay]'),
    function (v) { return !v.closest('dialog'); });
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { io.unobserve(e.target); startLoop(e.target); }
      });
    }, { rootMargin: '300px 0px' });
    lazyLoops.forEach(function (v) { io.observe(v); });
  } else {
    lazyLoops.forEach(startLoop);
  }
})();
