---
title: "Camera-Based Defect-Marking Line Restoration"
description: "Industrial team project restoring a non-working defect-marking system on a bimetal-strip line in Chennai: I assembled and wired the inspection sensors and interfaced the cameras with a Jetson Xavier."
tools: [NVIDIA Jetson Xavier, LabVIEW, Arduino UNO R4, Inspection Cameras, Solenoid Valves]
order: 2
image: images/projects/bimetal-defect-spraying/bimetal-defect-spraying-01-station.webp
gallery:
  - { src: images/projects/bimetal-defect-spraying/bimetal-defect-spraying-04-line.webp, caption: "The bimetal-strip production line, Chennai" }
demo: soon
youtube:
---

An industrial team project (Feb 2026) at a bimetal-strip manufacturer in Chennai: restoring a non-working camera-based defect-marking system on the production line. My part was assembling and wiring the inspection sensors and interfacing the inspection cameras with an NVIDIA Jetson Xavier; I did not build the detection model.

## Problem

The line's camera-based defect-marking system had stopped working, so discoloured areas on the strip were no longer being marked.

## Approach

- Restored a failed camera-guided ink defect-marking station on a live aluminium-tin bimetal strip production line.
- Wired and commissioned a 24 V DIN-rail control panel with an Arduino UNO R4 WiFi, an 8-channel relay/SSR stage and an SMPS.
- Interfaced the inspection cameras with an NVIDIA Jetson Xavier, routing detections via LabVIEW to 4 solenoid spray valves.

<figure class="figure figure--photo">
  <a class="figure__frame" href="/images/projects/bimetal-defect-spraying/bimetal-defect-spraying-01-station.webp" target="_blank" rel="noopener">
    <img class="figure__media" src="/images/projects/bimetal-defect-spraying/bimetal-defect-spraying-01-station.webp" alt="Inspection-and-marking station on the production line" loading="lazy">
  </a>
  <figcaption class="figure__caption">
    <span class="figure__kind">Prototype</span> Inspection-and-marking station restored on the production line
  </figcaption>
</figure>

<figure class="figure figure--photo">
  <a class="figure__frame" href="/images/projects/bimetal-defect-spraying/bimetal-defect-spraying-02-control.webp" target="_blank" rel="noopener">
    <img class="figure__media" src="/images/projects/bimetal-defect-spraying/bimetal-defect-spraying-02-control.webp" alt="Arduino driving relays wired to the marking-valve contactors" loading="lazy">
  </a>
  <figcaption class="figure__caption">
    <span class="figure__kind">Control</span> Control stage: Arduino UNO driving relays to the four solenoid marking valves
  </figcaption>
</figure>

## Highlights

- Part of the team that restored a non-working defect-marking system on a bimetal-strip production line.
- Jetson → LabVIEW → Arduino UNO R4 chain fires four solenoid valves that ink-mark discoloured areas.

<figure class="figure figure--photo">
  <a class="figure__frame" href="/images/projects/bimetal-defect-spraying/bimetal-defect-spraying-03-relay.webp" target="_blank" rel="noopener">
    <img class="figure__media" src="/images/projects/bimetal-defect-spraying/bimetal-defect-spraying-03-relay.webp" alt="Solid-state relay driving a marking solenoid valve" loading="lazy">
  </a>
  <figcaption class="figure__caption">
    <span class="figure__kind">Hardware</span> Solid-state relay output stage switching a marking solenoid valve
  </figcaption>
</figure>
