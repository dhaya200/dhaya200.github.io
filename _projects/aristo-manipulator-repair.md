---
title: "Six-Axis MTAB Aristo Robot Repair"
description: "Recommissioned a legacy six-axis MTAB Aristo arm without OEM spares, conditioning a substitute encoder through an op-amp → 74HC14 → STM32F103 → 74AHCT125 chain."
tools: [STM32F103, Op-Amp Conditioning, 74HC14 Schmitt Trigger, 74AHCT125, Encoders, Servo Drives, Oscilloscope]
order: 3
image: images/projects/aristo-manipulator-repair/aristo-manipulator-repair-01-arm.webp
gallery:
  - { src: images/projects/aristo-manipulator-repair/aristo-manipulator-repair-09-bench.webp, caption: "The debugging bench: oscilloscope, multimeter and encoder motors" }
  - { src: images/projects/aristo-manipulator-repair/aristo-manipulator-repair-12-onsite.webp, caption: "On site with the arm, VIT Mechatronics and Automation Lab" }
---

A VIT lab team project on a legacy six-axis MTAB Aristo arm with two failed encoder channels, a shorted gate driver and a damaged gear. No OEM spares were available.

<div class="ba">
  <figure class="ba__panel ba__panel--before" data-mute="3.3-4.0,5.8-7.45,8.6-9.9">
    <div class="ba__frame"><video muted loop playsinline autoplay preload="auto" poster="/images/projects/aristo-manipulator-repair/aristo-manipulator-repair-before-poster.webp"><source src="/images/projects/aristo-manipulator-repair/aristo-manipulator-repair-before.mp4" type="video/mp4"></video>
      <span class="ba__tag">Before</span><span class="ba__live">🔊 Robot sound</span></div>
    <figcaption>Before the encoder fix: jerky, knocking motion</figcaption>
  </figure>
  <figure class="ba__panel ba__panel--after" data-mute="2.2-5.6,6.8-8.0,11.0-12.0">
    <div class="ba__frame"><video muted loop playsinline autoplay preload="auto" poster="/images/projects/aristo-manipulator-repair/aristo-manipulator-repair-after-poster.webp"><source src="/images/projects/aristo-manipulator-repair/aristo-manipulator-repair-after.mp4" type="video/mp4"></video>
      <span class="ba__tag">After</span><span class="ba__live">🔊 Robot sound</span></div>
    <figcaption>After: smooth programmed motion</figcaption>
  </figure>
  <div class="ba__bar">
    <button type="button" class="ba__btn">🔊 Hear the difference</button>
    <span class="ba__hint">Plays before, then after, with the robot’s own sound. People’s voices are muted, and the badge shows when.</span>
  </div>
</div>

## The signal problem

<figure class="figure">
  <a class="figure__frame" href="/images/projects/aristo-manipulator-repair/aristo-manipulator-repair-13-signal.webp" target="_blank" rel="noopener">
    <img class="figure__media" src="/images/projects/aristo-manipulator-repair/aristo-manipulator-repair-13-signal.webp" alt="Same handheld oscilloscope, AC-coupled. Target, original encoder: 5.48 Vpp, 20.07 kHz, clean. Problem, substitute encoder raw: 469 mVpp, 38.16 kHz, ringing; 11.7 times smaller swing" loading="lazy">
  </a>
  <figcaption class="figure__caption">
    <span class="figure__kind">Signal</span> The new encoder’s raw output had to be conditioned to look like the original’s
  </figcaption>
</figure>

## The encoder swap

<div class="figure-pair figure-pair--tall">
<figure class="figure figure--photo">
  <a class="figure__frame" href="/images/projects/aristo-manipulator-repair/aristo-manipulator-repair-10-encoder-glass.webp" target="_blank" rel="noopener">
    <img class="figure__media" src="/images/projects/aristo-manipulator-repair/aristo-manipulator-repair-10-encoder-glass.webp" alt="Original optical encoder with a damaged glass code disc" loading="lazy">
  </a>
  <figcaption class="figure__caption">
    <span class="figure__kind">Problem</span> Original encoder: damaged glass code disc
  </figcaption>
</figure>
<figure class="figure figure--photo">
  <a class="figure__frame" href="/images/projects/aristo-manipulator-repair/aristo-manipulator-repair-11-encoder-metal.webp" target="_blank" rel="noopener">
    <img class="figure__media" src="/images/projects/aristo-manipulator-repair/aristo-manipulator-repair-11-encoder-metal.webp" alt="Replacement optical encoder fitted to the axis" loading="lazy">
  </a>
  <figcaption class="figure__caption">
    <span class="figure__kind">Replacement</span> Substitute encoder fitted to the axis
  </figcaption>
</figure>
</div>

- **Recommissioned** a legacy **six-axis** MTAB Aristo arm without OEM spares, restoring programmed motion on **all 6 axes**.
- **Diagnosed** two failed encoder channels and benchmarked a substitute on an oscilloscope (**469 mVpp at 38 kHz** vs **5 Vpp at 20 kHz**).
- **Engineered** an **op-amp → 74HC14 → STM32F103 → 74AHCT125** conditioning chain to feed clean **5 V** encoder signals to the servo drives.

## The fix

<div class="figure-pair figure-pair--tall">
<figure class="figure figure--photo">
  <a class="figure__frame" href="/images/projects/aristo-manipulator-repair/aristo-manipulator-repair-03-stm32.webp" target="_blank" rel="noopener">
    <img class="figure__media" src="/images/projects/aristo-manipulator-repair/aristo-manipulator-repair-03-stm32.webp" alt="STM32F103 Blue Pill signal-conditioning build on perfboard beside a breadboard" loading="lazy">
  </a>
  <figcaption class="figure__caption">
    <span class="figure__kind">Hardware</span> Conditioning build around the STM32F103
  </figcaption>
</figure>
<figure class="figure figure--photo">
  <a class="figure__frame" href="/images/projects/aristo-manipulator-repair/aristo-manipulator-repair-05-cabinet.webp" target="_blank" rel="noopener">
    <img class="figure__media" src="/images/projects/aristo-manipulator-repair/aristo-manipulator-repair-05-cabinet.webp" alt="Controller cabinet with six servo drives" loading="lazy">
  </a>
  <figcaption class="figure__caption">
    <span class="figure__kind">Destination</span> The six servo drives that take the encoder signals
  </figcaption>
</figure>
</div>

The repaired axis runs, though less smoothly than the original encoder allowed.
