const d = portfolioData;
const $ = (id) => document.getElementById(id);
const list = (a, f) => a.map(f).join("");
const link = (url, label) => url ? ` <a href="${url}" target="_blank" rel="noopener">${label}</a>` : "";
document.title = d.name + " | Portfolio";
$("name").textContent = d.name;
$("tagline").textContent = d.tagline;
$("aboutText").textContent = d.about;
$("skills").textContent = "Skills: " + d.skills.join(", ");
$("services").innerHTML = list(d.services, (s) => `<details><summary>${s.title}</summary><p>${s.text}</p></details>`);
$("projects").innerHTML = list(d.projects, (p) => `<details><summary>${p.title}</summary><p>${p.category}: ${p.text}${link(p.link, "View project")}</p></details>`);
$("edu").innerHTML = list([...d.education, ...d.certificates], (e) => `<div class="item"><strong>${e.title}</strong><br>${e.place}, ${e.year}${link(e.link, "View")}</div>`);
$("info").innerHTML = list(Object.entries(d.info).filter(([, v]) => v), ([k, v]) => `<div class="item"><strong>${k}:</strong> ${v}</div>`);
$("links").innerHTML = list(Object.entries(d.links).filter(([, u]) => u), ([n, u]) => link(u, n));
// scroll progress bar
addEventListener("scroll", () => {
  const max = document.documentElement.scrollHeight - innerHeight;
  $("bar").style.width = (max > 0 ? (scrollY / max) * 100 : 0) + "%";
});

// ek waqt mein sirf ek detail khuli rahe
const all = document.querySelectorAll("details");
all.forEach((el) => el.addEventListener("toggle", () => {
  if (!el.open) return;
  all.forEach((other) => { if (other !== el) other.open = false; });
}));

if (window.gsap && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
  // naam ka har harf alag se aata hai
  const name = $("name");
  name.setAttribute("aria-label", d.name);
  name.innerHTML = d.name.split(" ").map((w) =>
    `<span class="word" aria-hidden="true">${[...w].map((c) => `<span class="ch">${c}</span>`).join("")}</span>`).join(" ");
  gsap.from(".ch", { y: 60, rotation: 12, opacity: 0, stagger: 0.05, ease: "back.out(2)" });
  gsap.from("#tagline", { x: -30, opacity: 0, delay: 0.6 });
  all.forEach((el) => el.addEventListener("toggle", () => {
    if (el.open) gsap.from(el.querySelector("p"), { x: -16, opacity: 0, duration: 0.35 });
  }));
}

// profile image: path data.js ke profileImage se aata hai
const photo = $("profile");
photo.alt = d.name;
photo.onerror = () => (photo.hidden = true);
if (d.profileImage) photo.src = d.profileImage;
else photo.hidden = true;
if (window.gsap && !matchMedia("(prefers-reduced-motion: reduce)").matches)
  gsap.from(photo, { scale: 0.6, duration: 0.6, ease: "back.out(2)" });
