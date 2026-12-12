---
title: "Gas Monitoring Device"
description: "ToxiGuard: a low-cost toxic-gas monitor built as a team on an ATmega328P with an LCD readout."
tools: [ATmega328P, Gas Sensing, LCD, Embedded]
order: 13
image: images/projects/earlier-projects/earlier-projects-02-gas-poster.webp
gallery:
  - { src: images/projects/earlier-projects/earlier-projects-02-gas-poster.webp, caption: "ToxiGuard gas-monitoring project poster" }
youtube:
---

ToxiGuard, a team project: a low-cost device that monitors for toxic gases and warns on a display and LED.

## Highlights

- Engineered an ATmega328P (16 MHz) gas-leak alarm that samples MQ-series sensors via its 10-bit ADC against preset thresholds.
- Integrated dual MQ sensors and a 16-pin character LCD into a real-time hazard-status display with threshold-triggered alerts.
- Prototyped the full sensor-to-alarm chain on a breadboard, powered from a 12 V → 5 V rail regulated by a 7805.

<figure class="figure figure--photo">
  <a class="figure__frame" href="/images/projects/earlier-projects/earlier-projects-01-gas-detector.webp" target="_blank" rel="noopener">
    <img class="figure__media" src="/images/projects/earlier-projects/earlier-projects-01-gas-detector.webp" alt="ToxiGuard low-cost gas detector breadboard prototype" loading="lazy">
  </a>
  <figcaption class="figure__caption">
    <span class="figure__kind">Prototype</span> ToxiGuard gas monitor: breadboard prototype with sensor, display and LED warning
  </figcaption>
</figure>
