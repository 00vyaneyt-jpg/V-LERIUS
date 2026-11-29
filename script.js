const menuToggle = document.querySelector("#menuToggle");
const nav = document.querySelector("#mainNav");
menuToggle.addEventListener("click", () => nav.classList.toggle("open"));
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => nav.classList.remove("open")));

const rosterSearch = document.querySelector("#rosterSearch");
const rosterCards = [...document.querySelectorAll(".member-card")];
const rosterCount = document.querySelector("#rosterCount");
rosterSearch.addEventListener("input", () => {
  const term = rosterSearch.value.trim().toLowerCase();
  let visible = 0;
  rosterCards.forEach(card => {
    const matches = card.dataset.name.toLowerCase().includes(term) || card.innerText.toLowerCase().includes(term);
    card.hidden = !matches;
    if (matches) visible++;
  });
  rosterCount.textContent = `${visible} profile${visible === 1 ? "" : "s"}`;
});

const loginForm = document.querySelector("#loginForm");
const loginMessage = document.querySelector("#loginMessage");
loginForm.addEventListener("submit", event => {
  event.preventDefault();
  loginMessage.textContent = "This is only a visual preview. Connect Firebase or Supabase before enabling real accounts.";
  loginMessage.style.color = "#c4c5ca";
  showToast("Login preview — backend not connected");
});

document.querySelector("#chatForm").addEventListener("submit", event => {
  event.preventDefault();
  showToast("Chat is disabled until authentication and database are configured.");
});

let toastTimeout;
function showToast(message) {
  const toast = document.querySelector("#toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => toast.classList.remove("show"), 2800);
}
