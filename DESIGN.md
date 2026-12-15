# Scientific editorial design system

## Identity
Research-journal aesthetic: warm uncoated paper, deep teal ink, one restrained teal accent, and genuine CFD images. Editorial rather than dashboard. The source of design distinction is the pair of published velocity-streamline and wall-shear-stress figures at the opening. Use the actual self-hosted STIX Two Text and Instrument Sans fonts.

## System
- Paper #f8f6f0, surface #fffefa, ink #183036, teal #104c49, rule #cdd1c8. Tokens live in enhancements.css; scientific color maps remain unchanged for the published figures.
- Large serif name and headings, sans-serif navigation, metadata, labels and controls. Comfortable reading measure. Sentence case.
- Centered 1320px max container, generous gutters, asymmetric title/figure split, flat research statistics, ruled news and bibliography rows. Avoid stacked cards and decorative badges.
- Section heads open with a dark hairline/heavier editorial line. White paper for scientific images; do not recolor their scientific scales.
- Interactive flow: an idealised cutaway, not CFD. The existing analytic streamfunction drives particles, waveform, phase and inflow. Preserve pause, speed and phase scrubbing. Stop offscreen and respect reduced motion.
- Network: neutral paper-like graph ground, restrained category colors, clear focus and selection; preserve author/output/years filtering, zoom and keyboard controls.
- Responsive: collapse into one column before the hero becomes crowded, keep labels readable at 390px, allow only the network viewport itself to scroll horizontally.
- Keep the existing logo assets and all six profile URLs. Keep International Collaborations map and GitHub profile removed.

## Project design skills
The local Codex skill editions in .agents/skills/ are adapted from Hallmark, Anatomy and Impeccable. Their upstream instructions and licenses are archived with pinned source snapshots. These are document-based project skills, not their complete CLI toolkits. See README for the full upstream sources.
