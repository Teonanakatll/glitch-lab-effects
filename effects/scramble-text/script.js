// Scramble Text: each .st-scramble is split into one cell per letter. Every cycle:
// echo copies fly up-left and back (0.6 s), the word turns into noise, letters lock
// left to right over --st-decode seconds, then the word holds for --st-pause seconds.
// Timing is read from CSS variables every frame, so changing them works live.
const ECHO = 0.6;   // seconds of echo before the noise
document.querySelectorAll(".st-scramble").forEach((el) => {
  const word = el.dataset.text || el.textContent;
  const glyphs = Array.from(el.dataset.glyphs || "#%&@$₾*+=?/<>[]{}01ABCDEFXYZ");
  // Intl.Segmenter keeps emoji and accented letters in one piece
  const chars = window.Intl && Intl.Segmenter
    ? [...new Intl.Segmenter().segment(word)].map((part) => part.segment)
    : Array.from(word);
  el.setAttribute("aria-label", word);   // screen readers read the word once
  el.textContent = "";
  const cells = chars.map((char) => {
    const cell = document.createElement("i");
    cell.textContent = char;
    cell.setAttribute("aria-hidden", "true");
    el.append(cell);
    return cell;
  });
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  const num = (name) => parseFloat(getComputedStyle(el).getPropertyValue(name)) || 0;
  let lastTick = -1;

  function frame(now) {
    requestAnimationFrame(frame);
    if (reduce.matches) return;           // the word just stays as it is
    const decode = num("--st-decode"), cycle = ECHO + decode + num("--st-pause");
    const t = (now / 1000) % cycle;

    // 1. Echo: three copies, each dimmer, fly up-left and come back with inertia
    const k = num("--st-echo") * Math.sin(Math.PI * Math.min(t / ECHO, 1)) ** 2;
    el.style.textShadow = k > 0.1 ? [1, 2, 3].map((i) =>
      `${-i * k}px ${-i * k / 2}px 0 color-mix(in srgb, currentColor ${80 - i * 25}%, transparent)`
    ).join(", ") : "";

    // 2. Noise: glyphs change --st-rate times a second; letter i locks at its own moment,
    //    the last ones a bit slower (power 1.4)
    const tick = Math.floor(now / 1000 * num("--st-rate"));
    if (tick === lastTick) return;
    lastTick = tick;
    cells.forEach((cell, i) => {
      const lock = ECHO + 0.05 * decode + 0.95 * decode * (i / chars.length) ** 1.4;
      const settled = chars[i] === " " || t < ECHO || t > lock;
      cell.textContent = settled ? chars[i] : glyphs[Math.random() * glyphs.length | 0];
    });
  }
  requestAnimationFrame(frame);
});
