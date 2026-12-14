// ===== Project data — edit links after you upload each repo =====
const GITHUB_USER = "mamoonaehsan3-bit"; // <-- change to your GitHub username

const projects = [
  {
    title: "React Recipe Finder",
    desc: "React app that searches recipes from an API, with a recipe popup and saved favourites.",
    tags: ["React", "Hooks", "API"],
    type: "app", icon: "🍲", color: "#ffe4d6",
    repo: "react-recipe-finder",
  },
  {
    title: "Node.js Tasks API",
    desc: "REST API with Express: CRUD, filters, validation middleware, error handling and tests.",
    tags: ["Node.js", "Express", "REST API"],
    type: "app", icon: "🗂️", color: "#dff3e4",
    repo: "node-express-tasks-api", noDemo: true,
  },
  {
    title: "Bootstrap IT Academy",
    desc: "Bootstrap 5 website with carousel, course filters, enrollment modal and form validation.",
    tags: ["Bootstrap 5", "JavaScript"],
    type: "website", icon: "🎓", color: "#e6defa",
    repo: "bootstrap-it-academy",
  },
  {
    title: "Tailwind Landing Page",
    desc: "SaaS landing page in Tailwind CSS with dark mode, pricing switch and interactive preview.",
    tags: ["Tailwind CSS", "Dark mode"],
    type: "website", icon: "✅", color: "#dbe7ff",
    repo: "tailwind-landing-page",
  },
  {
    title: "Tulips Jewellery Shop",
    desc: "Online jewellery store with product filters, a cart saved in localStorage and WhatsApp ordering.",
    tags: ["HTML", "CSS", "JavaScript"],
    type: "website", icon: "💍", color: "#fde2e4",
    repo: "tulips-jewellery-shop",
  },
  {
    title: "Landing Page Templates",
    desc: "Three responsive landing pages: restaurant, beauty salon and creative agency.",
    tags: ["HTML", "CSS", "Responsive"],
    type: "template", icon: "🎨", color: "#e2ecfd",
    repo: "landing-page-templates",
  },
  {
    title: "JavaScript Mini Apps",
    desc: "To-do list, live weather app, quiz game and expense tracker — pure vanilla JS.",
    tags: ["JavaScript", "API", "localStorage"],
    type: "app", icon: "⚡", color: "#fff4cc",
    repo: "javascript-mini-apps",
  },
  {
    title: "Digital Marketing Agency",
    desc: "Agency website with services, pricing plans, FAQ accordion and contact form.",
    tags: ["HTML", "CSS", "JavaScript"],
    type: "website", icon: "📈", color: "#dcf5e6",
    repo: "marketing-agency-website",
  },
  {
    title: "Urdu Kids Stories",
    desc: "Video library of Urdu stories for kids with categories, search and a video player popup.",
    tags: ["HTML", "CSS", "YouTube embed"],
    type: "website", icon: "📚", color: "#efe2fd",
    repo: "urdu-kids-stories",
  },
];

// ===== Render project cards =====
const grid = document.getElementById("projectGrid");

function renderProjects(filter = "all") {
  const list = filter === "all" ? projects : projects.filter(p => p.type === filter);
  grid.innerHTML = list.map(p => `
    <article class="card">
      <div class="card-thumb" style="background:${p.color}">${p.icon}</div>
      <div class="card-body">
        <h3>${p.title}</h3>
        <p>${p.desc}</p>
        <div class="tags">${p.tags.map(t => `<span>${t}</span>`).join("")}</div>
        <div class="card-links">
          ${p.noDemo ? "" : `<a href="https://${GITHUB_USER}.github.io/${p.repo}/" target="_blank" rel="noopener">Live demo ↗</a>`}
          <a href="https://github.com/${GITHUB_USER}/${p.repo}" target="_blank" rel="noopener">Code ↗</a>
        </div>
      </div>
    </article>
  `).join("");
}
renderProjects();

document.getElementById("filters").addEventListener("click", e => {
  const btn = e.target.closest(".chip");
  if (!btn) return;
  document.querySelectorAll(".chip").forEach(c => c.classList.remove("active"));
  btn.classList.add("active");
  renderProjects(btn.dataset.filter);
});

// ===== Typing effect =====
const words = ["websites.", "web apps.", "landing pages.", "templates."];
const typedEl = document.getElementById("typed");
let wordIndex = 0, charIndex = 0, deleting = false;

function type() {
  const word = words[wordIndex];
  typedEl.textContent = word.slice(0, charIndex);
  if (!deleting && charIndex < word.length) charIndex++;
  else if (deleting && charIndex > 0) charIndex--;
  else {
    deleting = !deleting;
    if (!deleting) wordIndex = (wordIndex + 1) % words.length;
    return setTimeout(type, deleting ? 1400 : 300);
  }
  setTimeout(type, deleting ? 50 : 100);
}
type();

// ===== Dark mode (remembered) =====
const root = document.documentElement;
const themeBtn = document.getElementById("themeToggle");
function setTheme(t) {
  root.dataset.theme = t;
  themeBtn.textContent = t === "dark" ? "☀️" : "🌙";
  try { localStorage.setItem("theme", t); } catch (e) {}
}
let saved = null;
try { saved = localStorage.getItem("theme"); } catch (e) {}
setTheme(saved || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"));
themeBtn.addEventListener("click", () => setTheme(root.dataset.theme === "dark" ? "light" : "dark"));

// ===== Mobile menu =====
const navLinks = document.getElementById("navLinks");
document.getElementById("menuBtn").addEventListener("click", () => navLinks.classList.toggle("open"));
navLinks.addEventListener("click", e => { if (e.target.tagName === "A") navLinks.classList.remove("open"); });

// ===== Reveal on scroll + counters =====
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add("visible");
    entry.target.querySelectorAll("[data-count]").forEach(countUp);
    observer.unobserve(entry.target);
  });
}, { threshold: 0.15 });
document.querySelectorAll(".reveal").forEach(el => observer.observe(el));

function countUp(el) {
  const target = +el.dataset.count;
  let n = 0;
  const step = Math.max(1, Math.ceil(target / 40));
  const timer = setInterval(() => {
    n = Math.min(target, n + step);
    el.textContent = n;
    if (n === target) clearInterval(timer);
  }, 30);
}

// ===== Contact form (Formspree, no page reload) =====
const form = document.getElementById("contactForm");
const statusEl = document.getElementById("formStatus");
form.addEventListener("submit", async e => {
  e.preventDefault();
  if (form.action.includes("YOUR_FORM_ID")) {
    statusEl.textContent = "Setup needed: add your Formspree form ID in index.html.";
    return;
  }
  statusEl.textContent = "Sending…";
  try {
    const res = await fetch(form.action, {
      method: "POST", body: new FormData(form), headers: { Accept: "application/json" },
    });
    statusEl.textContent = res.ok ? "Thanks! Your message has been sent. ✅" : "Something went wrong. Please try again.";
    if (res.ok) form.reset();
  } catch {
    statusEl.textContent = "Network error. Please try again.";
  }
});

document.getElementById("year").textContent = new Date().getFullYear();
