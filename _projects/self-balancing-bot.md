---
title: "Self-Balancing Robot"
description: "A two-wheel inverted-pendulum robot on an Arduino Uno: ADXL345 tilt sensing over I²C and a PID loop driving two DC gear motors to hold it upright."
tools: [Arduino Uno, ADXL345, I²C, PID Control, PWM]
keyword: robotics
order: 11
image: images/projects/self-balancing-bot/self-balancing-bot-01-bot.webp
youtube:
og_image: images/og/self-balancing-bot.jpg
---

A two-wheeled self-balancing robot: an inverted pendulum that stays upright by driving its wheels against the measured tilt.

## Problem

Left alone, a two-wheeled body falls over. Keeping it balanced means sensing the tilt angle fast and correcting it continuously by driving the wheels the right way.

<div class="figure-pair">
<figure class="figure">
  <a class="figure__frame" href="/images/projects/self-balancing-bot/self-balancing-bot-04-topview.webp" target="_blank" rel="noopener">
    <img width="1349" height="1188" class="figure__media" src="/images/projects/self-balancing-bot/self-balancing-bot-04-topview.webp" alt="Top view of the robot showing the Arduino Uno, ribbon wiring and two wheels" loading="lazy">
  </a>
  <figcaption class="figure__caption">
    <span class="figure__kind">Prototype</span> Top view: Arduino Uno controller and wiring
  </figcaption>
</figure>
<figure class="figure">
  <a class="figure__frame" href="/images/projects/self-balancing-bot/self-balancing-bot-01-bot.webp" target="_blank" rel="noopener">
    <img width="1200" height="1000" class="figure__media" src="/images/projects/self-balancing-bot/self-balancing-bot-01-bot.webp" alt="Two-wheel self-balancing robot standing upright on a tiled floor" loading="lazy">
  </a>
  <figcaption class="figure__caption">
    <span class="figure__kind">Prototype</span> Balancing upright on its two wheels
  </figcaption>
</figure>
</div>

## Highlights

- Built a two-wheel inverted-pendulum robot on a 16 MHz ATmega328P (Arduino Uno) driving two DC gear motors to balance.
- Derived body tilt from a 3-axis ADXL345 accelerometer over I²C to close a PID loop on motor direction and PWM.
- Hand-tuned Kp, Ki and Kd on the physical chassis until the robot balanced unassisted and recovered from tilt while driving.

<figure class="figure figure--fit">
  <div class="figure__frame">
    <video class="figure__media" autoplay loop muted playsinline preload="auto" width="720" height="540" poster="/images/projects/self-balancing-bot/self-balancing-bot-02-demo-poster.webp"><source src="/images/projects/self-balancing-bot/self-balancing-bot-02-demo.mp4" type="video/mp4"></video>
  </div>
  <figcaption class="figure__caption">
    <span class="figure__kind">Demo</span> Unassisted run: rocking and correcting its tilt while driving
  </figcaption>
</figure>

<figure class="figure">
  <a class="figure__frame" href="/images/projects/self-balancing-bot/self-balancing-bot-03-loop.webp" target="_blank" rel="noopener">
    <img width="1600" height="700" class="figure__media" src="/images/projects/self-balancing-bot/self-balancing-bot-03-loop.webp" alt="Block diagram of the balancing loop: ADXL345, tilt angle, Arduino Uno with PID, motor driver, two wheels, with feedback" loading="lazy">
  </a>
  <figcaption class="figure__caption">
    <span class="figure__kind">Diagram</span> The balancing loop: ADXL345 tilt reading, PID on the Uno, motor driver, two wheels, measured again on every pass
  </figcaption>
</figure>
