// ─── GENRE ITEMS – staggered entrance animation ───────────────────────────────

const genreItems = document.querySelectorAll('.genre-item');

// Observe when genre list scrolls into view, then stagger-reveal each row
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      genreItems.forEach((item, i) => {
        item.style.opacity = '0';
        item.style.transform = 'translateX(-20px)';
        item.style.transition = `opacity 0.4s ease ${i * 0.07}s, transform 0.4s ease ${i * 0.07}s`;
        setTimeout(() => {
          item.style.opacity = '1';
          item.style.transform = 'translateX(0)';
        }, 50);
      });
      observer.disconnect();
    }
  });
}, { threshold: 0.2 });

const genreSection = document.querySelector('.genres-section');
if (genreSection) observer.observe(genreSection);


// ─── PULSE BEAT – syncs pulse rings to a steady BPM ──────────────────────────

const BPM = 96; // change this to match Hayden's preferred tempo
const interval = (60 / BPM) * 1000;
const core = document.querySelector('.pulse-core');

if (core) {
  setInterval(() => {
    core.style.transform = 'translate(-50%, -50%) scale(1.6)';
    core.style.transition = 'transform 0.08s ease-out';
    setTimeout(() => {
      core.style.transform = 'translate(-50%, -50%) scale(1)';
      core.style.transition = 'transform 0.2s ease-in';
    }, 100);
  }, interval);
}