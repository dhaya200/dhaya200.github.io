---
title: "Adaptive Hydraulic Suspension for Uneven Terrain"
badge:
meta: "Paper presented at the International Conference on Innovations in Fluid Power (IFP 2026), IIT (ISM) Dhanbad · 24–25 Jan 2026"
link:
summary:
  - "Engineered a 2-DOF quarter-car electro-hydraulic suspension model in Simulink (250/40 kg, ±5 kN actuator)"
  - "Co-developed adaptive fuzzy-PID and skyhook controllers; presented ~15% lower body acceleration vs. PID"
tools: [Hydraulics, Fuzzy-PID Control, Skyhook Control, MATLAB/Simulink, Active Suspension]
order: 2
image:
gallery:
  - { src: images/projects/adaptive-hydraulic-suspension/adaptive-hydraulic-suspension-01-award.webp, caption: "Receiving the certificate at IFP 2026, IIT (ISM) Dhanbad" }
  - { src: images/projects/adaptive-hydraulic-suspension/adaptive-hydraulic-suspension-02-presenting.webp, caption: "Presenting the paper at IFP 2026" }
  - { src: images/projects/adaptive-hydraulic-suspension/adaptive-hydraulic-suspension-03-certificate.webp, caption: "IFP 2026 presentation certificate" }
  - { src: images/projects/adaptive-hydraulic-suspension/adaptive-hydraulic-suspension-04-hall.webp, caption: "Conference session at IFP 2026" }
youtube:
slides: soon
---

- Engineered a **2-DOF quarter-car electro-hydraulic suspension model** in Simulink (250/40 kg, τ = 10 ms, ±5 kN actuator).
- Co-developed **adaptive fuzzy-PID and skyhook controllers** that retune gains online from body and suspension velocity.
- Presented **~15% lower body acceleration** vs. fixed-gain PID at **IFP 2026**, after major peer-review revisions.

<figure class="figure">
  <a class="figure__frame" href="/images/projects/adaptive-hydraulic-suspension/adaptive-hydraulic-suspension-05-simulink.webp" target="_blank" rel="noopener">
    <img class="figure__media" src="/images/projects/adaptive-hydraulic-suspension/adaptive-hydraulic-suspension-05-simulink.webp" alt="Simulink model of the quarter-car with hydraulic actuator and adaptive control" loading="lazy">
  </a>
  <figcaption class="figure__caption">
    <span class="figure__kind">Simulink</span> Simulink model — electro-hydraulic quarter car with adaptive damping control
  </figcaption>
</figure>

<figure class="figure">
  <a class="figure__frame" href="/images/projects/adaptive-hydraulic-suspension/adaptive-hydraulic-suspension-07-ridecomfort.webp" target="_blank" rel="noopener">
    <img class="figure__media" src="/images/projects/adaptive-hydraulic-suspension/adaptive-hydraulic-suspension-07-ridecomfort.webp" alt="Simulated ride-comfort acceleration response under the adaptive controller" loading="lazy">
  </a>
  <figcaption class="figure__caption">
    <span class="figure__kind">Plot</span> Simulated ride comfort — sprung-mass acceleration settling quickly under the adaptive controller
  </figcaption>
</figure>
