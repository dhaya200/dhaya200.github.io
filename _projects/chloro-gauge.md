---
title: "ChloroGauge — Handheld Leaf Chlorophyll Meter"
seo_title: "ChloroGauge Leaf Chlorophyll Meter · Dhayaanandan Saravanane"
description: "Team course project: a handheld leaf chlorophyll meter. I designed, soldered and checked its ESP32 sensor board, milled in the VIT lab."
tools: [ESP32, TSL2561, PCB Milling, Soldering, Optical Sensing]
keyword: embedded
order: 7
image: images/projects/chloro-gauge/chloro-gauge-15-card-cut.webp
og_image: images/og/chloro-gauge.jpg
---

A team project for the Agricultural Automation course (Oct 2025): a handheld meter that estimates a leaf's chlorophyll content from how much light passes through it.

## My Contributions

- Designed and milled a single-sided ESP32-WROOM-32E sensor board on an EP-42AUTO PCB prototyping machine.
- Hand-soldered and brought up the board: ESP32 module, I²C light-sensor breakout, OLED display and regulator.
- Built the controller board for a team meter estimating leaf chlorophyll from red, blue and 940 nm NIR transmittance.

<figure class="figure figure--photo">
  <a class="figure__frame" href="/images/projects/chloro-gauge/chloro-gauge-11-milling-machine.webp" target="_blank" rel="noopener">
    <img width="1200" height="1200" class="figure__media" src="/images/projects/chloro-gauge/chloro-gauge-11-milling-machine.webp" alt="Scientech EP-42AUTO PCB prototyping machine in the VIT lab" loading="lazy">
  </a>
  <figcaption class="figure__caption">
    <span class="figure__kind">Lab</span> EP-42AUTO PCB prototyping machine in the VIT lab, used to mill the board
  </figcaption>
</figure>

<div class="figure-pair figure-pair--trio">
<figure class="figure">
  <a class="figure__frame" href="/images/projects/chloro-gauge/chloro-gauge-12-milled-pcb-cut.webp" target="_blank" rel="noopener">
    <img width="900" height="1600" class="figure__media" src="/images/projects/chloro-gauge/chloro-gauge-12-milled-pcb-cut.webp" alt="The milled single-sided ChloroGauge board before soldering" loading="lazy">
  </a>
  <figcaption class="figure__caption">
    <span class="figure__kind">PCB</span> Milled, before soldering
  </figcaption>
</figure>
<figure class="figure">
  <a class="figure__frame" href="/images/projects/chloro-gauge/chloro-gauge-13-built-board.webp" target="_blank" rel="noopener">
    <img width="900" height="1600" class="figure__media" src="/images/projects/chloro-gauge/chloro-gauge-13-built-board.webp" alt="Assembled board with ESP32-WROOM-32E module and light-sensor breakout" loading="lazy">
  </a>
  <figcaption class="figure__caption">
    <span class="figure__kind">Prototype</span> Assembled: ESP32 and light sensor
  </figcaption>
</figure>
<figure class="figure">
  <a class="figure__frame" href="/images/projects/chloro-gauge/chloro-gauge-14-powered-cut.webp" target="_blank" rel="noopener">
    <img width="900" height="1600" class="figure__media" src="/images/projects/chloro-gauge/chloro-gauge-14-powered-cut.webp" alt="Back of the board powered on with the OLED display lit" loading="lazy">
  </a>
  <figcaption class="figure__caption">
    <span class="figure__kind">Prototype</span> Powered on: OLED lit
  </figcaption>
</figure>
</div>
