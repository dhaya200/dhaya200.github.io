---
title: "Self-Balancing Robot"
description: "A two-wheel inverted-pendulum robot on an Arduino Uno: ADXL345 tilt sensing over I²C and a PID loop driving two DC gear motors to hold it upright."
tools: [Arduino Uno, ADXL345, I²C, PID Control, PWM]
order: 11
image: images/projects/self-balancing-bot/self-balancing-bot-01-bot.webp
gallery:
demo: soon
youtube:
---

A two-wheeled self-balancing robot: an inverted pendulum that stays upright by driving its wheels against the measured tilt.

## Problem

Left alone, a two-wheeled body falls over. Keeping it balanced means sensing the tilt angle fast and correcting it continuously by driving the wheels the right way.

<figure class="figure figure--photo">
  <a class="figure__frame" href="/images/projects/self-balancing-bot/self-balancing-bot-01-bot.webp" target="_blank" rel="noopener">
    <img class="figure__media" src="/images/projects/self-balancing-bot/self-balancing-bot-01-bot.webp" alt="Two-wheel self-balancing robot chassis with Arduino Uno" loading="lazy">
  </a>
  <figcaption class="figure__caption">
    <span class="figure__kind">Prototype</span> The two-wheel chassis with its Arduino Uno
  </figcaption>
</figure>

## Highlights

- Built a two-wheel inverted-pendulum robot on a 16 MHz ATmega328P (Arduino Uno), driving two DC gear motors to hold itself upright.
- Derived body tilt from a 3-axis ADXL345 accelerometer over I²C and closed the loop with a PID controller commanding motor direction and PWM.
- Hand-tuned Kp, Ki and Kd on the physical chassis until the robot balanced unassisted and recovered from tilt while driving.
