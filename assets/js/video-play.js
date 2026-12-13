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

  document.querySelectorAll('dialog').forEach(function (dlg) {
    dlg.addEventListener('close', function () {
      // Only players with controls (the ones with sound); muted autoplay loops keep looping.
      dlg.querySelectorAll('video[controls]').forEach(function (v) { if (!v.paused) v.pause(); });
    });
  });
})();
