---
title: "Gas Monitoring Device"
seo_description: "ToxiGuard: a low-cost toxic-gas leak monitor built as a team on an ATmega328P, reading dual MQ gas sensors and showing hazard status on an LCD."
seo_title: "ToxiGuard — Low-Cost Toxic-Gas Monitor (ATmega328P)"
description: "ToxiGuard: a low-cost toxic-gas monitor built as a team on an ATmega328P with an LCD readout."
tools: [ATmega328P, Gas Sensing, LCD, Embedded]
keyword: embedded
order: 13
image: images/projects/toxiguard-gas-monitor/toxiguard-02-gas-poster.webp
gallery:
  - { src: images/projects/toxiguard-gas-monitor/toxiguard-02-gas-poster.webp, caption: "ToxiGuard gas-monitoring project poster" }
youtube:
og_image: images/og/toxiguard-gas-monitor.jpg
redirect_from:
  - /projects/earlier-projects/
---

ToxiGuard, a team project: a low-cost device that monitors for toxic gases and warns on a display and LED.

## Highlights

- Engineered an ATmega328P (16 MHz) gas-leak alarm that samples MQ-series sensors via its 10-bit ADC against preset thresholds.
- Integrated dual MQ sensors and a 16-pin character LCD into a real-time hazard-status display with threshold-triggered alerts.
- Prototyped the full sensor-to-alarm chain on a breadboard, powered from a 12 V → 5 V rail regulated by a 7805.

<figure class="figure figure--photo">
  <a class="figure__frame" href="/images/projects/toxiguard-gas-monitor/toxiguard-01-gas-detector.webp" target="_blank" rel="noopener">
    <img width="530" height="450" class="figure__media" src="/images/projects/toxiguard-gas-monitor/toxiguard-01-gas-detector.webp" alt="ToxiGuard breadboard prototype with two MQ gas sensors and a lit character LCD, beside the team's perfboards" loading="lazy">
  </a>
  <figcaption class="figure__caption">
    <span class="figure__kind">Prototype</span> Breadboard build: two MQ sensors, ATmega328P and character LCD, with the team's perfboards alongside
  </figcaption>
</figure>

<div class="figure-pair">
<figure class="figure">
  <a class="figure__frame" href="/images/projects/toxiguard-gas-monitor/toxiguard-03-block-diagram.webp" target="_blank" rel="noopener">
    <img width="450" height="426" class="figure__media" src="/images/projects/toxiguard-gas-monitor/toxiguard-03-block-diagram.webp" alt="Hand-drawn block diagram: MQ sensor analog input to ATmega328P, driving an LCD display and indicators" loading="lazy">
  </a>
  <figcaption class="figure__caption">
    <span class="figure__kind">Diagram</span> MQ sensor → ATmega328P → LCD and indicators
  </figcaption>
</figure>

<figure class="figure">
  <a class="figure__frame" href="/images/projects/toxiguard-gas-monitor/toxiguard-04-circuit-diagram.webp" target="_blank" rel="noopener">
    <img width="676" height="532" class="figure__media" src="/images/projects/toxiguard-gas-monitor/toxiguard-04-circuit-diagram.webp" alt="Hand-drawn circuit diagram: 12 V input through a 7805 regulator, ATmega328P with 16 MHz crystal, 16-pin LCD and MQ sensor" loading="lazy">
  </a>
  <figcaption class="figure__caption">
    <span class="figure__kind">Schematic</span> 12 V → 7805 rail, 16 MHz ATmega328P, 16-pin LCD and MQ sensor
  </figcaption>
</figure>
</div>
