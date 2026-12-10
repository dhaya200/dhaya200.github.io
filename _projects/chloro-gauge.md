---
title: "ChloroGauge — Handheld Leaf Chlorophyll Meter"
description: "A sub-₹3,500 handheld meter that reads a leaf's chlorophyll index from multispectral optical sensing on an ESP32."
tools: [ESP32, KiCad, PCB Milling, Optical Sensing, 3D Printing, Firmware]
order: 7
image: images/projects/chloro-gauge/chloro-gauge-01-device.webp
gallery:
  - { src: images/projects/chloro-gauge/chloro-gauge-02-render.webp, caption: "CAD render of the handheld enclosure" }
  - { src: images/projects/chloro-gauge/chloro-gauge-05-milling.webp, caption: "Custom PCB being milled on the college EP-42AUTO machine" }
  - { src: images/projects/chloro-gauge/chloro-gauge-06-pcb.webp, caption: "The finished ESP32 sensor board" }
  - { src: images/projects/chloro-gauge/chloro-gauge-04-readings.webp, caption: "Devices reading healthy, yellowing and dead leaf samples — CCI tracks chlorophyll content" }
demo: soon
youtube:
slides: soon
---

A portable, non-destructive instrument that measures a leaf's Chlorophyll Content Index (CCI) from multispectral optical sensing — built for an Agricultural Automation course as a low-cost alternative to lab spectrophotometry.

## Problem

Commercial chlorophyll meters and lab spectrophotometry cost several lakhs and aren't field-friendly. The goal was a one-touch handheld device, under ₹5,000, that a grower could point at a leaf and read a chlorophyll index on the spot.

## Approach

- Three independently driven LED channels — blue (468 nm), red (650–700 nm) and a 940 nm near-IR baseline — sequenced in firmware and read through a photodiode.
- An ESP32-centred custom PCB, designed in KiCad and fabricated in-house on the college EP-42AUTO milling machine.
- Controller, sensor, display, buttons and battery integrated into a handheld assembly — iterated across 13 printed enclosures to nail the optical alignment.

<figure class="figure figure--photo">
  <a class="figure__frame" href="/images/projects/chloro-gauge/chloro-gauge-01-device.webp" target="_blank" rel="noopener">
    <img class="figure__media" src="/images/projects/chloro-gauge/chloro-gauge-01-device.webp" alt="Finished handheld ChloroGauge device" loading="lazy">
  </a>
  <figcaption class="figure__caption">
    <span class="figure__kind">Prototype</span> The finished handheld device — one-touch CCI readout on the integrated display
  </figcaption>
</figure>

<figure class="figure">
  <a class="figure__frame" href="/images/projects/chloro-gauge/chloro-gauge-03-schematic.webp" target="_blank" rel="noopener">
    <img class="figure__media" src="/images/projects/chloro-gauge/chloro-gauge-03-schematic.webp" alt="ChloroGauge schematic — LED channels, ESP32 and photodiode front end" loading="lazy">
  </a>
  <figcaption class="figure__caption">
    <span class="figure__kind">Schematic</span> LED driver channels, ESP32 and photodiode front end
  </figcaption>
</figure>

<figure class="figure">
  <a class="figure__frame" href="/images/projects/chloro-gauge/chloro-gauge-11-layout.webp" target="_blank" rel="noopener">
    <img class="figure__media" src="/images/projects/chloro-gauge/chloro-gauge-11-layout.webp" alt="KiCad PCB layout of the ChloroGauge V1.2 board" loading="lazy">
  </a>
  <figcaption class="figure__caption">
    <span class="figure__kind">PCB</span> KiCad layout of the V1.2 board — ESP32 module, LED channels and photodiode front end on a two-layer outline shaped to the enclosure
  </figcaption>
</figure>

<figure class="figure figure--photo">
  <a class="figure__frame" href="/images/projects/chloro-gauge/chloro-gauge-08-board-iterations.webp" target="_blank" rel="noopener">
    <img class="figure__media" src="/images/projects/chloro-gauge/chloro-gauge-08-board-iterations.webp" alt="ChloroGauge PCB iterations from hand-etched copper to fabricated boards" loading="lazy">
  </a>
  <figcaption class="figure__caption">
    <span class="figure__kind">Iterations</span> Board evolution — hand-etched and milled prototypes through to the fabricated V1.2 boards
  </figcaption>
</figure>

<figure class="figure figure--photo">
  <a class="figure__frame" href="/images/projects/chloro-gauge/chloro-gauge-09-enclosure-iterations.webp" target="_blank" rel="noopener">
    <img class="figure__media" src="/images/projects/chloro-gauge/chloro-gauge-09-enclosure-iterations.webp" alt="Labelled 3D-printed ChloroGauge enclosure versions" loading="lazy">
  </a>
  <figcaption class="figure__caption">
    <span class="figure__kind">Iterations</span> Printed enclosure versions, labelled by revision, iterated to fix optical alignment and fit
  </figcaption>
</figure>

## Highlights

- Built to an estimated ~₹3,500 cost — well under the budget target.
- CCI tracked chlorophyll content: high for healthy green leaves, near-zero for yellowed or dead ones.
- Full embedded stack — multispectral optics, custom milled PCB, firmware, and a 3D-printed handheld enclosure.

<figure class="figure figure--photo">
  <a class="figure__frame" href="/images/projects/chloro-gauge/chloro-gauge-10-leaf-trial.webp" target="_blank" rel="noopener">
    <img class="figure__media" src="/images/projects/chloro-gauge/chloro-gauge-10-leaf-trial.webp" alt="ChloroGauge field trial on shade and direct-sun leaf samples" loading="lazy">
  </a>
  <figcaption class="figure__caption">
    <span class="figure__kind">Trial</span> Trial set — leaf samples bagged by age and light exposure (shade vs direct sun) for comparative readings
  </figcaption>
</figure>

<figure class="figure">
  <a class="figure__frame" href="/images/projects/chloro-gauge/chloro-gauge-07-chart.webp" target="_blank" rel="noopener">
    <img class="figure__media" src="/images/projects/chloro-gauge/chloro-gauge-07-chart.webp" alt="Modified CCI scale mapping the index to leaf health" loading="lazy">
  </a>
  <figcaption class="figure__caption">
    <span class="figure__kind">Chart</span> Modified CCI scale mapping the index to leaf health
  </figcaption>
</figure>
