---
title: "Intern"
seo_title: "EV Charger Controller Design Intern, EVTron Chennai"
description: "EVTron internship: designed and prototyped the controller board for a 7.4 kW-rated AC EV charger, with ESP32 and STM32F407 variants and 230 VAC protection."
badge:
meta: "EVTron, Chennai · 2025.06 – 2025.07"
link:
summary:
  - "Designed and prototyped the controller board for a 7.4 kW-rated (32 A) single-phase AC EV charger"
  - "Drew the controller schematic in two variants, ESP32 and STM32F407, in EasyEDA Pro"
  - "Designed 230 VAC sensing and protection: 35 A CT current sensing, op-amp voltage sensing, temperature sensing, MOV/TVS surge suppression"
  - "Hand-wired the ESP32 bench prototype with opto-isolated relay drive, an on-board AC-DC supply and a fault buzzer and LED"
tools: [AC EVSE, ESP32, STM32F407, EasyEDA, Mains Sensing, EV Charging]
order: 2
image:
gallery:
youtube:
org_name: "EVTron"
og_image: images/og/evtron-intern.jpg
---

R&D team · <a href="/images/projects/evtron-intern/evtron-04-experience-letter.webp" target="_blank" rel="noopener">Experience letter</a>

**7.4 kW-rated (32 A)** AC charger · **2** controller variants (ESP32, STM32F407) · **35 A** CT sensing

- Designed and prototyped the controller board for a **7.4 kW-rated (32 A)** single-phase AC EV charger.
- Drew the controller schematic in two variants, **ESP32** and **STM32F407**, in EasyEDA Pro.
- Designed **230 VAC sensing and protection**: **35 A CT** current sensing, op-amp voltage sensing, temperature sensing, **MOV/TVS** surge suppression.
- Hand-wired the **ESP32 bench prototype** with **opto-isolated relay drive**, an on-board AC-DC supply and a fault buzzer and LED.

<figure class="figure">
  <a class="figure__frame" href="/images/projects/evtron-intern/evtron-01-block-diagram.webp" target="_blank" rel="noopener">
    <img width="1397" height="642" class="figure__media" src="/images/projects/evtron-intern/evtron-01-block-diagram.webp" alt="Block diagram of the charger controller: 230 VAC mains through fuse and MOV/TVS protection to isolated AC-DC supplies and an LDO, which power an ESP32 or STM32F407 controller; current (35 A current transformer), op-amp mains voltage and temperature sensing feed the controller, which drives the relays through opto-isolation and runs a buzzer, LED and display header" loading="lazy">
  </a>
  <figcaption class="figure__caption">
    <span class="figure__kind">Diagram</span> Controller architecture, both variants
  </figcaption>
</figure>

*Shown: a simplified block diagram, not the board layout. 7.4 kW (32 A) is the charger's design rating, not a tested load.*
