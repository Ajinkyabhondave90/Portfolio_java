// ===== Set footer year =====
document.getElementById('year').textContent = new Date().getFullYear();

// ===== Render Lucide icons =====
lucide.createIcons();

// ===== Dark / Light mode toggle =====
const html = document.documentElement;
const themeToggle = document.getElementById('theme-toggle');
const iconSun = document.getElementById('icon-sun');
const iconMoon = document.getElementById('icon-moon');

function applyTheme(isDark) {
  html.classList.toggle('dark', isDark);
  iconSun.classList.toggle('hidden', !isDark);
  iconMoon.classList.toggle('hidden', isDark);
  localStorage.setItem('theme', isDark ? 'dark' : 'light');
}

// Load saved theme, defaulting to the user's system preference
const savedTheme = localStorage.getItem('theme');
const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
applyTheme(savedTheme ? savedTheme === 'dark' : prefersDark);

themeToggle.addEventListener('click', () => {
  applyTheme(!html.classList.contains('dark'));
});

// ===== Mobile menu toggle =====
const menuToggle = document.getElementById('menu-toggle');
const mobileMenu = document.getElementById('mobile-menu');

menuToggle.addEventListener('click', () => {
  mobileMenu.classList.toggle('hidden');
});

// Close mobile menu after clicking a link
mobileMenu.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => mobileMenu.classList.add('hidden'));
});

// ===== Scroll-reveal animations =====
const revealElements = document.querySelectorAll('.reveal');

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);

revealElements.forEach(el => observer.observe(el));

// ===== Populate skills grid dynamically =====
const skills = [
  { name: 'Java', icon: 'coffee' },
  { name: 'Spring Boot', icon: 'leaf' },
  { name: 'HTML5', icon: 'file-code' },
  { name: 'CSS3 / Tailwind', icon: 'palette' },
  { name: 'JavaScript', icon: 'braces' },
  { name: 'MySQL', icon: 'database' },
  { name: 'PostgreSQL', icon: 'database' },
  { name: 'JDBC', icon: 'plug' },
  { name: 'Git & GitHub', icon: 'git-branch' },
];

const skillsGrid = document.getElementById('skills-grid');
skills.forEach(skill => {
  const card = document.createElement('div');
  card.className =
    'flex items-center gap-3 px-5 py-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-brand-400 transition';
  card.innerHTML = `
    <i data-lucide="${skill.icon}" class="w-5 h-5 text-brand-600 dark:text-brand-400"></i>
    <span class="font-medium text-sm">${skill.name}</span>
  `;
  skillsGrid.appendChild(card);
});
lucide.createIcons();

// ===== Contact form submission =====
const form = document.getElementById('contact-form');
const formStatus = document.getElementById('form-status');

form.addEventListener('submit', async (e) => {
  e.preventDefault();

  const payload = {
    name: document.getElementById('name').value.trim(),
    email: document.getElementById('email').value.trim(),
    message: document.getElementById('message').value.trim(),
  };

  formStatus.textContent = 'Sending...';
  formStatus.className = 'text-sm text-center mt-2 text-slate-500';

  try {
    const response = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });

    const data = await response.json();

    if (response.ok) {
      formStatus.textContent = data.message || 'Message sent successfully!';
      formStatus.className = 'text-sm text-center mt-2 text-green-600 dark:text-green-400';
      form.reset();
    } else {
      // Validation errors come back as a field -> message map
      const firstError = Object.values(data)[0] || 'Please check your input and try again.';
      formStatus.textContent = firstError;
      formStatus.className = 'text-sm text-center mt-2 text-red-600 dark:text-red-400';
    }
  } catch (err) {
    formStatus.textContent = 'Something went wrong. Please try again later.';
    formStatus.className = 'text-sm text-center mt-2 text-red-600 dark:text-red-400';
  }
});
