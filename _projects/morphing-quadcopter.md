---
title: "Morphing Quadcopter"
description: "A 600 mm servo-morphing quadcopter, recreated in SolidWorks and 3D-printed, with an ESP32 + GPS + IMU flight board. Simulation only, not flight-tested."
tools: [SolidWorks, 3D Printing, ESP32, GPS, IMU, Servos, Buck Converters]
order: 8
image: images/projects/morphing-quadcopter/morphing-quadcopter-01-render.webp
gallery:
  - { src: images/projects/morphing-quadcopter/morphing-quadcopter-05-top.webp, caption: "Top view in the wide O formation with propeller discs" }
  - { src: images/projects/morphing-quadcopter/morphing-quadcopter-03-arm.webp, caption: "Arm detail — C-bracket root coupled directly to the servo horn" }
  - { src: images/projects/morphing-quadcopter/morphing-quadcopter-07-fc-board.webp, caption: "Flight-controller board: ESP32 with GPS and IMU, and buck converters for the servo rails" }
  - { src: images/projects/morphing-quadcopter/morphing-quadcopter-04-board.webp, caption: "Custom flight-controller and power board" }
  - { src: images/projects/morphing-quadcopter/morphing-quadcopter-06-compact.webp, caption: "Built frame — servo-driven arm joints around the flight board" }
youtube:
---

A "Team Alpha" design project: a servo-morphing quadcopter whose four arms rotate in the horizontal plane to switch between a wide O/X formation and a narrow H formation from two transmitter switches. I recreated the existing design in SolidWorks, printed it, and built the flight-controller board. Flight behaviour has been tested in simulation only; it has not flown.

## Problem

A fixed-geometry quadcopter trades stability against size: a wide frame is stable but bulky, a narrow one agile but twitchy. The goal was a backlash-free morphing mechanism that would let one low-cost, hobby-grade quadcopter change its width without losing stable control.

## Approach

- Direct-drive mechanism: each arm bolts straight to its MG996R servo horn via a C-bracket root — chosen over spur-gear, helical-gear and telescopic concepts through a weighted decision matrix.
- SolidWorks assembly with a 26 mm vertical stagger between alternate arms so the propeller discs can overlap in the full H fold.
- Built the flight-controller board on perfboard: an ESP32 with GPS and an MPU IMU, with the three servos each powered from a separate 7.4 V buck converter.
- Python time-domain yaw simulation and a SolidWorks structural study backed the design before the build.

<figure class="figure">
  <a class="figure__frame" href="/images/projects/morphing-quadcopter/morphing-quadcopter-01-render.webp" target="_blank" rel="noopener">
    <img class="figure__media" src="/images/projects/morphing-quadcopter/morphing-quadcopter-01-render.webp" alt="Isometric CAD render of the morphing quadcopter" loading="lazy">
  </a>
  <figcaption class="figure__caption">
    <span class="figure__kind">CAD</span> Isometric view of the body tray and truss arms
  </figcaption>
</figure>

<figure class="figure figure--photo">
  <a class="figure__frame" href="/images/projects/morphing-quadcopter/morphing-quadcopter-02-prototype.webp" target="_blank" rel="noopener">
    <img class="figure__media" src="/images/projects/morphing-quadcopter/morphing-quadcopter-02-prototype.webp" alt="Physical morphing-arm prototype with servos" loading="lazy">
  </a>
  <figcaption class="figure__caption">
    <span class="figure__kind">Prototype</span> Physical build — folding arms driven directly by the servos
  </figcaption>
</figure>

## Highlights

- Engineered a direct-drive servo-morphing quadcopter in SolidWorks, narrowing its width 36% (678 → 432 mm) from X to H layout.
- Built an ESP32 flight-controller board integrating GPS, an IMU and buck-converter servo rails on a 3D-printed airframe.
- Simulated a 1.0 s synchronised morph ramp that cut worst-case yaw disturbance 40× (1.6° → 0.04°) under a 50 ms servo lag.
