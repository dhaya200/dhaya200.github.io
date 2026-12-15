---
title: "Six-Axis MTAB Aristo Robot Repair"
description: "Recommissioned a legacy six-axis MTAB Aristo arm without OEM spares, conditioning a substitute encoder through an op-amp → 74HC14 → STM32F103 → 74AHCT125 chain."
tools: [STM32F103, Op-Amp Conditioning, 74HC14 Schmitt Trigger, 74AHCT125, Encoders, Servo Drives, Oscilloscope]
order: 3
image: images/projects/aristo-manipulator-repair/aristo-manipulator-repair-01-arm.webp
gallery:
  - { src: images/projects/aristo-manipulator-repair/aristo-manipulator-repair-09-bench.webp, caption: "The debugging bench: oscilloscope, multimeter and encoder motors" }
  - { src: images/projects/aristo-manipulator-repair/aristo-manipulator-repair-12-onsite.webp, caption: "On site with the arm, VIT Mechatronics and Automation Lab" }
og_image: images/og/aristo-manipulator-repair.jpg
---

A VIT lab team project (Dec 2025 – Feb 2026): bringing a legacy six-axis MTAB Aristo arm back to programmed motion when no OEM spares were available.

<div class="ba">
  <figure class="ba__panel ba__panel--before" data-start="4.3" data-end="6.8">
    <div class="ba__frame"><video muted loop playsinline autoplay preload="auto" poster="/images/projects/aristo-manipulator-repair/aristo-manipulator-repair-before-poster.webp"><source src="/images/projects/aristo-manipulator-repair/aristo-manipulator-repair-before-v2.mp4" type="video/mp4"></video>
      <span class="ba__tag">Before</span></div>
    <figcaption>Before the encoder fix: jerky, knocking motion</figcaption>
  </figure>
  <figure class="ba__panel ba__panel--after" data-start="5.6" data-end="8.1">
    <div class="ba__frame"><video muted loop playsinline autoplay preload="auto" poster="/images/projects/aristo-manipulator-repair/aristo-manipulator-repair-after-poster.webp"><source src="/images/projects/aristo-manipulator-repair/aristo-manipulator-repair-after-v2.mp4" type="video/mp4"></video>
      <span class="ba__tag">After</span></div>
    <figcaption>After: smooth programmed motion</figcaption>
  </figure>
  <div class="ba__bar">
    <button type="button" class="ba__btn">🔊 Hear the difference</button>
    <span class="ba__hint">Plays before, then after, with the robot’s own sound.</span>
  </div>
</div>

## Problem

Two encoder channels had failed. The original encoder’s glass code disc was damaged, its part number was unknown, and no OEM spare existed, so a substitute encoder had to stand in.

<figure class="figure">
  <a class="figure__frame" href="/images/projects/aristo-manipulator-repair/aristo-manipulator-repair-14-encoder-swap.webp" target="_blank" rel="noopener">
    <img width="1200" height="790" class="figure__media" src="/images/projects/aristo-manipulator-repair/aristo-manipulator-repair-14-encoder-swap.webp" alt="Problem, left: original optical encoder with a damaged glass code disc. Replacement, right: substitute encoder fitted to the same axis" loading="lazy">
  </a>
  <figcaption class="figure__caption">
    <span class="figure__kind">Encoder</span> No OEM spare, so a substitute encoder replaced the damaged original
  </figcaption>
</figure>

The arm had two more faults: a gate driver shorted by motor back-current, replaced with an available alternative, and a damaged gear, which was reproduced and refitted.

## Approach

**1 · Benchmark the substitute.** On the same oscilloscope, the substitute’s raw output was far from what the servo drive expects: an 11.7× smaller swing, nearly twice the frequency, and ringing on every high level.

<figure class="figure">
  <a class="figure__frame" href="/images/projects/aristo-manipulator-repair/aristo-manipulator-repair-13-signal.webp" target="_blank" rel="noopener">
    <img width="1200" height="628" class="figure__media" src="/images/projects/aristo-manipulator-repair/aristo-manipulator-repair-13-signal.webp" alt="Same handheld oscilloscope, AC-coupled. Problem, left, substitute encoder raw: 469 mVpp, 38.16 kHz, ringing. Target, right, original encoder: 5.48 Vpp, 20.07 kHz, clean; 11.7 times smaller swing on the substitute" loading="lazy">
  </a>
  <figcaption class="figure__caption">
    <span class="figure__kind">Signal</span> The new encoder’s raw output had to be conditioned to look like the original’s
  </figcaption>
</figure>

**2 · Condition the signal.** A chain of stages turns the weak raw signal into clean 5 V logic for the drive:

<ol class="chain">
  <li class="chain__stage chain__stage--in"><b>Substitute encoder</b><span>469 mVpp, ringing</span></li>
  <li class="chain__stage"><b>Op-amp</b><span>Amplifies, cuts noise</span></li>
  <li class="chain__stage"><b>74HC14</b><span>Schmitt trigger squares the edges</span></li>
  <li class="chain__stage"><b>Divider</b><span>Scales down for the STM32</span></li>
  <li class="chain__stage"><b>STM32F103</b><span>Microcontroller stage</span></li>
  <li class="chain__stage"><b>74AHCT125</b><span>Buffers to 5 V logic</span></li>
  <li class="chain__stage chain__stage--out"><b>Servo drive</b><span>Encoder input</span></li>
</ol>

<div class="figure-pair">
<figure class="figure">
  <a class="figure__frame" href="/images/projects/aristo-manipulator-repair/aristo-manipulator-repair-03-stm32.webp" target="_blank" rel="noopener">
    <img width="901" height="975" class="figure__media" src="/images/projects/aristo-manipulator-repair/aristo-manipulator-repair-03-stm32.webp" alt="STM32F103 Blue Pill signal-conditioning build on perfboard beside a breadboard" loading="lazy">
  </a>
  <figcaption class="figure__caption">
    <span class="figure__kind">Hardware</span> Conditioning build around the STM32F103
  </figcaption>
</figure>
<figure class="figure">
  <a class="figure__frame" href="/images/projects/aristo-manipulator-repair/aristo-manipulator-repair-05-cabinet.webp" target="_blank" rel="noopener">
    <img width="901" height="1312" class="figure__media" src="/images/projects/aristo-manipulator-repair/aristo-manipulator-repair-05-cabinet.webp" alt="Controller cabinet with six servo drives" loading="lazy">
  </a>
  <figcaption class="figure__caption">
    <span class="figure__kind">Destination</span> The six servo drives that take the encoder signals
  </figcaption>
</figure>
</div>

## Result

All six axes ran their programmed motions again, as the after clip at the top shows. The repaired axis runs, though less smoothly than the original encoder allowed.

## Highlights

- **Recommissioned** a legacy **six-axis** MTAB Aristo arm without OEM spares, restoring programmed motion on **all 6 axes**.
- **Diagnosed** two failed encoder channels and benchmarked a substitute on an oscilloscope (**469 mVpp at 38 kHz** vs **5 Vpp at 20 kHz**).
- **Engineered** an **op-amp → 74HC14 → STM32F103 → 74AHCT125** conditioning chain to feed clean **5 V** encoder signals to the servo drives.
