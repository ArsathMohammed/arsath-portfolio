document.addEventListener("DOMContentLoaded", () => {
  // Mobile nav toggle
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector(".nav");
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const isOpen = nav.style.display === "flex";
      nav.style.display = isOpen ? "none" : "flex";
    });
  }

  // Typing animation
  const heroEl = document.getElementById("typing-hero");
  if (heroEl) {
    const lines = [
      "Hi, I'm Arsath.",
      "I'm a Data Analyst.",
      "I turn raw data into insight."
    ];
    let lineIndex = 0;
    let charIndex = 0;
    let deleting = false;

    const type = () => {
      const current = lines[lineIndex];
      if (!deleting) {
        heroEl.textContent = current.slice(0, charIndex + 1);
        charIndex++;
        if (charIndex === current.length) {
          deleting = true;
          setTimeout(type, 1200);
          return;
        }
      } else {
        heroEl.textContent = current.slice(0, charIndex - 1);
        charIndex--;
        if (charIndex === 0) {
          deleting = false;
          lineIndex = (lineIndex + 1) % lines.length;
        }
      }
      setTimeout(type, deleting ? 45 : 80);
    };

    type();
  }

  // Intersection Observer for fade-in + cards + timeline
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
        }
      });
    },
    { threshold: 0.15 }
  );

  document.querySelectorAll(".fade-in, .card, .timeline-item").forEach((el) => {
    observer.observe(el);
  });
});
