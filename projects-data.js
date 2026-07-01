// ================================
// ZENOFLUX.DEV — Project Posts
// ================================
// Add a new project by adding an object to this array.
// newest posts should go at the TOP of the array.
//
// fields:
//   title    - post title
//   date     - "YYYY-MM-DD" (used for display + sorting)
//   tags     - array of short tag strings
//   excerpt  - 1-3 sentence preview shown on the projects page
//   link     - path to the full post's HTML file
//   thumb    - (optional) path to a thumbnail image, leave "" to skip

const projects = [
  {
    title: "Building a Homelab From Spare Parts",
    date: "2026-06-15",
    tags: ["homelab", "hardware"],
    excerpt: "How I turned three dead office PCs and a questionable amount of zip ties into a functioning lab.",
    link: "projects/homelab-spare-parts.html",
    thumb: ""
  },
  {
    title: "Self-Hosting My Own DNS Blackhole",
    date: "2026-05-02",
    tags: ["networking", "privacy"],
    excerpt: "Pi-hole, unbound, and a lot of trial and error to stop my smart TV from phoning home.",
    link: "projects/dns-blackhole.html",
    thumb: ""
  }
];
