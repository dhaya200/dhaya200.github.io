---
title: "Parkinson's Tremor-Suppression Glove"
description: "Final-year capstone: an ESP32-C3 streams MPU6050 gyro data over Bluetooth (190 samples/s, 0 lost packets) to a live dashboard that sets the drive of a hand-wound moving-magnet voice coil."
tools: [ESP32-C3, MPU6050, Bluetooth, Voice-Coil Actuator, IRF3205 H-Bridge, PCB Design]
order: 1
image: images/projects/parkinsons-tremor-suppression/parkinsons-tremor-suppression-01-glove.webp
gallery:
  - { src: images/projects/parkinsons-tremor-suppression/parkinsons-tremor-suppression-09-dashboard.webp, caption: "Live dashboard: gyro tremor band, coil drive and spectrum, showing a 3.86 Hz peak (manual-drive mode)" }
  - { src: images/projects/parkinsons-tremor-suppression/parkinsons-tremor-suppression-02-board.webp, caption: "Control board and discrete drive electronics" }
  - { src: images/projects/parkinsons-tremor-suppression/parkinsons-tremor-suppression-03-glove-side.webp, caption: "Actuator and electronics mounted on the forearm strap" }
youtube:
slides: soon
---

Final-year capstone, team of 3 (guide: Dr. Karunamurthy K), Aug 2026 to present: a wearable glove that senses hand tremor and drives a voice-coil actuator against it. My part is the electronics: the ESP32-C3 Bluetooth link, the voice coil, the drive calculations and PCB design.

## Problem

Parkinsonian tremor degrades fine motor control. The goal is a compact glove that detects tremor in real time and drives an opposing force against it.

## Approach

- Streams MPU6050 gyro data from an ESP32-C3 over Bluetooth (190 samples/s, 0 lost packets) to a live tremor dashboard.
- The dashboard maps the dominant tremor frequency from a 5 s spectrum and sets the coil drive frequency, direction and stroke.
- Hand-wound a moving-magnet voice coil (2.1 Ω, 0.65 mH, LCR-verified; ±6.5 mm stroke) with 0.35 ms response at 11.1 V.
- Calculated 0.06 W vs ~3 W conduction loss at 2 A for a 4× IRF3205 H-bridge (ISL83202 driver) over the HR4988 driver (calc).

<figure class="figure">
  <div class="figure__frame">
    <video class="figure__media" controls preload="metadata" playsinline muted><source src="/images/projects/parkinsons-tremor-suppression/parkinsons-tremor-suppression-10-demo.mp4" type="video/mp4"></video>
  </div>
  <figcaption class="figure__caption">
    <span class="figure__kind">Demo</span> Bench demo: the actuator, the control board and the live dashboard tracking tremor and coil drive
  </figcaption>
</figure>

<figure class="figure">
  <a class="figure__frame" href="/images/projects/parkinsons-tremor-suppression/parkinsons-tremor-suppression-09-dashboard.webp" target="_blank" rel="noopener">
    <img class="figure__media" src="/images/projects/parkinsons-tremor-suppression/parkinsons-tremor-suppression-09-dashboard.webp" alt="Tremor Glove dashboard with live gyro traces, coil drive and spectrum" loading="lazy">
  </a>
  <figcaption class="figure__caption">
    <span class="figure__kind">Dashboard</span> Live rotation in the 2.5–14 Hz tremor band, the coil drive signal, and the spectrum of the last 5 s (peak at 3.86 Hz). Shown in manual-drive mode
  </figcaption>
</figure>

<figure class="figure">
  <a class="figure__frame" href="/images/projects/parkinsons-tremor-suppression/parkinsons-tremor-suppression-07-architecture.webp" target="_blank" rel="noopener">
    <img class="figure__media" src="/images/projects/parkinsons-tremor-suppression/parkinsons-tremor-suppression-07-architecture.webp" alt="Functional architecture block diagram of the tremor-suppression device" loading="lazy">
  </a>
  <figcaption class="figure__caption">
    <span class="figure__kind">Diagram</span> Functional architecture: IMU sensing through signal processing to the voice-coil driver
  </figcaption>
</figure>

<figure class="figure">
  <a class="figure__frame" href="/images/projects/parkinsons-tremor-suppression/parkinsons-tremor-suppression-08-psd.webp" target="_blank" rel="noopener">
    <img class="figure__media" src="/images/projects/parkinsons-tremor-suppression/parkinsons-tremor-suppression-08-psd.webp" alt="Welch PSD and spectrogram of the sensed tremor" loading="lazy">
  </a>
  <figcaption class="figure__caption">
    <span class="figure__kind">Plot</span> Welch PSD and spectrogram of the sensed tremor. The 3–12 Hz band shows as a bright horizontal band
  </figcaption>
</figure>

<figure class="figure">
  <a class="figure__frame" href="/images/projects/parkinsons-tremor-suppression/parkinsons-tremor-suppression-05-hbridge.webp" target="_blank" rel="noopener">
    <img class="figure__media" src="/images/projects/parkinsons-tremor-suppression/parkinsons-tremor-suppression-05-hbridge.webp" alt="Discrete full H-bridge schematic for the voice-coil actuator" loading="lazy">
  </a>
  <figcaption class="figure__caption">
    <span class="figure__kind">Schematic</span> Discrete 4× IRF3205 full H-bridge (ISL83202 driver): 0.06 W conduction loss at 2 A vs ~3 W for the HR4988 driver (calc)
  </figcaption>
</figure>

<figure class="figure">
  <a class="figure__frame" href="/images/projects/parkinsons-tremor-suppression/parkinsons-tremor-suppression-06-suppression.webp" target="_blank" rel="noopener">
    <img class="figure__media" src="/images/projects/parkinsons-tremor-suppression/parkinsons-tremor-suppression-06-suppression.webp" alt="Simulated wrist angle with tremor suppression off versus on" loading="lazy">
  </a>
  <figcaption class="figure__caption">
    <span class="figure__kind">Waveform</span> Simulated wrist angle with suppression off vs on: 50.6% tremor reduction at 5.5 Hz in an ideal closed-loop simulation, not measured on the glove
  </figcaption>
</figure>

## Highlights

- ESP32-C3 + MPU6050 over Bluetooth: 190 samples/s with 0 lost packets to a live dashboard.
- Hand-wound moving-magnet voice coil: 2.1 Ω, 0.65 mH, ±6.5 mm stroke, 0.35 ms response at 11.1 V.
- Ongoing capstone. Suppression on a wearer has not yet been measured.

<figure class="figure figure--photo">
  <a class="figure__frame" href="/images/projects/parkinsons-tremor-suppression/parkinsons-tremor-suppression-01-glove.webp" target="_blank" rel="noopener">
    <img class="figure__media" src="/images/projects/parkinsons-tremor-suppression/parkinsons-tremor-suppression-01-glove.webp" alt="Assembled wearable tremor-suppression glove worn on the hand" loading="lazy">
  </a>
  <figcaption class="figure__caption">
    <span class="figure__kind">Prototype</span> Assembled wearable glove: voice-coil actuator and control board on the forearm
  </figcaption>
</figure>
