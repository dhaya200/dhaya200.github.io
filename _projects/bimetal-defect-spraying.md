---
title: "Camera-Based System Restoration | Bimetal Manufacturer"
seo_description: "Industrial team project restoring a camera-based defect-marking line in Chennai: I assembled the inspection sensors and interfaced the cameras with a Jetson Xavier."
seo_title: "Defect-Marking Line Restoration · Dhayaanandan Saravanane"
description: "Industrial team project restoring a non-working defect-marking system on a bimetal-strip line in Chennai: I assembled and wired the inspection sensors and interfaced the cameras with a Jetson Xavier."
tools: [NVIDIA Jetson Xavier, LabVIEW, Arduino UNO R4, Inspection Cameras, Solenoid Valves]
keyword: embedded
order: 2
image: images/projects/bimetal-defect-spraying/bimetal-defect-spraying-01-enclosure.webp
gallery:
demo:
youtube:
og_image: images/og/bimetal-defect-spraying.jpg
---

An industrial team project (Feb 2026) at a bimetal-strip manufacturer in Chennai: restoring a non-working camera-based defect-marking system on the production line. My part was assembling and wiring the inspection sensors and interfacing the inspection cameras with an NVIDIA Jetson Xavier; I did not build the detection model.

## Problem

The line's camera-based defect-marking system had stopped working, so discoloured areas on the strip were no longer being marked.

## Approach

- Restored a non-working camera-guided ink defect-marking station on a live aluminium-tin bimetal strip production line.
- Wired and commissioned a 24 V DIN-rail control panel with an Arduino UNO R4 WiFi, 8-channel relay/SSR stage and SMPS.
- Interfaced the inspection cameras with an NVIDIA Jetson Xavier, routing detections via LabVIEW to 4 solenoid spray valves.

<div class="figure-pair" style="--cell: 11 / 8">
<figure class="figure">
  <a class="figure__frame" href="/images/projects/bimetal-defect-spraying/bimetal-defect-spraying-02-control.webp" target="_blank" rel="noopener">
    <img width="1400" height="1011" class="figure__media" src="/images/projects/bimetal-defect-spraying/bimetal-defect-spraying-02-control.webp" alt="Arduino UNO R4 WiFi wired to the relay stage" loading="lazy">
  </a>
  <figcaption class="figure__caption">
    <span class="figure__kind">Hardware</span> Arduino UNO R4 WiFi to the relay stage
  </figcaption>
</figure>
<figure class="figure">
  <a class="figure__frame" href="/images/projects/bimetal-defect-spraying/bimetal-defect-spraying-01-enclosure.webp" target="_blank" rel="noopener">
    <img width="972" height="720" class="figure__media" src="/images/projects/bimetal-defect-spraying/bimetal-defect-spraying-01-enclosure.webp" alt="Open control enclosure with power supply, relay stage, DIN terminals and Arduino" loading="lazy">
  </a>
  <figcaption class="figure__caption">
    <span class="figure__kind">Control</span> Enclosure: SMPS, relay stage, Arduino
  </figcaption>
</figure>
</div>

## Highlights

- Part of the team that restored a non-working defect-marking system on a bimetal-strip production line.
- Jetson → LabVIEW → Arduino UNO R4 chain fires four solenoid valves that ink-mark discoloured areas.

<div class="figure-pair" style="--cell: 16 / 9">
<figure class="figure">
  <a class="figure__frame" href="/images/projects/bimetal-defect-spraying/bimetal-defect-spraying-04-line.webp" target="_blank" rel="noopener">
    <img width="1400" height="694" class="figure__media" src="/images/projects/bimetal-defect-spraying/bimetal-defect-spraying-04-line.webp" alt="The bimetal-strip production line with the marking station" loading="lazy">
  </a>
  <figcaption class="figure__caption">
    <span class="figure__kind">Field</span> The marking station on the bimetal-strip production line, Chennai
  </figcaption>
</figure>
<figure class="figure">
  <a class="figure__frame" href="/images/projects/bimetal-defect-spraying/bimetal-defect-spraying-03-relay.webp" target="_blank" rel="noopener">
    <img width="1400" height="881" class="figure__media" src="/images/projects/bimetal-defect-spraying/bimetal-defect-spraying-03-relay.webp" alt="Solid-state relay on a WAGO DIN-rail base" loading="lazy">
  </a>
  <figcaption class="figure__caption">
    <span class="figure__kind">Hardware</span> Solid-state relay on a 24 V DC WAGO DIN-rail base
  </figcaption>
</figure>
</div>

<figure class="figure figure--photo">
  <div class="figure__frame">
    <video class="figure__media" autoplay loop muted playsinline preload="auto" poster="/images/projects/bimetal-defect-spraying/bimetal-defect-spraying-05-team.webp"><source src="/images/projects/bimetal-defect-spraying/bimetal-defect-spraying-05-team-timelapse.mp4" type="video/mp4"></video>
  </div>
  <figcaption class="figure__caption">
    <span class="figure__kind">Team</span> The team wiring the station, at 10× speed
  </figcaption>
</figure>
