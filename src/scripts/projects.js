const myProjects = [
  { title: "Zeta Avionics", category: "sim", description: "Spacecraft interface for Z-01, with a voice-controlled, hard-coded assistant named Zeta. Contains 5 main subsystems: Propulsion, Navigation, Communications, Life Support, and Power, alongside 4 more for the spacecraft view, missions, diagnostics, and the Zeta assistant.", link: "#" },
  { title: "Electric Vehicle Simulator", category: "sim", description: "A Qt Quick dashboard prototype for an electric vehicle. It combines a live vehicle-state simulation with navigation, a 3D car view, and a music player. There is an old version, 1.0, and an upcoming 2.0 version, with updates to the dashboard and physics.", link: "#" },
  { title: "M2 Architecture", category: "web", description: "A website for a modern architecture firm, containing a calculator for checking an estimated price of the home you want to build, and a working portal with RBAS for an admin, site engineer, and client. The admin makes the accounts, and after login, you are able to see the real-time development of your home.", link: "#" },
  { title: "YKC Pogramming Club Website", category: "web", description: "A website for the YKC programming club, which was worked on by x members. I wrote the documentation, added the framework code, and the code for the form, alongside helping the members with the technical issues they faced.", link: "#" },
  { title: "Bash Shell", category: "tool", description: "A bash shell coded in C++ for a CodeCrafters project.", link: "#" },
  { title: "Redis", category: "tool", description: "Redis, coded in C++ for a CodeCrafters project.", link: "#" },
  { title: "Kingdom Run", category: "game", description: "A 2D platformer made in Godot.", link: "#" },
  { title: "Pong", category: "game", description: "A remake of the well-known pong game, made in unity.", link: "#" },
  { title: "The Odin Project Solutions", category: "learn", description: "The solutions to The Odin Project's foundationals course.", link: "#" },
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