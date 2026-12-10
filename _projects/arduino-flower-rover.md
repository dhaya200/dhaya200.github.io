---
title: "Blooming-Flower Event Rover"
description: "A remote-operated Arduino rover with a motorised blooming flower, built for a college inauguration."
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

A wheeled, remotely operated display rover built for a college inauguration — combining drive, a mechanical blooming flower, a moving logo, lighting and atmospheric effects into one show piece.

## Problem

The inauguration needed an event-ready rover that an operator could drive and trigger on cue, with a flower that opens on command as the centrepiece of the demonstration.

## Approach

- I designed the full control PCB around an Arduino Mega: two motor drivers for the left and right drive sides, a stepper driver for the flower, plus servo, humidifier and RGB-LED outputs.
- A stepper motor and driver actuate the flower-opening mechanism; a servo swings the logo from 0° to 90°.
- A FlySky 10-channel transmitter/receiver gives the operator control.
- RGB lighting and a humidifier add presentation effects, while a thermal sensor watches battery temperature.

<figure class="figure figure--photo">
  <a class="figure__frame" href="/images/projects/arduino-flower-rover/arduino-flower-rover-01-rover.webp" target="_blank" rel="noopener">
    <img class="figure__media" src="/images/projects/arduino-flower-rover/arduino-flower-rover-01-rover.webp" alt="Finished blooming-flower rover, lit, flower closed" loading="lazy">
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

- One operator-controlled platform tying together drive, a blooming-flower mechanism, a moving logo and lighting effects.
- Stepper, servo and dual motor-drive control sequenced from an Arduino Mega over a 10-channel RC link.
- Performed its sequence reliably — a successful demonstration at the college inauguration.
