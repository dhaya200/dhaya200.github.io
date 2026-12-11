---
title: "Six-Axis ABB Aristo Robot Repair"
description: "Restored programmed motion on all six axes of a legacy ABB Aristo arm by fixing encoder channels, a shorted gate driver and a gear, with an op-amp → 74HC14 → STM32F103 → 74AHCT125 signal chain."
tools: [STM32F103, Op-Amp Conditioning, 74HC14 Schmitt Trigger, 74AHCT125, Encoders, Gate Drivers]
order: 3
image: images/projects/aristo-manipulator-repair/aristo-manipulator-repair-01-arm.webp
gallery:
  - { src: images/projects/aristo-manipulator-repair/aristo-manipulator-repair-01-arm.webp, caption: "The six-axis ABB Aristo arm back in programmed motion" }
  - { src: images/projects/aristo-manipulator-repair/aristo-manipulator-repair-04-encoder.webp, caption: "Encoder and gear assembly opened up during the repair" }
  - { src: images/projects/aristo-manipulator-repair/aristo-manipulator-repair-05-cabinet.webp, caption: "Controller cabinet during fault diagnosis" }
  - { src: images/projects/aristo-manipulator-repair/aristo-manipulator-repair-07-cro.webp, caption: "Cross-check of the regenerated square wave on an analog CRO" }
  - { src: images/projects/aristo-manipulator-repair/aristo-manipulator-repair-06-diagnosis.webp, caption: "Tracing faults inside the controller cabinet" }
demo: soon
youtube:
---

A VIT lab team project (Dec 2025 – Feb 2026) on a legacy six-axis ABB Aristo arm with failed encoder channels, a shorted gate driver and a damaged gear.

## Problem

The failed encoder channels left the motor drive without usable feedback, and the substitute encoder's signal did not match what the gate-driver logic expected.

## Approach

- Characterised the substitute encoder (469 mVpp, ~38 kHz) against a working channel (5 Vpp, 20 kHz) on an oscilloscope.
- Conditioned it through an op-amp stage, a 74HC14 Schmitt trigger, an STM32F103 and a 74AHCT125 buffer into 5 V gate-driver logic.
- Fixed the shorted gate driver and the gear alongside the encoder channels.

<figure class="figure">
  <a class="figure__frame" href="/images/projects/aristo-manipulator-repair/aristo-manipulator-repair-02-waveform.webp" target="_blank" rel="noopener">
    <img class="figure__media" src="/images/projects/aristo-manipulator-repair/aristo-manipulator-repair-02-waveform.webp" alt="Handheld oscilloscope trace of the substitute encoder signal" loading="lazy">
  </a>
  <figcaption class="figure__caption">
    <span class="figure__kind">Waveform</span> Substitute encoder signal on a handheld oscilloscope — 469 mVpp at 38.16 kHz, 50.43% duty
  </figcaption>
</figure>

## Highlights

- Restored programmed motion on all six axes; the repaired axis runs less smoothly than the original.
- Op-amp → 74HC14 → STM32F103 → 74AHCT125 chain turns a 469 mVpp encoder signal into 5 V gate-driver logic.

<figure class="figure">
  <a class="figure__frame" href="/images/projects/aristo-manipulator-repair/aristo-manipulator-repair-03-stm32.webp" target="_blank" rel="noopener">
    <img class="figure__media" src="/images/projects/aristo-manipulator-repair/aristo-manipulator-repair-03-stm32.webp" alt="STM32F103 Blue Pill signal-conditioning build on perfboard beside a breadboard" loading="lazy">
  </a>
  <figcaption class="figure__caption">
    <span class="figure__kind">Hardware</span> Signal-conditioning build around the STM32F103 (Blue Pill) — part of the 74HC14 → STM32F103 → 74AHCT125 chain feeding the gate driver
  </figcaption>
</figure>
