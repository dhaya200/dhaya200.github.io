---
title: "Arduino Flower Rover"
description: "Team build for a college inauguration: an Arduino Mega 2560 rover with encoder feedback, BTS7960 drive and a stepper-actuated blooming flower, run over a FlySky RC link."
tools: [Arduino Mega 2560, BTS7960, Quadrature Encoders, Stepper, FlySky RC, 3D Printing]
keyword: robotics
order: 9
image: images/projects/arduino-flower-rover/arduino-flower-rover-bloom-poster.webp
gallery:
  - { src: images/projects/arduino-flower-rover/arduino-flower-rover-04-electronics.webp, caption: "Arduino Mega 2560 with the hand-wired perfboard control shield" }
  - { src: images/projects/arduino-flower-rover/arduino-flower-rover-03-petals.webp, caption: "The 3D-printed petal mechanism in its open position" }
  - { src: images/projects/arduino-flower-rover/arduino-flower-rover-05-stage.webp, caption: "The rover with the team on stage at the inauguration" }
  - { src: images/projects/arduino-flower-rover/arduino-flower-rover-firmware.webp, caption: "Drive firmware header and live serial output: RC input, PWM, encoder counts and wheel RPM" }
youtube:
og_image: images/og/arduino-flower-rover.jpg
---

A team-built, remote-operated rover for a college inauguration: drive, a mechanical blooming flower, a moving logo, lighting and a humidifier effect on one platform.

## Problem

The inauguration needed a rover an operator could drive and cue live, with a flower that opens on command as the centrepiece.

<figure class="figure figure--fit">
  <div class="figure__frame">
    <video class="figure__media" autoplay loop muted playsinline preload="auto" width="960" height="540" poster="/images/projects/arduino-flower-rover/arduino-flower-rover-bench-poster.webp"><source src="/images/projects/arduino-flower-rover/arduino-flower-rover-bench.mp4" type="video/mp4"></video>
  </div>
  <figcaption class="figure__caption">
    <span class="figure__kind">Bench test</span> Drive bench test: RC stick → BTS7960 driver → motor → encoder → live RPM on the serial monitor
  </figcaption>
</figure>

## Highlights

- Developed Arduino Mega 2560 firmware mapping 2 FlySky RC channels to differential drive via dual BTS7960 drivers.
- Instrumented the drive with **quadrature encoders**, logging wheel RPM over serial; verified at ~38 RPM.
- Fabricated a stepper-actuated, 3D-printed blooming flower with RGB and mist effects; debuted it at a VIT inauguration.

## Result

<figure class="figure figure--fit">
  <div class="figure__frame">
    <video class="figure__media" autoplay loop muted playsinline preload="auto" poster="/images/projects/arduino-flower-rover/arduino-flower-rover-bloom-poster.webp"><source src="/images/projects/arduino-flower-rover/arduino-flower-rover-bloom.mp4" type="video/mp4"></video>
  </div>
  <figcaption class="figure__caption">
    <span class="figure__kind">Result</span> The flower opening on command, with RGB lighting and mist
  </figcaption>
</figure>
