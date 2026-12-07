---
permalink: /
title: ""
excerpt: ""
author_profile: true
redirect_from: 
  - /about/
  - /about.html
---

<span class='anchor' id='about-me'></span>

Final-year **B.Tech Mechatronics** student at **VIT Chennai**, working across **power electronics, embedded systems, and robotics** — focused on power electronics for **EV charging**. I've simulated isolated bidirectional converters, prototyped an **AC EV charger**, and co-developed a **published patent application** for a motorcycle safe-cornering system.

Seeking **MS / direct-PhD** opportunities in **power electronics, semiconductor devices, and robotics** — taking hardware from converter topology and simulation through PCB, firmware, and a working prototype.

<span class='anchor' id='news'></span>

# News
- *2026.05*: &nbsp;Started a research internship at **IIT Madras**, Dept. of Electrical Engineering, on EV DC fast-charging and power conversion.
- *2026.01*: &nbsp;🎉 Patent application **"A System to Safely Corner a Motorcycle on Road Curves"** (No. 202541123666 A) was **published** by the Indian Patent Office.
- *2026.01*: &nbsp;Presented **"Adaptive Hydraulic Suspension for Uneven Terrain"** at the **International Conference on Innovations in Fluid Power (IFP 2026)**, IIT (ISM) Dhanbad.

<span class='anchor' id='publications'></span>

# Publications & Patents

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

# Experience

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

# Projects

<div class="project-grid">
{% assign projects = site.projects | sort: "order" %}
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
})();
</script>

<span class='anchor' id='education'></span>

# Education
- *2023 - 2027 (expected)*, **B.Tech, Mechatronics**, Vellore Institute of Technology, Chennai.
  - Relevant coursework: Power Electronics, Control Systems, Embedded Systems, Sensors & Instrumentation, Robotics, Hydraulics & Pneumatics.

<span class='anchor' id='skills'></span>

# Skills
- **Embedded**: STM32 (STM32CubeIDE), Arduino, VS Code.
- **Power electronics**: bidirectional, flyback, and LLC converters; EV charging.
- **PCB design**: Altium Designer, KiCad, EasyEDA.
- **Simulation**: MATLAB/Simulink, LabVIEW, Gazebo.
- **Robotics & vision**: APM/Mission Planner, machine vision, machine learning.
- **Other**: hydraulic systems, sensor integration.
