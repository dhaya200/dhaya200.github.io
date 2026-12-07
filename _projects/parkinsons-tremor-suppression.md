---
title: "Parkinson's Tremor Suppression Device"
description: "IMU-driven voice-coil actuator that actively counteracts hand tremor."
tools: [IMU, Voice-Coil Actuator, H-Bridge, Embedded, Firmware]
order: 1
image:
gallery:
#  - { src: images/projects/parkinsons-tremor-suppression/example.jpg, caption: "Caption here" }
youtube:
#  - dQw4w9WgXcQ
---

My final-year capstone project: a wearable device that senses involuntary hand tremor and actively drives against it to reduce the amplitude a user experiences. The work spans the full stack — mechanical design, motion sensing, drive electronics, and embedded firmware — which made it a natural fit for a mechatronics build.

## Problem

Parkinsonian tremor degrades fine motor control and everyday independence. The goal was a compact, self-contained system that could detect tremor in real time and generate an opposing mechanical force to suppress it.

## Approach

- An inertial measurement unit (IMU) senses the tremor motion as it occurs.
- Firmware processes the IMU signal and computes a counteracting drive command.
- A voice-coil actuator, driven through an H-bridge, delivers the opposing force to suppress the tremor.

The system integrates the mechanical mount, the sensing front end, the power drive stage, and the control firmware into a single device.

<figure class="figure figure--planned">
  <div class="figure__frame figure__frame--empty">
    <span class="figure__note">visual coming</span>
  </div>
  <figcaption class="figure__caption">
    <span class="figure__kind">Schematic</span> H-bridge voice-coil drive stage
  </figcaption>
</figure>

<figure class="figure figure--planned">
  <div class="figure__frame figure__frame--empty">
    <span class="figure__note">visual coming</span>
  </div>
  <figcaption class="figure__caption">
    <span class="figure__kind">Waveform</span> IMU-sensed tremor signal against the actuator counter-drive command
  </figcaption>
</figure>

## Highlights

- End-to-end mechatronic design: mechanical, sensing, drive electronics, and firmware.
- Real-time closed loop from IMU sensing to voice-coil actuation.
- H-bridge drive stage sized to power the voice-coil actuator from embedded control.

<figure class="figure figure--planned">
  <div class="figure__frame figure__frame--empty">
    <span class="figure__note">visual coming</span>
  </div>
  <figcaption class="figure__caption">
    <span class="figure__kind">Prototype</span> Wearable tremor-suppression device — assembled prototype
  </figcaption>
</figure>
