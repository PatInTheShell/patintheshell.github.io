// ================================
// ZENOFLUX.DEV — Shared Components
// ================================
// Edit these once, and every page that includes this file updates.

function renderHeader() {
  return `
    <h1>zenoflux.dev</h1>
    <img src="/construction.gif">
    <p></p>
    <marquee scrollamount="5" class="banner">Privacy is a Fundamental Human Right. Learn more at <a href="https://deflock.org">deflock.org</a></marquee>
  `;
}

function renderNav() {
  return `
    <a href="/index.html">Home</a>
    <a href="/about.html">About</a>
    <a href="/projects.html">Projects</a>
    <a href="/blog.html">Blog</a>
  `;
}

function renderSidebar() {
  return `
    <img src="/me.jpg" class="profile">
    <img src="/zenoflux.gif" class="profile">

    <div class="box">
      <h3>About Me</h3>
      <p>
        • Tinkerer<br>
        • Breaker of Homelabs <br>
        • Animal enjoyer<br>
        •I like making computers do stuff sometimes.
      </p>
    </div>

    <div class="box">
      <h3>Certs (more to come)</h3>
      <p>
        • CompTIA Network+<br>
      </p>
    </div>
  `;
}

function renderFooter() {
  return `<p>made with love by zenoflux</p>`;
}

// Auto-injects each component into its placeholder on page load.
document.addEventListener('DOMContentLoaded', () => {
  const header = document.getElementById('header-placeholder');
  if (header) header.innerHTML = renderHeader();

  const nav = document.getElementById('nav-placeholder');
  if (nav) nav.innerHTML = renderNav();

  const sidebar = document.getElementById('sidebar-placeholder');
  if (sidebar) sidebar.innerHTML = renderSidebar();

  const footer = document.getElementById('footer-placeholder');
  if (footer) footer.innerHTML = renderFooter();
});
