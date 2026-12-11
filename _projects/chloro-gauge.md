---
title: "ChloroGauge — Handheld Leaf Chlorophyll Meter"
description: "Team course project: a handheld leaf chlorophyll meter. I designed, soldered and checked its ESP32 sensor board, milled in the VIT lab."
tools: [ESP32, TSL2561, PCB Milling, Soldering, Optical Sensing]
order: 7
image: images/projects/chloro-gauge/chloro-gauge-14-finished.webp
gallery:
  - { src: images/projects/chloro-gauge/chloro-gauge-13-built-board.webp, caption: "The assembled ESP32 sensor board with the TSL2561 light-sensor module" }
  - { src: images/projects/chloro-gauge/chloro-gauge-14-finished.webp, caption: "The finished build with its OLED readout" }
demo: soon
youtube:
slides: soon
---

A team project for the Agricultural Automation course (Oct 2025): a handheld meter that estimates a leaf's chlorophyll content from how much light passes through it.

## My part

- Designed and milled a single-sided ESP32-WROOM-32E sensor board on an EP-42AUTO PCB prototyping machine.
- Hand-soldered and brought up the board: ESP32 module, I²C light-sensor breakout, OLED display and regulator.
- Built the controller board for a team meter estimating leaf chlorophyll from red, blue and 940 nm NIR transmittance.

<figure class="figure figure--photo">
  <a class="figure__frame" href="/images/projects/chloro-gauge/chloro-gauge-12-milled-pcb.webp" target="_blank" rel="noopener">
    <img class="figure__media" src="/images/projects/chloro-gauge/chloro-gauge-12-milled-pcb.webp" alt="The milled ChloroGauge PCB before assembly" loading="lazy">
  </a>
  <figcaption class="figure__caption">
    <span class="figure__kind">PCB</span> The board as milled in the VIT lab, before soldering
  </figcaption>
</figure>

<figure class="figure figure--photo">
  <a class="figure__frame" href="/images/projects/chloro-gauge/chloro-gauge-13-built-board.webp" target="_blank" rel="noopener">
    <img class="figure__media" src="/images/projects/chloro-gauge/chloro-gauge-13-built-board.webp" alt="Assembled ChloroGauge board with ESP32 module and TSL2561 sensor" loading="lazy">
  </a>
  <figcaption class="figure__caption">
    <span class="figure__kind">Prototype</span> Assembled board: ESP32 module and TSL2561 light-sensor module
  </figcaption>
</figure>

<figure class="figure">
  <a class="figure__frame" href="/images/projects/chloro-gauge/chloro-gauge-03-schematic.webp" target="_blank" rel="noopener">
    <img class="figure__media" src="/images/projects/chloro-gauge/chloro-gauge-03-schematic.webp" alt="Early ChloroGauge circuit concept" loading="lazy">
  </a>
  <figcaption class="figure__caption">
    <span class="figure__kind">Schematic</span> Early circuit concept. This is not the circuit used for the final build
  </figcaption>
</figure>

<figure class="figure figure--photo">
  <a class="figure__frame" href="/images/projects/chloro-gauge/chloro-gauge-14-finished.webp" target="_blank" rel="noopener">
    <img class="figure__media" src="/images/projects/chloro-gauge/chloro-gauge-14-finished.webp" alt="Finished ChloroGauge build with OLED display" loading="lazy">
  </a>
  <figcaption class="figure__caption">
    <span class="figure__kind">Prototype</span> The finished build with its OLED readout
  </figcaption>
</figure>
