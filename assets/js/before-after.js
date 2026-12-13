// Before/after video comparison (.ba blocks, e.g. the Aristo repair page).
// - Both clips loop muted. "Hear the difference" plays the before clip with sound,
//   then the after clip, outlining whichever is live. Clicking a clip toggles its sound.
// - data-mute="a-b,c-d" on a panel lists the seconds where people's voices were cut
//   from the audio; the badge reads "Muted: voices removed" during those windows so
//   the viewer knows the silence is deliberate.
// - Works per block, so the homepage popup copy and the project page don't clash;
//   closing a popup (<dialog>) silences its block.
(function () {
  document.querySelectorAll('.ba').forEach(function (block) {
    var panels = Array.prototype.slice.call(block.querySelectorAll('.ba__panel'));
    var btn = block.querySelector('.ba__btn');
    var label = btn ? btn.textContent : '';
    var vid = function (p) { return p.querySelector('video'); };

    function quiet() {
      panels.forEach(function (p) {
        var v = vid(p);
        v.onended = null; v.muted = true; v.loop = true;
        p.classList.remove('is-live');
        var pr = v.play(); if (pr && pr.catch) pr.catch(function () {});
      });
      if (btn) { btn.dataset.on = ''; btn.textContent = label; }
    }

    function live(p, next) {
      panels.forEach(function (o) { vid(o).onended = null; vid(o).muted = true; o.classList.remove('is-live'); });
      var v = vid(p);
      v.loop = false; v.currentTime = 0; v.muted = false;
      p.classList.add('is-live');
      v.play();
      v.onended = function () { v.onended = null; if (next) next(); else quiet(); };
    }

    if (btn) {
      btn.addEventListener('click', function () {
        if (btn.dataset.on) { quiet(); return; }
        btn.dataset.on = '1'; btn.textContent = '■ Stop';
        live(panels[0], panels[1] ? function () { live(panels[1], null); } : null);
      });
    }

    panels.forEach(function (p) {
      var v = vid(p);
      v.addEventListener('click', function () {
        var on = !p.classList.contains('is-live');
        quiet();
        if (on) { v.muted = false; p.classList.add('is-live'); }
      });

      var windows = (p.dataset.mute || '').split(',').filter(Boolean).map(function (w) { return w.split('-').map(Number); });
      var badge = p.querySelector('.ba__live');
      if (!badge || !windows.length) return;
      (function tick() {
        var t = v.currentTime;
        var q = windows.some(function (w) { return t >= w[0] && t < w[1]; });
        if (p.classList.contains('is-quiet') !== q) {
          p.classList.toggle('is-quiet', q);
          badge.textContent = q ? '🔇 Muted: voices removed' : '🔊 Robot sound';
        }
        requestAnimationFrame(tick);
      })();
    });

    var dlg = block.closest('dialog');
    if (dlg) dlg.addEventListener('close', quiet);
  });
})();
