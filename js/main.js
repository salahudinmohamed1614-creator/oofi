/* =========================================================
   Oofi Legal Firm — Site script
   - Header / footer (shared across pages)
   - Somali / English language switch
   - Icons, scroll reveal, mobile menu
   - Contact form → WhatsApp message
   ========================================================= */

/* ---- SITE CONFIG: beddel xogtan marka xogta dhabta ah la helo ---- */
const OOFI = {
  whatsapp: "252000000000",          // TODO: lambarka WhatsApp (format: 2526XXXXXXXX, aan lahayn + ama meelo bannaan)
  phone: "+252 6X XXX XXXX",          // TODO
  email: "info@oofi-legal.so",        // TODO: email-ka rasmiga ah
  address: { so: "Muqdisho, Soomaaliya", en: "Mogadishu, Somalia" }, // TODO: cinwaanka saxda ah
  hours: { so: "Sabti – Khamiis, 8:00 – 17:00", en: "Sat – Thu, 8:00 AM – 5:00 PM" },
  social: {},   // { facebook, linkedin, x, youtube } — waxaa laga beddelaa Admin → Settings
  logo: ""      // sawirka logo-ga — waxaa laga beddelaa Admin → Settings
};
// Xogta laga beddelay Admin Panel-ka (render.php ayaa soo gelisa) ayaa ka horreysa default-yada kor ku qoran
if (window.OOFI_SETTINGS && typeof window.OOFI_SETTINGS === "object") Object.assign(OOFI, window.OOFI_SETTINGS);
const escAttr = (v) => String(v).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const escHtml = escAttr;

/* ---- Icons (inline SVG, stroke-based) ---- */
const ICONS = {
  scale: '<path d="M12 3v18M5 21h14M7 7h10M7 7l-3 7a3 3 0 0 0 6 0L7 7zm10 0l-3 7a3 3 0 0 0 6 0l-3-7z"/>',
  doc: '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h6"/>',
  stamp: '<path d="M9 3h6l-1 7h-4z"/><path d="M5 14h14v3H5zM4 21h16"/>',
  users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><circle cx="17" cy="9" r="2.5"/><path d="M16 14.2A5 5 0 0 1 21.5 19"/>',
  family: '<circle cx="7" cy="6" r="2.5"/><circle cx="17" cy="6" r="2.5"/><circle cx="12" cy="12" r="2"/><path d="M3 20v-4a4 4 0 0 1 8 0M13 20v-4a4 4 0 0 1 8 0M10 20v-2a2 2 0 0 1 4 0v2"/>',
  woman: '<circle cx="12" cy="7" r="4"/><path d="M8 7c0-3 1.5-5 4-5s4 2 4 5M5 21c0-4 3-7 7-7s7 3 7 7"/>',
  store: '<path d="M3 9l1.5-5h15L21 9M3 9h18v2a3 3 0 0 1-6 0 3 3 0 0 1-6 0 3 3 0 0 1-6 0zM5 13v8h14v-8M10 21v-5h4v5"/>',
  building: '<path d="M4 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16M16 9h2a2 2 0 0 1 2 2v10M2 21h20M8 7h4M8 11h4M8 15h4"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
  phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
  pin: '<path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  shield: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/>',
  bolt: '<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',
  chat: '<path d="M21 12a8 8 0 0 1-11.8 7L4 20l1.1-4.6A8 8 0 1 1 21 12z"/><path d="M8 11h.01M12 11h.01M16 11h.01"/>',
  cap: '<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11v5c3 2.5 9 2.5 12 0v-5M22 9v6"/>',
  chart: '<path d="M3 21h18M6 17V10M11 17V6M16 17v-4M21 17V8"/>',
  handshake: '<path d="M2 12l4-4 4 2 4-3 4 3 4-2v6l-4 4-3-2-2 2-3-2-2 1-6-5z"/><path d="M9 14l2 2M12 13l2 2"/>',
  bulb: '<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z"/>',
  map: '<path d="M9 4L3 6v14l6-2 6 2 6-2V4l-6 2z"/><path d="M9 4v14M15 6v14"/>',
  van: '<path d="M2 7h11v9H2zM13 10h4l4 3v3h-8"/><circle cx="6" cy="17.5" r="2"/><circle cx="17" cy="17.5" r="2"/>',
  card: '<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20M6 15h4"/>',
  lock: '<rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',
  check: '<path d="M5 12l5 5L20 7"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 8h.01M11 12h1v5h1"/>',
  policy: '<path d="M4 4h12l4 4v12H4z"/><path d="M8 12h8M8 16h5M8 8h4"/>',
  layers: '<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  facebook: '<path d="M14 8h3V4h-3a4 4 0 0 0-4 4v2H8v4h2v8h4v-8h3l1-4h-4V8a0 0 0 0 1 0 0z"/>',
  linkedin: '<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4M12 10v7"/>',
  x: '<path d="M4 4l16 16M20 4L4 20"/>',
  youtube: '<rect x="2" y="5" width="20" height="14" rx="4"/><path d="M10 9l5 3-5 3z"/>'
};
const WA_SVG = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M17.5 14.4c-.3-.1-1.7-.8-2-.9-.3-.1-.5-.1-.7.1-.2.3-.8.9-.9 1.1-.2.2-.3.2-.6.1-.3-.1-1.2-.5-2.3-1.4-.9-.8-1.4-1.7-1.6-2-.2-.3 0-.5.1-.6l.4-.5c.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.9-2.2c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5.1 4.5.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.7-.7 2-1.4.2-.7.2-1.2.2-1.4-.1-.1-.3-.2-.6-.3zM12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.3-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2z"/></svg>';

function icon(name) {
  const p = ICONS[name] || ICONS.info;
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
}
const t = (so, en) => `<span class="so">${so}</span><span class="en">${en}</span>`;
const waLink = (msg) => `https://wa.me/${OOFI.whatsapp}${msg ? "?text=" + encodeURIComponent(msg) : ""}`;

/* ---- Logo ---- */
const LOGO_MARK = OOFI.logo
  ? `<span class="logo-mark logo-img"><img src="${escAttr(OOFI.logo)}" alt=""></span>`
  : `<span class="logo-mark"><svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="16" cy="16" r="11"/><path d="M16 9v14M10 13h12M10 13l-2.5 5a2.5 2.5 0 0 0 5 0zM22 13l-2.5 5a2.5 2.5 0 0 0 5 0z"/></svg></span>`;
const LOGO = `
<a href="index.html" class="logo" aria-label="Oofi Legal Firm">
  ${LOGO_MARK}
  <span class="logo-text"><strong>Oofi</strong><small>Legal Firm</small></span>
</a>`;

/* ---- Navigation ---- */
const NAV = [
  { href: "index.html", key: "home", so: "Hoyga", en: "Home" },
  { href: "about.html", key: "about", so: "Nagu Saabsan", en: "About" },
  { href: "services.html", key: "services", so: "Adeegyada", en: "Services" },
  { href: "adr.html", key: "adr", so: "ADR", en: "ADR" },
  { href: "pricing.html", key: "pricing", so: "Qiimaha", en: "Pricing" },
  { href: "resources.html", key: "resources", so: "Aqoonta", en: "Resources" },
  { href: "contact.html", key: "contact", so: "Nala Soo Xiriir", en: "Contact" }
];

function renderHeader() {
  const el = document.getElementById("site-header");
  if (!el) return;
  const page = document.body.dataset.page;
  el.innerHTML = `
  <div class="topbar">
    <div class="container">
      <div class="topbar-items">
        <span>${icon("pin")} ${t(escHtml(OOFI.address.so), escHtml(OOFI.address.en))}</span>
        <span>${icon("clock")} ${t(escHtml(OOFI.hours.so), escHtml(OOFI.hours.en))}</span>
      </div>
      <div class="topbar-items">
        <a href="tel:${escAttr(OOFI.phone.replace(/\s/g, ""))}"><span>${icon("phone")} ${escHtml(OOFI.phone)}</span></a>
        <a href="mailto:${escHtml(OOFI.email)}"><span>${icon("mail")} ${escHtml(OOFI.email)}</span></a>
      </div>
    </div>
  </div>
  <header class="header" id="header">
    <div class="container">
      ${LOGO}
      <nav class="nav" id="nav" aria-label="Main">
        ${NAV.map(n => `<a href="${n.href}" class="${n.key === page ? "active" : ""}">${t(n.so, n.en)}</a>`).join("")}
      </nav>
      <div class="header-actions">
        <div class="lang-switch" role="group" aria-label="Language">
          <button type="button" data-set-lang="so">SO</button>
          <button type="button" data-set-lang="en">EN</button>
        </div>
        <a href="contact.html" class="btn btn-gold">${t("Ballan Qabso", "Book Now")}</a>
        <button class="menu-toggle" id="menuToggle" aria-label="Menu" aria-expanded="false"><span></span></button>
      </div>
    </div>
  </header>`;
}

function socialLinks() {
  const names = { facebook: "Facebook", linkedin: "LinkedIn", x: "X", youtube: "YouTube" };
  const links = Object.keys(names)
    .filter(k => OOFI.social && /^https?:\/\//.test(OOFI.social[k] || ""))
    .map(k => `<a href="${escAttr(OOFI.social[k])}" target="_blank" rel="noopener" aria-label="${names[k]}">${icon(k)}</a>`);
  return links.length ? `<div class="socials">${links.join("")}</div>` : "";
}

function renderFooter() {
  const el = document.getElementById("site-footer");
  if (!el) return;
  const year = new Date().getFullYear();
  el.innerHTML = `
  <footer class="footer">
    <div class="container">
      <div class="footer-grid">
        <div class="footer-about">
          ${LOGO}
          <p>${t(
            "Shirkad sharci oo casri ah, tiknoolajiyad ku dhisan, dhammaan dadkana u furan. Waxaan isku xirnaa dhaqanka iyo nidaamka sharciga casriga ah.",
            "A structured, tech-enabled and inclusive law firm, bridging trusted community justice with modern, enforceable legal systems."
          )}</p>
          ${socialLinks()}
        </div>
        <div>
          <h4>${t("Adeegyada", "Services")}</h4>
          <ul>
            <li><a href="adr.html">${t("ADR & Xaqiijinta Maxkamadda", "ADR & Court Certification")}</a></li>
            <li><a href="services.html#digital">${t("Notarization Dijitaal ah", "Digital Notarization")}</a></li>
            <li><a href="services.html#sme">${t("Xirmooyinka SME", "SME Subscriptions")}</a></li>
            <li><a href="services.html#corporate">${t("Shirkadaha & Deeq-bixiyeyaasha", "Corporate & Donor Advisory")}</a></li>
            <li><a href="services.html#women">${t("Rugaha Sharciga Haweenka", "Women's Legal Clinics")}</a></li>
            <li><a href="services.html#diaspora">${t("Adeegga Qurbajoogta", "Diaspora Services")}</a></li>
          </ul>
        </div>
        <div>
          <h4>${t("Shirkadda", "Company")}</h4>
          <ul>
            <li><a href="about.html">${t("Nagu Saabsan", "About Us")}</a></li>
            <li><a href="pricing.html">${t("Qiimaha", "Pricing")}</a></li>
            <li><a href="services.html#training">${t("Tababarka", "Training")}</a></li>
            <li><a href="services.html#policy">${t("La-talinta Siyaasadda", "Policy Consulting")}</a></li>
            <li><a href="resources.html">${t("Aqoonta & FAQ", "Resources & FAQ")}</a></li>
          </ul>
        </div>
        <div>
          <h4>${t("Nala Soo Xiriir", "Get in Touch")}</h4>
          <ul>
            <li>${escHtml(OOFI.phone)}</li>
            <li><a href="mailto:${escHtml(OOFI.email)}">${escHtml(OOFI.email)}</a></li>
            <li>${t(escHtml(OOFI.address.so), escHtml(OOFI.address.en))}</li>
            <li>${t(escHtml(OOFI.hours.so), escHtml(OOFI.hours.en))}</li>
          </ul>
          <p style="margin-top:22px"><a class="btn btn-wa" href="${waLink()}" target="_blank" rel="noopener">${WA_SVG} WhatsApp</a></p>
        </div>
      </div>
      <div class="footer-bottom">
        <span>© ${year} Oofi Legal Firm. ${t("Xuquuqda oo dhan way xifdisan tahay.", "All rights reserved.")}</span>
        <span>${t("Macluumaadka boggan waa guud, ma aha talo sharci oo gaar ah.", "Information on this site is general and not legal advice.")} · <a href="admin/" rel="nofollow">Admin</a></span>
      </div>
    </div>
  </footer>
  <a class="wa-float" href="${waLink("Asc, waxaan u baahanahay caawimaad sharci.")}" target="_blank" rel="noopener" aria-label="WhatsApp">${WA_SVG}</a>`;
}

/* ---- Language ---- */
function setLang(lang) {
  document.documentElement.dataset.lang = lang;
  document.documentElement.lang = lang;
  try { localStorage.setItem("oofi-lang", lang); } catch (e) {}
  document.querySelectorAll("[data-set-lang]").forEach(b => b.classList.toggle("on", b.dataset.setLang === lang));
  document.querySelectorAll("[data-ph-so]").forEach(i => { i.placeholder = i.dataset["ph" + (lang === "so" ? "So" : "En")]; });
  document.querySelectorAll("option[data-so]").forEach(o => { o.textContent = o.dataset[lang]; });
}

/* ---- Init ---- */
document.addEventListener("DOMContentLoaded", () => {
  renderHeader();
  renderFooter();

  // icons: <i data-icon="name"></i>
  document.querySelectorAll("[data-icon]").forEach(el => { el.outerHTML = icon(el.dataset.icon); });
  document.querySelectorAll("[data-wa-icon]").forEach(el => { el.outerHTML = WA_SVG; });
  document.querySelectorAll("[data-wa]").forEach(a => {
    a.href = waLink(a.dataset.wa); a.target = "_blank"; a.rel = "noopener";
  });

  let lang = "so";
  try { lang = localStorage.getItem("oofi-lang") || "so"; } catch (e) {}
  setLang(lang);
  document.addEventListener("click", e => {
    const b = e.target.closest("[data-set-lang]");
    if (b) setLang(b.dataset.setLang);
  });

  // mobile menu
  const toggle = document.getElementById("menuToggle");
  if (toggle) {
    toggle.addEventListener("click", () => {
      const open = document.body.classList.toggle("nav-open");
      toggle.setAttribute("aria-expanded", open);
    });
    document.querySelectorAll("#nav a").forEach(a => a.addEventListener("click", () => document.body.classList.remove("nav-open")));
  }

  // sticky header shadow
  const header = document.getElementById("header");
  const onScroll = () => header && header.classList.toggle("scrolled", window.scrollY > 10);
  onScroll(); window.addEventListener("scroll", onScroll, { passive: true });

  // reveal on scroll
  const io = "IntersectionObserver" in window ? new IntersectionObserver(entries => {
    entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
  }, { threshold: .12 }) : null;
  document.querySelectorAll(".reveal").forEach(el => io ? io.observe(el) : el.classList.add("in"));

  // contact form → database (api/booking.php), with WhatsApp as an alternative
  const form = document.getElementById("intakeForm");
  if (form) {
    const statusEl = document.getElementById("formStatus");
    const submitBtn = document.getElementById("submitBtn");
    const curLang = () => document.documentElement.dataset.lang || "so";
    const showStatus = (type, so, en) => {
      statusEl.hidden = false;
      statusEl.className = "form-status " + type;
      statusEl.innerHTML = t(so, en);
    };
    const buildWaMessage = () => {
      const d = new FormData(form);
      const sel = form.querySelector("#service");
      const modeEl = form.querySelector('input[name="mode"]:checked');
      return `Asc Oofi Legal Firm,\n\n` +
        `Magac / Name: ${d.get("name")}\n` +
        `Taleefan / Phone: ${d.get("phone")}\n` +
        `Magaalo / City: ${d.get("city") || "-"}\n` +
        `Adeeg / Service: ${sel.options[sel.selectedIndex].textContent}\n` +
        `Luqad / Language: ${d.get("language")}\n` +
        `Habka / Mode: ${modeEl ? modeEl.parentElement.textContent.trim() : "-"}\n\n` +
        `Faahfaahin / Details:\n${d.get("message") || "-"}`;
    };

    document.getElementById("waBtn").addEventListener("click", () => {
      if (!form.reportValidity()) return;
      window.open(waLink(buildWaMessage()), "_blank", "noopener");
    });

    form.addEventListener("submit", async e => {
      e.preventDefault();
      if (!form.reportValidity()) return;
      // Static demo (GitHub Pages) or opened as a file: no PHP backend → send via WhatsApp instead
      if (window.OOFI_DEMO || location.protocol === "file:") {
        showStatus("ok",
          "Nuqulkan demo-ga ah database ma laha. Codsigaaga WhatsApp ayaa loo furayaa.",
          "This demo version has no database. Opening WhatsApp with your request.");
        window.open(waLink(buildWaMessage()), "_blank", "noopener");
        return;
      }
      const data = new FormData(form);
      data.append("ui_lang", curLang());
      submitBtn.disabled = true;
      showStatus("busy", "Waa la dirayaa…", "Sending…");
      try {
        const res = await fetch("api/booking.php", { method: "POST", body: data, headers: { Accept: "application/json" } });
        const json = await res.json().catch(() => ({}));
        if (res.ok && json.ok) {
          form.reset();
          showStatus("ok",
            `Mahadsanid! Codsigaaga waa la helay. Lambarka tixraaca: <strong>${json.reference}</strong>. Kooxdeenna ayaa dhawaan kula soo xiriiri doonta.`,
            `Thank you! We received your request. Reference: <strong>${json.reference}</strong>. Our team will contact you shortly.`);
        } else if (json.error === "rate_limited") {
          showStatus("err", "Codsiyo badan ayaa la diray. Fadlan isku day hadhow ama WhatsApp isticmaal.", "Too many requests. Please try later or use WhatsApp.");
        } else if (json.error === "validation") {
          showStatus("err", "Fadlan hubi magaca iyo lambarka taleefanka.", "Please check your name and phone number.");
        } else {
          throw new Error(json.error || res.status);
        }
      } catch (err) {
        showStatus("err", "Waan ka xumahay, cillad ayaa dhacday. Fadlan WhatsApp nagu soo qor.", "Sorry, something went wrong. Please message us on WhatsApp.");
      } finally {
        submitBtn.disabled = false;
      }
    });
  }
});
