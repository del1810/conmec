/* ============================================
   ICONMEQ - Reusable Component Renderers
   All repeated UI built dynamically from JSON
   ============================================ */

/* ---- Alert Bar ---- */
function renderAlertBar() {
  return `
    <div class="alert-bar">
      <i class="fa-solid fa-calendar-star" style="margin-right:8px;"></i>
      <strong>ICONMEQ 2027</strong> &nbsp;|&nbsp; 14, 15 & 16, May 2027 &nbsp;|&nbsp;
      Chennai Trade Centre, Tamil Nadu &nbsp;&mdash;&nbsp;
      <a href="exhibitors.html">Book Your Stall</a> &nbsp;|&nbsp;
      <a href="visitors.html">Register as Visitor</a>
    </div>
  `;
}

/* ---- Navbar ---- */
function renderNavbar(activePage = "home") {
  const links = NAV_LINKS.map(link => {
    const page = link.href.replace(".html", "");
    const isActive = activePage === page || (activePage === "home" && link.href === "index.html");
    return `<a href="${link.href}" class="${isActive ? "active" : ""}">${link.label}</a>`;
  }).join("");

  const mobileLinks = NAV_LINKS.map(link =>
    `<a href="${link.href}">${link.label}</a>`
  ).join("");

  return `
    <div class="alert-bar">
      <i class="fa-solid fa-circle-info" style="margin-right:8px;"></i>
      <strong>ICONMEQ 2027</strong> &nbsp;|&nbsp; May 14, 15 & 16, 2027 &nbsp;|&nbsp; Chennai Trade Centre &nbsp;&mdash;&nbsp;
      <a href="exhibitors.html">Book Your Stall</a> &nbsp;|&nbsp; <a href="visitors.html">Register as Visitor</a>
    </div>
    <nav class="navbar" id="mainNav">
      <div class="nav-inner">
        <a href="index.html" class="nav-logo">
          <span class="nav-logo-title"><img src="assets/logo_iconmeq.png" alt="ICONMEQ Logo"/></span>
        </a>
        <div class="nav-right">
          <div class="nav-links">${links}</div>
          <div class="hamburger" id="hamburger" onclick="toggleMenu()">
            <span></span><span></span><span></span>
          </div>
        </div>
      </div>
      <div class="mobile-menu" id="mobileMenu">
        ${mobileLinks}
      </div>
    </nav>
  `;
}

/* ---- Footer ---- */
function renderFooter() {
  const quickLinks = FOOTER_LINKS.quickLinks.map(l =>
    `<a href="${l.href}">${l.label}</a>`
  ).join("");

  const partLinks = FOOTER_LINKS.participate.map(l =>
    `<a href="${l.href}">${l.label}</a>`
  ).join("");

  const socials = SOCIAL_LINKS.map(s =>
    `<a href="${s.href}" class="footer-social" aria-label="${s.label}"><i class="${s.icon}"></i></a>`
  ).join("");

  return `
    <footer class="footer">
      <div class="container">
        <div class="footer-top">
          <div>
            <div class="footer-brand-title" style="width: 175px; border-radius: 6px; background: white;transition: background 0.3s ease; margin-bottom: 30px;"><img src="assets/logo_iconmeq.png" alt="ICONMEQ Logo"/></div>
            <div class="footer-brand-sub">International Construction Machinery &amp; Equipment Expo</div>
            <p class="footer-desc">
              South India's most powerful B2B platform for the construction machinery industry.
              Connecting innovators, buyers, and decision-makers under one roof.
            </p>
            <div class="footer-event-badge">
              <i class="fa-solid fa-calendar-days" style="margin-right:6px;"></i>
              May 14, 15 & 16, 2027 &nbsp;|&nbsp; Chennai Trade Centre
            </div>
            <div class="footer-socials" style="margin-top:20px;">${socials}</div>
          </div>
          <div class="footer-col">
            <h5>Quick Links</h5>
            <div class="footer-links">${quickLinks}</div>
          </div>
          <div class="footer-col">
            <h5>Participate</h5>
            <div class="footer-links">${partLinks}</div>
          </div>
          <div class="footer-col">
            <h5>Contact</h5>
            <div class="footer-contact-item">
              <i class="fa-solid fa-envelope"></i>
              <a href="mailto:info@iconmeq.in">info@iconmeq.in</a>
            </div>
            <div class="footer-contact-item">
              <i class="fa-solid fa-phone"></i>
              <a href="tel:+919500070800">+91 95000 70800</a>
            </div>
            <div class="footer-contact-item">
              <i class="fa-solid fa-location-dot"></i>
              <span>Hall 2 &amp; 3, Chennai Trade Centre, Nandambakkam, Chennai - 600089</span>
            </div>
            <div class="footer-contact-item">
              <i class="fa-solid fa-globe"></i>
              <a href="https://www.iconmeq.in">www.iconmeq.in</a>
            </div>
          </div>
        </div>
      </div>
      <div class="footer-bottom">
        <div style="display:flex; align-items:center; justify-content:center; flex-wrap:wrap; gap:10px; width:100%;padding: 0 2rem">
          <p>&copy; 2027 ICONMEQ. Organised by <a href="https://www.fairconnects.in" target="_blank">Fair Connects India (FCI)</a>. All rights reserved.</p>
        </div>
      </div>
    </footer>
  `;
}

/* ---- Event Highlights Strip ---- */
function renderHighlights() {
  const items = EVENT_HIGHLIGHTS.map((h, i) => `
    <div class="highlight-item highlights-item fade-up delay-${i % 4}">
      <div class="highlight-icon"><i class="${h.icon}"></i></div>
      <h4>${h.title}</h4>
      <p>${h.desc}</p>
    </div>
  `).join("");
  return `<div class="highlights-strip"><div class="container"><div class="highlights-grid">${items}</div></div></div>`;
}

/* ---- Stats Section ---- */
function renderStats() {
  const items = KEY_STATS.map((s, i) => `
    <div class="stat-item fade-up delay-${i}">
      <span class="stat-num">${s.num}</span>
      <div class="stat-label">${s.label}</div>
      <div class="stat-sub">${s.sub}</div>
    </div>
  `).join("");
  return `
    <div class="stats-section">
      <div class="container">
        <div class="stats-grid">${items}</div>
      </div>
    </div>
  `;
}

/* ---- Key Stats Banner (gradient) ---- */
function renderKeyStatsBanner() {
  const items = KEY_STATS.map(s => `
    <div class="key-stat-item">
      <div class="key-stat-num">${s.num}</div>
      <div class="key-stat-label">${s.label}</div>
    </div>
  `).join("");
  return `<div class="key-stats"><div class="container"><div class="key-stats-grid">${items}</div></div></div>`;
}

/* ---- Scrolling Segment Banner ---- */
function renderSegmentBanner() {
  const items = [...SCROLL_SEGMENTS, ...SCROLL_SEGMENTS].map((seg, i) =>
    `<span class="${i % 3 === 1 ? "highlight" : ""}">${seg}</span>`
  ).join("<span style='color:rgba(224,55,14,0.4)'>&#x2022;</span>");
  return `
    <marquee class="segment-banner">
      <div class="segment-text-scroll">${items}</div>
    </marquee>
  `;
}

/* ---- CTA Banner ---- */
function renderCTABanner({ title, desc, bg, btn1, btn2 }) {
  return `
    <div class="cta-banner">
      <div class="cta-banner-bg" style="background-image:url('${bg}');"></div>
      <div class="cta-banner-overlay"></div>
      <div class="container cta-content">
        <h2>${title}</h2>
        <p>${desc}</p>
        <div class="cta-actions">
          ${btn1 ? `<a href="${btn1.href}" class="btn btn-white">${btn1.label}</a>` : ""}
          ${btn2 ? `<a href="${btn2.href}" class="btn btn-outline-white">${btn2.label}</a>` : ""}
        </div>
      </div>
    </div>
  `;
}

/* ---- Exhibitor Profile Grid ---- */
function renderProfileGrid() {
  const cards = EXHIBITOR_PROFILES.map(p => {
    const tags = p.tags.map(t => `<span class="profile-tag">${t}</span>`).join("");
    const img = p.img
      ? `<div class="profile-card-img"><img src="${p.img}" alt="${p.title}" loading="lazy" referrerpolicy="no-referrer" /></div>`
      : "";
    return `
      <div class="profile-card fade-up">
        ${img}
        <div class="profile-card-body">
          <div class="profile-card-num">Category ${p.num}</div>
          <h4>${p.title}</h4>
          <div class="profile-tags">${tags}</div>
        </div>
      </div>
    `;
  }).join("");
  return `<div class="profile-grid">${cards}</div>`;
}

/* ---- Why Exhibit / Attend Cards ---- */
function renderWhyCards(data) {
  const cards = data.map((w, i) => `
    <div class="why-card fade-up delay-${i % 3}">
      <div class="why-card-bg"></div>
      <div class="why-card-num">${String(i + 1).padStart(2, "0")}</div>
      <div class="why-card-content">
        <div class="why-card-icon"><i class="${w.icon}"></i></div>
        <h4>${w.title}</h4>
        <p>${w.desc}</p>
      </div>
    </div>
  `).join("");
  return `<div class="why-grid">${cards}</div>`;
}

/* ---- ROI List ---- */
function renderROIList() {
  const items = ROI_POINTS.map(r => `
    <div class="roi-item fade-up">
      <i class="${r.icon}"></i>
      <span>${r.text}</span>
    </div>
  `).join("");
  return `<div class="roi-list">${items}</div>`;
}

/* ---- Visitor Segments Grid ---- */
function renderVisitorGrid() {
  const cards = VISITOR_SEGMENTS.map(v => {
    const items = v.items.map(item => `<li>${item}</li>`).join("");
    return `
      <div class="visitor-card fade-up">
        <div class="visitor-card-header">
          <div class="visitor-card-icon"><i class="${v.icon}"></i></div>
          <h4>${v.title}</h4>
        </div>
        <ul>${items}</ul>
      </div>
    `;
  }).join("");
  return `<div class="visitor-grid">${cards}</div>`;
}

/* ---- Insight Stats Grid ---- */
function renderInsightStats() {
  const cards = INDUSTRY_STATS.map((s, i) => `
    <div class="insight-card fade-up delay-${i}">
      <div class="insight-num">${s.num}</div>
      <h4>${s.label}</h4>
      <p>${s.desc}</p>
    </div>
  `).join("");
  return `<div class="cards-grid-4">${cards}</div>`;
}

/* ---- Future Trends ---- */
function renderTrends() {
  const cards = FUTURE_TRENDS.map((t, i) => `
    <div class="trend-card fade-up delay-${i % 3}">
      <div class="trend-icon"><i class="${t.icon}"></i></div>
      <h4>${t.title}</h4>
      <p>${t.desc}</p>
    </div>
  `).join("");
  return `<div class="trends-grid">${cards}</div>`;
}

/* ---- Discover Cards ---- */
function renderDiscoverCards() {
  const cards = DISCOVER_ITEMS.map(d => `
    <div class="discover-card fade-up">
      <img src="${d.img}" alt="${d.title}" loading="lazy" referrerpolicy="no-referrer">
      <div class="discover-card-overlay">
        <h4>${d.title}</h4>
        <p>${d.desc}</p>
      </div>
    </div>
  `).join("");
  return `<div class="discover-grid">${cards}</div>`;
}

/* ---- Contact Info ---- */
function renderContactInfo() {
  const items = CONTACT_INFO.map(c => {
    let content;
    if (c.link) {
      content = `<a href="${c.link}">${c.text}</a>`;
    } else {
      // Allow HTML for venue+date
      content = `<span>${c.text}</span>`;
    }
    return `
      <div class="contact-info-item fade-up">
        <div class="contact-info-icon"><i class="${c.icon}"></i></div>
        <div class="contact-info-text">
          <h4>${c.title}</h4>
          ${content}
        </div>
      </div>
    `;
  }).join("");
  return `<div class="contact-info">${items}</div>`;
}

/* ---- Page Header ---- */
function renderPageHeader({ tag, title, desc, bgImage }) {
  return `
    <div class="page-header">
      <div class="page-header-bg" style="background-image:url('${bgImage}');"></div>
      <div class="page-header-overlay"></div>
      <div class="container page-header-content">
        <div class="breadcrumb">
          <a href="index.html">Home</a>
          <i class="fa-solid fa-chevron-right"></i>
          <span>${tag}</span>
        </div>
        <span class="section-tag">${tag}</span>
        <h1>${title}</h1>
        <p>${desc}</p>
      </div>
    </div>
  `;
}
