---
title: "Parkinson's Tremor-Suppression Glove"
seo_description: "Final-year capstone: an ESP32-C3 streams MPU6050 gyro data over Bluetooth at 190 samples/s to a live dashboard that drives a hand-wound voice coil."
seo_title: "Parkinson's Tremor-Suppression Glove — ESP32-C3 Capstone"
description: "Final-year capstone: an ESP32-C3 streams MPU6050 gyro data over Bluetooth (190 samples/s, 0 lost packets) to a live dashboard that sets the drive of a hand-wound moving-magnet voice coil."
tools: [ESP32-C3, MPU6050, Bluetooth, Voice-Coil Actuator, Simulink, IRF3205 H-Bridge]
keyword: embedded
order: 1
image: images/projects/parkinsons-tremor-suppression/parkinsons-tremor-suppression-01-glove.webp
image_fit: contain
youtube:
slides:
og_image: images/og/parkinsons-tremor-suppression.jpg
---

Final-year capstone, team of 3 (guide: Dr. Karunamurthy K), Aug 2026 to present: a wearable glove that senses hand tremor and drives a voice-coil actuator against it. My part is the electronics: the ESP32-C3 Bluetooth link, the voice coil, the drive calculations and the glove's control board.

## Problem

Parkinsonian tremor degrades fine motor control. The goal is a compact glove that detects tremor in real time and drives an opposing force against it.

## Approach

- Built an ESP32-C3 tremor glove streaming MPU6050 gyro data via **Bluetooth** to a live dashboard (190 samples/s, 0 packet loss).
- Prototyped a hand-wound moving-magnet **voice-coil actuator** (7.5 g N45 stack, ±6.5 mm stroke): 0.35 ms switching at 11.1 V.
- Simulated **50.6% tremor reduction** in a Simulink closed-loop wrist model while leaving voluntary hand motion untouched.

## What works

<div class="figure-pair">
<figure class="figure">
  <a class="figure__frame" href="/images/projects/parkinsons-tremor-suppression/parkinsons-tremor-suppression-01-glove.webp" target="_blank" rel="noopener">
    <img width="1039" height="964" class="figure__media" src="/images/projects/parkinsons-tremor-suppression/parkinsons-tremor-suppression-01-glove.webp" alt="Tremor-suppression glove worn on the hand, with the actuator housing strapped to the forearm" loading="lazy">
  </a>
  <figcaption class="figure__caption">
    <span class="figure__kind">Prototype</span> Worn glove: control board on the back of the hand, actuator housing strapped to the forearm
  </figcaption>
</figure>

<figure class="figure">
  <a class="figure__frame" href="/images/projects/parkinsons-tremor-suppression/parkinsons-tremor-suppression-02-board.webp" target="_blank" rel="noopener">
    <img width="1200" height="1130" class="figure__media" src="/images/projects/parkinsons-tremor-suppression/parkinsons-tremor-suppression-02-board.webp" alt="Glove control board on perfboard with ESP32-C3, MPU6050, HR4988 driver, ACS712 current sensor and buck converter" loading="lazy">
  </a>
  <figcaption class="figure__caption">
    <span class="figure__kind">Hardware</span> Glove board: ESP32-C3 Super Mini, MPU6050, HR4988 driver module, ACS712 current sensor and Mini-360 buck on perfboard
  </figcaption>
</figure>
</div>

<div class="figure-pair figure-pair--stack">
<figure class="figure figure--fit">
  <div class="figure__frame">
    <video class="figure__media" autoplay loop muted playsinline preload="auto" width="478" height="850" poster="/images/projects/parkinsons-tremor-suppression/parkinsons-tremor-suppression-10-demo-loop-poster.webp"><source src="/images/projects/parkinsons-tremor-suppression/parkinsons-tremor-suppression-10-demo-loop.mp4" type="video/mp4"></video>
  </div>
  <figcaption class="figure__caption">
    <span class="figure__kind">Demo</span> Bench run: the glove board streams live gyro traces and the coil drive signal to the dashboard
  </figcaption>
</figure>

<figure class="figure">
  <div class="figure__stack">
    <a class="figure__frame" href="/images/projects/parkinsons-tremor-suppression/parkinsons-tremor-suppression-03-cad-transparent.webp" target="_blank" rel="noopener">
      <img width="900" height="947" class="figure__media" src="/images/projects/parkinsons-tremor-suppression/parkinsons-tremor-suppression-03-cad-transparent.webp" alt="SolidWorks actuator housing, transparent view showing the internal coil-and-magnet channel" loading="lazy">
    </a>
    <a class="figure__frame" href="/images/projects/parkinsons-tremor-suppression/parkinsons-tremor-suppression-03-cad-solid.webp" target="_blank" rel="noopener">
      <img width="900" height="947" class="figure__media" src="/images/projects/parkinsons-tremor-suppression/parkinsons-tremor-suppression-03-cad-solid.webp" alt="SolidWorks actuator housing, solid view with strap slots" loading="lazy">
    </a>
  </div>
  <figcaption class="figure__caption">
    <span class="figure__kind">Team CAD</span> Actuator housing in SolidWorks: transparent view of the internal coil-and-magnet channel (top) and the printed shell with strap slots (bottom)
  </figcaption>
</figure>
</div>

<figure class="figure">
  <a class="figure__frame" href="/images/projects/parkinsons-tremor-suppression/parkinsons-tremor-suppression-09-dashboard.webp" target="_blank" rel="noopener">
    <img width="1800" height="1080" class="figure__media" src="/images/projects/parkinsons-tremor-suppression/parkinsons-tremor-suppression-09-dashboard.webp" alt="Tremor Glove dashboard with live gyro traces, coil drive and spectrum" loading="lazy">
  </a>
  <figcaption class="figure__caption">
    <span class="figure__kind">Dashboard</span> Live rotation in the 2.5–14 Hz tremor band, the coil drive signal, and the spectrum of the last 5 s (peak at 3.86 Hz). Shown in manual-drive mode
  </figcaption>
</figure>

## What didn't work, and what changed

- **Sensing.** The first test ran on an Arduino Nano with a Kalman filter. Its Serial Plotter showed imitated tremor on one axis but had no time base, so nothing could be measured, and the 8-bit Nano had no headroom to sample, filter and drive the coil in one loop. Everything moved to a single ESP32-C3. The October design read the MPU6050's accelerometer only; the current firmware streams its gyro to the Bluetooth dashboard above.
- **Coil drivers.** A DRV8874 burnt out in testing, and a DRV8833 pair topped out near 1.4 A. The glove now runs on an HR4988 stepper-driver module, which wastes about a quarter of the drive power (about 3 W at 2 A, calculated). A discrete 4× IRF3205 H-bridge (0.06 W at 2 A, calculated) was built and bench-tested but has not been fitted to the glove.
- **Coil.** The hand-wound coil first gave irregular force; calibration runs and filtering in the firmware made it repeatable.

<figure class="figure">
  <a class="figure__frame" href="/images/projects/parkinsons-tremor-suppression/parkinsons-tremor-suppression-04-nano-plotter.webp" target="_blank" rel="noopener">
    <img width="1600" height="472" class="figure__media" src="/images/projects/parkinsons-tremor-suppression/parkinsons-tremor-suppression-04-nano-plotter.webp" alt="Arduino Nano Serial Plotter traces of imitated tremor, three axes" loading="lazy">
  </a>
  <figcaption class="figure__caption">
    <span class="figure__kind">Before</span> First sensing test on an Arduino Nano: imitated tremor shows on one axis (orange), but the plotter has no time base, so frequency and amplitude could not be measured
  </figcaption>
</figure>

## What's still open

An ideal Simulink model of a planned 100 g moving-mass design halves a 5.5 Hz, 1° tremor and leaves voluntary motion alone. The built actuator moves only 7.5 g over ±6.5 mm, which gives about 0.058 N, 3.7% of the 1.56 N the wrist model needs. Moving mass × stroke, not coil current, is the limit, so the next actuator needs a heavier mass or a longer stroke. The coil still runs open loop at a set frequency, and suppression on a wearer has not been measured.

<figure class="figure">
  <a class="figure__frame" href="/images/projects/parkinsons-tremor-suppression/parkinsons-tremor-suppression-06-suppression.webp" target="_blank" rel="noopener">
    <img width="1600" height="1370" class="figure__media" src="/images/projects/parkinsons-tremor-suppression/parkinsons-tremor-suppression-06-suppression.webp" alt="Simulated wrist angle with tremor suppression off versus on" loading="lazy">
  </a>
  <figcaption class="figure__caption">
    <span class="figure__kind">Simulation</span> Ideal model of the planned 100 g design: 50.6% tremor reduction at 5.5 Hz with the 10° voluntary movement kept. Not the built glove
  </figcaption>
</figure>

<figure class="figure">
  <a class="figure__frame" href="/images/projects/parkinsons-tremor-suppression/parkinsons-tremor-suppression-11-force-budget.webp" target="_blank" rel="noopener">
    <img width="1600" height="585" class="figure__media" src="/images/projects/parkinsons-tremor-suppression/parkinsons-tremor-suppression-11-force-budget.webp" alt="Bar chart and curve of force needed against force available from the built actuator" loading="lazy">
  </a>
  <figcaption class="figure__caption">
    <span class="figure__kind">Calculation</span> Why the built actuator can't do that yet: 0.058 N available against 0.78–1.56 N needed at 5.5 Hz, and the gap holds across the tremor band
  </figcaption>
</figure>

## Highlights

- ESP32-C3 + MPU6050 over Bluetooth: 190 samples/s with 0 lost packets to a live dashboard.
- Hand-wound moving-magnet voice coil: 2.1 Ω, 0.65 mH, ±6.5 mm stroke, 0.35 ms response at 11.1 V.
- Ongoing capstone. Suppression on a wearer has not yet been measured.
