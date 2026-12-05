const myProjects = [
  { title: "Project One", category: "sim", description: "Description", link: "#" },
  { title: "Project Two", category: "sim", description: "Description", link: "#" },
  { title: "Project Three", category: "web", description: "Description", link: "#" },
  { title: "Project Four", category: "tool", description: "Description", link: "#" },
  { title: "Project Five", category: "tool", description: "Description", link: "#" },
  { title: "Project Six", category: "game", description: "Description", link: "#" },
  { title: "Project Seven", category: "game", description: "Description", link: "#" },
];

const grid = document.querySelector('.projects-grid');

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('active');
    } else {
      entry.target.classList.remove('active');
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

function renderProjects(filter = 'all') {
  if (!grid) return;
  grid.innerHTML = '';

  const filtered = filter === 'all' 
    ? myProjects 
    : myProjects.filter(p => p.category === filter);

  filtered.forEach((project, index) => {
    const card = document.createElement('div');
    card.className = 'project-card reveal';
    
    card.style.transitionDelay = `${index * 80}ms`;
    
    card.innerHTML = `
      <span class="tag">${project.category}</span>
      <h3>${project.title}</h3>
      <p>${project.description}</p>
      <a href="${project.link}" class="btn">View Project</a>
    `;
    grid.appendChild(card);

    observer.observe(card);
  });
}

document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelector('.filter-btn.active')?.classList.remove('active');
    btn.classList.add('active');
    renderProjects(btn.dataset.filter);
  });
});

renderProjects();