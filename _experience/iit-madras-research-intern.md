---
title: "Summer Research Fellow"
seo_title: "IIT Madras Summer Fellow — LLC vs Flyback Converter"
description: "IIT Madras summer fellowship: a 400 V→48 V, 300 W half-bridge LLC converter benchmarked against an RCD-clamped flyback in MATLAB/Simscape, 98.35% vs 94.81% (sim)."
badge:
meta: "Dept. of Electrical Engineering, IIT Madras, Chennai · 2026.05 – 2026.07"
link:
summary:
  - "Designed a 400 V→48 V, 300 W half-bridge LLC converter (Ln = 7, 33:8, 100 kHz) with synchronous rectification"
  - "Benchmarked it against an RCD-clamped flyback in MATLAB/Simscape: 98.35% vs 94.81% full-load efficiency (sim)"
  - "Built device and magnetics loss models (RDS(on) at 100 °C, switching overlap, iGSE core loss) in Python and MATLAB"
  - "Met the ZVS charge condition at all six loads (10–100%); swept 14 flyback designs and traced 53% of its loss to the RCD clamp"
tools: [MATLAB/Simscape Electrical, Python, LLC Resonant Converter, Flyback, ZVS, Loss Modelling, EV Charging]
order: 1
image:
youtube:
org_name: "IIT Madras"
org_url: "https://www.iitm.ac.in/"
og_image: images/og/iit-madras-research-intern.jpg
---

Mentor: **Dr. Mahesh Kumar** · <a href="/images/projects/iit-madras-research-intern/iit-madras-research-intern-05-certificate.webp" target="_blank" rel="noopener">Fellowship certificate</a>

**98.35% vs 94.81%** full-load efficiency · **3.3×** less loss at 300 W · RCD clamp = **53%** of the flyback's loss

- Designed a **400 V→48 V, 300 W half-bridge LLC** converter (**Ln = 7**, 33:8, 100 kHz) with synchronous rectification.
- Benchmarked it against an **RCD-clamped flyback** in MATLAB/Simscape: **98.35% vs 94.81%** full-load efficiency (sim).
- Built device and magnetics **loss models** (RDS(on) at 100 °C, switching overlap, **iGSE core loss**) in Python and MATLAB.
- Met the **ZVS charge condition at all six loads (10–100%)**; swept **14 flyback designs** and traced **53%** of its loss to the RCD clamp.

<figure class="figure">
  <a class="figure__frame" href="/images/projects/iit-madras-research-intern/iit-madras-01-efficiency.webp" target="_blank" rel="noopener">
    <img width="1448" height="933" class="figure__media" src="/images/projects/iit-madras-research-intern/iit-madras-01-efficiency.webp" alt="Efficiency vs load from 10 to 100% of 300 W: LLC 92.96 to 98.35%, flyback 82.60 to 94.81%, with Python reference lines and a 96% target" loading="lazy">
  </a>
  <figcaption class="figure__caption">
    <span class="figure__kind">Simulink</span> Efficiency vs load, 400 V → 48 V
  </figcaption>
</figure>

<div class="figure-pair" style="--cell: 19 / 10">
<figure class="figure">
  <a class="figure__frame" href="/images/projects/iit-madras-research-intern/iit-madras-04-loss.webp" target="_blank" rel="noopener">
    <img width="1900" height="1000" class="figure__media" src="/images/projects/iit-madras-research-intern/iit-madras-09-loss-summary.webp" alt="Loss at 300 W, grouped: LLC 5.05 W in total; flyback 16.46 W, of which 8.71 W in the RCD clamp. Opens the full per-component breakdown" loading="lazy">
  </a>
  <figcaption class="figure__caption">
    <span class="figure__kind">Simulink</span> Loss at 300 W
  </figcaption>
</figure>
<figure class="figure">
  <a class="figure__frame" href="/images/projects/iit-madras-research-intern/iit-madras-08-gain.webp" target="_blank" rel="noopener">
    <img width="960" height="570" class="figure__media" src="/images/projects/iit-madras-research-intern/iit-madras-08-gain.webp" alt="LLC tank voltage gain (first-harmonic approximation) vs normalised frequency at 10, 50 and 100% load, Ln = 7, gain 0.99 at 400 V" loading="lazy">
  </a>
  <figcaption class="figure__caption">
    <span class="figure__kind">Design</span> LLC gain, Ln = 7
  </figcaption>
</figure>
</div>

*Simulation study: ideal switches with datasheet-based switching and core losses, steady-state operating points (no control loop), no hardware.*
