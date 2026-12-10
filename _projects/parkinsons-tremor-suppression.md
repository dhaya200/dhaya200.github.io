---
title: "Parkinson's Tremor Suppression Device"
description: "A tremor-suppression glove: an ESP32-C3 reads an MPU6050 at 1 kHz and drives a hand-wound voice-coil actuator."
tools: [IMU, Voice-Coil Actuator, H-Bridge, Embedded, Firmware]
order: 1
image: images/projects/parkinsons-tremor-suppression/parkinsons-tremor-suppression-01-glove.webp
gallery:
  - { src: images/projects/parkinsons-tremor-suppression/parkinsons-tremor-suppression-02-board.webp, caption: "Control board and discrete drive electronics" }
  - { src: images/projects/parkinsons-tremor-suppression/parkinsons-tremor-suppression-03-glove-side.webp, caption: "Actuator and electronics mounted on the forearm strap" }
demo: soon
youtube:
slides: soon
---

Final-year capstone, team of 3 (guide: Dr. Karunamurthy K): a wearable glove that senses involuntary hand tremor and drives a voice-coil actuator against it. The work spans mechanical design, motion sensing, drive electronics, and embedded firmware.

## Problem

Parkinsonian tremor degrades fine motor control and everyday independence. The goal was a compact, self-contained system that could detect tremor in real time and generate an opposing mechanical force to suppress it.

## Approach

- An ESP32-C3 reads an MPU6050 IMU at 1 kHz and drives a hand-wound voice-coil actuator.
- The prototype currently runs on an HR4988 (A4988-type) driver; a 20 kHz 4× IRF3205 / ISL83202 H-bridge was built after 3 driver ICs fell short (integration pending).
- Measured a 0.35 ms coil response at 11.1 V; force analysis puts the actuator at 3.7–7.5% of the force required (calc).

<figure class="figure">
  <a class="figure__frame" href="/images/projects/parkinsons-tremor-suppression/parkinsons-tremor-suppression-07-architecture.webp" target="_blank" rel="noopener">
    <img class="figure__media" src="/images/projects/parkinsons-tremor-suppression/parkinsons-tremor-suppression-07-architecture.webp" alt="Functional architecture block diagram of the tremor-suppression device" loading="lazy">
  </a>
  <figcaption class="figure__caption">
    <span class="figure__kind">Diagram</span> Functional architecture — IMU sensing through signal processing to the H-bridge voice-coil driver
  </figcaption>
</figure>

<figure class="figure">
  <a class="figure__frame" href="/images/projects/parkinsons-tremor-suppression/parkinsons-tremor-suppression-08-psd.webp" target="_blank" rel="noopener">
    <img class="figure__media" src="/images/projects/parkinsons-tremor-suppression/parkinsons-tremor-suppression-08-psd.webp" alt="Welch PSD and spectrogram of the sensed tremor" loading="lazy">
  </a>
  <figcaption class="figure__caption">
    <span class="figure__kind">Plot</span> Welch PSD and spectrogram of the sensed tremor — the 3–12 Hz band shows as a bright horizontal band
  </figcaption>
</figure>

<figure class="figure">
  <a class="figure__frame" href="/images/projects/parkinsons-tremor-suppression/parkinsons-tremor-suppression-05-hbridge.webp" target="_blank" rel="noopener">
    <img class="figure__media" src="/images/projects/parkinsons-tremor-suppression/parkinsons-tremor-suppression-05-hbridge.webp" alt="Discrete full H-bridge schematic for the voice-coil actuator" loading="lazy">
  </a>
  <figcaption class="figure__caption">
    <span class="figure__kind">Schematic</span> Discrete IRF3205 full H-bridge with ISL83202 gate driver — built; integration with the glove pending
  </figcaption>
</figure>

<figure class="figure">
  <a class="figure__frame" href="/images/projects/parkinsons-tremor-suppression/parkinsons-tremor-suppression-06-suppression.webp" target="_blank" rel="noopener">
    <img class="figure__media" src="/images/projects/parkinsons-tremor-suppression/parkinsons-tremor-suppression-06-suppression.webp" alt="Simulated wrist angle with tremor suppression off versus on" loading="lazy">
  </a>
  <figcaption class="figure__caption">
    <span class="figure__kind">Waveform</span> Simulated wrist angle with suppression off vs on — 50.6% tremor reduction at 5.5 Hz in an ideal closed-loop simulation, not measured on the glove
  </figcaption>
</figure>

## Highlights

- Glove built around an ESP32-C3, an MPU6050 at 1 kHz and a hand-wound voice-coil actuator.
- 20 kHz 4× IRF3205 / ISL83202 H-bridge built (integration pending); 99.2% vs 73.9% conduction efficiency against an A4988-type driver (calc; conduction losses only).
- 0.35 ms measured coil response at 11.1 V on the HR4988 driver.

<figure class="figure figure--photo">
  <a class="figure__frame" href="/images/projects/parkinsons-tremor-suppression/parkinsons-tremor-suppression-01-glove.webp" target="_blank" rel="noopener">
    <img class="figure__media" src="/images/projects/parkinsons-tremor-suppression/parkinsons-tremor-suppression-01-glove.webp" alt="Assembled wearable tremor-suppression glove worn on the hand" loading="lazy">
  </a>
  <figcaption class="figure__caption">
    <span class="figure__kind">Prototype</span> Assembled wearable glove — voice-coil actuator and control board on the forearm
  </figcaption>
</figure>
