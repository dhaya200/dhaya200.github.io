# Visuals TODO

Planned figure slots seeded across the site. Each item below is a `{% include figure.html %}`
call that currently renders a self-documenting "planned" frame (no image yet). Drop in the real
asset and the frame goes live — nothing else to touch.

## Authoring rules (kramdown — follow exactly or includes misrender)

1. Leave a blank line **before and after** every `{% include %}` call.
2. The `{% include %}` line starts at **column 0** — no leading spaces or indentation.
3. Captions are **plain text with no double-quote characters** inside them.
4. Do **not** indent an include inside a list item — close the list (blank line) first.

## How to make a planned slot live

Add an `image=` (or `youtube=` / `video=`) parameter to that figure's include call. Nothing else
changes — same `kind`, same `caption`.

```
{% include figure.html kind="Schematic" caption="..." %}
->
{% include figure.html kind="Schematic" image="images/experience/iitm-converter-schematic.png" caption="..." %}
```

For a video slot, use `youtube="VIDEO_ID"` or `video="images/.../clip.mp4"` instead of `image=`.

## Checklist

### Experience  (`_pages/about.md`)

- [ ] `images/experience/iitm-converter-schematic.png` — Isolated bidirectional converter topology
- [ ] `images/experience/iitm-llc-waveform.png` — LLC resonant converter — simulated switching waveform at 96% efficiency
- [x] EVTron prototype photos → not published (company work; owner decision 2026-12-13)
- [x] EVTron board visual → self-drawn block diagram instead (schematic is EVTron IP, not published)
- [ ] `images/experience/nlc-relay-module.png` — Relay protection module under repair

### Publications & Patents  (`_pages/about.md`)

- [x] `images/publications/motorcycle-safe-cornering/safe-cornering-lookahead.svg` — Motorcycle safe-cornering system — illustration drawn only from published claims 1, 2 and 9 (public record only; never the confidential disclosure or the explainer video)
- [ ] `images/pub/adaptive-suspension-simulink.png` — Adaptive hydraulic suspension — Simulink damping-control model

### Project: Parkinson's Tremor Suppression  (`_projects/parkinsons-tremor-suppression.md`)

- [ ] `images/projects/parkinsons-tremor-suppression/hbridge-drive-schematic.png` — H-bridge voice-coil drive stage
- [ ] `images/projects/parkinsons-tremor-suppression/tremor-vs-counterdrive-waveform.png` — IMU-sensed tremor signal against the actuator counter-drive command
- [ ] `images/projects/parkinsons-tremor-suppression/assembled-prototype.png` — Wearable tremor-suppression device — assembled prototype

### Project: Defect-Area Spraying for Bimetal Strips  (`_projects/bimetal-defect-spraying.md`)

- [ ] `images/projects/bimetal-defect-spraying/defect-detection-frame.png` — Inspection frame with ML-detected defect regions highlighted on a bimetal strip
- [ ] `images/projects/bimetal-defect-spraying/pipeline-block-diagram.png` — Inspection-to-spray pipeline — camera, Jetson inference, LabVIEW, solenoid trigger
- [ ] `images/projects/bimetal-defect-spraying/line-spray-demo.png` *(or `youtube=`)* — Line demo — defect detected and the targeted spray firing on the strip

### Project: Six-Axis Aristo Manipulator Repair  (`_projects/aristo-manipulator-repair.md`)

- [ ] `images/projects/aristo-manipulator-repair/encoder-signal-waveform.png` — Noisy encoder feedback against the reconstructed square-wave output
- [ ] `images/projects/aristo-manipulator-repair/stm32-filtering-schematic.png` — STM32 signal-filtering and square-wave regeneration stage

### Project: Earlier Projects  (`_projects/toxiguard-gas-monitor.md`)

- [ ] `images/projects/toxiguard-gas-monitor/gas-detector-prototype.png` — Low-cost toxic gas detector — sensor board and enclosure
- [ ] `images/projects/toxiguard-gas-monitor/skid-prevention-schematic.png` — Bike skid-prevention system — sensing and braking-control layout
- [ ] `images/projects/toxiguard-gas-monitor/gaussian-plume-plot.png` — Gaussian-plume model — predicted downwind concentration contours

**Total planned figures: 18**  (Experience 5, Publications 2, Parkinson's 3, Bimetal 3, Aristo 2, Earlier 3)
