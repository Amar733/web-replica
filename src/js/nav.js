// Navigation & Information Drawer Controller
import { sounds } from './audio.js';

export function setupNavigation() {
  const sections = Array.from(document.querySelectorAll('.s_section, .landing-section'));
  const dotItems = Array.from(document.querySelectorAll('.dot-nav-item'));
  const container = document.querySelector('.snap-container') || window;

  // Scroll observer to highlight active dot
  const observerOptions = {
    root: container === window ? null : container,
    threshold: 0.5
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const index = sections.indexOf(entry.target);
        if (index !== -1) {
          dotItems.forEach((dot, idx) => {
            dot.classList.toggle('active', idx === index);
          });
        }
      }
    });
  }, observerOptions);

  sections.forEach(sec => observer.observe(sec));

  // Dot Click Smooth Scroll
  dotItems.forEach((dot, index) => {
    dot.addEventListener('click', () => {
      sounds.playClick();
      if (sections[index]) {
        sections[index].scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  // Information Drawer Controls
  const infoBtn = document.querySelector('.info-sidebar-btn');
  const infoOverlay = document.querySelector('.info-pane-overlay');
  const infoPane = document.querySelector('.info-pane');
  const infoClose = document.querySelector('.info-pane-close');

  function openDrawer() {
    sounds.playToggle();
    if (infoOverlay) infoOverlay.classList.add('open');
    if (infoPane) infoPane.classList.add('open');
  }

  function closeDrawer() {
    sounds.playToggle();
    if (infoOverlay) infoOverlay.classList.remove('open');
    if (infoPane) infoPane.classList.remove('open');
  }

  if (infoBtn) infoBtn.addEventListener('click', openDrawer);
  if (infoClose) infoClose.addEventListener('click', closeDrawer);
  if (infoOverlay) infoOverlay.addEventListener('click', (e) => {
    if (e.target === infoOverlay) closeDrawer();
  });
}
