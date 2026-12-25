---
title: "Adaptive Hydraulic Suspension for Uneven Terrain"
seo_title: "Adaptive Hydraulic Suspension — IFP 2026 Paper"
description: "Paper presented at IFP 2026, IIT (ISM) Dhanbad: a 2-DOF quarter-car electro-hydraulic active suspension in Simulink with adaptive fuzzy-PID and skyhook control."
badge: "Presented · IFP 2026"
meta: "Paper presented at the International Conference on Innovations in Fluid Power (IFP 2026), IIT (ISM) Dhanbad · 24–25 Jan 2026"
link:
summary:
  - "Modelled a 2-DOF quarter-car electro-hydraulic suspension in Simulink (250/40 kg, τ = 10 ms, ±5 kN actuator)"
  - "Co-developed adaptive fuzzy-PID and skyhook controllers that retune gains online from body and suspension velocity"
  - "Presented the paper in person at IFP 2026, after major peer-review revisions"
tools: [Hydraulics, Fuzzy-PID Control, Skyhook Control, MATLAB/Simulink, Active Suspension]
order: 2
image:
youtube:
schema_type: article
og_image: images/og/adaptive-hydraulic-suspension.jpg
---

<a href="/images/projects/adaptive-hydraulic-suspension/adaptive-hydraulic-suspension-03-certificate.webp" target="_blank" rel="noopener">Presentation certificate</a> · <a href="https://thejharkhandstory.co.in/iit-ism-dhanbad-signs-two-mous-on-fluid-power-research-as-ifp-2026-begins/" target="_blank" rel="noopener">Conference news coverage</a>

**Presented in person** · Paper ID 77 · **revised after major peer review** · simulation study

<figure class="figure">
  <a class="figure__frame" href="/images/projects/adaptive-hydraulic-suspension/adaptive-hydraulic-suspension-02-presenting.webp" target="_blank" rel="noopener">
    <img width="1333" height="1080" class="figure__media" src="/images/projects/adaptive-hydraulic-suspension/adaptive-hydraulic-suspension-02-presenting.webp" alt="Dhayaanandan presenting the paper's problem statement and research objectives at IFP 2026, IIT (ISM) Dhanbad" loading="lazy">
  </a>
  <figcaption class="figure__caption">
    <span class="figure__kind">Talk</span> Presenting the paper at IFP 2026, IIT (ISM) Dhanbad
  </figcaption>
</figure>

- Modelled a 2-DOF quarter-car electro-hydraulic suspension in Simulink (250/40 kg, τ = 10 ms, ±5 kN actuator).
- Co-developed adaptive **fuzzy-PID and skyhook controllers** that retune gains online from body and suspension velocity.
- Presented the paper in person at IFP 2026, after major peer-review revisions.

The Simulink model implements adaptive skyhook damping: **u = −(c<sub>sky</sub>·ż<sub>s</sub> + c<sub>eq</sub>·v<sub>rel</sub>)**, with c<sub>sky</sub> = 50 + β\|ż<sub>s</sub>\| and c<sub>eq</sub> = 100 + α\|v<sub>rel</sub>\|.

<figure class="figure">
  <a class="figure__frame" href="/images/projects/adaptive-hydraulic-suspension/adaptive-hydraulic-suspension-08-controller.webp" target="_blank" rel="noopener">
    <img width="1600" height="619" class="figure__media" src="/images/projects/adaptive-hydraulic-suspension/adaptive-hydraulic-suspension-08-controller.webp" alt="Simulink controller subsystem: skyhook damping c_sky = 50 + beta|z_s_dot| and velocity-dependent damping c_eq = 100 + alpha|v_rel|, summed and inverted into the control force command u" loading="lazy">
  </a>
  <figcaption class="figure__caption">
    <span class="figure__kind">Simulink</span> Adaptive skyhook damping law, as implemented (click to zoom)
  </figcaption>
</figure>

<div class="figure-pair" style="--cell: 7 / 4">
<figure class="figure">
  <a class="figure__frame" href="/images/projects/adaptive-hydraulic-suspension/adaptive-hydraulic-suspension-06-explaining.webp" target="_blank" rel="noopener">
    <img width="718" height="410" class="figure__media" src="/images/projects/adaptive-hydraulic-suspension/adaptive-hydraulic-suspension-06-explaining.webp" alt="Explaining the physical system and methodology slide, with the quarter-car equations and Simulink model, at IFP 2026" loading="lazy">
  </a>
  <figcaption class="figure__caption">
    <span class="figure__kind">Talk</span> Explaining the methodology
  </figcaption>
</figure>
<figure class="figure">
  <a class="figure__frame" href="/images/projects/adaptive-hydraulic-suspension/adaptive-hydraulic-suspension-01-award.webp" target="_blank" rel="noopener">
    <img width="1000" height="571" class="figure__media" src="/images/projects/adaptive-hydraulic-suspension/adaptive-hydraulic-suspension-01-award.webp" alt="Receiving the IFP 2026 presentation certificate in the session room" loading="lazy">
  </a>
  <figcaption class="figure__caption">
    <span class="figure__kind">Talk</span> Receiving the certificate
  </figcaption>
</figure>
</div>

<figure class="figure">
  <div class="figure__frame figure__frame--video">
    <iframe src="https://www.youtube.com/embed/GmWH4hSwQq4?start=9" title="Clip from the talk at IFP 2026, IIT (ISM) Dhanbad" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen loading="lazy"></iframe>
  </div>
  <figcaption class="figure__caption">
    <span class="figure__kind">Talk</span> Clip from the talk at IFP 2026
  </figcaption>
</figure>

*Simulation study: step bump plus band-limited noise road input; no hardware or test rig.*
