const $ = (s, root=document) => root.querySelector(s);
const $$ = (s, root=document) => [...root.querySelectorAll(s)];
const toast = (message) => {
  const el = $("#toast"); el.textContent = message; el.classList.add("show");
  clearTimeout(window.toastTimer); window.toastTimer = setTimeout(() => el.classList.remove("show"), 2600);
};

$("#menuToggle").addEventListener("click", () => $("#nav").classList.toggle("open"));
$$('#nav a').forEach(link => link.addEventListener("click", () => $("#nav").classList.remove("open")));

$("#searchForm").addEventListener("submit", event => {
  event.preventDefault();
  const gender = $("#gender").value, age = $("#age").value, city = $("#city").value;
  let visible = 0;
  $$(".profile-card").forEach(card => {
    const years = Number(card.dataset.age);
    const genderMatch = gender === "all" || card.dataset.gender === gender;
    const cityMatch = city === "all" || card.dataset.city === city;
    let ageMatch = true;
    if (age !== "all") { const [min,max] = age.split("-").map(Number); ageMatch = years >= min && years <= max; }
    const show = genderMatch && cityMatch && ageMatch;
    card.hidden = !show; if (show) visible++;
  });
  $("#noResults").hidden = visible !== 0;
  $("#profiles").scrollIntoView({behavior:"smooth"});
  toast(`${visible} sample profile${visible===1?"":"s"} found`);
});

$$(".heart-btn").forEach(button => button.addEventListener("click", () => {
  button.classList.toggle("saved");
  button.textContent = button.classList.contains("saved") ? "♥" : "♡";
  toast(button.classList.contains("saved") ? "Added to your demo favourites" : "Removed from demo favourites");
}));

function openModal(id) { const modal = document.getElementById(id); modal.classList.add("open"); modal.setAttribute("aria-hidden","false"); }
function closeModal(modal) { modal.classList.remove("open"); modal.setAttribute("aria-hidden","true"); }
$$("[data-open]").forEach(button => button.addEventListener("click", () => openModal(button.dataset.open)));
$$(".modal-close, .modal-ok").forEach(button => button.addEventListener("click", () => closeModal(button.closest(".modal"))));
$$(".modal").forEach(modal => modal.addEventListener("click", event => { if(event.target === modal) closeModal(modal); }));
document.addEventListener("keydown", event => { if(event.key === "Escape") $$(".modal.open").forEach(closeModal); });

$$(".view-profile").forEach(button => button.addEventListener("click", () => {
  $("#modalName").textContent = button.dataset.name;
  $("#modalDetails").textContent = button.dataset.details;
  openModal("profileModal");
}));
$("#registerForm").addEventListener("submit", event => {
  event.preventDefault(); closeModal($("#registerModal")); event.target.reset();
  toast("Demo form submitted! No information was sent or saved.");
});
$("#loginForm").addEventListener("submit", event => {
  event.preventDefault(); closeModal($("#loginModal")); event.target.reset();
  toast("Demo login only — no account system is connected.");
});
$("#showAll").addEventListener("click", event => {
  event.preventDefault(); $$(".profile-card").forEach(card => card.hidden = false);
  $("#noResults").hidden = true; $("#searchForm").reset(); toast("Showing all sample profiles");
});
