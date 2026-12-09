'use strict';

// PRIMARY ASSIGNMENT FEATURE: filter the project/research cards.
// The function receives the visitor's selected category.
function filterProjects(category) {
  const cards = document.querySelectorAll('.work-card');
  const buttons = document.querySelectorAll('[data-filter]');
  let visibleCount = 0;

  // A loop checks each card; a conditional decides whether it is shown.
  for (const card of cards) {
    if (category === 'all' || card.dataset.category === category) {
      card.hidden = false;
      visibleCount += 1;
    } else {
      card.hidden = true;
    }
  }

  for (const button of buttons) {
    const selected = button.dataset.filter === category;
    button.classList.toggle('active', selected);
    button.setAttribute('aria-pressed', String(selected));
  }
  // Update the visible count so the visitor receives immediate feedback.
  document.getElementById('filter-status').textContent =
    `Showing ${visibleCount} of ${cards.length} items`;
}

// Event listeners pass user input to the function.
for (const button of document.querySelectorAll('[data-filter]')) {
  button.addEventListener('click', () => filterProjects(button.dataset.filter));
}
filterProjects('all');

// SECONDARY FEATURE: toggle dark/light mode and remember the choice.
const themeButton = document.getElementById('theme-toggle');
function applyTheme(theme) {
  const light = theme === 'light';
  document.documentElement.dataset.theme = light ? 'light' : 'dark';
  themeButton.setAttribute('aria-pressed', String(light));
  themeButton.setAttribute('aria-label', light ? 'Switch to dark mode' : 'Switch to light mode');
  document.getElementById('theme-label').textContent = light ? 'Dark' : 'Light';
  document.getElementById('theme-icon').textContent = light ? '☾' : '☀';
  // Some private browsers block storage; the toggle must still work.
  try { localStorage.setItem('portfolio-theme', light ? 'light' : 'dark'); } catch (_) { /* storage optional */ }
}
function toggleTheme() {
  if (document.documentElement.dataset.theme === 'dark') {
    applyTheme('light');
  } else {
    applyTheme('dark');
  }
}
let savedTheme = 'dark';
try { savedTheme = localStorage.getItem('portfolio-theme') || 'dark'; } catch (_) { /* default remains usable */ }
applyTheme(savedTheme);
themeButton.addEventListener('click', toggleTheme);

// RESPONSIVE NAVIGATION: opening, closing, Escape key, and link selection.
const menu = document.getElementById('navigation');
const menuButton = document.getElementById('menu-toggle');
function setMenu(open) {
  menu.classList.toggle('open', open);
  menuButton.setAttribute('aria-expanded', String(open));
}
menuButton.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
for (const link of menu.querySelectorAll('a')) {
  link.addEventListener('click', () => setMenu(false));
}
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menu.classList.contains('open')) {
    setMenu(false);
    menuButton.focus();
  }
});
window.addEventListener('resize', () => {
  if (window.innerWidth > 820) setMenu(false);
});
