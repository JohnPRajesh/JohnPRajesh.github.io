const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');

if (menuButton && nav) {
  menuButton.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(isOpen));
  });

  nav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      nav.classList.remove('open');
      menuButton.setAttribute('aria-expanded', 'false');
    });
  });
}

const yearEl = document.getElementById('year');
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

// ============================================================
//  Projects Page Renderer (runs only on projects.html)
// ============================================================
const projectsGrid = document.getElementById('all-projects-grid');

if (projectsGrid && typeof PROJECTS !== 'undefined') {
  const searchInput = document.getElementById('project-search');
  const filtersContainer = document.getElementById('category-filters');
  const countEl = document.getElementById('projects-count');

  let activeCategory = 'All';

  const categories = ['All', ...new Set(PROJECTS.map((p) => p.category))];

  function renderFilters() {
    if (!filtersContainer) return;
    filtersContainer.innerHTML = categories
      .map(
        (cat) => `
        <button class="filter-pill ${cat === activeCategory ? 'active' : ''}" data-category="${cat}">
          ${cat}
        </button>`
      )
      .join('');

    filtersContainer.querySelectorAll('.filter-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeCategory = btn.dataset.category;
        renderFilters();
        renderProjects();
      });
    });
  }

  function renderProjects() {
    const query = (searchInput ? searchInput.value : '').trim().toLowerCase();

    const filtered = PROJECTS.filter((project) => {
      const matchesCategory = activeCategory === 'All' || project.category === activeCategory;
      const matchesSearch =
        !query ||
        project.title.toLowerCase().includes(query) ||
        project.description.toLowerCase().includes(query) ||
        project.category.toLowerCase().includes(query) ||
        (project.tags || []).some((tag) => tag.toLowerCase().includes(query));

      return matchesCategory && matchesSearch;
    });

    if (countEl) {
      countEl.textContent = `SHOWING ${filtered.length} OF ${PROJECTS.length} PROJECTS`;
    }

    if (filtered.length === 0) {
      projectsGrid.innerHTML = `<div class="empty-state">No projects matched your search.</div>`;
      return;
    }

    projectsGrid.innerHTML = filtered
      .map((project, index) => {
        const number = String(index + 1).padStart(2, '0');
        const tagsHtml = (project.tags || []).map((tag) => `<span>${tag}</span>`).join('');
        const liveBtn = project.liveUrl
          ? `<a class="project-link-live" href="${project.liveUrl}" target="_blank" rel="noopener noreferrer">Live Demo ↗</a>`
          : '';
        const repoBtn = project.repoUrl
          ? `<a class="project-link-repo" href="${project.repoUrl}" target="_blank" rel="noopener noreferrer">GitHub ↗</a>`
          : '';

        return `
        <article class="project-card project-list-card">
          <div class="project-info">
            <div class="project-card-top">
              <div class="project-type">${project.category.toUpperCase()}</div>
              <span class="project-date">${project.date || number}</span>
            </div>
            <h3>${project.title}</h3>
            <p>${project.description}</p>
            <div class="project-footer">
              <div class="tags">${tagsHtml}</div>
              <div class="project-links">
                ${liveBtn}
                ${repoBtn}
              </div>
            </div>
          </div>
        </article>`;
      })
      .join('');
  }

  if (searchInput) {
    searchInput.addEventListener('input', renderProjects);
  }

  renderFilters();
  renderProjects();
}
