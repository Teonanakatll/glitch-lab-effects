// Broken Neon Sign: split each .ns-sign into letter tubes and make
// one of them flicker every --ns-pause seconds (randomly ±40%).
// One letter is "faulty" and gets most of the flickers, like a real sign.
// A | in the text starts a new line.
document.querySelectorAll(".ns-sign").forEach((sign) => {
  const text = sign.dataset.text || sign.textContent;
  sign.setAttribute("aria-label", text.replace(/\s*\|\s*/g, " "));  // screen readers read words, not letters
  sign.textContent = "";
  text.split("|").forEach((line, row) => {
    if (row) sign.append(document.createElement("br"));
    [...line.trim()].forEach((char) => {
      const tube = document.createElement("i");
      tube.textContent = char;
      tube.setAttribute("aria-hidden", "true");
      sign.append(tube);
    });
  });

  const tubes = [...sign.querySelectorAll("i")].filter((t) => t.textContent.trim());
  if (!tubes.length || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const faulty = tubes[Math.floor(Math.random() * tubes.length)];

  // add the class for one flicker; it goes away when both parts are over
  function play(tube, kind) {
    tube.classList.remove("ns-spark", "ns-blink", "ns-die");
    void tube.offsetWidth;                        // restart the animation
    tube.classList.add(kind);
    let left = 2;
    tube.addEventListener("animationend", function done(event) {
      if (event.animationName !== kind && event.animationName !== "ns-flare") return;
      if (--left) return;
      tube.classList.remove(kind);
      tube.removeEventListener("animationend", done);
    });
  }

  function flicker() {
    const tube = Math.random() < 0.7 ? faulty : tubes[Math.floor(Math.random() * tubes.length)];
    play(tube, Math.random() < 0.75 ? "ns-blink" : "ns-die");
    next();
  }

  function next() {
    const pause = parseFloat(getComputedStyle(sign).getPropertyValue("--ns-pause")) || 4;
    setTimeout(flicker, Math.max(0.3, pause) * 1000 * (0.6 + Math.random() * 0.8));
  }

  play(faulty, "ns-spark");                       // the sign starts lit; the tired tube sparks
  setTimeout(next, 1400);
});
