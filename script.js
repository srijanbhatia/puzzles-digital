const calm = matchMedia("(prefers-reduced-motion: reduce)");

// Crossword: light up one word at a time
const text = JSON.parse(document.getElementById("clues").textContent);
const clues = [
  ["2 down", "Leads", text.leads],
  ["4 down", "Emails", text.emails],
  ["1 down", "Calls", text.calls],
  ["3 across", "Website", text.website],
  ["5 across", "Search", text.search],
].map((clue) => clue.map((part) => part.replaceAll("'", "\u2019")));
const crossword = document.getElementById("crossword");
let current = 0;
function showClue(n) {
  current = n;
  crossword.querySelectorAll(".cell").forEach((c) => c.classList.toggle("on", c.dataset.w.split(" ").includes(String(n))));
  ["clue-where", "clue-title", "clue-text"].forEach((id, i) => { document.getElementById(id).textContent = clues[n][i]; });
}
// Goes round once by itself, ends back on the first word, then waits for the visitor
let timer = calm.matches ? 0 : setInterval(() => {
  showClue((current + 1) % clues.length);
  if (current === 0) clearInterval(timer);
}, 3200);
document.getElementById("next-clue").addEventListener("click", () => { clearInterval(timer); showClue((current + 1) % clues.length); });
// Pointing at a word (or tapping it) shows its clue
crossword.addEventListener("pointerover", (e) => {
  const cell = e.target.closest(".cell");
  if (!cell) return;
  clearInterval(timer);
  const words = cell.dataset.w.split(" ").map(Number);
  if (!words.includes(current)) showClue(words[0]);
});

// Puzzle drawing: starts apart and locks together the first time it is on screen
const figure = document.getElementById("figure");
if (!calm.matches && "IntersectionObserver" in window) {
  figure.classList.add("apart");
  const seen = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) return;
    seen.disconnect();
    setTimeout(() => figure.classList.remove("apart"), 450);
  }, { threshold: 0.7 });
  seen.observe(figure);
}

// Carousel: copy the cards twice so the loop has no gap
const track = document.getElementById("track");
const pause = document.getElementById("pause");
if (calm.matches) {
  pause.hidden = true;
  pause.style.display = "none";
} else {
  const cards = [...track.children];
  for (let i = 0; i < 2; i++) cards.forEach((c) => { const copy = c.cloneNode(true); copy.setAttribute("aria-hidden", "true"); track.append(copy); });
  track.classList.add("go");
  pause.addEventListener("click", () => { pause.textContent = track.classList.toggle("paused") ? "Play" : "Pause"; });
}

// Pass the campaign tags in an email link on to Calendly, so a booking shows which email it came from
const tags = [...new URLSearchParams(location.search)].filter(([name]) => name.startsWith("utm_"));
document.querySelectorAll('a[href*="calendly.com"]').forEach((link) => {
  const url = new URL(link.href);
  tags.forEach(([name, value]) => url.searchParams.set(name, value));
  link.href = url;
  link.addEventListener("click", () => window.gtag?.("event", "book_call_click", { button: link.dataset.button }));
});
