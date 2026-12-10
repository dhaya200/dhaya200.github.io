---
title: "Morphing Quadcopter"
description: "A 600 mm servo-morphing quadcopter whose arms fold to narrow its width 36% — design and simulation only, not flight-tested."
tools: [SolidWorks, Arduino Mega, MPU6050, BLDC, Servos, Control]
order: 8
image: images/projects/morphing-quadcopter/morphing-quadcopter-01-render.webp
gallery:
  - { src: images/projects/morphing-quadcopter/morphing-quadcopter-05-top.webp, caption: "Top view in the wide O formation with propeller discs" }
  - { src: images/projects/morphing-quadcopter/morphing-quadcopter-03-arm.webp, caption: "Arm detail — C-bracket root coupled directly to the servo horn" }
  - { src: images/projects/morphing-quadcopter/morphing-quadcopter-04-board.webp, caption: "Custom flight-controller and power board" }
  - { src: images/projects/morphing-quadcopter/morphing-quadcopter-06-compact.webp, caption: "Built frame — servo-driven arm joints around the flight board" }
youtube:
---

A "Team Alpha" design project: a servo-morphing quadcopter whose four arms rotate in the horizontal plane to switch between a wide O/X formation and a narrow H formation from two transmitter switches. Design and simulation only — it has not been flight-tested.

## Problem

A fixed-geometry quadcopter trades stability against size — a wide frame is stable but bulky, a narrow one agile but twitchy. The goal was a backlash-free morphing mechanism that would let one low-cost, hobby-grade quadcopter change its width without losing stable control.

## Approach

- Direct-drive mechanism: each arm bolts straight to its MG996R servo horn via a C-bracket root — chosen over spur-gear, helical-gear and telescopic concepts through a weighted decision matrix.
- SolidWorks assembly with a 26 mm vertical stagger between alternate arms so the propeller discs can overlap in the full H fold.
- Architected a 250 Hz attitude PID and a 50 Hz morph supervisor on an Arduino Mega + MPU6050, with ESP32 telemetry.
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

- Servo-folded arms narrow the width from 678 mm (O) to 432 mm (H) — −36% (calc).
- Simulated a 1.0 s morph ramp holding yaw disturbance to 0.04° (vs 1.6°) (sim).
- Built for ₹11,400.
- Not flight-tested — design and simulation only.
