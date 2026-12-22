// Booking link used by every "Book a call" button
const BOOKING_URL = "https://calendly.com/srijanbhatia-puzzlesdigital/intro-call";

if (BOOKING_URL) document.querySelectorAll('a[href*="calendly.com"]').forEach((a) => { a.href = BOOKING_URL; });

const calm = matchMedia("(prefers-reduced-motion: reduce)");

// Crossword: light up one word at a time
const clues = [
  ["2 down", "Leads", "Companies that fit, and who to write to."],
  ["4 down", "Emails", "Short, personal and approved by you."],
  ["1 down", "Calls", "Replies that turn into a booked slot."],
  ["3 across", "Website", "Says what you do. Easy to get in touch."],
  ["5 across", "Search", "SEO work that AI keeps on top of."],
];
let current = 0;
function nextClue() {
  current = (current + 1) % clues.length;
  document.querySelectorAll(".cell").forEach((c) => c.classList.toggle("on", c.dataset.w.split(" ").includes(String(current))));
  ["clue-where", "clue-title", "clue-text"].forEach((id, i) => { document.getElementById(id).textContent = clues[current][i]; });
}
let timer = calm.matches ? 0 : setInterval(nextClue, 3200);
document.getElementById("next-clue").addEventListener("click", () => { clearInterval(timer); nextClue(); });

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
