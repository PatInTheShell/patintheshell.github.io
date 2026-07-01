// ================================
// ZENOFLUX.DEV — Projects List Renderer
// ================================
// Reads the `projects` array from projects-data.js and builds
// the blog-style list on projects.html. Nothing here needs editing
// when you add a new project — just edit projects-data.js.

function formatDate(dateStr) {
  const [year, month, day] = dateStr.split('-');
  const months = ["January","February","March","April","May","June",
                   "July","August","September","October","November","December"];
  return `${months[parseInt(month, 10) - 1]} ${parseInt(day, 10)}, ${year}`;
}

function renderProjectCard(project) {
  const thumbHtml = project.thumb
    ? `<img src="${project.thumb}" class="project-thumb">`
    : '';

  const tagsHtml = project.tags
    .map(tag => `<span class="tag">${tag}</span>`)
    .join(' ');

  return `
    <div class="post project-card">
      ${thumbHtml}
      <h2><a href="${project.link}">${project.title}</a></h2>
      <p class="project-meta">${formatDate(project.date)} — ${tagsHtml}</p>
      <p>${project.excerpt}</p>
      <a href="${project.link}">Read more &rarr;</a>
    </div>
  `;
}

document.addEventListener('DOMContentLoaded', () => {
  const list = document.getElementById('project-list');
  if (!list) return;

  const sorted = [...projects].sort((a, b) => new Date(b.date) - new Date(a.date));
  list.innerHTML = sorted.map(renderProjectCard).join('');
});
