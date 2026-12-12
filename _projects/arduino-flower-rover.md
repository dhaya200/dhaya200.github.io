---
title: "Arduino Flower Rover"
description: "Team build for a college inauguration: an Arduino Mega 2560 rover with encoder odometry, BTS7960 drive and a stepper-actuated blooming flower, run over a FlySky RC link."
tools: [Arduino Mega 2560, BTS7960, Quadrature Encoders, Stepper, FlySky RC, 3D Printing]
order: 9
image: images/projects/arduino-flower-rover/arduino-flower-rover-01-rover.webp
gallery:
  - { src: images/projects/arduino-flower-rover/arduino-flower-rover-03-petals.webp, caption: "The multi-petal flower mechanism in its open position" }
  - { src: images/projects/arduino-flower-rover/arduino-flower-rover-04-electronics.webp, caption: "Arduino Mega and the custom control board" }
  - { src: images/projects/arduino-flower-rover/arduino-flower-rover-05-stage.webp, caption: "The rover with the team on stage at the inauguration" }
  - { src: images/projects/arduino-flower-rover/arduino-flower-rover-06-assembly.webp, caption: "Fitting the flower mechanism onto the sheet-metal chassis" }
demo: soon
youtube:
---

A team-built, remote-operated rover for a college inauguration: drive, a mechanical blooming flower, a moving logo, lighting and a humidifier effect on one platform.

## Problem

The inauguration needed a rover an operator could drive and cue live, with a flower that opens on command as the centrepiece.

<figure class="figure figure--photo">
  <a class="figure__frame" href="/images/projects/arduino-flower-rover/arduino-flower-rover-01-rover.webp" target="_blank" rel="noopener">
    <img class="figure__media" src="/images/projects/arduino-flower-rover/arduino-flower-rover-01-rover.webp" alt="Finished flower rover, lit, flower closed" loading="lazy">
  </a>
  <figcaption class="figure__caption">
    <span class="figure__kind">Prototype</span> The finished rover with the flower closed, lighting on
  </figcaption>
</figure>

<figure class="figure figure--photo">
  <a class="figure__frame" href="/images/projects/arduino-flower-rover/arduino-flower-rover-02-bloom.webp" target="_blank" rel="noopener">
    <img class="figure__media" src="/images/projects/arduino-flower-rover/arduino-flower-rover-02-bloom.webp" alt="Rover with the flower bloomed open" loading="lazy">
  </a>
  <figcaption class="figure__caption">
    <span class="figure__kind">Demo</span> The flower bloomed open on command
  </figcaption>
</figure>

## Highlights

- Developed Arduino Mega 2560 firmware mapping 2 FlySky RC channels to differential drive via dual BTS7960 drivers.
- Implemented dual quadrature-encoder odometry computing per-wheel RPM and distance; bench-verified at ~38 RPM.
- Built a stepper-actuated, 3D-printed blooming flower with RGB and mist effects; ran it live at a VIT inauguration.
