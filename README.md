# Glitch Lab — CSS glitch, neon and terminal effects

Copy-paste text, button and image effects in plain HTML, CSS and a little vanilla JS.
No libraries, no build step. Every effect respects `prefers-reduced-motion` and is tuned
with CSS variables.

Tweak any effect live, type your own text and download a .zip at
**[glitch.ezolab.dev](https://glitch.ezolab.dev/)**.

## Effects

### Glitch Image

[![Glitch Image](https://glitch.ezolab.dev/static/img/og/glitch-image.png)](https://glitch.ezolab.dev/e/glitch-image/)

CSS glitch image hover effect: the photo splits into real red, green and blue channels and tears into strips, then settles with inertia. Any picture, no JS.

**[Live demo + settings](https://glitch.ezolab.dev/e/glitch-image/)** · [Code](effects/glitch-image/) · CodePen: _soon_ · Pure CSS

### CRT Screen

[![CRT Screen](https://glitch.ezolab.dev/static/img/og/crt-screen.png)](https://glitch.ezolab.dev/e/crt-screen/)

CSS CRT effect: neon phosphor text with scanlines, a rolling band, flicker and a power-off into a line and a dot. Pure CSS, no JS.

**[Live demo + settings](https://glitch.ezolab.dev/e/crt-screen/)** · [Code](effects/crt-screen/) · CodePen: _soon_ · Pure CSS

### Scramble Text

[![Scramble Text](https://glitch.ezolab.dev/static/img/og/scramble-text.png)](https://glitch.ezolab.dev/e/scramble-text/)

Text scramble effect in vanilla JS: the word turns into random glyphs and decodes back letter by letter, with a fading echo. No GSAP, any text.

**[Live demo + settings](https://glitch.ezolab.dev/e/scramble-text/)** · [Code](effects/scramble-text/) · CodePen: _soon_ · CSS + a few lines of JS

### Neon Sign

[![Neon Sign](https://glitch.ezolab.dev/static/img/og/neon-sign.png)](https://glitch.ezolab.dev/e/neon-sign/)

Flickering neon text in CSS: glass tubes that burn, spark and now and then die, like a real broken sign. Copy the code or download MP4, GIF or PNG.

**[Live demo + settings](https://glitch.ezolab.dev/e/neon-sign/)** · [Code](effects/neon-sign/) · [CodePen](https://codepen.io/Glitch-Lab/pen/azWPKzd) · CSS + a few lines of JS

### Glitch Text

[![Glitch Text](https://glitch.ezolab.dev/static/img/og/glitch-text.png)](https://glitch.ezolab.dev/e/glitch-text/)

CSS glitch text effect: the word tears into strips that jump sideways while red and blue channels swing apart — then it rests. Pure CSS, any word.

**[Live demo + settings](https://glitch.ezolab.dev/e/glitch-text/)** · [Code](effects/glitch-text/) · CodePen: _soon_ · Pure CSS

### Glitch Button

[![Glitch Button](https://glitch.ezolab.dev/static/img/og/glitch-button.png)](https://glitch.ezolab.dev/e/glitch-button/)

CSS glitch button hover effect: the button pixelates into bigger and bigger blocks with RGB noise and snaps back. CSS + SVG filters, no JS.

**[Live demo + settings](https://glitch.ezolab.dev/e/glitch-button/)** · [Code](effects/glitch-button/) · CodePen: _soon_ · Pure CSS

### Neon Border

[![Neon Border](https://glitch.ezolab.dev/static/img/og/neon-border.png)](https://glitch.ezolab.dev/e/neon-border/)

CSS neon glow border on a button: two highlights run around the tube, now and then it flickers out and ignites again, and a click sends two fires round it. Any text.

**[Live demo + settings](https://glitch.ezolab.dev/e/neon-border/)** · [Code](effects/neon-border/) · CodePen: _soon_ · CSS + JS

### Typewriter

[![Typewriter](https://glitch.ezolab.dev/static/img/og/typewriter.png)](https://glitch.ezolab.dev/e/typewriter/)

CSS typewriter effect with @property: letters slide in one by one, the freshest glows hot, then the line erases and types again.

**[Live demo + settings](https://glitch.ezolab.dev/e/typewriter/)** · [Code](effects/typewriter/) · CodePen: _soon_ · CSS + a few lines of JS

### Chromatic Wave

[![Chromatic Wave](https://glitch.ezolab.dev/static/img/og/chromatic-wave.png)](https://glitch.ezolab.dev/e/chromatic-wave/)

RGB split text effect in pure CSS: red and blue copies of a word swing apart like a damped wave, then snap back. Tweak it and copy the code.

**[Live demo + settings](https://glitch.ezolab.dev/e/chromatic-wave/)** · [Code](effects/chromatic-wave/) · CodePen: _soon_ · Pure CSS

## Guides

Short technical guides with live demos:

- **[Animated Gradient Borders with CSS @property and conic-gradient](https://glitch.ezolab.dev/guides/css-property-animated-border/)**: Build a rotating gradient border that respects border-radius in pure CSS using @property --angle and conic-gradient, plus transparent glass borders with mask-composite.
- **[Real RGB Split in CSS with mix-blend-mode: screen](https://glitch.ezolab.dev/guides/mix-blend-mode-rgb/)**: How to split text into real red, green and blue light channels with mix-blend-mode: screen, why it vanishes on white (and the CMYK multiply fix), plus live demos.
- **[Glitch Effect: Pure CSS vs SVG Filter vs JavaScript](https://glitch.ezolab.dev/guides/glitch-css-vs-svg-vs-js/)**: CSS clip-path strips, SVG feDisplacementMap filters, or 20 lines of vanilla JS? Compare performance, browser support and live demos to pick the right glitch technique.
- **[Retro Terminal UI in Pure CSS: Scanlines, Glow & Typing](https://glitch.ezolab.dev/guides/retro-terminal-css/)**: Build a retro CRT terminal interface in pure HTML and CSS: repeating-linear-gradient scanlines, phosphor text glow, blinking block cursor and vignette — with live demos.
- **[Cyberpunk UI in Pure CSS: Cut Corners, Neon & Glitch Hover](https://glitch.ezolab.dev/guides/cyberpunk-css-effects/)**: How to build a cyberpunk UI in pure CSS: chamfered cut corners with clip-path: polygon(), layered neon borders, HUD micro-labels and glitch hover buttons — with live demos.
- **[prefers-reduced-motion for Glitch, Neon & Flashing CSS](https://glitch.ezolab.dev/guides/prefers-reduced-motion-css/)**: Do not just delete your styles with animation: none. How to build calm, finished static fallbacks for glitch, neon flicker, typing and JS animations using prefers-reduced-motion.

[All guides →](https://glitch.ezolab.dev/guides/)

## How to use

1. Open an effect folder. `index.html` is a ready demo: download the whole folder and open it in a browser.
2. For your own page, copy the effect's HTML from `<body>` and add `style.css`. If the folder has
   `script.js`, load it after that HTML. Keep the other files (`photo.jpg`, `noise.svg`) next to `style.css`.
   The settings are CSS variables in `style.css`.
3. Want other colors or timing? Set them on the site and copy the result.

## More

- Shorts with the code typed live: TikTok, YouTube, Instagram — links at [https://glitch.ezolab.dev/links/](https://glitch.ezolab.dev/links/)

## License

[MIT](LICENSE) — use the code in personal and commercial projects. Keep the license notice when you
share the code or a large part of it. A link back is appreciated, not required.

The Glitch Lab name and logo are not covered by the MIT license. That includes
`effects/glitch-image/photo.jpg` and the preview images: replace the photo with your own picture.
