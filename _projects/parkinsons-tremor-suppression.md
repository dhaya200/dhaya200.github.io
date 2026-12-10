---
title: "Parkinson's Tremor Suppression Device"
description: "A tremor-suppression glove: an ESP32-C3 streams live gyro data to a wireless dashboard and drives a hand-wound voice-coil actuator at the detected tremor frequency."
tools: [ESP32-C3, MPU6050, Kalman Filter, Wi-Fi / Bluetooth, Voice-Coil Actuator, PCB Design]
order: 1
image: images/projects/parkinsons-tremor-suppression/parkinsons-tremor-suppression-01-glove.webp
gallery:
  - { src: images/projects/parkinsons-tremor-suppression/parkinsons-tremor-suppression-09-dashboard.webp, caption: "Live dashboard: gyro tremor band, coil drive and spectrum, showing a 3.86 Hz peak (manual-drive mode)" }
  - { src: images/projects/parkinsons-tremor-suppression/parkinsons-tremor-suppression-02-board.webp, caption: "Control board and discrete drive electronics" }
  - { src: images/projects/parkinsons-tremor-suppression/parkinsons-tremor-suppression-03-glove-side.webp, caption: "Actuator and electronics mounted on the forearm strap" }
youtube:
slides: soon
---

Final-year capstone, team of 3 (guide: Dr. Karunamurthy K), Aug 2026 to now: a wearable glove that senses involuntary hand tremor and drives a voice-coil actuator against it. My part is the electrical and electronics side: PCB design, coil-inductance and control calculations, and the ESP32-C3 wireless link.

## Problem

Parkinsonian tremor degrades fine motor control and everyday independence. The goal is a compact, self-contained system that detects tremor in real time and generates an opposing mechanical force to suppress it.

## Approach

- An ESP32-C3 reads an MPU6050 gyro, Kalman-filters the noisy readings, and streams live tremor data over Wi-Fi or Bluetooth to a browser dashboard.
- The dashboard finds the dominant tremor frequency and drives the hand-wound voice-coil actuator at it through a stepper-driver (step/direction) stage.
- Measured a 0.35 ms coil response at 11.1 V.
- An earlier 4× IRF3205 discrete H-bridge (1 kHz PWM) was built and bench-tested, then set aside as too large for the wrist.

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
    <span class="figure__kind">Schematic</span> The earlier discrete IRF3205 full H-bridge: built and bench-tested, then set aside as too large for the wrist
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

- ESP32-C3 + MPU6050 sensing with a Kalman filter and a live Wi-Fi/Bluetooth dashboard.
- Hand-wound voice-coil actuator driven at the detected tremor frequency; 0.35 ms measured coil response at 11.1 V.
- Ongoing semester project. Suppression on a wearer has not yet been measured.

<figure class="figure figure--photo">
  <a class="figure__frame" href="/images/projects/parkinsons-tremor-suppression/parkinsons-tremor-suppression-01-glove.webp" target="_blank" rel="noopener">
    <img class="figure__media" src="/images/projects/parkinsons-tremor-suppression/parkinsons-tremor-suppression-01-glove.webp" alt="Assembled wearable tremor-suppression glove worn on the hand" loading="lazy">
  </a>
  <figcaption class="figure__caption">
    <span class="figure__kind">Prototype</span> Assembled wearable glove: voice-coil actuator and control board on the forearm
  </figcaption>
</figure>
