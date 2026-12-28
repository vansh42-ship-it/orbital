# ORBITAL

[Explore the solar system](https://vansh42-ship-it.github.io/orbital/)

Travel from the Sun to Neptune. Scroll slowly at Earth to move through four seconds of footage, then scroll back to rewind. Open **Explore facts** at any stop to compare diameters, orbital distances and rotation periods.

## Controls

- Scroll or swipe to move continuously, or select a planet to jump to it.
- Arrow keys move one stop. Home and End jump to the Sun and Neptune.
- Tab and Enter operate buttons. Escape closes a panel.
- Reduced motion uses still images and direct scene changes.

## Implementation

Vanilla JavaScript maps scroll position to nine scenes. The Earth segment maps two viewport heights to video time. A pending seek finishes before the next one starts. The Earth still remains visible while the video loads. CSS handles responsive framing, and Canvas draws the star field.

Converting the nine Flow stills from PNG to WebP reduced the media loaded per visit from 58.7 MB to approximately 3.6 MB with VP9 WebM or 5.1 MB with the original MP4. The WebM version uses a keyframe every eight frames for short seeks. The imagery is illustrative and distances are not to scale.

## Run locally

Open index.html in a modern browser with the other files alongside it. No build step, packages or server required.
