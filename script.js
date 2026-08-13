// ----- Accordion for tips -----
const tipItems = document.querySelectorAll('.tip-item');

tipItems.forEach((item) => {
  const header = item.querySelector('.tip-header');
  header.addEventListener('click', () => {
    item.classList.toggle('active');
  });
});

// ----- Animated stat counters -----
const statNumbers = document.querySelectorAll('.stat-number');
let statsAnimated = false;

function animateStats() {
  if (statsAnimated) return;
  statsAnimated = true;

  statNumbers.forEach((el) => {
    const target = parseInt(el.getAttribute('data-target'), 10);
    let current = 0;
    const increment = Math.max(1, Math.ceil(target / 40));

    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        current = target;
        clearInterval(timer);
      }
      el.textContent = current;
    }, 30);
  });
}

const statsBar = document.querySelector('.stats-bar');
if (statsBar) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        animateStats();
        observer.disconnect();
      }
    });
  }, { threshold: 0.3 });

  observer.observe(statsBar);
}

// ----- Checklist generated from tips -----
const checklistContainer = document.getElementById('checklist');
const progressFill = document.getElementById('progressFill');
const progressText = document.getElementById('progressText');
const tipTitles = Array.from(document.querySelectorAll('.tip-header'))
  .map((btn) => btn.textContent.replace('▾', '').trim());

function buildChecklist() {
  tipTitles.forEach((title, index) => {
    const wrapper = document.createElement('label');
    wrapper.className = 'checklist-item';

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.dataset.index = index;

    const span = document.createElement('span');
    span.textContent = title;

    wrapper.appendChild(checkbox);
    wrapper.appendChild(span);
    checklistContainer.appendChild(wrapper);

    checkbox.addEventListener('change', updateProgress);
  });
}

function updateProgress() {
  const checkboxes = checklistContainer.querySelectorAll('input[type="checkbox"]');
  const checkedCount = Array.from(checkboxes).filter((cb) => cb.checked).length;
  const total = checkboxes.length;
  const percent = total ? (checkedCount / total) * 100 : 0;

  progressFill.style.width = percent + '%';
  progressText.textContent = `${checkedCount} of ${total} completed`;
}

if (checklistContainer) {
  buildChecklist();
  updateProgress();
}

// ----- Back to top button -----
const scrollTopBtn = document.getElementById('scrollTopBtn');
if (scrollTopBtn) {
  scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}
