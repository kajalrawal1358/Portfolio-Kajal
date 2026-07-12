/* ==========================================================================
   PROJECTS.JS — data-driven project cards, filter, search, modal
   ========================================================================== */

const PROJECTS = [
  {
    id: 'ai-assistant',
    title: 'AI Coding Assistant',
    category: 'ai',
    categoryLabel: 'AI / Full-Stack',
    image: 'images/project-ai-assistant.jpg',
    desc: 'A full-stack AI coding assistant that helps users understand programming concepts and resolve coding doubts through natural language, powered by the Google Gemini API.',
    longDesc: 'A full-stack AI coding assistant developed to help users understand programming concepts and solve coding-related doubts through natural language interaction. Uses the Google Gemini API on the backend to generate context-aware responses, with conversation history so the AI can understand follow-up questions. Built with a clear separation between frontend and backend so the API key is never exposed client-side.',
    tech: ['HTML', 'CSS', 'JavaScript', 'Node.js', 'Gemini API', 'Render'],
    features: ['AI-generated answers via Google Gemini API', 'Context-aware conversations using chat history', 'Clean, responsive chat interface', 'API keys secured via environment variables', 'Deployed on Render'],
    github: '',
    demo: 'https://coding-assistant-ep15.onrender.com/'
  },
  {
    id: 'spam-detection',
    title: 'Spam Detection ML',
    category: 'ml',
    categoryLabel: 'Machine Learning',
    image: 'images/project-spam-detection.jpg',
    desc: 'A machine-learning based web app that classifies SMS messages as Spam or Not Spam instantly, built with Python and Streamlit.',
    longDesc: 'A simple machine-learning based spam detection web app built using Python and Streamlit. The application predicts whether a message is Spam or Not Spam instantly using a trained classification model, wrapped in a clean, user-friendly interface.',
    tech: ['Python', 'Pandas', 'Scikit-learn', 'Streamlit'],
    features: ['Real-time spam detection', 'Simple, clean Streamlit UI', 'Fast prediction system', 'ML-based text classification'],
    github: '',
    demo: 'https://spam-detection-ml-dnterejyhhxvrpgb8ka5kr.streamlit.app/'
  },
  {
    id: 'weather-forecast',
    title: 'Weather Forecast',
    category: 'frontend',
    categoryLabel: 'Frontend / API',
    image: 'images/project-weather.jpg',
    desc: 'A responsive web app providing real-time atmospheric updates and multi-day forecasts using the OpenWeatherMap API and browser geolocation.',
    longDesc: 'Developed a responsive web application that provides real-time atmospheric updates and multi-day weather forecasts. Integrated the OpenWeatherMap API using the JavaScript Fetch API and async/await syntax, with live location-based search via the browser Geolocation API. Raw JSON payloads are parsed to extract wind speed, humidity, and temperature data.',
    tech: ['HTML5', 'CSS3', 'JavaScript', 'OpenWeatherMap API', 'Geolocation API'],
    features: ['Real-time weather updates for any location', 'Multi-day forecast', 'Geolocation-based local search', 'Dynamic JSON parsing', 'Interactive, animated UI'],
    github: '',
    demo: ''
  },
  {
    id: 'todo-list',
    title: 'To-Do List',
    category: 'frontend',
    categoryLabel: 'Frontend',
    image: 'images/project-todo.jpg',
    desc: 'A clean task management app with add, delete, and complete functionality, fully responsive across desktop and mobile.',
    longDesc: 'A task management application built with vanilla HTML5, CSS3, and ES6 JavaScript. Supports adding and deleting tasks with a clean, distraction-free interface designed to work equally well on desktop and mobile.',
    tech: ['HTML5', 'CSS3', 'JavaScript (ES6)'],
    features: ['Add tasks', 'Delete tasks', 'Mark tasks complete', 'Responsive design for desktop and mobile', 'Clean, user-friendly interface'],
    github: '',
    demo: ''
  },
  {
    id: 'personal-portfolio',
    title: 'Personal Portfolio',
    category: 'frontend',
    categoryLabel: 'Frontend',
    image: '',
    desc: 'An earlier responsive portfolio website built from scratch with HTML, CSS, and JavaScript, optimized for cross-browser compatibility.',
    longDesc: 'Built a fully responsive portfolio website using HTML, CSS, and JavaScript, with a layout optimized for cross-browser compatibility and mobile responsiveness. This site was the precursor to the current portfolio.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    features: ['Fully responsive layout', 'Modern, clean UI', 'Cross-browser compatibility', 'Mobile-optimized'],
    github: '',
    demo: ''
  }
];

document.addEventListener('DOMContentLoaded', () => {
  const grid = document.getElementById('projects-grid');
  const noResults = document.getElementById('no-results');
  const searchInput = document.getElementById('project-search');
  const filterTabs = document.querySelectorAll('.filter-tab');
  const modal = document.getElementById('project-modal');
  const modalBody = document.getElementById('modal-body');

  if (!grid) return;

  let activeCategory = 'all';
  let activeSearch = '';

  const cardHTML = (p) => `
    <div class="glass-card project-card" data-id="${p.id}" data-reveal>
      <div class="project-thumb ${p.image ? '' : 'placeholder'}">
        ${p.image ? `<img src="${p.image}" alt="${p.title}">` : `<i class="bi bi-window"></i><span>Preview coming soon</span>`}
      </div>
      <div class="project-body">
        <span class="project-cat">${p.categoryLabel}</span>
        <h3>${p.title}</h3>
        <p class="desc">${p.desc}</p>
        <div class="tech-tags">${p.tech.slice(0, 4).map(t => `<span class="tech-tag">${t}</span>`).join('')}</div>
        <div class="project-actions">
          <a href="${p.demo || '#'}" target="_blank" rel="noopener" class="btn btn-primary ${p.demo ? '' : 'btn-disabled'}" onclick="event.stopPropagation()"><i class="bi bi-box-arrow-up-right"></i> Live Demo</a>
          <a href="${p.github || '#'}" target="_blank" rel="noopener" class="btn btn-ghost ${p.github ? '' : 'btn-disabled'}" onclick="event.stopPropagation()"><i class="bi bi-github"></i> Code</a>
        </div>
      </div>
    </div>
  `;

  const render = () => {
    const filtered = PROJECTS.filter(p => {
      const matchesCat = activeCategory === 'all' || p.category === activeCategory;
      const matchesSearch = p.title.toLowerCase().includes(activeSearch) || p.desc.toLowerCase().includes(activeSearch);
      return matchesCat && matchesSearch;
    });
    grid.innerHTML = filtered.map(cardHTML).join('');
    noResults.style.display = filtered.length ? 'none' : 'block';

    grid.querySelectorAll('.project-card').forEach(card => {
      card.addEventListener('click', () => openModal(card.dataset.id));
      card.classList.add('in-view'); // already-filtered cards should just be visible
    });
  };

  filterTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      filterTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      activeCategory = tab.dataset.filter;
      render();
    });
  });

  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      activeSearch = e.target.value.toLowerCase().trim();
      render();
    });
  }

  const openModal = (id) => {
    const p = PROJECTS.find(x => x.id === id);
    if (!p) return;
    modalBody.innerHTML = `
      ${p.image ? `<div class="modal-thumb"><img src="${p.image}" alt="${p.title}"></div>` : ''}
      <div class="modal-content">
        <span class="project-cat">${p.categoryLabel}</span>
        <h3>${p.title}</h3>
        <p class="desc">${p.longDesc}</p>
        <p class="modal-section-title">Technology Stack</p>
        <div class="tech-tags">${p.tech.map(t => `<span class="tech-tag">${t}</span>`).join('')}</div>
        <p class="modal-section-title">Features</p>
        <ul class="feature-list">${p.features.map(f => `<li><i class="bi bi-check2"></i>${f}</li>`).join('')}</ul>
        <div class="project-actions" style="margin-top:1.5rem;">
          <a href="${p.demo || '#'}" target="_blank" rel="noopener" class="btn btn-primary ${p.demo ? '' : 'btn-disabled'}"><i class="bi bi-box-arrow-up-right"></i> Live Demo</a>
          <a href="${p.github || '#'}" target="_blank" rel="noopener" class="btn btn-ghost ${p.github ? '' : 'btn-disabled'}"><i class="bi bi-github"></i> Code</a>
        </div>
      </div>
    `;
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    modal.classList.remove('open');
    document.body.style.overflow = '';
  };

  modal.addEventListener('click', (e) => {
    if (e.target === modal || e.target.closest('.modal-close')) closeModal();
  });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeModal(); });

  render();
});
