---
title: "Camera-Based Defect-Marking Line Restoration"
description: "Restored a non-working camera-based defect-marking system on a bimetal-sheet production line in Chennai."
tools: [NVIDIA Jetson Xavier, LabVIEW, Arduino UNO R4, Relays, Solenoid Valves]
order: 2
image: images/projects/bimetal-defect-spraying/bimetal-defect-spraying-01-station.webp
gallery:
  - { src: images/projects/bimetal-defect-spraying/bimetal-defect-spraying-04-line.webp, caption: "The bimetal-sheet production line, Chennai" }
demo: soon
youtube:
---

An industrial team project at a bimetal manufacturer in Chennai: restoring a non-working camera-based defect-marking system on a bimetal-sheet production line, in about 1–2 weeks. The system inspects the sheet with a camera and fires a spray valve to mark each detected defect.

## Problem

The line's camera-based defect-marking system had stopped working, and its MOSFET drive path to the spray valves was unreliable.

## Approach

- Rebuilt the output stage with relays switching 4 solenoid spray valves, replacing the unreliable MOSFET drive path.
- Linked Jetson Xavier → LabVIEW → Arduino UNO R4 so each detected defect fires its spray valve.

<figure class="figure figure--photo">
  <a class="figure__frame" href="/images/projects/bimetal-defect-spraying/bimetal-defect-spraying-01-station.webp" target="_blank" rel="noopener">
    <img class="figure__media" src="/images/projects/bimetal-defect-spraying/bimetal-defect-spraying-01-station.webp" alt="Inspection-and-spray station on the production line" loading="lazy">
  </a>
  <figcaption class="figure__caption">
    <span class="figure__kind">Prototype</span> Inspection-and-spray station restored on the production line
  </figcaption>
</figure>

<figure class="figure figure--photo">
  <a class="figure__frame" href="/images/projects/bimetal-defect-spraying/bimetal-defect-spraying-02-control.webp" target="_blank" rel="noopener">
    <img class="figure__media" src="/images/projects/bimetal-defect-spraying/bimetal-defect-spraying-02-control.webp" alt="Arduino driving relays wired to the spray-valve contactors" loading="lazy">
  </a>
  <figcaption class="figure__caption">
    <span class="figure__kind">Control</span> Rebuilt control stage — Arduino UNO driving relays to the four solenoid spray valves
  </figcaption>
</figure>

## Highlights

- Restored a non-working camera-based defect-marking system on a bimetal-sheet production line in about 1–2 weeks.
- Relay output stage switching 4 solenoid spray valves in place of the unreliable MOSFET drive path.
- Jetson Xavier → LabVIEW → Arduino UNO R4 link so each detected defect fires its spray valve.

<figure class="figure figure--photo">
  <a class="figure__frame" href="/images/projects/bimetal-defect-spraying/bimetal-defect-spraying-03-relay.webp" target="_blank" rel="noopener">
    <img class="figure__media" src="/images/projects/bimetal-defect-spraying/bimetal-defect-spraying-03-relay.webp" alt="Solid-state relay driving a spray solenoid valve" loading="lazy">
  </a>
  <figcaption class="figure__caption">
    <span class="figure__kind">Hardware</span> Solid-state relay output stage switching a spray solenoid valve
  </figcaption>
</figure>
