---
title: "LLC vs Flyback Isolated DC-DC Design Study"
description: "Independent study: a half-bridge LLC and a CCM flyback designed to one 400 V → 48 V, 300 W spec and modelled in MATLAB/Simscape Electrical: 98.35% vs 94.81% full-load efficiency (sim)."
tools: [MATLAB/Simscape Electrical, LLC Resonant Converter, Flyback, ZVS, Loss Modelling]
order: 1.5
image: images/projects/llc-flyback-study/llc-flyback-study-01-efficiency.webp
gallery:
  - { src: images/projects/llc-flyback-study/llc-flyback-study-04-loss.webp, caption: "Loss breakdown at 300 W: LLC 5.05 W vs flyback 16.46 W (sim)" }
  - { src: images/projects/llc-flyback-study/llc-flyback-study-06-flux.webp, caption: "Transformer core flux density at 300 W (sim)" }
youtube:
---

An independent design study (Dec 2026): two isolated DC-DC converters designed to the same 400 V → 48 V, 300 W specification and compared on efficiency and losses. Simulation only; no hardware has been built.

## Approach

- Designed a half-bridge LLC (Ln = 7, 33:8, 100 kHz, IPP60R180P7) and a CCM flyback (ETD44, RCD clamp) for 300 W.
- Modelled both in MATLAB/Simscape Electrical with loss post-processing: RDS(on) at 100 °C, switching overlap and iGSE core loss.

<figure class="figure">
  <a class="figure__frame" href="/images/projects/llc-flyback-study/llc-flyback-study-02-model.webp" target="_blank" rel="noopener">
    <img class="figure__media" src="/images/projects/llc-flyback-study/llc-flyback-study-02-model.webp" alt="Simulink model of the half-bridge LLC converter" loading="lazy">
  </a>
  <figcaption class="figure__caption">
    <span class="figure__kind">Simulink</span> Half-bridge LLC model
  </figcaption>
</figure>

<figure class="figure">
  <a class="figure__frame" href="/images/projects/llc-flyback-study/llc-flyback-study-01-efficiency.webp" target="_blank" rel="noopener">
    <img class="figure__media" src="/images/projects/llc-flyback-study/llc-flyback-study-01-efficiency.webp" alt="Efficiency versus load for the LLC and flyback converters" loading="lazy">
  </a>
  <figcaption class="figure__caption">
    <span class="figure__kind">Plot</span> Efficiency vs load, 400 V → 48 V: Simulink results with the Python reference overlaid (sim)
  </figcaption>
</figure>

<figure class="figure">
  <a class="figure__frame" href="/images/projects/llc-flyback-study/llc-flyback-study-03-waveforms.webp" target="_blank" rel="noopener">
    <img class="figure__media" src="/images/projects/llc-flyback-study/llc-flyback-study-03-waveforms.webp" alt="LLC waveforms at 300 W" loading="lazy">
  </a>
  <figcaption class="figure__caption">
    <span class="figure__kind">Waveform</span> LLC at 300 W: half-bridge node, near-sinusoidal tank current with the magnetizing current that gives ZVS, resonant-capacitor voltage, 48 V output (sim)
  </figcaption>
</figure>

<figure class="figure">
  <a class="figure__frame" href="/images/projects/llc-flyback-study/llc-flyback-study-07-flyback.webp" target="_blank" rel="noopener">
    <img class="figure__media" src="/images/projects/llc-flyback-study/llc-flyback-study-07-flyback.webp" alt="Flyback waveforms at 300 W" loading="lazy">
  </a>
  <figcaption class="figure__caption">
    <span class="figure__kind">Waveform</span> Flyback at 300 W: hard-switched node with clamp plateau, CCM primary and secondary currents, 48 V output (sim)
  </figcaption>
</figure>

## Highlights

- 98.35% vs 94.81% efficiency at full load (sim).
- 96.1% vs 89.0% efficiency at 20% load (sim).
- ZVS held at a 56% current margin (sim).
