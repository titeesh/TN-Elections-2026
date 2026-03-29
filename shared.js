// ============================================================
// TN ELECTIONS 2026 — SHARED LAYOUT HELPERS
// ============================================================

function getNavHTML(activePage) {
  const pages = [
    { href: "index.html",        label: "Home" },
    { href: "alliances.html",    label: "Alliances" },
    { href: "manifesto.html",    label: "Manifesto" },
    { href: "candidates.html",   label: "Candidates" },
    { href: "constituencies.html", label: "Constituencies" },
    { href: "elector-stats.html",  label: "Elector Statistics" },
    { href: "results.html",        label: "Results & Analysis" }
  ];

  const links = pages.map(p => {
    const cls = p.href === activePage ? ' class="active"' : '';
    return `<a href="${p.href}"${cls}>${p.label}</a>`;
  }).join('');

  return `<nav class="navbar">${links}</nav>`;
}

function getTopbarHTML() {
  return `
  <div class="topbar">
    <a class="topbar-brand" href="index.html">
      <div class="brand-logo">TN</div>
      <span class="brand-name">TNLA Elections 2026</span>
    </a>
    <div class="topbar-links">
      <a href="results.html">Results</a>
      <a href="compare.html">Compare</a>
      <a href="about.html">About</a>
    </div>
    <span class="topbar-phase">Notification Phase · Apr 23, 2026</span>
  </div>`;
}

function getFooterHTML() {
  return `
  <footer class="footer">
    Data sourced from Election Commission of India · Tamil Nadu CEO · For informational purposes only · 2026
  </footer>`;
}

// Party color helper
function partyColor(party) {
  const map = {
    DMK:"#e63946", ADMK:"#457b9d", BJP:"#f77f00", INC:"#0096c7",
    TVK:"#2d6a4f", NTK:"#9333ea", PMK:"#f4a261", "VCK":"#e9c46a",
    "CPI(M)":"#d62828", Others:"#6b7280"
  };
  return map[party] || "#6b7280";
}

// Alliance color helper
function allianceColor(alliance) {
  const map = {
    "SPA / DMK+":"#e63946",
    "NDA / ADMK+":"#457b9d",
    "TVK Alliance":"#2d6a4f",
    "NTK":"#9333ea",
    "PMK(R) Alliance":"#f4a261",
    "Others/Ind":"#6b7280"
  };
  return map[alliance] || "#6b7280";
}

// Format number to lakh/crore
function fmt(n) {
  if (n >= 10000000) return (n/10000000).toFixed(2) + " Cr";
  if (n >= 100000)   return (n/100000).toFixed(2) + " L";
  return n.toLocaleString();
}
