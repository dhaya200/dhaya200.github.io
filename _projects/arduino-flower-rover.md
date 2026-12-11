---
title: "Arduino Flower Rover"
description: "Team build for a college inauguration: I designed the Arduino Mega control PCB for a remote-operated rover with a motorised blooming flower, run over a FlySky 10-channel RC link."
tools: [Arduino Mega, Stepper, Servo, RC Control, Custom PCB]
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

## Approach

- Designed the control PCB around an Arduino Mega, with two drive-motor drivers and a stepper driver for the flower mechanism.
- Integrated a logo servo (0° to 90°), RGB lighting, a humidifier and battery-temperature sensing.
- Ran everything over a FlySky 10-channel RC link.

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

- Arduino Mega control PCB with two drive-motor drivers and a stepper driver for the flower.
- Logo servo, RGB lighting, humidifier and battery-temperature sensing over a 10-channel RC link.
- Performed its full routine live at the college inauguration.
