// =====================================================
// UPSC Environment & Ecology — Global Script
// =====================================================

// ── Theme Toggle ──
const themeToggleBtns = document.querySelectorAll('.theme-toggle');
const prefersDark = window.matchMedia('(prefers-color-scheme: dark)');
const savedTheme = localStorage.getItem('ee-theme');

function setTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem('ee-theme', theme);
  themeToggleBtns.forEach(btn => {
    btn.innerHTML = theme === 'dark' ? '☀️' : '🌙';
    btn.title = theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode';
  });
}

if (savedTheme) {
  setTheme(savedTheme);
} else if (prefersDark.matches) {
  setTheme('dark');
} else {
  setTheme('light');
}

themeToggleBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme');
    setTheme(current === 'dark' ? 'light' : 'dark');
  });
});

// ── Navbar Scroll ──
const navbar = document.getElementById('navbar');
if (navbar) {
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 20);
  });
}

// ── Hamburger Menu ──
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
if (hamburger && mobileMenu) {
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    mobileMenu.classList.toggle('open');
  });
  mobileMenu.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      hamburger.classList.remove('open');
      mobileMenu.classList.remove('open');
    });
  });
}

// ── Active Nav Link ──
(function setActiveNav() {
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a, .mobile-menu a').forEach(a => {
    const href = a.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      a.classList.add('active');
    }
  });
})();

// ── Search ──
const searchData = [
  { title: 'Ecosystem Structure & Function', href: 'ecology.html', icon: '🌿' },
  { title: 'Food Chain & Food Web', href: 'ecology.html', icon: '🔗' },
  { title: 'Energy Flow in Ecosystem', href: 'ecology.html', icon: '⚡' },
  { title: 'Ecological Pyramids', href: 'ecology.html', icon: '📐' },
  { title: 'Levels of Biodiversity', href: 'biodiversity.html', icon: '🧬' },
  { title: 'Biodiversity Hotspots', href: 'biodiversity.html', icon: '🗺️' },
  { title: 'In-situ & Ex-situ Conservation', href: 'biodiversity.html', icon: '🛡️' },
  { title: 'Air Pollution', href: 'environmental-issues.html', icon: '💨' },
  { title: 'Water Pollution', href: 'environmental-issues.html', icon: '💧' },
  { title: 'Climate Change', href: 'environmental-issues.html', icon: '🌡️' },
  { title: 'Global Warming', href: 'environmental-issues.html', icon: '🔥' },
  { title: 'Ozone Depletion', href: 'environmental-issues.html', icon: '🕳️' },
  { title: 'Greenhouse Effect', href: 'climate-system.html', icon: '🌍' },
  { title: 'Carbon Cycle', href: 'climate-system.html', icon: '♻️' },
  { title: 'Climate Agreements', href: 'climate-system.html', icon: '📋' },
  { title: 'National Parks', href: 'conservation.html', icon: '🏔️' },
  { title: 'Wildlife Sanctuaries', href: 'conservation.html', icon: '🦁' },
  { title: 'Biosphere Reserves', href: 'conservation.html', icon: '🌐' },
  { title: 'UNFCCC', href: 'international-agreements.html', icon: '🌐' },
  { title: 'Paris Agreement', href: 'international-agreements.html', icon: '🤝' },
  { title: 'Kyoto Protocol', href: 'international-agreements.html', icon: '📜' },
  { title: 'Montreal Protocol', href: 'international-agreements.html', icon: '📋' },
  { title: 'Environment Protection Act', href: 'indian-laws.html', icon: '⚖️' },
  { title: 'Wildlife Protection Act', href: 'indian-laws.html', icon: '🐯' },
  { title: 'Forest Conservation Act', href: 'indian-laws.html', icon: '🌳' },
  { title: 'Floods', href: 'disaster-management.html', icon: '🌊' },
  { title: 'Cyclones', href: 'disaster-management.html', icon: '🌀' },
  { title: 'Earthquakes', href: 'disaster-management.html', icon: '🫨' },
  { title: 'Sustainable Development Goals', href: 'sustainable-development.html', icon: '🎯' },
  { title: 'Renewable Energy', href: 'sustainable-development.html', icon: '☀️' },
  { title: 'UPSC MCQ Quiz', href: 'quiz.html', icon: '📝' },
  { title: 'Study Notes & Progress', href: 'notes.html', icon: '📊' },
];

const searchToggle = document.getElementById('searchToggle');
const searchBox = document.getElementById('searchBox');
const searchInput = document.getElementById('searchInput');
const searchResults = document.getElementById('searchResults');

if (searchToggle && searchBox && searchInput) {
  searchToggle.addEventListener('click', (e) => {
    e.stopPropagation();
    searchBox.classList.toggle('open');
    if (searchBox.classList.contains('open')) {
      searchInput.focus();
      renderSearch('');
    }
  });

  document.addEventListener('click', (e) => {
    if (!searchBox.contains(e.target) && e.target !== searchToggle) {
      searchBox.classList.remove('open');
    }
  });

  searchInput.addEventListener('input', () => renderSearch(searchInput.value));

  function renderSearch(query) {
    const q = query.trim().toLowerCase();
    const filtered = q ? searchData.filter(item =>
      item.title.toLowerCase().includes(q)
    ) : searchData.slice(0, 8);

    if (filtered.length === 0) {
      searchResults.innerHTML = '<div class="search-empty">No results found</div>';
      return;
    }
    searchResults.innerHTML = filtered.map(item => `
      <a class="search-result-item" href="${item.href}">
        <span>${item.icon}</span>
        <span>${item.title}</span>
      </a>
    `).join('');
  }
}

// ── Scroll Reveal ──
function initReveal() {
  const els = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.12 });
  els.forEach(el => observer.observe(el));
}
initReveal();

// ── Back to Top ──
const backTop = document.getElementById('backTop');
if (backTop) {
  window.addEventListener('scroll', () => {
    backTop.classList.toggle('show', window.scrollY > 400);
  });
  backTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

// ── Accordion ──
document.querySelectorAll('.accordion-header').forEach(header => {
  header.addEventListener('click', () => {
    const item = header.parentElement;
    const isOpen = item.classList.contains('open');
    document.querySelectorAll('.accordion-item.open').forEach(i => i.classList.remove('open'));
    if (!isOpen) item.classList.add('open');
  });
});

// ── Tabs ──
document.querySelectorAll('.tab').forEach(tab => {
  tab.addEventListener('click', () => {
    const target = tab.dataset.tab;
    const container = tab.closest('[data-tabs]');
    if (!container) return;
    container.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
    container.querySelectorAll('.tab-pane').forEach(p => p.classList.remove('active'));
    tab.classList.add('active');
    const pane = container.querySelector(`[data-pane="${target}"]`);
    if (pane) pane.classList.add('active');
  });
});

// ── Progress Bars Animation ──
function animateProgressBars() {
  document.querySelectorAll('.progress-fill').forEach(bar => {
    const target = bar.dataset.width || '0';
    bar.style.width = '0';
    setTimeout(() => { bar.style.width = target + '%'; }, 200);
  });
}
animateProgressBars();

// ── Bookmark System ──
const BOOKMARK_KEY = 'ee-bookmarks';

function getBookmarks() {
  try { return JSON.parse(localStorage.getItem(BOOKMARK_KEY)) || []; }
  catch { return []; }
}

function toggleBookmark(id, label) {
  let bm = getBookmarks();
  const exists = bm.findIndex(b => b.id === id);
  if (exists > -1) {
    bm.splice(exists, 1);
  } else {
    bm.push({ id, label, href: window.location.pathname.split('/').pop(), ts: Date.now() });
  }
  localStorage.setItem(BOOKMARK_KEY, JSON.stringify(bm));
  return exists === -1;
}

document.querySelectorAll('.bookmark-btn').forEach(btn => {
  const id = btn.dataset.bookmark;
  const label = btn.dataset.label || 'Topic';
  const bm = getBookmarks();
  if (bm.find(b => b.id === id)) {
    btn.classList.add('saved');
    btn.innerHTML = '🔖 Bookmarked';
  }
  btn.addEventListener('click', () => {
    const saved = toggleBookmark(id, label);
    btn.classList.toggle('saved', saved);
    btn.innerHTML = saved ? '🔖 Bookmarked' : '🔖 Bookmark';
  });
});

// ── Progress Tracking ──
const PROGRESS_KEY = 'ee-progress';

function getProgress() {
  try { return JSON.parse(localStorage.getItem(PROGRESS_KEY)) || {}; }
  catch { return {}; }
}

function markComplete(page) {
  const p = getProgress();
  p[page] = true;
  localStorage.setItem(PROGRESS_KEY, JSON.stringify(p));
}

// Mark current page visited
(function trackVisit() {
  const page = window.location.pathname.split('/').pop() || 'index.html';
  const validPages = ['ecology.html', 'biodiversity.html', 'environmental-issues.html',
    'climate-system.html', 'conservation.html', 'international-agreements.html',
    'indian-laws.html', 'disaster-management.html', 'sustainable-development.html',
    'quiz.html', 'notes.html'];
  if (validPages.includes(page)) {
    markComplete(page);
    updateProgressUI();
  }
})();

function updateProgressUI() {
  const p = getProgress();
  const total = 10;
  const done = Object.keys(p).length;
  const pct = Math.round((done / total) * 100);
  document.querySelectorAll('.global-progress-val').forEach(el => el.textContent = pct + '%');
  document.querySelectorAll('.global-progress-fill').forEach(el => el.style.width = pct + '%');
  document.querySelectorAll('.global-progress-done').forEach(el => el.textContent = done);
}
updateProgressUI();

// ── Smooth Hover Parallax on Hero ──
const heroSection = document.querySelector('.hero-section');
if (heroSection) {
  document.addEventListener('mousemove', (e) => {
    const x = (e.clientX / window.innerWidth - 0.5) * 12;
    const y = (e.clientY / window.innerHeight - 0.5) * 12;
    heroSection.querySelectorAll('.parallax-el').forEach((el, i) => {
      const d = (i + 1) * 0.5;
      el.style.transform = `translate(${x * d}px, ${y * d}px)`;
    });
  });
}

// ── Number Counter Animation ──
function animateCounter(el) {
  const target = parseInt(el.dataset.count);
  const duration = 1500;
  const start = performance.now();
  function update(ts) {
    const elapsed = ts - start;
    const prog = Math.min(elapsed / duration, 1);
    const ease = 1 - Math.pow(1 - prog, 3);
    el.textContent = Math.round(ease * target).toLocaleString();
    if (prog < 1) requestAnimationFrame(update);
  }
  requestAnimationFrame(update);
}

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      animateCounter(e.target);
      counterObserver.unobserve(e.target);
    }
  });
}, { threshold: 0.5 });
document.querySelectorAll('[data-count]').forEach(el => counterObserver.observe(el));
