---
title: "Morphing Quadcopter"
description: "A team-designed servo-morphing quadcopter, modelled in SolidWorks and 3D-printed, with an ESP32 + GPS + IMU flight board. Simulation only, not flight-tested."
tools: [SolidWorks, 3D Printing, ESP32, GPS, IMU, Servos, Buck Converters]
keyword: robotics
order: 8
image: images/projects/morphing-quadcopter/morphing-quadcopter-10-card-cut.webp
youtube:
og_image: images/og/morphing-quadcopter.jpg
---

A "Team Alpha" design project: a servo-morphing quadcopter whose four arms rotate in the horizontal plane to switch between a wide X formation and a narrow H formation from two transmitter switches. I co-designed it in SolidWorks, printed the frame and built the flight-controller board. Flight behaviour has been tested in simulation only; it has not flown.

## Problem

A fixed-geometry quadcopter trades stability against size: a wide frame is stable but bulky, a narrow one agile but twitchy. The goal was a backlash-free morphing mechanism that would let one low-cost, hobby-grade quadcopter change its width without losing stable control.

## Approach

- Direct-drive mechanism: each arm bolts straight to its servo horn, chosen over spur-gear, helical-gear and telescopic concepts through a weighted decision matrix.
- SolidWorks assembly with a 26 mm vertical stagger between alternate arms so the propeller discs can overlap in the full H fold.
- Built the flight-controller board on perfboard: an ESP32 with GPS and an IMU, with buck converters on the servo supply.
- A Python time-domain yaw simulation and hand calculations of arm stress backed the design before the build.

<figure class="figure figure--fit">
  <a class="figure__frame" href="/images/projects/morphing-quadcopter/morphing-quadcopter-08-frame-morph-cut.webp" target="_blank" rel="noopener">
    <img width="642" height="820" class="figure__media" src="/images/projects/morphing-quadcopter/morphing-quadcopter-08-frame-morph-cut.webp" alt="3D-printed morphing quadcopter frame with servos, motors and the flight board" loading="lazy">
  </a>
  <figcaption class="figure__caption">
    <span class="figure__kind">Prototype</span> Printed frame, left arms folded toward H. Not yet flown.
  </figcaption>
</figure>

<div class="figure-pair" style="--cell: 5 / 3">
<figure class="figure">
  <a class="figure__frame" href="/images/projects/morphing-quadcopter/morphing-quadcopter-07-fc-board-cut.webp" target="_blank" rel="noopener">
    <img width="838" height="483" class="figure__media" src="/images/projects/morphing-quadcopter/morphing-quadcopter-07-fc-board-cut.webp" alt="Flight-controller perfboard with ESP32, GPS module, IMU and buck converters" loading="lazy">
  </a>
  <figcaption class="figure__caption">
    <span class="figure__kind">Hardware</span> Board front: ESP32, GPS module, IMU and Mini-360 buck converters for the servo supply
  </figcaption>
</figure>

<figure class="figure">
  <a class="figure__frame" href="/images/projects/morphing-quadcopter/morphing-quadcopter-09-board-back-cut.webp" target="_blank" rel="noopener">
    <img width="1158" height="713" class="figure__media" src="/images/projects/morphing-quadcopter/morphing-quadcopter-09-board-back-cut.webp" alt="Back of the flight-controller perfboard showing hand-routed solder traces" loading="lazy">
  </a>
  <figcaption class="figure__caption">
    <span class="figure__kind">Hardware</span> Board back: hand-routed solder traces
  </figcaption>
</figure>
</div>

<figure class="figure">
  <a class="figure__frame" href="/images/projects/morphing-quadcopter/morphing-quadcopter-10-width-vs-fold.webp" target="_blank" rel="noopener">
    <img width="1344" height="684" class="figure__media" src="/images/projects/morphing-quadcopter/morphing-quadcopter-10-width-vs-fold.webp" alt="Plot of overall width against servo fold angle, from 678 mm to 432 mm" loading="lazy">
  </a>
  <figcaption class="figure__caption">
    <span class="figure__kind">Team analysis</span> Design geometry: width falls from 678 to 432 mm; propeller discs overlap beyond 30.7°, relying on the 26 mm stagger
  </figcaption>
</figure>

<figure class="figure">
  <a class="figure__frame" href="/images/projects/morphing-quadcopter/morphing-quadcopter-11-yaw-sim.webp" target="_blank" rel="noopener">
    <img width="1344" height="684" class="figure__media" src="/images/projects/morphing-quadcopter/morphing-quadcopter-11-yaw-sim.webp" alt="Simulated body yaw angle for 0.13 s, 0.5 s and 1 s morph ramps" loading="lazy">
  </a>
  <figcaption class="figure__caption">
    <span class="figure__kind">Team simulation</span> With one servo 50 ms late, a 1 s ramp holds yaw to 0.04°, against 1.6° at full servo speed
  </figcaption>
</figure>

<figure class="figure">
  <a class="figure__frame" href="/images/projects/morphing-quadcopter/morphing-quadcopter-01-render.webp" target="_blank" rel="noopener">
    <img width="1400" height="813" class="figure__media" src="/images/projects/morphing-quadcopter/morphing-quadcopter-01-render.webp" alt="Isometric CAD render of the morphing quadcopter design" loading="lazy">
  </a>
  <figcaption class="figure__caption">
    <span class="figure__kind">Team CAD</span> SolidWorks design with truss arms; the printed prototype uses flat solid arms
  </figcaption>
</figure>

## Highlights

- Co-designed a direct-drive servo-morphing quadcopter in **SolidWorks**, cutting width 36% (678 → 432 mm), X to H layout.
- Assembled an ESP32 flight-controller board integrating GPS, an IMU and buck-converter servo rails on a 3D-printed airframe.
- Predicted a 40× cut in worst-case yaw disturbance (1.6° → 0.04°) by simulating a 1.0 s morph ramp under 50 ms servo lag.
