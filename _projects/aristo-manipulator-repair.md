---
title: "Six-Axis MTAB Aristo Robot Repair"
description: "Recommissioned a legacy six-axis MTAB Aristo arm without OEM spares, conditioning a substitute encoder through an op-amp → 74HC14 → STM32F103 → 74AHCT125 chain."
tools: [STM32F103, Op-Amp Conditioning, 74HC14 Schmitt Trigger, 74AHCT125, Encoders, Servo Drives, Oscilloscope]
order: 3
image: images/projects/aristo-manipulator-repair/aristo-manipulator-repair-01-arm.webp
gallery:
  - { src: images/projects/aristo-manipulator-repair/aristo-manipulator-repair-01-arm.webp, caption: "The six-axis MTAB Aristo arm back in programmed motion" }
  - { src: images/projects/aristo-manipulator-repair/aristo-manipulator-repair-04-encoder.webp, caption: "Optical encoder opened up during the repair" }
  - { src: images/projects/aristo-manipulator-repair/aristo-manipulator-repair-05-cabinet.webp, caption: "Controller cabinet during fault diagnosis" }
  - { src: images/projects/aristo-manipulator-repair/aristo-manipulator-repair-07-cro.webp, caption: "Cross-check of the regenerated square wave on an analog CRO" }
  - { src: images/projects/aristo-manipulator-repair/aristo-manipulator-repair-06-diagnosis.webp, caption: "Tracing faults inside the controller cabinet" }
demo: soon
youtube:
---

A VIT lab team project (Dec 2025 – Feb 2026) on a legacy six-axis MTAB Aristo arm with two failed encoder channels, a shorted gate driver and a damaged gear.

- **Recommissioned** a legacy **six-axis** MTAB Aristo arm without OEM spares, restoring programmed motion on **all 6 axes**.
- **Diagnosed** two failed encoder channels and benchmarked a substitute on an oscilloscope (**469 mVpp at 38 kHz** vs **5 Vpp at 20 kHz**).
- **Engineered** an **op-amp → 74HC14 → STM32F103 → 74AHCT125** conditioning chain to feed clean **5 V** encoder signals to the servo drives.

<figure class="figure">
  <a class="figure__frame" href="/images/projects/aristo-manipulator-repair/aristo-manipulator-repair-02-waveform.webp" target="_blank" rel="noopener">
    <img class="figure__media" src="/images/projects/aristo-manipulator-repair/aristo-manipulator-repair-02-waveform.webp" alt="Handheld oscilloscope trace of the substitute encoder signal" loading="lazy">
  </a>
  <figcaption class="figure__caption">
    <span class="figure__kind">Waveform</span> Substitute encoder signal on a handheld oscilloscope — 469 mVpp at 38.16 kHz, 50.43% duty
  </figcaption>
</figure>

<figure class="figure">
  <a class="figure__frame" href="/images/projects/aristo-manipulator-repair/aristo-manipulator-repair-03-stm32.webp" target="_blank" rel="noopener">
    <img class="figure__media" src="/images/projects/aristo-manipulator-repair/aristo-manipulator-repair-03-stm32.webp" alt="STM32F103 Blue Pill signal-conditioning build on perfboard beside a breadboard" loading="lazy">
  </a>
  <figcaption class="figure__caption">
    <span class="figure__kind">Hardware</span> Signal-conditioning build around the STM32F103 (Blue Pill), part of the chain feeding the servo drive's encoder input
  </figcaption>
</figure>

The repaired axis runs, though less smoothly than the original encoder allowed.
