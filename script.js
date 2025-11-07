
const header = document.getElementById('site-header');
if (header) {
  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 50);
  });
}

const projectContainer = document.getElementById('projects-list');
const filterButtons = document.querySelectorAll('.filter-btn');
let allProjects = [];

async function loadProjects() {
  try {
    const response = await fetch('data/projects.json');
    allProjects = await response.json();
    displayProjects(allProjects);
  } catch (error) {
    console.error("Erreur de chargement :", error);
  }
}


function displayProjects(projects) {
  if (!projectContainer) return;
  projectContainer.innerHTML = '';

  projects.forEach(p => {
    const card = document.createElement('div');
    card.classList.add('project-card', 'fade-in');
    card.setAttribute('data-category', p.category);

    card.innerHTML = `
      <h3>${p.title}</h3>
      <p>${p.description}</p>
      <small>${p.tech.join(' · ')}</small>
    `;

    projectContainer.appendChild(card);
  });
}


filterButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    filterButtons.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const category = btn.dataset.filter;
    if (category === 'all') {
      displayProjects(allProjects);
    } else {
      const filtered = allProjects.filter(p => p.category === category);
      displayProjects(filtered);
    }
  });
});


const toggleDark = document.createElement('button');
toggleDark.textContent = '🌙';
toggleDark.classList.add('dark-toggle');
document.body.appendChild(toggleDark);

toggleDark.addEventListener('click', () => {
  document.body.classList.toggle('dark-mode');
  toggleDark.textContent = document.body.classList.contains('dark-mode') ? '☀️' : '🌙';
});


document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    const target = document.querySelector(link.getAttribute('href'));
    if (target) window.scrollTo({ top: target.offsetTop - 60, behavior: 'smooth' });
  });
});


const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) entry.target.classList.add('fade-in');
  });
});


function observeProjects() {
  document.querySelectorAll('.project-card').forEach(card => observer.observe(card));
}


loadProjects().then(observeProjects);
