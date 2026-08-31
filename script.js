const header = document.querySelector(".header");
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");
const reveals = document.querySelectorAll(".reveal");
const sections = document.querySelectorAll("section[id]");
const navAnchors = document.querySelectorAll(".nav-links a");
const profileCard = document.querySelector(".profile-card");
const cursorGlow = document.getElementById("cursorGlow");
const typedText = document.getElementById("typedText");

document.getElementById("year").textContent = new Date().getFullYear();

window.addEventListener("scroll", () => {
  header.classList.toggle("scrolled", window.scrollY > 20);

  let current = "";
  sections.forEach(section => {
    const top = section.offsetTop - 170;
    if (window.scrollY >= top) current = section.getAttribute("id");
  });

  navAnchors.forEach(link => {
    link.classList.remove("active");
    if (link.getAttribute("href") === `#${current}`) {
      link.classList.add("active");
    }
  });
});

menuBtn.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});

navAnchors.forEach(link => link.addEventListener("click", () => {
  navLinks.classList.remove("open");
}));

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

reveals.forEach(el => revealObserver.observe(el));

const roles = [
  "Web Developer",
  "React Developer",
  "Problem Solver",
  "CSE Student"
];

let roleIndex = 0;
let charIndex = 0;
let deleting = false;

function typeRole() {
  const role = roles[roleIndex];

  if (!deleting) {
    typedText.textContent = role.slice(0, ++charIndex);
    if (charIndex === role.length) {
      deleting = true;
      setTimeout(typeRole, 1300);
      return;
    }
  } else {
    typedText.textContent = role.slice(0, --charIndex);
    if (charIndex === 0) {
      deleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
    }
  }

  setTimeout(typeRole, deleting ? 45 : 85);
}

typeRole();

if (window.matchMedia("(pointer: fine)").matches) {
  document.addEventListener("mousemove", e => {
    cursorGlow.style.left = `${e.clientX}px`;
    cursorGlow.style.top = `${e.clientY}px`;
  });

  profileCard.addEventListener("mousemove", e => {
    const rect = profileCard.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const rotateY = ((x / rect.width) - .5) * 9;
    const rotateX = -((y / rect.height) - .5) * 9;
    profileCard.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  });

  profileCard.addEventListener("mouseleave", () => {
    profileCard.style.transform = "rotateX(0) rotateY(0)";
  });
}
