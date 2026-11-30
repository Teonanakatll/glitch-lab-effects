// Typewriter: split each .tw-type into letters (<i>) so CSS can type
// them one by one. The text comes from data-text, so any text works.
document.querySelectorAll(".tw-type").forEach((line) => {
  const text = line.dataset.text || line.textContent;
  // Intl.Segmenter keeps emoji and accented letters in one piece
  const letters = window.Intl && Intl.Segmenter
    ? [...new Intl.Segmenter().segment(text)].map((part) => part.segment)
    : Array.from(text);
  line.setAttribute("aria-label", text); // screen readers read the text once
  line.textContent = "";
  letters.forEach((char, i) => {
    const letter = document.createElement("i");
    letter.textContent = char;
    letter.setAttribute("aria-hidden", "true");
    letter.style.setProperty("--tw-i", i);
    line.append(letter);
  });
  line.style.setProperty("--tw-len", letters.length);
});
