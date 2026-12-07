---
title: "Defect-Area Spraying for Bimetal Strips"
description: "Machine-vision defect detection that triggers targeted spraying on the production line."
tools: [Machine Vision, ML, NVIDIA Jetson Xavier, LabVIEW, Solenoid Control]
order: 2
image:
gallery:
#  - { src: images/projects/bimetal-defect-spraying/example.jpg, caption: "Caption here" }
youtube:
#  - dQw4w9WgXcQ
---

An industrial project carried out at Bimetal Bearings Ltd., Chennai. The system inspects bimetal strips with a camera, detects defects using machine learning, and sprays only the affected areas — moving quality control from manual inspection toward an automated, on-line process.

## Problem

Bimetal strips need defect areas treated during production. Identifying those areas reliably and spraying only where needed requires inspection and actuation that keep pace with the line.

## Approach

- A camera captures the strip surface for inspection.
- A machine-learning defect-detection model runs on an NVIDIA Jetson Xavier, with LabVIEW coordinating the inspection workflow.
- When a defect is detected, the system triggers a solenoid-controlled spray targeted at the defect area.

<figure class="figure figure--planned">
  <div class="figure__frame figure__frame--empty">
    <span class="figure__note">visual coming</span>
  </div>
  <figcaption class="figure__caption">
    <span class="figure__kind">Machine Vision</span> Inspection frame with ML-detected defect regions highlighted on a bimetal strip
  </figcaption>
</figure>

<figure class="figure figure--planned">
  <div class="figure__frame figure__frame--empty">
    <span class="figure__note">visual coming</span>
  </div>
  <figcaption class="figure__caption">
    <span class="figure__kind">Block Diagram</span> Inspection-to-spray pipeline — camera, Jetson inference, LabVIEW, solenoid trigger
  </figcaption>
</figure>

## Highlights

- Camera-based inspection paired with an ML defect-detection model.
- Edge inference on NVIDIA Jetson Xavier integrated with LabVIEW.
- Closed loop from detection to solenoid-controlled, defect-area spraying.
- Deployed in an industrial setting at Bimetal Bearings Ltd., Chennai.

<figure class="figure figure--planned">
  <div class="figure__frame figure__frame--empty">
    <span class="figure__note">visual coming</span>
  </div>
  <figcaption class="figure__caption">
    <span class="figure__kind">Demo</span> Line demo — defect detected and the targeted spray firing on the strip
  </figcaption>
</figure>
