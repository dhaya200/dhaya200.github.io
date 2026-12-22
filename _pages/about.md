---
permalink: /
title: ""
seo_title: "Dhayaanandan Saravanane (dhaya200) — Mechatronics & EV Power Electronics"
description: "Dhayaanandan Saravanane (dhaya200): B.Tech Mechatronics, VIT Chennai. Power electronics for EV charging, embedded systems and robotics. Open to MS / PhD 2027."
excerpt: ""
author_profile: true
redirect_from: 
  - /about/
  - /about.html
---

<span class='anchor' id='about-me'></span>

<p class="hero-lead">I work on <span class="hl">EV power electronics and control</span> — converter design and loss modelling, plus the drive electronics, sensing and firmware that make hardware run.</p>

**IIT Madras Summer Research Fellow '26** (Dept. of Electrical Engineering), where I worked on isolated DC-DC converters for EV charging. I presented an IFP 2026 paper and am first-named inventor on a published Indian patent application.

Final-year **B.Tech Mechatronics** at **VIT Chennai**, seeking **MS / PhD research** positions.

<span class='anchor' id='news'></span>

## News
{: .section-title}
- *2026.07*: &nbsp;Completed the **IIT Madras Summer Fellowship Programme 2026**, Dept. of Electrical Engineering, mentored by Dr. Mahesh Kumar.
- *2026.01*: &nbsp;🎉 Patent application **"A System To Safe Corner A Motorcycle On Road Curves"** (No. 202541123666 A) was **published** by the Indian Patent Office.
- *2026.01*: &nbsp;Presented **"Adaptive Hydraulic Suspension for Uneven Terrain"** at the **International Conference on Innovations in Fluid Power (IFP 2026)**, IIT (ISM) Dhanbad.

<span class='anchor' id='publications'></span>

## Publications & Patents
{: .section-title}

<div class="entry-list">
{% assign publications = site.publications | sort: "order" %}
{% for pub in publications %}
  {% include entry-card.html entry=pub prefix="pub" %}
{% endfor %}
</div>

{% comment %} One modal per publication — full detail opens on this page (no redirect). {% endcomment %}
{% for pub in publications %}
<dialog id="pub-{{ pub.slug }}" class="project-modal">
  <form method="dialog" class="project-modal__close-form">
    <button class="project-modal__close" aria-label="Close">&times;</button>
  </form>
  <div class="project-modal__content">
    {% include entry-detail.html entry=pub %}
  </div>
</dialog>
{% endfor %}

<span class='anchor' id='experience'></span>

## Experience
{: .section-title}

<div class="entry-list">
{% assign experience = site.experience | sort: "order" %}
{% for exp in experience %}
  {% include entry-card.html entry=exp prefix="exp" %}
{% endfor %}
</div>

{% comment %} One modal per experience entry — full detail opens on this page (no redirect). {% endcomment %}
{% for exp in experience %}
<dialog id="exp-{{ exp.slug }}" class="project-modal">
  <form method="dialog" class="project-modal__close-form">
    <button class="project-modal__close" aria-label="Close">&times;</button>
  </form>
  <div class="project-modal__content">
    {% include entry-detail.html entry=exp %}
  </div>
</dialog>
{% endfor %}

<span class='anchor' id='projects'></span>

## Projects
{: .section-title}

{% assign projects = site.projects | sort: "order" %}
{% include project-filter.html projects=projects %}

<div class="project-grid">
{% for project in projects %}
  {% include project-card.html project=project %}
{% endfor %}
</div>

{% comment %} One modal per project — full detail stays on this page (no redirect). {% endcomment %}
{% for project in projects %}
<dialog id="proj-{{ project.slug }}" class="project-modal">
  <form method="dialog" class="project-modal__close-form">
    <button class="project-modal__close" aria-label="Close">&times;</button>
  </form>
  <div class="project-modal__content">
    {% include project-detail.html project=project %}
  </div>
</dialog>
{% endfor %}

<script>
(function () {
  // Projects keyword filter: single-select. "All" (data-keyword="") is the default;
  // clicking the active keyword again returns to All. Chips stay hidden without JS.
  var filter = document.querySelector('.project-filter');
  if (filter) {
    var chips = filter.querySelectorAll('.project-filter__chip');
    var cards = document.querySelectorAll('.project-grid .project-card');
    var status = filter.querySelector('.project-filter__status');
    var select = function (keyword) {
      var label = '';
      chips.forEach(function (c) {
        var on = c.getAttribute('data-keyword') === keyword;
        c.setAttribute('aria-pressed', String(on));
        if (on && keyword !== '') label = c.firstChild.textContent.trim();
      });
      var shown = 0;
      cards.forEach(function (card) {
        card.hidden = keyword !== '' && card.getAttribute('data-keyword') !== keyword;
        if (!card.hidden) shown++;
      });
      // Announce the change for screen readers (grid updates silently otherwise).
      status.textContent = keyword === ''
        ? 'Showing all ' + shown + ' projects'
        : 'Showing ' + shown + ' ' + label + ' project' + (shown === 1 ? '' : 's');
    };
    chips.forEach(function (c) {
      c.addEventListener('click', function () {
        var active = c.getAttribute('aria-pressed') === 'true';
        select(active ? '' : c.getAttribute('data-keyword'));
      });
    });
    filter.hidden = false;
  }

  // Open a project's detail in a modal instead of navigating away.
  // Progressive enhancement: with JS off, the card's href still opens the page.
  document.querySelectorAll('[data-dialog]').forEach(function (card) {
    card.addEventListener('click', function (e) {
      var dlg = document.getElementById(card.getAttribute('data-dialog'));
      if (!dlg || typeof dlg.showModal !== 'function') return; // fall back to href
      e.preventDefault();
      dlg.showModal();
    });
  });
  // Click on the backdrop (outside the content) closes the modal.
  document.querySelectorAll('dialog.project-modal').forEach(function (dlg) {
    dlg.addEventListener('click', function (e) {
      if (e.target === dlg) dlg.close();
    });
  });

  // Image lightbox: clicking a figure/gallery image inside a drawer enlarges it in
  // place (stacked dialog above the drawer) instead of opening a new tab. The
  // links keep target="_blank" as the no-JS fallback. Esc closes only the lightbox.
  var lb = document.createElement('dialog');
  if (typeof lb.showModal !== 'function') return;
  lb.className = 'img-lightbox';
  lb.setAttribute('aria-label', 'Enlarged image');
  lb.innerHTML =
    '<button type="button" class="img-lightbox__close" aria-label="Close">&times;</button>' +
    '<button type="button" class="img-lightbox__nav img-lightbox__nav--prev" aria-label="Previous image">&lsaquo;</button>' +
    '<figure class="img-lightbox__fig"><img class="img-lightbox__img" alt="">' +
    '<figcaption class="img-lightbox__caption"></figcaption></figure>' +
    '<button type="button" class="img-lightbox__nav img-lightbox__nav--next" aria-label="Next image">&rsaquo;</button>';
  document.body.appendChild(lb);
  var lbImg = lb.querySelector('.img-lightbox__img');
  var lbCap = lb.querySelector('.img-lightbox__caption');
  var navs = lb.querySelectorAll('.img-lightbox__nav');
  var set = [], idx = 0;

  function captionOf(a) {
    var c = a.querySelector('.project-gallery__caption') ||
            (a.closest('figure') && a.closest('figure').querySelector('figcaption'));
    if (!c) return '';
    c = c.cloneNode(true);
    var kind = c.querySelector('.figure__kind'); // drop the "Plot"/"Schematic" pill text
    if (kind) kind.remove();
    return c.textContent.replace(/\s+/g, ' ').trim();
  }
  function show(i) {
    idx = (i + set.length) % set.length;
    var a = set[idx], img = a.querySelector('img');
    lbImg.src = a.getAttribute('href');
    lbImg.alt = img ? img.alt : '';
    lbCap.textContent = captionOf(a);
    navs.forEach(function (n) { n.hidden = set.length < 2; });
  }

  document.querySelectorAll('dialog.project-modal').forEach(function (dlg) {
    var links = Array.prototype.slice.call(
      dlg.querySelectorAll('a.figure__frame, a.project-gallery__item'));
    links.forEach(function (a, i) {
      a.addEventListener('click', function (e) {
        e.preventDefault();
        set = links;
        show(i);
        lb.showModal();
      });
    });
  });

  navs[0].addEventListener('click', function (e) { e.stopPropagation(); show(idx - 1); });
  navs[1].addEventListener('click', function (e) { e.stopPropagation(); show(idx + 1); });
  lb.addEventListener('click', function () { lb.close(); }); // any other click closes
  lb.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowLeft') show(idx - 1);
    if (e.key === 'ArrowRight') show(idx + 1);
  });
  lb.addEventListener('close', function () { lbImg.removeAttribute('src'); });
})();
</script>

<span class='anchor' id='education'></span>

## Education
{: .section-title}
- *2023 - May 2027 (expected)*, **B.Tech, Mechatronics**, Vellore Institute of Technology, Chennai. CGPA: 7.6 / 10.
  - Courses: Power Electronics, Control Systems, Embedded Systems, Sensors & Instrumentation, Robotics, Hydraulics & Pneumatics.

<span class='anchor' id='skills'></span>

## Skills
{: .section-title}
- **Power & analog**: LLC/flyback design and loss modelling; H-bridge gate drive; signal conditioning; PCB bring-up and repair.
- **Embedded & code**: C/C++, Python, MATLAB/Simulink, Simscape; STM32F103, ESP32-C3, Arduino; NVIDIA Jetson Xavier, LabVIEW.
- **PCB & CAD**: Altium Designer, KiCad, EasyEDA; PCB milling and hand soldering; SolidWorks, 3D printing.
- **Instruments**: oscilloscope, LCR meter.
