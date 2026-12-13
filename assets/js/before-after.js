// Before/after video comparison (.ba blocks, e.g. the Aristo repair page).
// - Both clips loop muted. "Hear the difference" plays the before clip with sound,
//   then the after clip, outlining whichever is live. Clicking a clip starts the same
//   playback from that clip (clicking the playing clip stops it).
// - data-start / data-end (seconds) on a panel limit the "Hear the difference" playback
//   to that segment; without them the whole clip plays.
// - During the sequence a skip button sits next to Stop: "Skip to after" while the before
//   clip plays, "Skip to before" while the after clip plays (restarts the sequence).
// - Works per block, so the homepage popup copy and the project page don't clash;
//   closing a popup (<dialog>) silences its block.
(function () {
  document.querySelectorAll('.ba').forEach(function (block) {
    var panels = Array.prototype.slice.call(block.querySelectorAll('.ba__panel'));
    var btn = block.querySelector('.ba__btn');
    var label = btn ? btn.textContent : '';
    var vid = function (p) { return p.querySelector('video'); };
    var segStart = function (p) { return parseFloat(p.dataset.start) || 0; };
    var segEnd = function (p) { var e = parseFloat(p.dataset.end); return isFinite(e) ? e : vid(p).duration; };

    var skip = null;
    if (btn && panels.length > 1) {
      skip = document.createElement('button');
      skip.type = 'button';
      skip.className = 'ba__btn ba__btn--skip';
      skip.textContent = 'Skip to after ⏭';
      skip.hidden = true;
      btn.insertAdjacentElement('afterend', skip);
    }

    // Countdown (plain seconds) on the live clip only: time left in its segment.
    // A clip waiting its turn stays frozen, dimmed and unnumbered.
    var counts = panels.map(function (p) {
      var c = document.createElement('span');
      c.className = 'ba__count';
      p.querySelector('.ba__frame').appendChild(c);
      return c;
    });
    var seq = false;
    var finish = null;   // ends the live segment and moves on
    function setCount(i, secs) {
      var on = isFinite(secs) && secs > 0;
      counts[i].classList.toggle('is-on', on);
      if (on) counts[i].textContent = Math.ceil(secs);
    }
    function tick() {
      if (!seq) { counts.forEach(function (c, i) { setCount(i, 0); }); return; }
      var liveIdx = panels.findIndex(function (p) { return p.classList.contains('is-live'); });
      panels.forEach(function (p, i) {
        setCount(i, i === liveIdx ? segEnd(p) - vid(p).currentTime : 0);
      });
      if (liveIdx >= 0 && finish && vid(panels[liveIdx]).currentTime >= segEnd(panels[liveIdx])) finish();
      requestAnimationFrame(tick);
    }

    function quiet() {
      seq = false; finish = null;
      panels.forEach(function (p) {
        var v = vid(p);
        v.onended = null; v.muted = true; v.loop = true;
        p.classList.remove('is-live', 'is-waiting');
        var pr = v.play(); if (pr && pr.catch) pr.catch(function () {});
      });
      if (btn) { btn.dataset.on = ''; btn.textContent = label; }
      if (skip) skip.hidden = true;
    }

    function live(p, next) {
      // Only the live clip plays: earlier clips hold their last frame, later ones wait
      // on their first segment frame, so the sequence reads as one-after-another.
      var idx = panels.indexOf(p);
      panels.forEach(function (o, i) {
        var w = vid(o);
        w.onended = null; w.muted = true; o.classList.remove('is-live');
        o.classList.toggle('is-waiting', i > idx);
        if (i !== idx) { w.pause(); if (i > idx) w.currentTime = segStart(o); }
      });
      var v = vid(p);
      v.loop = false; v.currentTime = segStart(p); v.muted = false;
      p.classList.add('is-live');
      var pr = v.play(); if (pr && pr.catch) pr.catch(function () {});
      var done = false;
      finish = function () {
        if (done) return; done = true; finish = null;
        v.pause(); v.onended = null;
        if (next) next(); else quiet();
      };
      v.onended = finish;
      if (skip) { skip.hidden = false; skip.textContent = idx === 0 ? 'Skip to after ⏭' : '⏮ Skip to before'; }
    }

    // Play from clip i onward (i, then each later clip), button turns into Stop.
    function chain(i) { live(panels[i], panels[i + 1] ? function () { chain(i + 1); } : null); }
    function startAt(i) {
      if (btn) { btn.dataset.on = '1'; btn.textContent = '■ Stop'; }
      var wasOn = seq; seq = true;
      chain(i);
      if (!wasOn) requestAnimationFrame(tick);
    }

    if (btn) {
      btn.addEventListener('click', function () {
        if (btn.dataset.on) { quiet(); return; }
        startAt(0);
      });
    }
    if (skip) skip.addEventListener('click', function () {
      if (!seq) return;
      var liveIdx = panels.findIndex(function (p) { return p.classList.contains('is-live'); });
      if (liveIdx === 0 && finish) finish();   // before -> after
      else startAt(0);                         // after -> back to before
    });

    // Clicking a clip plays it the same way (from that clip on); clicking the playing clip stops.
    panels.forEach(function (p, i) {
      vid(p).addEventListener('click', function () {
        if (seq && p.classList.contains('is-live')) quiet();
        else startAt(i);
      });
    });

    var dlg = block.closest('dialog');
    if (dlg) dlg.addEventListener('close', quiet);
  });
})();
