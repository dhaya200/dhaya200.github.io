---
title: "Self-Balancing Robot"
description: "A two-wheeled self-balancing robot on an Arduino Uno that stays upright and drives on its wheels."
tools: [Arduino Uno, MPU6050, L298N, Balance Control]
order: 11
image: images/projects/self-balancing-bot/self-balancing-bot-01-bot.webp
gallery:
demo: soon
youtube:
---

A two-wheeled self-balancing robot — an inverted pendulum that keeps its body upright by driving the wheels in response to how it tilts.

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

- Built a two-wheeled self-balancing robot on an Arduino Uno with an MPU6050 IMU and an L298N motor driver; it stays upright and drives on its wheels.
