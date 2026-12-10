---
title: "Six-Axis ABB Aristo Robot Repair"
description: "Recommissioned a legacy six-axis ABB Aristo robot — failed encoder channels, a gate driver and a gear — with a 74HC14 → STM32F103 → 74AHCT125 signal chain."
tools: [STM32F103, 74HC14 Schmitt Trigger, 74AHCT125, Encoders, Gate Drivers]
order: 3
image: images/projects/aristo-manipulator-repair/aristo-manipulator-repair-01-arm.webp
gallery:
  - { src: images/projects/aristo-manipulator-repair/aristo-manipulator-repair-01-arm.webp, caption: "The recommissioned six-axis ABB Aristo manipulator back in operation" }
  - { src: images/projects/aristo-manipulator-repair/aristo-manipulator-repair-04-encoder.webp, caption: "Encoder and gear assembly opened up during the repair" }
  - { src: images/projects/aristo-manipulator-repair/aristo-manipulator-repair-05-cabinet.webp, caption: "Controller cabinet during fault diagnosis" }
  - { src: images/projects/aristo-manipulator-repair/aristo-manipulator-repair-07-cro.webp, caption: "Cross-check of the regenerated square wave on an analog CRO" }
  - { src: images/projects/aristo-manipulator-repair/aristo-manipulator-repair-06-diagnosis.webp, caption: "Tracing faults inside the controller cabinet" }
demo: soon
youtube:
---

A VIT lab team project (Dec 2025 – Feb 2026) to recommission a legacy six-axis ABB Aristo robot: two encoder channels, a gate driver and a gear had failed. The fix required tracing the fault back to the feedback signal and delivering clean logic to the motor gate driver.

## Problem

Two of the robot's encoder channels had failed, along with a gate driver and a gear, leaving the motor drive without the feedback it needed to operate correctly.

## Approach

- Measured the substitute encoder signal at 469 mVpp / 38.16 kHz (50.43% duty) on a handheld oscilloscope.
- Replaced a failed encoder and conditioned its mismatched signal: an op-amp gain stage to lift the low-amplitude waveform and cut noise, a 74HC14 Schmitt trigger, then an STM32F103 driving 5 V logic (via a 74AHCT125) to the gate driver.

<figure class="figure">
  <a class="figure__frame" href="/images/projects/aristo-manipulator-repair/aristo-manipulator-repair-02-waveform.webp" target="_blank" rel="noopener">
    <img class="figure__media" src="/images/projects/aristo-manipulator-repair/aristo-manipulator-repair-02-waveform.webp" alt="Handheld oscilloscope trace of the substitute encoder signal" loading="lazy">
  </a>
  <figcaption class="figure__caption">
    <span class="figure__kind">Waveform</span> Substitute encoder signal on a handheld oscilloscope — 469 mVpp at 38.16 kHz, 50.43% duty
  </figcaption>
</figure>

## Highlights

- Recommissioned a legacy six-axis ABB Aristo robot (2 failed encoder channels, a gate driver and a gear); all six axes ran again, the repaired axis less smoothly than the original.
- Schmitt-trigger cleanup on the 74HC14, an STM32F103 in between, and a 74AHCT125 buffer driving 5 V logic into the gate driver.

<figure class="figure">
  <a class="figure__frame" href="/images/projects/aristo-manipulator-repair/aristo-manipulator-repair-03-stm32.webp" target="_blank" rel="noopener">
    <img class="figure__media" src="/images/projects/aristo-manipulator-repair/aristo-manipulator-repair-03-stm32.webp" alt="STM32F103 Blue Pill signal-conditioning build on perfboard beside a breadboard" loading="lazy">
  </a>
  <figcaption class="figure__caption">
    <span class="figure__kind">Hardware</span> Signal-conditioning build around the STM32F103 (Blue Pill) — part of the 74HC14 → STM32F103 → 74AHCT125 chain feeding the gate driver
  </figcaption>
</figure>
