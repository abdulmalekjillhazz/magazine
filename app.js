/* The Marrow: Literary Journal — Application & Editorial Desk CMS (v4) */

const STORAGE_KEYS = {
  articles: "marrow_articles_v4",
  saved: "marrow_saved_v4",
  subscribers: "marrow_subscribers_v4",
  admin: "marrow_admin_v4"
};

function loadJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    if (raw) return JSON.parse(raw);
  } catch (e) {}
  return JSON.parse(JSON.stringify(fallback));
}
function saveJSON(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) {}
}

let articles = loadJSON(STORAGE_KEYS.articles, seedArticles);
let savedIds = loadJSON(STORAGE_KEYS.saved, []);
let subscribers = loadJSON(STORAGE_KEYS.subscribers, []);
let authSession = false;
try { authSession = sessionStorage.getItem(STORAGE_KEYS.admin) === "1"; } catch (e) {}

let activeVolumeId = "vol-4";
let adminTab = "articles";
let adminSearch = "";
let activeScrollCleanup = null;

function escapeHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function catClass(cat) {
  const c = String(cat || "").toLowerCase();
  if (c === "craft") return "cat-craft";
  if (c === "reportage") return "cat-reportage";
  if (c === "letters") return "cat-letters";
  return "cat-essays";
}

function formatDate(d) {
  const dt = new Date(d + "T00:00:00");
  if (isNaN(dt.getTime())) return d;
  return dt.toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });
}

function calcWordCount(a) {
  const parts = [a.title || "", a.excerpt || "", ...(Array.isArray(a.body) ? a.body : [])];
  const text = parts.join(" ").replace(/^##\s+/gm, "").trim();
  if (!text) return 0;
  return text.split(/\s+/).filter(Boolean).length;
}

function calcReadingTime(a) {
  const mins = Math.max(2, Math.round(calcWordCount(a) / 210));
  return `${mins} min read`;
}

function getVolume(volumeId) {
  return volumes.find(v => v.id === volumeId) || volumes[0];
}

function getContributor(name) {
  return contributors.find(c => c.name.toLowerCase() === String(name || "").toLowerCase()) || {
    name: name || "Staff Writer",
    role: "Contributing Writer",
    location: "Dhaka & London",
    bio: "Contributor to The Marrow: Literary Journal."
  };
}

function isSaved(id) {
  return savedIds.includes(Number(id));
}

function toggleSaved(id) {
  const numId = Number(id);
  if (savedIds.includes(numId)) {
    savedIds = savedIds.filter(x => x !== numId);
    showToast("Removed from Reading List");
  } else {
    savedIds = [...savedIds, numId];
    showToast("Saved to Reading List");
  }
  saveJSON(STORAGE_KEYS.saved, savedIds);
  return savedIds.includes(numId);
}

function copyText(text, successMsg) {
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(() => showToast(successMsg)).catch(() => fallbackCopy(text, successMsg));
  } else {
    fallbackCopy(text, successMsg);
  }
}

function fallbackCopy(text, successMsg) {
  const ta = document.createElement("textarea");
  ta.value = text;
  ta.setAttribute("readonly", "");
  ta.style.position = "fixed";
  ta.style.opacity = "0";
  document.body.appendChild(ta);
  ta.select();
  try {
    document.execCommand("copy");
    showToast(successMsg);
  } catch (e) {
    showToast("Unable to copy automatically");
  }
  document.body.removeChild(ta);
}

function showToast(message) {
  const root = document.getElementById("toastRoot");
  root.innerHTML = `<div class="toast" role="status">${escapeHtml(message)}</div>`;
  clearTimeout(window._toastTimer);
  window._toastTimer = setTimeout(() => { root.innerHTML = ""; }, 2900);
}

function setPageTitle(prefix) {
  document.title = prefix ? `${prefix} — The Marrow` : "The Marrow: Literary Journal — Vol. IV, Autumn 2026";
}

function parseHash() {
  const h = location.hash.replace("#", "");
  const [path, query] = h.split("?");
  const params = {};
  if (query) {
    query.split("&").forEach(part => {
      const [k, v] = part.split("=");
      if (k) params[k] = decodeURIComponent(v || "");
    });
  }
  return { path: path || "home", params };
}

function syncNav(path, cat) {
  document.querySelectorAll("#mainNav a").forEach(a => {
    const target = a.getAttribute("data-nav");
    const isActive =
      (path === "admin" && target === "admin") ||
      (path === "about" && target === "about") ||
      (path === "contributors" && target === "contributors") ||
      (path === "home" && !cat && target === "home") ||
      (path === "home" && cat && target === cat);
    a.classList.toggle("active", Boolean(isActive));
  });
  document.querySelectorAll("#thumbBar .thumbItem").forEach(btn => {
    const t = btn.getAttribute("data-thumb");
    const isAct =
      (path === "admin" && t === "admin") ||
      (path === "about" && t === "about") ||
      (path === "home" && !cat && t === "home") ||
      (path === "home" && cat && t === "dispatches");
    btn.classList.toggle("active", Boolean(isAct));
  });
}

function clearScrollWatcher() {
  if (typeof activeScrollCleanup === "function") {
    activeScrollCleanup();
    activeScrollCleanup = null;
  }
}

function renderBodyHtml(bodyArray) {
  const arr = Array.isArray(bodyArray) ? bodyArray : [];
  return arr.map(raw => {
    const p = String(raw || "").trim();
    if (!p) return "";
    if (p.startsWith("## ")) {
      return `<h2>${escapeHtml(p.slice(3).trim())}</h2>`;
    }
    if (p.startsWith("“") || p.startsWith("> ")) {
      const txt = p.startsWith("> ") ? p.slice(2).trim() : p;
      return `<blockquote>${escapeHtml(txt)}</blockquote>`;
    }
    return `<p>${escapeHtml(p)}</p>`;
  }).join("");
}

function renderFooter() {
  return `
    <footer class="colophon wrap">
      <div class="colophonTop">
        <div class="colophonLead">
          <div class="colophonBrand">The <em>Marrow</em></div>
          <p>An independent quarterly print and digital journal published from Dhaka and London—essays, field reportage, craft studies, and letters.</p>
        </div>
        <div class="colophonCols">
          <div>
            <h4>Sections</h4>
            <ul>
              <li><a href="#home?cat=Essays">Essays</a></li>
              <li><a href="#home?cat=Craft">Craft</a></li>
              <li><a href="#home?cat=Reportage">Reportage</a></li>
              <li><a href="#home?cat=Letters">Letters</a></li>
            </ul>
          </div>
          <div>
            <h4>Journal</h4>
            <ul>
              <li><a href="#contributors">Contributors</a></li>
              <li><a href="#about">About &amp; Masthead</a></li>
              <li><a href="#about">Submissions</a></li>
              <li><a href="#admin">Editorial Desk</a></li>
            </ul>
          </div>
        </div>
      </div>
      <div class="colophonBottom">
        <span>${escapeHtml(masthead.issn)} · Founded ${escapeHtml(masthead.founded)}</span>
        <span>${escapeHtml(masthead.typography)} · Dhaka &amp; London</span>
      </div>
    </footer>
  `;
}

function renderNewsletterBand() {
  return `
    <section class="dispatchBand" aria-label="Quarterly dispatch subscription">
      <div class="wrap dispatchInner">
        <div class="dispatchCopy">
          <div class="dispatchKicker">Quarterly Dispatch</div>
          <h2>Receive each volume as it leaves the press</h2>
          <p>One unhurried letter every season introducing new long-form essays, field notes, and contributor readings. Zero weekly noise.</p>
        </div>
        <form class="dispatchForm" id="newsletterForm" novalidate>
          <label for="newsletterEmail" class="srOnly">Email address</label>
          <input id="newsletterEmail" type="email" placeholder="you@domain.com" autocomplete="email" required>
          <button type="submit" class="btn crimsonBtn">Subscribe</button>
          <div class="dispatchMsg" id="newsletterMsg" role="status" aria-live="polite">
            ${subscribers.length ? `${subscribers.length} reader${subscribers.length === 1 ? "" : "s"} registered in this browser session.` : "Static demo edition: subscriptions are saved locally in your browser."}
          </div>
        </form>
      </div>
    </section>
  `;
}

function bindNewsletter() {
  const form = document.getElementById("newsletterForm");
  if (!form) return;
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const input = document.getElementById("newsletterEmail");
    const msg = document.getElementById("newsletterMsg");
    const email = input.value.trim().toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      msg.textContent = "Please enter a valid email address.";
      msg.classList.add("isError");
      input.focus();
      return;
    }
    msg.classList.remove("isError");
    if (subscribers.includes(email)) {
      msg.textContent = `${email} is already subscribed to the quarterly dispatch.`;
      showToast("Already subscribed");
      return;
    }
    subscribers = [...subscribers, email];
    saveJSON(STORAGE_KEYS.subscribers, subscribers);
    input.value = "";
    msg.textContent = `Thank you — ${email} is registered for the next volume dispatch.`;
    showToast("Subscribed to Quarterly Dispatch");
  });
}

function render() {
  clearScrollWatcher();
  closeModal();
  const { path, params } = parseHash();
  const nav = document.getElementById("mainNav");
  const toggle = document.getElementById("navToggle");
  if (nav) nav.classList.remove("open");
  if (toggle) toggle.setAttribute("aria-expanded", "false");
  syncNav(path, params.cat);

  if (path === "article") {
    renderArticle(params.id);
    window.scrollTo({ top: 0 });
    return;
  }
  if (path === "contributors") {
    renderContributors();
    window.scrollTo({ top: 0 });
    return;
  }
  if (path === "about") {
    renderAbout();
    window.scrollTo({ top: 0 });
    return;
  }
  if (path === "admin") {
    renderAdmin();
    window.scrollTo({ top: 0 });
    return;
  }
  renderHome(params.cat || "", params.q || "");
}

function renderFolioMarkup() {
  const vol = volumes.find(v => v.id === activeVolumeId) || volumes[0];
  const volArticles = articles.filter(a => a.volumeId === vol.id || (!a.volumeId && vol.articleIds.includes(a.id)));
  const totalWords = volArticles.reduce((sum, a) => sum + calcWordCount(a), 0);
  return `
    <div class="folioBand">
      <section class="folioSection wrap" aria-label="Bound Volumes Archive">
        <div class="sectionHead">
          <div>
            <h2>The Bound Folio</h2>
            <p>Select a clothbound spine on the midnight shelf to inspect each quarterly volume's table of contents and reading length.</p>
          </div>
          <div class="folioSummary">${volumes.length} Volumes · ${articles.length} Published Pieces</div>
        </div>
        <div class="folioWorkspace">
          <div class="shelfStage">
            <div class="shelfSpines" role="tablist" aria-label="Journal volumes">
              ${volumes.map(v => `
                <button
                  type="button"
                  role="tab"
                  class="spineBtn ${v.cloth} ${v.id === vol.id ? "active" : ""}"
                  aria-selected="${v.id === vol.id ? "true" : "false"}"
                  data-vol-id="${v.id}"
                >
                  <span class="spineNum">${v.numeral}</span>
                  <span class="spineTitle">${escapeHtml(v.title)}</span>
                  <span class="spineSeason">${escapeHtml(v.season.split(" ")[1] || "2026")}</span>
                </button>
              `).join("")}
            </div>
            <div class="shelfLedge" aria-hidden="true"></div>
          </div>
          <div class="folioOpen" role="tabpanel">
            <div class="folioCoverWrap">
              <div class="folioCover">
                <img src="${vol.cover}" alt="Cover plate for Volume ${vol.numeral}: ${escapeHtml(vol.title)}">
              </div>
            </div>
            <div>
              <div class="folioMeta">Volume ${vol.numeral}, ${escapeHtml(vol.season)} · ${totalWords.toLocaleString()} words</div>
              <h3>${escapeHtml(vol.title)}</h3>
              <p class="folioDesc">${escapeHtml(vol.note)}</p>
              <ul class="folioList">
                ${volArticles.length ? volArticles.map(a => `
                  <li>
                    <a href="#article?id=${a.id}">
                      <span class="folioItemLeft">
                        <span class="folioItemTitle">${escapeHtml(a.title)}</span>
                        <span class="folioItemMeta">${escapeHtml(a.cat)} · ${calcReadingTime(a)}</span>
                      </span>
                      <span class="folioItemAuthor">${escapeHtml(a.author)}</span>
                    </a>
                  </li>
                `).join("") : `<li><span class="folioDesc">No pieces assigned to this volume yet.</span></li>`}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  `;
}

function renderCardHtml(a, idx) {
  const saved = isSaved(a.id);
  return `
    <article class="card">
      ${a.img ? `
        <div class="cardImgWrap">
          <a href="#article?id=${a.id}" class="cardImg" style="display:block;">
            <img src="${a.img}" alt="${escapeHtml(a.title)}" loading="lazy">
          </a>
        </div>
      ` : ""}
      <div class="cardTopRow">
        <span class="catTag ${catClass(a.cat)}">${escapeHtml(a.cat)}</span>
        <span class="cardIndex">${String(idx + 1).padStart(2, "0")}</span>
      </div>
      <h3><a href="#article?id=${a.id}">${escapeHtml(a.title)}</a></h3>
      <p>${escapeHtml(a.excerpt)}</p>
      <div class="cardFoot">
        <div class="metaPair">
          <span>By <strong>${escapeHtml(a.author)}</strong></span>
          <span>${formatDate(a.date)}</span>
          <span class="readTime">${calcReadingTime(a)}</span>
        </div>
        <button
          type="button"
          class="saveBtn ${saved ? "saved" : ""}"
          data-save-id="${a.id}"
          aria-pressed="${saved}"
          aria-label="${saved ? "Remove from reading list" : "Save to reading list"}"
        >${saved ? "Saved" : "Save"}</button>
      </div>
    </article>
  `;
}

function getFilteredDispatches(catFilter, query, featuredId) {
  let list = articles.slice();
  if (catFilter === "Saved") {
    list = list.filter(a => isSaved(a.id));
  } else if (catFilter) {
    list = list.filter(a => a.cat === catFilter);
  }
  const q = String(query || "").trim().toLowerCase();
  if (q) {
    list = list.filter(a =>
      a.title.toLowerCase().includes(q) ||
      a.author.toLowerCase().includes(q) ||
      a.cat.toLowerCase().includes(q) ||
      (a.excerpt || "").toLowerCase().includes(q) ||
      (Array.isArray(a.body) ? a.body.join(" ").toLowerCase().includes(q) : false)
    );
  } else if (!catFilter && featuredId) {
    list = list.filter(a => a.id !== featuredId);
  }
  return list;
}

function renderHome(catFilter, query) {
  setPageTitle(catFilter ? catFilter : "");
  const featured = articles.find(a => a.featured) || articles[0];
  const gridItems = getFilteredDispatches(catFilter, query, featured.id);
  const categories = ["All", "Essays", "Craft", "Reportage", "Letters", "Saved"];
  const totalJournalWords = articles.reduce((sum, a) => sum + calcWordCount(a), 0);

  document.getElementById("app").innerHTML = `
    <section class="hero wrap ${featured.img ? "hasImg" : ""}">
      <div class="heroText">
        <div class="issueNote">Lead Feature · Volume IV, Autumn 2026</div>
        <div class="catTag ${catClass(featured.cat)}">${escapeHtml(featured.cat)}</div>
        <h1>${escapeHtml(featured.title)}</h1>
        <p class="dek">${escapeHtml(featured.excerpt)}</p>
        <div class="metaPair">
          <span>By <strong>${escapeHtml(featured.author)}</strong></span>
          <span>${formatDate(featured.date)}</span>
          <span class="readTime">${calcReadingTime(featured)}</span>
        </div>
        <div class="heroActions">
          <a href="#article?id=${featured.id}" class="btn">Read the essay</a>
          <button type="button" class="btn ghost" id="jumpFolioBtn">Browse bound volumes</button>
          <button type="button" class="btn ghost saveBtnHero ${isSaved(featured.id) ? "saved" : ""}" id="heroSaveBtn" aria-pressed="${isSaved(featured.id)}">
            ${isSaved(featured.id) ? "Saved" : "Save piece"}
          </button>
        </div>
      </div>
      ${featured.img ? `
        <div class="heroStage">
          <figure class="heroPlate" style="margin:0;">
            <div class="heroPlateInner">
              <img src="${featured.img}" alt="${escapeHtml(featured.title)}">
            </div>
            <figcaption class="heroCaption">
              <span>${escapeHtml(featured.imgCaption || "Archival print plate")}</span>
              <span>${escapeHtml(featured.photoCredit || "Autumn 2026")}</span>
            </figcaption>
          </figure>
        </div>
      ` : ""}
    </section>

    <section class="mastheadNoteBand" aria-label="Editor's Note">
      <div class="wrap mastheadNoteGrid">
        <div class="noteAside">
          <div class="noteKicker">${escapeHtml(editorsNote.kicker)}</div>
          <div class="noteDate">${escapeHtml(editorsNote.dateline)}</div>
          <dl class="noteStats">
            <div><dt>Archive</dt><dd>${articles.length} pieces</dd></div>
            <div><dt>Volume IV</dt><dd>Autumn 2026</dd></div>
            <div><dt>Total Read</dt><dd>${totalJournalWords.toLocaleString()} words</dd></div>
          </dl>
        </div>
        <div class="noteBody">
          <h2>${escapeHtml(editorsNote.heading)}</h2>
          ${editorsNote.body.map(p => `<p>${escapeHtml(p)}</p>`).join("")}
          <div class="noteSign">
            <span>— ${escapeHtml(editorsNote.signed)}</span>
            <a href="#about" class="inlineLink">Read masthead &amp; standards</a>
          </div>
        </div>
      </div>
    </section>

    <div id="folioMount">${renderFolioMarkup()}</div>

    <section class="wrap" id="dispatchesSection" aria-label="Published pieces">
      <div class="gridHeader">
        <div>
          <h2>${catFilter === "Saved" ? "Your Reading List" : (catFilter ? escapeHtml(catFilter) : "Current Dispatches")}</h2>
          <p class="gridSub" id="dispatchCount">${gridItems.length} ${gridItems.length === 1 ? "piece" : "pieces"} shown${query ? ` matching “${escapeHtml(query)}”` : ""}</p>
        </div>
        <div class="searchBox">
          <label for="dispatchSearch" class="srOnly">Search essays, authors, or topics</label>
          <input id="dispatchSearch" type="search" placeholder="Search title, writer, or topic…" value="${escapeHtml(query)}">
        </div>
      </div>
      <div class="filterBarWrap">
        <div class="filterBar" role="group" aria-label="Filter by category">
          ${categories.map(c => {
            const isAct = (c === "All" && !catFilter) || c === catFilter;
            const href = c === "All" ? "#home" : `#home?cat=${encodeURIComponent(c)}`;
            const label = c === "Saved" ? `Saved (${savedIds.length})` : c;
            return `<a href="${href}" class="filterBtn ${isAct ? "active" : ""}" data-filter-cat="${c}">${label}</a>`;
          }).join("")}
        </div>
      </div>
      <div class="grid" id="dispatchGrid">
        ${gridItems.length
          ? gridItems.map((a, idx) => renderCardHtml(a, idx)).join("")
          : `<div class="emptyState">
               <h3>${catFilter === "Saved" ? "Your reading list is empty." : "No dispatches match that search."}</h3>
               <p>${catFilter === "Saved" ? "Use the Save control on any essay or reportage piece to keep it here for later reading." : "Try clearing your search term or browsing another section."}</p>
               <a href="#home" class="btn ghost">View all pieces</a>
             </div>`
        }
      </div>
    </section>

    ${renderNewsletterBand()}
    ${renderFooter()}
  `;

  bindFolioEvents();
  bindSaveButtons(catFilter, query, featured.id);
  bindNewsletter();

  const heroSave = document.getElementById("heroSaveBtn");
  if (heroSave) {
    heroSave.addEventListener("click", () => {
      const nowSaved = toggleSaved(featured.id);
      heroSave.classList.toggle("saved", nowSaved);
      heroSave.setAttribute("aria-pressed", String(nowSaved));
      heroSave.textContent = nowSaved ? "Saved" : "Save piece";
      updateSavedFilterCount();
    });
  }

  const jumpBtn = document.getElementById("jumpFolioBtn");
  if (jumpBtn) {
    jumpBtn.addEventListener("click", () => {
      const el = document.getElementById("folioMount");
      if (el) el.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    });
  }

  const searchInput = document.getElementById("dispatchSearch");
  if (searchInput) {
    searchInput.addEventListener("input", () => {
      const q = searchInput.value;
      const items = getFilteredDispatches(catFilter, q, featured.id);
      const grid = document.getElementById("dispatchGrid");
      const count = document.getElementById("dispatchCount");
      if (count) {
        count.textContent = `${items.length} ${items.length === 1 ? "piece" : "pieces"} shown${q.trim() ? ` matching “${q.trim()}”` : ""}`;
      }
      if (grid) {
        grid.innerHTML = items.length
          ? items.map((a, idx) => renderCardHtml(a, idx)).join("")
          : `<div class="emptyState">
               <h3>No dispatches match “${escapeHtml(q.trim())}”.</h3>
               <p>Try another keyword, writer name, or section.</p>
             </div>`;
        bindSaveButtons(catFilter, q, featured.id);
      }
    });
  }
}

function updateSavedFilterCount() {
  const savedTab = document.querySelector('[data-filter-cat="Saved"]');
  if (savedTab) savedTab.textContent = `Saved (${savedIds.length})`;
}

function bindSaveButtons(catFilter, query, featuredId) {
  document.querySelectorAll("[data-save-id]").forEach(btn => {
    btn.addEventListener("click", () => {
      const id = Number(btn.getAttribute("data-save-id"));
      const nowSaved = toggleSaved(id);
      btn.classList.toggle("saved", nowSaved);
      btn.setAttribute("aria-pressed", String(nowSaved));
      btn.textContent = nowSaved ? "Saved" : "Save";
      updateSavedFilterCount();
      if (catFilter === "Saved" && !nowSaved) {
        const items = getFilteredDispatches(catFilter, query, featuredId);
        const grid = document.getElementById("dispatchGrid");
        const count = document.getElementById("dispatchCount");
        if (count) count.textContent = `${items.length} ${items.length === 1 ? "piece" : "pieces"} shown`;
        if (grid) {
          grid.innerHTML = items.length
            ? items.map((a, idx) => renderCardHtml(a, idx)).join("")
            : `<div class="emptyState">
                 <h3>Your reading list is empty.</h3>
                 <p>Use the Save control on any essay or reportage piece to keep it here for later reading.</p>
                 <a href="#home" class="btn ghost">View all pieces</a>
               </div>`;
          bindSaveButtons(catFilter, query, featuredId);
        }
      }
    });
  });
}

function bindFolioEvents() {
  const mount = document.getElementById("folioMount");
  if (!mount) return;
  const spineButtons = Array.from(mount.querySelectorAll(".spineBtn"));
  spineButtons.forEach((btn, idx) => {
    btn.addEventListener("click", () => {
      activeVolumeId = btn.getAttribute("data-vol-id");
      mount.innerHTML = renderFolioMarkup();
      bindFolioEvents();
      const activeBtn = mount.querySelector(`.spineBtn[data-vol-id="${activeVolumeId}"]`);
      if (activeBtn) activeBtn.focus();
    });
    btn.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
        e.preventDefault();
        const nextIdx = e.key === "ArrowRight"
          ? (idx + 1) % spineButtons.length
          : (idx - 1 + spineButtons.length) % spineButtons.length;
        spineButtons[nextIdx].click();
      }
    });
  });
}

function renderArticleActions(a) {
  const saved = isSaved(a.id);
  return `
    <div class="articleTools">
      <button type="button" class="toolBtn ${saved ? "saved" : ""}" id="articleSaveBtn" aria-pressed="${saved}">${saved ? "Saved to list" : "Save for later"}</button>
      <button type="button" class="toolBtn" id="copyLinkBtn">Copy link</button>
      <button type="button" class="toolBtn" id="copyCiteBtn">Copy citation</button>
    </div>
  `;
}

function renderArticleEndMatter(a) {
  const contrib = getContributor(a.author);
  const sourcesHtml = Array.isArray(a.sources) && a.sources.length ? `
    <section class="sourcesBox" aria-label="Sources and research notes">
      <h3>Notes &amp; Sources</h3>
      <ol>
        ${a.sources.map(s => `<li>${escapeHtml(s)}</li>`).join("")}
      </ol>
    </section>
  ` : "";

  const others = articles.filter(x => x.id !== a.id);
  const related = [
    ...others.filter(x => x.volumeId === a.volumeId || x.cat === a.cat),
    ...others.filter(x => x.volumeId !== a.volumeId && x.cat !== a.cat)
  ].slice(0, 3);

  return `
    <div class="articleEndMatter">
      ${sourcesHtml}
      <aside class="authorBox" aria-label="About the contributor">
        <div class="authorBoxMeta">
          <div class="authorKicker">Contributor</div>
          <div class="authorLoc">${escapeHtml(contrib.location)}</div>
        </div>
        <div>
          <h3>${escapeHtml(contrib.name)} <span>${escapeHtml(contrib.role)}</span></h3>
          <p>${escapeHtml(contrib.bio)}</p>
          <a href="#contributors" class="inlineLink">View all contributors</a>
        </div>
      </aside>
      <section class="relatedSection" aria-label="Continue reading">
        <div class="relatedHead">
          <h2>Continue Reading</h2>
          <a href="#home" class="inlineLink">All dispatches</a>
        </div>
        <div class="relatedGrid">
          ${related.map(r => `
            <a href="#article?id=${r.id}" class="relatedCard">
              <span class="catTag ${catClass(r.cat)}">${escapeHtml(r.cat)}</span>
              <h3>${escapeHtml(r.title)}</h3>
              <p>${escapeHtml(r.author)} · ${calcReadingTime(r)}</p>
            </a>
          `).join("")}
        </div>
      </section>
    </div>
  `;
}

function renderArticle(id) {
  const a = articles.find(x => String(x.id) === String(id)) || articles[0];
  setPageTitle(a.title);
  const vol = getVolume(a.volumeId);
  const words = calcWordCount(a);
  const bodyHtml = renderBodyHtml(a.body);

  const figHtml = a.img ? `
    <figure class="articleHeroPlate">
      <img src="${a.img}" alt="${escapeHtml(a.title)}">
      ${a.imgCaption || a.photoCredit ? `
        <figcaption class="plateCaption">
          <span>${escapeHtml(a.imgCaption || "")}</span>
          <span>${escapeHtml(a.photoCredit || "")}</span>
        </figcaption>
      ` : ""}
    </figure>
  ` : "";

  let innerMarkup = "";
  if (a.cat === "Reportage") {
    innerMarkup = `
      <div class="fieldLayout">
        <aside class="fieldRail" aria-label="Field dispatch metadata">
          <dl style="margin:0;">
            <dt>Dispatch</dt>
            <dd><span class="catTag ${catClass(a.cat)}">${escapeHtml(a.cat)}</span></dd>
            <dt>Volume</dt>
            <dd>Vol. ${vol.numeral}, ${escapeHtml(vol.season)}</dd>
            <dt>Location</dt>
            <dd>${escapeHtml(a.location || "Old Dhaka")}</dd>
            ${a.coordinates ? `<dt>Coordinates</dt><dd style="font-variant-numeric:tabular-nums;">${escapeHtml(a.coordinates)}</dd>` : ""}
            <dt>Date</dt>
            <dd>${formatDate(a.date)}</dd>
            <dt>Correspondent</dt>
            <dd>${escapeHtml(a.author)}</dd>
            <dt>Length</dt>
            <dd>${calcReadingTime(a)} · ${words.toLocaleString()} words</dd>
            <dt>Field Note</dt>
            <dd>${escapeHtml(a.pressNote || "Reported on location for The Marrow.")}</dd>
          </dl>
        </aside>
        <article>
          <header class="articleHeader">
            <h1>${escapeHtml(a.title)}</h1>
            <p class="articleDeck">${escapeHtml(a.excerpt)}</p>
            ${renderArticleActions(a)}
          </header>
          ${figHtml}
          <div class="articleBody">${bodyHtml}</div>
        </article>
      </div>
    `;
  } else if (a.cat === "Letters") {
    innerMarkup = `
      <article class="letterSheet">
        <div class="letterDateline">${escapeHtml(a.location || formatDate(a.date))}</div>
        <div style="margin-bottom:10px;"><span class="catTag ${catClass(a.cat)}">${escapeHtml(a.cat)}</span></div>
        <header class="articleHeader">
          <h1>${escapeHtml(a.title)}</h1>
          <div class="metaPair" style="margin-bottom:16px;">
            <span>Vol. ${vol.numeral}, ${escapeHtml(vol.season)}</span>
            <span class="readTime">${calcReadingTime(a)}</span>
          </div>
          ${renderArticleActions(a)}
        </header>
        ${figHtml}
        <p class="letterSalutation">${escapeHtml(a.salutation || "Dear Reader,")}</p>
        <div class="articleBody">${bodyHtml}</div>
        <div class="letterSignoff">
          ${escapeHtml(a.signoff || "Yours truly,")}<br>
          <strong>${escapeHtml(a.author)}</strong>
        </div>
        ${a.postscript ? `<p class="letterPostscript">${escapeHtml(a.postscript)}</p>` : ""}
      </article>
    `;
  } else {
    innerMarkup = `
      <article class="articleStandard">
        <header class="articleHeader">
          <div class="articleKickerRow">
            <span class="catTag ${catClass(a.cat)}">${escapeHtml(a.cat)}</span>
            <span class="volTag">Volume ${vol.numeral}, ${escapeHtml(vol.season)}</span>
          </div>
          <h1>${escapeHtml(a.title)}</h1>
          <p class="articleDeck">${escapeHtml(a.excerpt)}</p>
          <div class="metaPair">
            <span>By <strong>${escapeHtml(a.author)}</strong></span>
            <span>${formatDate(a.date)}</span>
            <span class="readTime">${calcReadingTime(a)}</span>
          </div>
          ${renderArticleActions(a)}
        </header>
        ${figHtml}
        <div class="articleBody">${bodyHtml}</div>
      </article>
    `;
  }

  document.getElementById("app").innerHTML = `
    <div class="ribbonTrack" aria-hidden="true">
      <div class="ribbonFill" id="ribbonFill"><span class="ribbonPct" id="ribbonPct">0%</span></div>
    </div>
    <div class="articleShell">
      <a href="#home" class="backLink">Back to The Marrow</a>
      ${innerMarkup}
      ${renderArticleEndMatter(a)}
    </div>
    ${renderFooter()}
  `;

  const saveBtn = document.getElementById("articleSaveBtn");
  if (saveBtn) {
    saveBtn.addEventListener("click", () => {
      const nowSaved = toggleSaved(a.id);
      saveBtn.classList.toggle("saved", nowSaved);
      saveBtn.setAttribute("aria-pressed", String(nowSaved));
      saveBtn.textContent = nowSaved ? "Saved to list" : "Save for later";
    });
  }
  const linkBtn = document.getElementById("copyLinkBtn");
  if (linkBtn) {
    linkBtn.addEventListener("click", () => {
      copyText(location.href, "Article link copied");
    });
  }
  const citeBtn = document.getElementById("copyCiteBtn");
  if (citeBtn) {
    citeBtn.addEventListener("click", () => {
      const year = String(a.date || "2026").slice(0, 4);
      const citation = `${a.author} (${year}). "${a.title}." The Marrow: Literary Journal, Vol. ${vol.numeral} (${vol.season}).`;
      copyText(citation, "Citation copied");
    });
  }

  const onScroll = () => {
    const docH = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docH > 0 ? Math.min(100, Math.max(0, Math.round((window.scrollY / docH) * 100))) : 100;
    const fill = document.getElementById("ribbonFill");
    const label = document.getElementById("ribbonPct");
    const track = fill && fill.parentElement;
    const mastheadEl = document.querySelector("header.masthead");
    if (!fill) return;
    if (track && mastheadEl) {
      track.style.top = Math.round(mastheadEl.getBoundingClientRect().bottom) + "px";
    }
    if (window.innerWidth <= 920) {
      fill.style.width = pct + "%";
    } else {
      fill.style.width = "100%";
      fill.style.height = (30 + Math.round((pct / 100) * 94)) + "px";
      if (label) label.textContent = pct + "%";
    }
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  onScroll();
  activeScrollCleanup = () => {
    window.removeEventListener("scroll", onScroll);
    window.removeEventListener("resize", onScroll);
  };
}

function renderContributors() {
  setPageTitle("Contributors");
  const allNames = [...new Set([...contributors.map(c => c.name), ...articles.map(a => a.author)])];

  document.getElementById("app").innerHTML = `
    <div class="pageShell wrap">
      <a href="#home" class="backLink">Back to The Marrow</a>
      <header class="pageHeader">
        <div class="noteKicker">Directory</div>
        <h1>Contributors</h1>
        <p class="articleDeck">The essayists, correspondents, archivists, and letter writers represented across Volumes I through IV.</p>
      </header>
      <div class="contribGrid">
        ${allNames.map(name => {
          const info = getContributor(name);
          const pieces = articles.filter(a => a.author === name);
          return `
            <article class="contribCard">
              <div class="contribTop">
                <h2>${escapeHtml(info.name)}</h2>
                <span>${escapeHtml(info.location)}</span>
              </div>
              <div class="contribRole">${escapeHtml(info.role)}</div>
              <p>${escapeHtml(info.bio)}</p>
              <div class="contribPieces">
                <div class="contribPiecesHead">${pieces.length} published ${pieces.length === 1 ? "piece" : "pieces"}</div>
                <ul>
                  ${pieces.map(p => `
                    <li>
                      <a href="#article?id=${p.id}">${escapeHtml(p.title)}</a>
                      <span>${escapeHtml(p.cat)} · ${calcReadingTime(p)}</span>
                    </li>
                  `).join("")}
                </ul>
              </div>
            </article>
          `;
        }).join("")}
      </div>
    </div>
    ${renderNewsletterBand()}
    ${renderFooter()}
  `;
  bindNewsletter();
}

function renderAbout() {
  setPageTitle("About & Masthead");
  document.getElementById("app").innerHTML = `
    <div class="pageShell wrap">
      <a href="#home" class="backLink">Back to The Marrow</a>
      <header class="pageHeader">
        <div class="noteKicker">About &amp; Masthead</div>
        <h1>Slow Journalism, Built to Hold a Spine</h1>
        <p class="articleDeck">${escapeHtml(masthead.mission)}</p>
      </header>

      <div class="aboutLayout">
        <div class="aboutMain">
          <section class="aboutBlock">
            <h2>Editorial Standards &amp; Fact-Checking</h2>
            <ul class="standardsList">
              ${masthead.standards.map(s => `<li>${escapeHtml(s)}</li>`).join("")}
            </ul>
          </section>

          <section class="aboutBlock">
            <h2>Submissions</h2>
            <p class="aboutIntro">We read pitches year-round from writers based in South Asia and worldwide. Please include a brief note explaining how the piece will be reported or researched.</p>
            <div class="submissionGrid">
              ${masthead.submissions.map(s => `
                <div class="submissionCard">
                  <h3>${escapeHtml(s.label)}</h3>
                  <p>${escapeHtml(s.detail)}</p>
                </div>
              `).join("")}
            </div>
            <div class="contactStrip">
              <span>Editorial Desk: <strong>${escapeHtml(masthead.contactEmail)}</strong></span>
              <button type="button" class="btn ghost" id="copyEmailBtn">Copy email</button>
            </div>
          </section>
        </div>

        <aside class="aboutRail">
          <section class="railPanel">
            <h3>Masthead</h3>
            <dl class="boardList">
              ${masthead.board.map(m => `
                <div>
                  <dt>${escapeHtml(m.role)}</dt>
                  <dd>${escapeHtml(m.name)}</dd>
                </div>
              `).join("")}
            </dl>
          </section>
          <section class="railPanel">
            <h3>Colophon</h3>
            <p>${escapeHtml(masthead.issn)}<br>Founded ${escapeHtml(masthead.founded)}<br>${escapeHtml(masthead.frequency)}<br>${escapeHtml(masthead.typography)}</p>
            <p style="margin-bottom:0;">Editorial offices in Dhanmondi, Dhaka and Bloomsbury, London.</p>
          </section>
        </aside>
      </div>
    </div>
    ${renderNewsletterBand()}
    ${renderFooter()}
  `;
  const copyBtn = document.getElementById("copyEmailBtn");
  if (copyBtn) {
    copyBtn.addEventListener("click", () => copyText(masthead.contactEmail, "Editorial email copied"));
  }
  bindNewsletter();
}

/* ADMIN / EDITORIAL DESK CMS */
function renderAdmin() {
  setPageTitle("Editorial Desk");
  if (!authSession) {
    document.getElementById("app").innerHTML = `
      <div class="loginStage">
        <form class="loginBox" id="loginForm" novalidate>
          <h2>Editorial Desk</h2>
          <p>Sign in to manage published essays, dispatches, contributors, sources, and bound volumes.</p>
          <label for="loginPass">Passphrase</label>
          <input id="loginPass" type="password" placeholder="Enter passphrase" autocomplete="current-password">
          <div class="loginError" id="loginError" role="alert"></div>
          <button type="submit" class="btn crimsonBtn" style="width:100%;">Sign in</button>
          <div class="loginHint">Demo passphrase: <strong>marrow2026</strong></div>
        </form>
      </div>
    `;
    document.getElementById("loginForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const val = document.getElementById("loginPass").value;
      if (val === "marrow2026") {
        authSession = true;
        try { sessionStorage.setItem(STORAGE_KEYS.admin, "1"); } catch (err) {}
        renderAdmin();
        showToast("Signed in to Editorial Desk");
      } else {
        document.getElementById("loginError").textContent = "Incorrect passphrase. Use marrow2026 for this demo.";
        document.getElementById("loginPass").focus();
      }
    });
    return;
  }

  document.getElementById("app").innerHTML = `
    <div class="adminWrap">
      <div class="adminShell">
        <aside class="sidebar" aria-label="Editorial desk sections">
          <div class="sidebarTitle">Editorial Desk</div>
          <button type="button" class="tab ${adminTab === "articles" ? "active" : ""}" data-tab="articles">Articles <span>${articles.length}</span></button>
          <button type="button" class="tab ${adminTab === "authors" ? "active" : ""}" data-tab="authors">Contributors <span>${uniqueAuthors().length}</span></button>
          <button type="button" class="tab ${adminTab === "categories" ? "active" : ""}" data-tab="categories">Sections <span>${uniqueCats().length}</span></button>
          <button type="button" class="logout" id="logoutBtn">Sign out</button>
        </aside>
        <section class="adminMain" id="adminMain"></section>
      </div>
    </div>
  `;

  document.querySelectorAll(".sidebar button.tab").forEach(btn => {
    btn.addEventListener("click", () => {
      adminTab = btn.getAttribute("data-tab");
      renderAdmin();
    });
  });
  document.getElementById("logoutBtn").addEventListener("click", () => {
    authSession = false;
    try { sessionStorage.removeItem(STORAGE_KEYS.admin); } catch (e) {}
    renderAdmin();
    showToast("Signed out");
  });

  if (adminTab === "articles") renderArticlesTab();
  else if (adminTab === "authors") renderAuthorsTab();
  else renderCategoriesTab();
}

function uniqueAuthors() { return [...new Set(articles.map(a => a.author))]; }
function uniqueCats() { return [...new Set(articles.map(a => a.cat))]; }

function renderAdminStats() {
  const totalWords = articles.reduce((sum, a) => sum + calcWordCount(a), 0);
  return `
    <div class="statsRow">
      <div class="statCard"><span class="statLabel">Published Pieces</span><strong class="statValue">${articles.length}</strong></div>
      <div class="statCard"><span class="statLabel">Total Words</span><strong class="statValue">${totalWords.toLocaleString()}</strong></div>
      <div class="statCard"><span class="statLabel">Bound Volumes</span><strong class="statValue">${volumes.length}</strong></div>
      <div class="statCard"><span class="statLabel">Contributors</span><strong class="statValue">${uniqueAuthors().length}</strong></div>
      <div class="statCard"><span class="statLabel">Saved Bookmarks</span><strong class="statValue">${savedIds.length}</strong></div>
    </div>
  `;
}

function renderArticlesTab() {
  const main = document.getElementById("adminMain");
  const q = adminSearch.trim().toLowerCase();
  const list = q
    ? articles.filter(a => a.title.toLowerCase().includes(q) || a.author.toLowerCase().includes(q) || a.cat.toLowerCase().includes(q))
    : articles;

  main.innerHTML = `
    <div class="adminTopBar">
      <div>
        <h2>Articles Ledger</h2>
        <p class="sub">${articles.length} published pieces across ${volumes.length} bound volumes · local browser persistence</p>
      </div>
      <div class="adminTopActions">
        <button type="button" class="btn ghost" id="exportJsonBtn">Export JSON</button>
        <button type="button" class="btn ghost" id="resetSeedBtn">Reset defaults</button>
        <button type="button" class="btn" id="newArticleBtn">New piece</button>
      </div>
    </div>
    ${renderAdminStats()}
    <div class="adminFilterRow">
      <label for="adminSearchInput" class="srOnly">Filter articles ledger</label>
      <input id="adminSearchInput" type="search" placeholder="Filter by title, contributor, or section…" value="${escapeHtml(adminSearch)}">
    </div>
    <div class="ledgerWrap">
      <table class="ledger">
        <thead>
          <tr><th>Title</th><th>Contributor</th><th>Section</th><th>Vol.</th><th>Words</th><th>Date</th><th style="text-align:right;">Actions</th></tr>
        </thead>
        <tbody>
          ${list.map(a => {
            const v = getVolume(a.volumeId);
            return `
              <tr>
                <td class="ledgerTitle">
                  <a href="#article?id=${a.id}">${escapeHtml(a.title)}</a>
                  ${a.featured ? `<span class="featuredFlag">Lead</span>` : ""}
                </td>
                <td data-label="Contributor">${escapeHtml(a.author)}</td>
                <td data-label="Section"><span class="adminCat">${escapeHtml(a.cat)}</span></td>
                <td data-label="Volume">${v.numeral}</td>
                <td data-label="Words" style="font-variant-numeric:tabular-nums;">${calcWordCount(a).toLocaleString()}</td>
                <td data-label="Date" style="font-variant-numeric:tabular-nums;">${formatDate(a.date)}</td>
                <td class="rowActions">
                  <button type="button" data-edit="${a.id}">Edit</button>
                  <button type="button" data-delete="${a.id}">Delete</button>
                </td>
              </tr>
            `;
          }).join("")}
        </tbody>
      </table>
    </div>
  `;
  document.getElementById("newArticleBtn").addEventListener("click", () => openEditor(null));
  document.getElementById("exportJsonBtn").addEventListener("click", () => {
    const blob = new Blob([JSON.stringify(articles, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "the-marrow-archive.json";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    showToast("Archive exported as JSON");
  });
  document.getElementById("resetSeedBtn").addEventListener("click", openResetConfirm);
  document.getElementById("adminSearchInput").addEventListener("input", (e) => {
    adminSearch = e.target.value;
    renderArticlesTab();
    const inp = document.getElementById("adminSearchInput");
    if (inp) {
      inp.focus();
      inp.setSelectionRange(inp.value.length, inp.value.length);
    }
  });
  main.querySelectorAll("[data-edit]").forEach(btn => {
    btn.addEventListener("click", () => openEditor(Number(btn.getAttribute("data-edit"))));
  });
  main.querySelectorAll("[data-delete]").forEach(btn => {
    btn.addEventListener("click", () => openDeleteConfirm(Number(btn.getAttribute("data-delete"))));
  });
}

function renderAuthorsTab() {
  const authors = uniqueAuthors();
  document.getElementById("adminMain").innerHTML = `
    <div class="adminTopBar">
      <div>
        <h2>Contributors</h2>
        <p class="sub">Writers currently represented in the journal index</p>
      </div>
    </div>
    ${renderAdminStats()}
    <div class="ledgerWrap">
      <table class="ledger">
        <thead><tr><th>Writer</th><th>Role</th><th>Location</th><th>Pieces</th><th>Total Words</th></tr></thead>
        <tbody>
          ${authors.map(n => {
            const info = getContributor(n);
            const mine = articles.filter(a => a.author === n);
            const words = mine.reduce((sum, a) => sum + calcWordCount(a), 0);
            return `
              <tr>
                <td class="ledgerTitle">${escapeHtml(n)}</td>
                <td data-label="Role">${escapeHtml(info.role)}</td>
                <td data-label="Location">${escapeHtml(info.location)}</td>
                <td data-label="Pieces">${mine.length}</td>
                <td data-label="Total Words" style="font-variant-numeric:tabular-nums;">${words.toLocaleString()}</td>
              </tr>
            `;
          }).join("")}
        </tbody>
      </table>
    </div>
  `;
}

function renderCategoriesTab() {
  const cats = uniqueCats();
  document.getElementById("adminMain").innerHTML = `
    <div class="adminTopBar">
      <div>
        <h2>Sections and Layouts</h2>
        <p class="sub">Each section carries its own typographic treatment and reading layout</p>
      </div>
    </div>
    ${renderAdminStats()}
    <div class="ledgerWrap">
      <table class="ledger">
        <thead><tr><th>Section</th><th>Pieces</th><th>Total Words</th><th>Reading Layout</th></tr></thead>
        <tbody>
          ${cats.map(c => {
            const list = articles.filter(a => a.cat === c);
            const words = list.reduce((sum, a) => sum + calcWordCount(a), 0);
            return `
              <tr>
                <td class="ledgerTitle">${escapeHtml(c)}</td>
                <td data-label="Pieces">${list.length}</td>
                <td data-label="Total Words" style="font-variant-numeric:tabular-nums;">${words.toLocaleString()}</td>
                <td data-label="Reading Layout">${c === "Reportage" ? "Two-column field marginalia + coordinates" : (c === "Letters" ? "Epistolary paper sheet + postscript" : "Classic serif essay with crimson drop-cap")}</td>
              </tr>
            `;
          }).join("")}
        </tbody>
      </table>
    </div>
  `;
}

function closeModal() {
  document.getElementById("modalRoot").innerHTML = "";
}

function bindBackdropClose() {
  const bg = document.getElementById("modalBackdrop");
  if (bg) {
    bg.addEventListener("click", (e) => {
      if (e.target === bg) closeModal();
    });
  }
}

function openResetConfirm() {
  document.getElementById("modalRoot").innerHTML = `
    <div class="modalBg" id="modalBackdrop" role="dialog" aria-modal="true" aria-labelledby="resetTitle">
      <div class="modal" style="max-width:460px;">
        <div class="modalHead">
          <h3 id="resetTitle">Restore default edition</h3>
        </div>
        <p style="margin:0;line-height:1.6;color:var(--ink-muted);">Replace all local edits with the default Volume I–IV archive (${seedArticles.length} researched pieces)? This cannot be undone.</p>
        <div class="modalActions">
          <button type="button" class="btn ghost" id="cancelModalBtn">Cancel</button>
          <button type="button" class="btn crimsonBtn" id="confirmResetBtn">Restore defaults</button>
        </div>
      </div>
    </div>
  `;
  bindBackdropClose();
  document.getElementById("cancelModalBtn").addEventListener("click", closeModal);
  document.getElementById("confirmResetBtn").addEventListener("click", () => {
    articles = JSON.parse(JSON.stringify(seedArticles));
    saveJSON(STORAGE_KEYS.articles, articles);
    closeModal();
    renderAdmin();
    showToast("Default edition restored");
  });
}

function openDeleteConfirm(id) {
  const a = articles.find(x => x.id === id);
  if (!a) return;
  document.getElementById("modalRoot").innerHTML = `
    <div class="modalBg" id="modalBackdrop" role="dialog" aria-modal="true" aria-labelledby="delTitle">
      <div class="modal" style="max-width:440px;">
        <div class="modalHead">
          <h3 id="delTitle">Remove piece</h3>
        </div>
        <p style="margin:0;line-height:1.6;color:var(--ink-muted);">Remove <strong>${escapeHtml(a.title)}</strong> from the journal archive? This action cannot be undone.</p>
        <div class="modalActions">
          <button type="button" class="btn ghost" id="cancelModalBtn">Cancel</button>
          <button type="button" class="btn crimsonBtn" id="confirmDelBtn">Remove</button>
        </div>
      </div>
    </div>
  `;
  bindBackdropClose();
  document.getElementById("cancelModalBtn").addEventListener("click", closeModal);
  document.getElementById("confirmDelBtn").addEventListener("click", () => {
    articles = articles.filter(x => x.id !== id);
    savedIds = savedIds.filter(x => x !== id);
    saveJSON(STORAGE_KEYS.articles, articles);
    saveJSON(STORAGE_KEYS.saved, savedIds);
    closeModal();
    renderAdmin();
    showToast("Piece removed");
  });
}

function openEditor(id) {
  const a = id ? articles.find(x => x.id === id) : null;
  const bodyText = a ? a.body.join("\n\n") : "";
  const sourcesText = a && Array.isArray(a.sources) ? a.sources.join("\n") : "";
  let previewMode = false;

  document.getElementById("modalRoot").innerHTML = `
    <div class="modalBg" id="modalBackdrop" role="dialog" aria-modal="true" aria-labelledby="editorTitle">
      <div class="modal modalWide">
        <div class="modalHead">
          <h3 id="editorTitle">${a ? "Edit piece" : "New piece"}</h3>
          <button type="button" class="btn ghost" id="togglePreviewBtn" style="padding:7px 14px;font-size:0.84rem;">Preview on Page</button>
        </div>
        <div id="editorFormPane">
          <label for="f_title">Title</label>
          <input id="f_title" value="${a ? escapeHtml(a.title) : ""}">
          <div class="modalRow">
            <div>
              <label for="f_author">Contributor</label>
              <input id="f_author" value="${a ? escapeHtml(a.author) : ""}">
            </div>
            <div>
              <label for="f_cat">Section</label>
              <select id="f_cat">
                ${["Essays", "Craft", "Reportage", "Letters"].map(c => `<option value="${c}" ${(a ? a.cat : "Essays") === c ? "selected" : ""}>${c}</option>`).join("")}
              </select>
            </div>
          </div>
          <div class="modalRow">
            <div>
              <label for="f_vol">Volume</label>
              <select id="f_vol">
                ${volumes.map(v => `<option value="${v.id}" ${(a ? a.volumeId : "vol-4") === v.id ? "selected" : ""}>Vol. ${v.numeral} — ${escapeHtml(v.title)}</option>`).join("")}
              </select>
            </div>
            <div>
              <label for="f_img">Archival Plate</label>
              <select id="f_img">
                ${IMAGE_CHOICES.map(ch => `<option value="${escapeHtml(ch.key)}" ${(a && a.img ? a.img : "") === ch.key ? "selected" : ""}>${escapeHtml(ch.label)}</option>`).join("")}
              </select>
            </div>
          </div>
          <div class="modalRow">
            <div>
              <label for="f_caption">Plate Caption (optional)</label>
              <input id="f_caption" value="${a ? escapeHtml(a.imgCaption || "") : ""}" placeholder="e.g. Plate 09 — Morning notes">
            </div>
            <div class="checkboxCell">
              <label class="checkboxLabel">
                <input type="checkbox" id="f_featured" ${a && a.featured ? "checked" : ""}>
                <span>Set as Lead Feature on homepage</span>
              </label>
            </div>
          </div>
          <label for="f_excerpt">Excerpt / Dek</label>
          <textarea id="f_excerpt" style="min-height:68px;">${a ? escapeHtml(a.excerpt) : ""}</textarea>
          <label for="f_body">Body (blank line between paragraphs · start with <code>## </code> for subhead or <code>“</code> for pull quote)</label>
          <textarea id="f_body" style="min-height:190px;">${escapeHtml(bodyText)}</textarea>
          <label for="f_sources">Sources &amp; Archival Notes (one per line)</label>
          <textarea id="f_sources" style="min-height:76px;">${escapeHtml(sourcesText)}</textarea>
          <div id="editorError" style="color:var(--crimson);font-size:0.86rem;margin-top:8px;"></div>
        </div>
        <div id="editorPreviewPane" style="display:none;"></div>
        <div class="modalActions">
          <button type="button" class="btn ghost" id="cancelModalBtn">Cancel</button>
          <button type="button" class="btn" id="saveArticleBtn">Save changes</button>
        </div>
      </div>
    </div>
  `;

  bindBackdropClose();
  document.getElementById("cancelModalBtn").addEventListener("click", closeModal);
  document.getElementById("togglePreviewBtn").addEventListener("click", () => {
    previewMode = !previewMode;
    const formPane = document.getElementById("editorFormPane");
    const prevPane = document.getElementById("editorPreviewPane");
    const btn = document.getElementById("togglePreviewBtn");
    if (previewMode) {
      const t = document.getElementById("f_title").value.trim() || "Untitled piece";
      const c = document.getElementById("f_cat").value;
      const au = document.getElementById("f_author").value.trim() || "Staff Writer";
      const img = document.getElementById("f_img").value;
      const paras = document.getElementById("f_body").value.split(/\n\s*\n/).map(x => x.trim()).filter(Boolean);
      const srcs = document.getElementById("f_sources").value.split(/\n/).map(x => x.trim()).filter(Boolean);
      prevPane.innerHTML = `
        <div class="pagePreviewBox">
          <span class="catTag ${catClass(c)}">${escapeHtml(c)}</span>
          <h4>${escapeHtml(t)}</h4>
          <div class="metaPair" style="margin-bottom:18px;"><span>By <strong>${escapeHtml(au)}</strong></span><span>Live Proof</span></div>
          ${img ? `<figure class="articleHeroPlate" style="margin:0 0 22px;"><img src="${escapeHtml(img)}" alt="${escapeHtml(t)}"></figure>` : ""}
          ${paras.length ? renderBodyHtml(paras) : "<p>Begin writing in the editor to proof your typography on gallery stock.</p>"}
          ${srcs.length ? `<div class="previewSources"><strong>Sources:</strong> ${srcs.map(escapeHtml).join(" · ")}</div>` : ""}
        </div>
      `;
      formPane.style.display = "none";
      prevPane.style.display = "block";
      btn.textContent = "Back to Editor";
    } else {
      formPane.style.display = "block";
      prevPane.style.display = "none";
      btn.textContent = "Preview on Page";
    }
  });

  document.getElementById("saveArticleBtn").addEventListener("click", () => {
    const title = document.getElementById("f_title").value.trim();
    const author = document.getElementById("f_author").value.trim();
    const cat = document.getElementById("f_cat").value;
    const volumeId = document.getElementById("f_vol").value;
    const img = document.getElementById("f_img").value;
    const imgCaption = document.getElementById("f_caption").value.trim();
    const featured = document.getElementById("f_featured").checked;
    const excerpt = document.getElementById("f_excerpt").value.trim();
    const body = document.getElementById("f_body").value.split(/\n\s*\n/).map(p => p.trim()).filter(Boolean);
    const sources = document.getElementById("f_sources").value.split(/\n/).map(s => s.trim()).filter(Boolean);

    if (!title || !author) {
      document.getElementById("editorError").textContent = "Both title and contributor are required.";
      return;
    }

    if (featured) {
      articles.forEach(x => { x.featured = false; });
    }

    if (id) {
      const target = articles.find(x => x.id === id);
      Object.assign(target, {
        title,
        author,
        cat,
        volumeId,
        img: img || undefined,
        imgCaption,
        featured,
        excerpt,
        body: body.length ? body : target.body,
        sources
      });
    } else {
      const newId = Math.max(0, ...articles.map(x => x.id)) + 1;
      articles.unshift({
        id: newId,
        title,
        author,
        cat,
        volumeId,
        img: img || undefined,
        imgCaption,
        excerpt: excerpt || body[0] || "",
        body: body.length ? body : [excerpt || "Draft in progress."],
        sources,
        date: new Date().toISOString().slice(0, 10),
        featured
      });
    }
    saveJSON(STORAGE_KEYS.articles, articles);
    closeModal();
    renderAdmin();
    showToast(id ? "Article updated" : "New piece published");
  });
}

document.getElementById("navToggle").addEventListener("click", () => {
  const nav = document.getElementById("mainNav");
  const btn = document.getElementById("navToggle");
  const isOpen = nav.classList.toggle("open");
  btn.setAttribute("aria-expanded", String(isOpen));
});

document.querySelectorAll("#thumbBar .thumbItem").forEach(btn => {
  btn.addEventListener("click", () => {
    const target = btn.getAttribute("data-thumb");
    const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
    if (target === "admin") {
      location.hash = "admin";
      return;
    }
    if (target === "about") {
      location.hash = "about";
      return;
    }
    if (target === "home") {
      if (parseHash().path !== "home" || parseHash().params.cat) location.hash = "home";
      window.scrollTo({ top: 0, behavior });
      return;
    }
    const scrollTargetId = target === "volumes" ? "folioMount" : "dispatchesSection";
    if (parseHash().path !== "home") {
      location.hash = "home";
      setTimeout(() => {
        const el = document.getElementById(scrollTargetId);
        if (el) el.scrollIntoView({ behavior });
      }, 60);
    } else {
      const el = document.getElementById(scrollTargetId);
      if (el) el.scrollIntoView({ behavior });
    }
  });
});

window.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeModal();
});
window.addEventListener("hashchange", render);
window.addEventListener("DOMContentLoaded", render);
