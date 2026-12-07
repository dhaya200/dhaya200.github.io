---
title: "Six-Axis Aristo Manipulator Repair"
description: "Restored the encoder feedback path of a six-axis manipulator with STM32 signal processing."
tools: [STM32, Signal Processing, Encoders, Motor Drivers]
order: 3
image:
gallery:
#  - { src: images/projects/aristo-manipulator-repair/example.jpg, caption: "Caption here" }
youtube:
#  - dQw4w9WgXcQ
---

A hands-on repair of a six-axis Aristo manipulator whose encoder feedback path had failed. The fix required tracing the fault back to the feedback signal and reconstructing a clean, usable signal for the motor driver.

## Problem

The manipulator's encoder feedback path was no longer delivering a reliable signal, leaving the motor driver without the feedback it needed to operate correctly.

## Approach

- Used STM32-based signal filtering to clean up the encoder feedback.
- Generated a square-wave signal suitable for the motor driver, restoring the feedback path.

<figure class="figure figure--planned">
  <div class="figure__frame figure__frame--empty">
    <span class="figure__note">visual coming</span>
  </div>
  <figcaption class="figure__caption">
    <span class="figure__kind">Waveform</span> Noisy encoder feedback against the reconstructed square-wave output
  </figcaption>
</figure>

## Highlights

- Diagnosed and restored a broken encoder feedback path on a six-axis manipulator.
- Applied STM32-based signal processing and filtering to recover a usable feedback signal.
- Regenerated a square-wave drive signal to interface correctly with the motor driver.

<figure class="figure figure--planned">
  <div class="figure__frame figure__frame--empty">
    <span class="figure__note">visual coming</span>
  </div>
  <figcaption class="figure__caption">
    <span class="figure__kind">Schematic</span> STM32 signal-filtering and square-wave regeneration stage
  </figcaption>
</figure>
