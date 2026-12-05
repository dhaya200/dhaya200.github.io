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

Final-year **B.Tech Mechatronics** student at **VIT Chennai**, working across **power electronics, embedded systems, and robotics** — focused on power electronics for **EV charging**. I've simulated isolated bidirectional converters, prototyped a **7.4 kW AC EV charger**, and co-developed a **published patent application** for a motorcycle safe-cornering system.

Seeking **MS / direct-PhD** opportunities in **power electronics, semiconductor devices, and robotics** — taking hardware from converter topology and simulation through PCB, firmware, and a working prototype.

<span class='anchor' id='news'></span>

# 🔥 News
- *2026.05*: &nbsp;Started a research internship at **IIT Madras**, Dept. of Electrical Engineering, on EV DC fast-charging and power conversion.
- *2026.01*: &nbsp;🎉 Patent application **"A System to Safely Corner a Motorcycle on Road Curves"** (No. 202541123666 A) was **published** by the Indian Patent Office.
- *2026.01*: &nbsp;Presented **"Adaptive Hydraulic Suspension for Uneven Terrain"** at the **International Conference on Innovations in Fluid Power (IFP 2026)**, IIT (ISM) Dhanbad.

<span class='anchor' id='publications'></span>

# 📝 Publications & Patents

<div class='paper-box'><div class='paper-box-image'><div><div class="badge">Patent · Published 2026</div>{% include figure.html kind="Diagram" caption="Motorcycle safe-cornering system — sensing and control overview" %}</div></div>
<div class='paper-box-text' markdown="1">

[A System to Safely Corner a Motorcycle on Road Curves](https://www.quickcompany.in/patents/202541123666-351c)

Dhayaanandan Saravanane, Annamalai K, Sugumaran V

Indian Patent Application **No. 202541123666 A** — filed Dec 8, 2025; published Jan 2026 (awaiting examination). Applicant: VIT Chennai.

[**Patent record**](https://www.quickcompany.in/patents/202541123666-351c)
- Co-developed a system that fuses **wheel-speed, IMU, GPS, and road-curvature** data to estimate a safe cornering speed and **initiate preventive throttle/brake control** before a curve.
</div>
</div>

**Adaptive Hydraulic Suspension for Uneven Terrain**, International Conference on Innovations in Fluid Power (**IFP 2026**), IIT (ISM) Dhanbad, Jan 2026 *(presented)*.
- Adaptive hydraulic suspension that adjusts damping to road roughness for improved ride stability over uneven terrain.

{% include figure.html kind="Simulink" caption="Adaptive hydraulic suspension — Simulink damping-control model" %}

<span class='anchor' id='experience'></span>

# 💼 Experience

**Research Intern** · Dept. of Electrical Engineering, IIT Madras · *2026.05 – 2026.07*
- Designed and simulated an **isolated bidirectional converter** for EV DC fast-charging.
- Studied **flyback** and **LLC resonant** topologies; the LLC reached **96% efficiency** in simulation.
- Explored **solar-integrated EV charging** with converter-based PV-to-charger conversion.

{% include figure.html kind="Schematic" caption="Isolated bidirectional converter topology" %}

{% include figure.html kind="Waveform" caption="LLC resonant converter — simulated switching waveform at 96% efficiency" %}

**Intern** · EVtron, Chennai · *2025.06 – 2025.07*
- Designed and prototyped a **7.4 kW AC charger** (32 A, 230 V) for electric cars.
- Contributed to **electronics design, PCB design, and prototype development**.

{% include figure.html kind="Prototype" caption="7.4 kW AC EV charger prototype" %}

{% include figure.html kind="PCB" caption="Charger power and control board layout" %}

**Intern** · NLC India Limited · *2024.06*
- Worked on **protection circuits**; troubleshot and repaired faulty relay modules.

{% include figure.html kind="Prototype" caption="Relay protection module under repair" %}

<span class='anchor' id='projects'></span>

# 🔧 Projects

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
  document.querySelectorAll('.project-card[data-dialog]').forEach(function (card) {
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

# 📖 Education
- *2023 - 2027 (expected)*, **B.Tech, Mechatronics**, Vellore Institute of Technology, Chennai — **CGPA 7.6 / 10**.
  - Relevant coursework: Power Electronics, Control Systems, Embedded Systems, Sensors & Instrumentation, Robotics, Hydraulics & Pneumatics.

<span class='anchor' id='skills'></span>

# 🛠 Skills
- **Embedded**: STM32 (STM32CubeIDE), Arduino, VS Code.
- **Power electronics**: bidirectional, flyback, and LLC converters; EV charging.
- **PCB design**: Altium Designer, KiCad, EasyEDA.
- **Simulation**: MATLAB/Simulink, LabVIEW, Gazebo.
- **Robotics & vision**: APM/Mission Planner, machine vision, machine learning.
- **Other**: hydraulic systems, sensor integration.

<span class='anchor' id='honors'></span>

# 🎖 Honors & Activities
- **Dreadnought Robotics — Meshmerize (IIT Bombay Techfest Zonal, Bengaluru), 2025**: handled the team's electrical/electronics subsystem and designed its PCB for a maze-solving line-following robot.
- **Exor Robotics (pre-college)**: built a drone on an APM flight controller, completed Arduino projects, and repaired legacy electronics.
