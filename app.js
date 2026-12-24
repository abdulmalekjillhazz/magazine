const IMAGES = {
  hero: "assets/hero-notebook.jpg",
  letters: "assets/letters-drawer.jpg",
  press: "assets/dhaka-letterpress.jpg",
  books: "assets/clothbound-books.jpg"
};

const volumes = [
  {
    id: "vol-4",
    numeral: "IV",
    title: "River Time and Brass",
    season: "Autumn 2026",
    cloth: "cloth-crimson",
    cover: IMAGES.hero,
    note: "Three long pieces on vanishing river crossings, architectural drafting tables, and mechanical watchmakers.",
    articleIds: [1, 2, 3]
  },
  {
    id: "vol-3",
    numeral: "III",
    title: "Lead Type and Cedar",
    season: "Summer 2026",
    cloth: "cloth-oxford",
    cover: IMAGES.press,
    note: "On-the-ground reporting from Banglabazar letterpress rooms paired with private correspondence from Chittagong.",
    articleIds: [4, 5]
  },
  {
    id: "vol-2",
    numeral: "II",
    title: "Borrowed Margins",
    season: "Spring 2026",
    cloth: "cloth-slate",
    cover: IMAGES.books,
    note: "Essays on second-hand bookshops, marginal notes left by unknown readers, and private libraries.",
    articleIds: [6]
  }
];

const seedArticles = [
  {
    id: 1,
    title: "The Silence After the Monsoon Ferry",
    cat: "Essays",
    author: "Nadia Clement",
    date: "2026-12-02",
    volumeId: "vol-4",
    featured: true,
    img: IMAGES.hero,
    imgCaption: "Plate 01, Notebooks kept along the Barisal crossing",
    excerpt: "When a six-lane bridge replaces an overnight river steamer, a whole grammar of waiting disappears with the tide.",
    body: [
      "At seven in the evening the cabin steward used to latch the brass shutters along the upper deck of the PS Ostrich, and the engine hum settled into the floorboards like a slow pulse.",
      "Passengers who boarded at Sadarghat did not check their watches once the gangplank lifted. Between Dhaka and Barisal, distance belonged to fog, water hyacinth, and the kerosene lanterns of fishing skiffs drifting past the bow.",
      "“A highway measures a journey in minutes saved; a river measures it in the conversations you had time to finish.”",
      "Last autumn I drove across the new span in under three hours. The crossing was effortless, dry, and strangely weightless, as if the delta beneath us had been folded out of sight."
    ]
  },
  {
    id: 2,
    title: "Why Architects Still Carry Graph Paper",
    cat: "Craft",
    author: "Imran Hossain",
    date: "2026-11-20",
    volumeId: "vol-4",
    featured: false,
    excerpt: "Inside three design studios where pencil elevations catch glare, rain, and proportion long before software renders do.",
    body: [
      "Walk into Rafiqul Islam's studio in Dhanmondi at nine in the morning and the largest table holds no monitor, only rolls of butter paper weighted down with river stones.",
      "Software renders make every concrete wall look dry and sunlit. A soft 2B pencil forced to shade a monsoon overhang tells you immediately where moss will gather and where a courtyard will stay cool.",
      "Clients rarely remember the tenth revision of a floor plan, yet they notice within seconds whether a room breathes."
    ]
  },
  {
    id: 3,
    title: "The Sound of a Restored Watch",
    cat: "Craft",
    author: "Tariq Mahmud",
    date: "2026-11-14",
    volumeId: "vol-4",
    featured: false,
    excerpt: "What a fourth-generation horologist in Kolkata taught me about brass gears, oiling pivots, and listening for a clean beat.",
    body: [
      "Above the bus noise on Radha Bazar Street, Subrata Sen works behind a green baize bench no wider than a school desk, holding a loupe that belonged to his grandfather.",
      "He does not begin by inspecting the dial. He lifts an old mechanical movement to his ear and listens for a limp in the escapement, the faintest unevenness between tick and tock.",
      "Repairing an object meant to last eighty years changes how you look at everything built to be replaced in two."
    ]
  },
  {
    id: 4,
    title: "Postcards From a House We Sold",
    cat: "Letters",
    author: "Farah Ahmed",
    date: "2026-11-02",
    volumeId: "vol-3",
    featured: false,
    img: IMAGES.letters,
    location: "Chittagong, November 2026",
    salutation: "My dear Rina,",
    excerpt: "Three unsent notes discovered inside a cedar drawer, tracing how siblings remember the same verandah differently.",
    body: [
      "While clearing the study before the keys changed hands, I found the bundle of cream envelopes you tied with kitchen twine in 2019 and never posted.",
      "You wrote about the jackfruit tree leaning over the north wall, though I could have sworn it stood beside the water tank. Memory edits a childhood home more fiercely than any contractor.",
      "I am keeping the twine intact until we sit together again. Some rooms only survive because two people agree to argue over their measurements."
    ]
  },
  {
    id: 5,
    title: "Field Notes: The Last Iron Press in Banglabazar",
    cat: "Reportage",
    author: "Imran Hossain",
    date: "2026-10-24",
    volumeId: "vol-3",
    featured: false,
    img: IMAGES.press,
    location: "Banglabazar, Old Dhaka",
    pressNote: "Recorded across two mornings beside a 1958 hand-fed cast-iron platen press.",
    excerpt: "Inside a narrow Old Dhaka lane where three printers still lock lead type into wooden chases by hand.",
    body: [
      "Before you see the signboard, you smell the workshop: linseed ink, warm iron, and stacks of uncut cotton board waiting near the stairwell.",
      "Three pressmen keep a 1958 platen machine running for wedding cards, poetry chapbooks, and neighborhood ledger books, picking individual Bengali and English lead sorts from divided wooden trays.",
      "“Offset ink sits on top of the sheet, but lead type leaves a shallow valley your thumb can still feel in the dark.”",
      "By eleven o'clock the high window drops a stripe of daylight across the rollers, turning the dark grease along the gears into hammered pewter."
    ]
  },
  {
    id: 6,
    title: "A Library of Borrowed Margins",
    cat: "Essays",
    author: "Farah Ahmed",
    date: "2026-10-11",
    volumeId: "vol-2",
    featured: false,
    img: IMAGES.books,
    excerpt: "Why second-hand hardcovers with pencil notes in the margins feel more alive than pristine first editions.",
    body: [
      "In the back aisles of Nilkhet, the books worth carrying home are rarely the ones with crisp jackets. They are the clothbound copies whose spines fall open to page 114 on their own.",
      "Inside a 1974 paperback of short stories, a previous owner drew two firm brackets beside a paragraph on exile and wrote simply: check this in ten years.",
      "Reading through someone else's quiet marginalia turns a solitary evening into a slow conversation across decades."
    ]
  }
];

function loadData() {
  try {
    const raw = localStorage.getItem("marrow_articles_v3");
    if (raw) return JSON.parse(raw);
  } catch (e) {}
  return JSON.parse(JSON.stringify(seedArticles));
}
function saveData(list) {
  try { localStorage.setItem("marrow_articles_v3", JSON.stringify(list)); } catch (e) {}
}

let articles = loadData();
let authSession = false;
try { authSession = sessionStorage.getItem("marrow_admin_v3") === "1"; } catch (e) {}
let activeVolumeId = "vol-4";
let adminTab = "articles";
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

function showToast(message) {
  const root = document.getElementById("toastRoot");
  root.innerHTML = `<div class="toast" role="status">${escapeHtml(message)}</div>`;
  clearTimeout(window._toastTimer);
  window._toastTimer = setTimeout(() => { root.innerHTML = ""; }, 2800);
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
    const isActive = (path === "admin" && target === "admin") ||
      (path === "home" && !cat && target === "home") ||
      (path === "home" && cat && target === cat);
    a.classList.toggle("active", Boolean(isActive));
  });
  document.querySelectorAll("#thumbBar .thumbItem").forEach(btn => {
    const t = btn.getAttribute("data-thumb");
    const isAct = (path === "admin" && t === "admin") || (path === "home" && !cat && t === "home") || (path === "home" && cat && t === "dispatches");
    btn.classList.toggle("active", Boolean(isAct));
  });
}

function clearScrollWatcher() {
  if (typeof activeScrollCleanup === "function") {
    activeScrollCleanup();
    activeScrollCleanup = null;
  }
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
  if (path === "admin") {
    renderAdmin();
    window.scrollTo({ top: 0 });
    return;
  }
  renderHome(params.cat || "");
}

function renderFolioMarkup() {
  const vol = volumes.find(v => v.id === activeVolumeId) || volumes[0];
  const volArticles = articles.filter(a => a.volumeId === vol.id || vol.articleIds.includes(a.id));
  return `
    <div class="folioBand">
      <section class="folioSection wrap" aria-label="Bound Volumes Archive">
        <div class="sectionHead">
          <div>
            <h2>The Bound Folio</h2>
            <p>Select a clothbound spine on the midnight shelf to rotate the volume forward and inspect its table of contents.</p>
          </div>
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
              <div class="folioMeta">Volume ${vol.numeral}, ${escapeHtml(vol.season)}</div>
              <h3>${escapeHtml(vol.title)}</h3>
              <p class="folioDesc">${escapeHtml(vol.note)}</p>
              <ul class="folioList">
                ${volArticles.length ? volArticles.map(a => `
                  <li>
                    <a href="#article?id=${a.id}">
                      <span class="folioItemTitle">${escapeHtml(a.title)}</span>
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

function renderHome(catFilter) {
  const featured = articles.find(a => a.featured) || articles[0];
  const filtered = catFilter ? articles.filter(a => a.cat === catFilter) : articles;
  const gridItems = catFilter ? filtered : filtered.filter(a => a.id !== featured.id);
  const categories = ["All", "Essays", "Craft", "Reportage", "Letters"];

  document.getElementById("app").innerHTML = `
    <section class="hero wrap ${featured.img ? "hasImg" : ""}">
      <div class="heroText">
        <div class="issueNote">Lead Feature, Volume IV</div>
        <div class="catTag ${catClass(featured.cat)}">${escapeHtml(featured.cat)}</div>
        <h1>${escapeHtml(featured.title)}</h1>
        <p class="dek">${escapeHtml(featured.excerpt)}</p>
        <div class="metaPair">
          <span>By <strong>${escapeHtml(featured.author)}</strong></span>
          <span>${formatDate(featured.date)}</span>
        </div>
        <div class="heroActions">
          <a href="#article?id=${featured.id}" class="btn">Read the essay</a>
          <button type="button" class="btn ghost" id="jumpFolioBtn">Browse bound volumes</button>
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
              <span>Autumn 2026</span>
            </figcaption>
          </figure>
        </div>
      ` : ""}
    </section>

    <div id="folioMount">${renderFolioMarkup()}</div>

    <section class="wrap" id="dispatchesSection" aria-label="Published pieces">
      <div class="gridHeader">
        <h2>${catFilter ? escapeHtml(catFilter) : "Current Dispatches"}</h2>
        <div class="filterBar" role="group" aria-label="Filter by category">
          ${categories.map(c => {
            const isAct = (c === "All" && !catFilter) || c === catFilter;
            const href = c === "All" ? "#home" : `#home?cat=${encodeURIComponent(c)}`;
            return `<a href="${href}" class="filterBtn ${isAct ? "active" : ""}">${c}</a>`;
          }).join("")}
        </div>
      </div>
      <div class="grid">
        ${gridItems.map((a, idx) => `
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
            <div class="metaPair">
              <span>By <strong>${escapeHtml(a.author)}</strong></span>
              <span>${formatDate(a.date)}</span>
            </div>
          </article>
        `).join("")}
      </div>
    </section>

    <footer class="colophon wrap">
      <div class="colophonGrid">
        <div class="colophonBrand">The <em>Marrow</em></div>
        <div>Quarterly Print and Digital Journal, Dhaka and London</div>
        <div style="font-variant-numeric:tabular-nums;">ISSN 2994 8120, Set in Newsreader and Plus Jakarta Sans</div>
      </div>
    </footer>
  `;

  bindFolioEvents();
  const jumpBtn = document.getElementById("jumpFolioBtn");
  if (jumpBtn) {
    jumpBtn.addEventListener("click", () => {
      const el = document.getElementById("folioMount");
      if (el) el.scrollIntoView({ behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    });
  }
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

function renderArticle(id) {
  const a = articles.find(x => String(x.id) === String(id)) || articles[0];
  const bodyHtml = a.body.map(p => p.startsWith("“") ? `<blockquote>${escapeHtml(p)}</blockquote>` : `<p>${escapeHtml(p)}</p>`).join("");

  let innerMarkup = "";
  if (a.cat === "Reportage") {
    innerMarkup = `
      <div class="fieldLayout">
        <aside class="fieldRail" aria-label="Field dispatch metadata">
          <dl style="margin:0;">
            <dt>Dispatch</dt>
            <dd><span class="catTag ${catClass(a.cat)}">${escapeHtml(a.cat)}</span></dd>
            <dt>Location</dt>
            <dd>${escapeHtml(a.location || "Old Dhaka")}</dd>
            <dt>Date</dt>
            <dd>${formatDate(a.date)}</dd>
            <dt>Correspondent</dt>
            <dd>${escapeHtml(a.author)}</dd>
            <dt>Field Note</dt>
            <dd>${escapeHtml(a.pressNote || "Reported on location for The Marrow.")}</dd>
          </dl>
        </aside>
        <article>
          <header class="articleHeader">
            <h1>${escapeHtml(a.title)}</h1>
            <p class="articleDeck">${escapeHtml(a.excerpt)}</p>
          </header>
          ${a.img ? `<figure class="articleHeroPlate"><img src="${a.img}" alt="${escapeHtml(a.title)}"></figure>` : ""}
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
        </header>
        ${a.img ? `<figure class="articleHeroPlate"><img src="${a.img}" alt="${escapeHtml(a.title)}"></figure>` : ""}
        <p class="letterSalutation">${escapeHtml(a.salutation || "Dear Reader,")}</p>
        <div class="articleBody">${bodyHtml}</div>
        <div class="letterSignoff">
          Yours truly,<br>
          <strong>${escapeHtml(a.author)}</strong>
        </div>
      </article>
    `;
  } else {
    innerMarkup = `
      <article class="articleStandard">
        <header class="articleHeader">
          <span class="catTag ${catClass(a.cat)}">${escapeHtml(a.cat)}</span>
          <h1>${escapeHtml(a.title)}</h1>
          <p class="articleDeck">${escapeHtml(a.excerpt)}</p>
          <div class="metaPair">
            <span>By <strong>${escapeHtml(a.author)}</strong></span>
            <span>${formatDate(a.date)}</span>
          </div>
        </header>
        ${a.img ? `<figure class="articleHeroPlate"><img src="${a.img}" alt="${escapeHtml(a.title)}"></figure>` : ""}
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
    </div>
  `;

  const onScroll = () => {
    const docH = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docH > 0 ? Math.min(100, Math.max(0, Math.round((window.scrollY / docH) * 100))) : 100;
    const fill = document.getElementById("ribbonFill");
    const label = document.getElementById("ribbonPct");
    const track = fill && fill.parentElement;
    const masthead = document.querySelector("header.masthead");
    if (!fill) return;
    if (track && masthead) {
      track.style.top = Math.round(masthead.getBoundingClientRect().bottom) + "px";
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

/* ADMIN */
function renderAdmin() {
  if (!authSession) {
    document.getElementById("app").innerHTML = `
      <div class="loginStage">
        <form class="loginBox" id="loginForm" novalidate>
          <h2>Editorial Desk</h2>
          <p>Sign in to manage published essays, dispatches, contributors, and bound volumes.</p>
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
        try { sessionStorage.setItem("marrow_admin_v3", "1"); } catch (err) {}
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
    try { sessionStorage.removeItem("marrow_admin_v3"); } catch (e) {}
    renderAdmin();
    showToast("Signed out");
  });

  if (adminTab === "articles") renderArticlesTab();
  else if (adminTab === "authors") renderAuthorsTab();
  else renderCategoriesTab();
}

function uniqueAuthors() { return [...new Set(articles.map(a => a.author))]; }
function uniqueCats() { return [...new Set(articles.map(a => a.cat))]; }

function renderArticlesTab() {
  const main = document.getElementById("adminMain");
  main.innerHTML = `
    <div class="adminTopBar">
      <div>
        <h2>Articles Ledger</h2>
        <p class="sub">${articles.length} published pieces across ${volumes.length} bound volumes</p>
      </div>
      <button type="button" class="btn" id="newArticleBtn">New piece</button>
    </div>
    <div class="ledgerWrap">
      <table class="ledger">
        <thead>
          <tr><th>Title</th><th>Contributor</th><th>Section</th><th>Date</th><th style="text-align:right;">Actions</th></tr>
        </thead>
        <tbody>
          ${articles.map(a => `
            <tr>
              <td class="ledgerTitle">${escapeHtml(a.title)}</td>
              <td data-label="Contributor">${escapeHtml(a.author)}</td>
              <td data-label="Section"><span class="adminCat">${escapeHtml(a.cat)}</span></td>
              <td data-label="Date" style="font-variant-numeric:tabular-nums;">${formatDate(a.date)}</td>
              <td class="rowActions">
                <button type="button" data-edit="${a.id}">Edit</button>
                <button type="button" data-delete="${a.id}">Delete</button>
              </td>
            </tr>
          `).join("")}
        </tbody>
      </table>
    </div>
  `;
  document.getElementById("newArticleBtn").addEventListener("click", () => openEditor(null));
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
    <div class="ledgerWrap">
      <table class="ledger">
        <thead><tr><th>Writer</th><th>Published Pieces</th></tr></thead>
        <tbody>
          ${authors.map(n => `
            <tr>
              <td class="ledgerTitle">${escapeHtml(n)}</td>
              <td data-label="Published Pieces">${articles.filter(a => a.author === n).length}</td>
            </tr>
          `).join("")}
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
    <div class="ledgerWrap">
      <table class="ledger">
        <thead><tr><th>Section</th><th>Pieces</th><th>Reading Layout</th></tr></thead>
        <tbody>
          ${cats.map(c => `
            <tr>
              <td class="ledgerTitle">${escapeHtml(c)}</td>
              <td data-label="Pieces">${articles.filter(a => a.cat === c).length}</td>
              <td data-label="Reading Layout">${c === "Reportage" ? "Two-column field marginalia" : (c === "Letters" ? "Epistolary paper sheet" : "Classic serif essay with crimson drop-cap")}</td>
            </tr>
          `).join("")}
        </tbody>
      </table>
    </div>
  `;
}

function closeModal() {
  document.getElementById("modalRoot").innerHTML = "";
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
  document.getElementById("cancelModalBtn").addEventListener("click", closeModal);
  document.getElementById("confirmDelBtn").addEventListener("click", () => {
    articles = articles.filter(x => x.id !== id);
    saveData(articles);
    closeModal();
    renderAdmin();
    showToast("Piece removed");
  });
}

function openEditor(id) {
  const a = id ? articles.find(x => x.id === id) : null;
  const bodyText = a ? a.body.join("\n\n") : "";
  let previewMode = false;

  document.getElementById("modalRoot").innerHTML = `
    <div class="modalBg" id="modalBackdrop" role="dialog" aria-modal="true" aria-labelledby="editorTitle">
      <div class="modal">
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
          <label for="f_excerpt">Excerpt</label>
          <textarea id="f_excerpt" style="min-height:68px;">${a ? escapeHtml(a.excerpt) : ""}</textarea>
          <label for="f_body">Body (separate paragraphs with a blank line)</label>
          <textarea id="f_body">${escapeHtml(bodyText)}</textarea>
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
      const paras = document.getElementById("f_body").value.split(/\n\s*\n/).map(x => x.trim()).filter(Boolean);
      prevPane.innerHTML = `
        <div class="pagePreviewBox">
          <span class="catTag ${catClass(c)}">${escapeHtml(c)}</span>
          <h4>${escapeHtml(t)}</h4>
          <div class="metaPair" style="margin-bottom:18px;"><span>By <strong>${escapeHtml(au)}</strong></span><span>Live Proof</span></div>
          ${paras.length ? paras.map(p => `<p>${escapeHtml(p)}</p>`).join("") : "<p>Begin writing in the editor to proof your typography on gallery stock.</p>"}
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
    const excerpt = document.getElementById("f_excerpt").value.trim();
    const body = document.getElementById("f_body").value.split(/\n\s*\n/).map(p => p.trim()).filter(Boolean);
    if (!title || !author) {
      document.getElementById("editorError").textContent = "Both title and contributor are required.";
      return;
    }
    if (id) {
      const target = articles.find(x => x.id === id);
      Object.assign(target, { title, author, cat, excerpt, body: body.length ? body : target.body });
    } else {
      const newId = Math.max(0, ...articles.map(x => x.id)) + 1;
      articles.unshift({
        id: newId,
        title,
        author,
        cat,
        volumeId: "vol-4",
        excerpt: excerpt || body[0] || "",
        body: body.length ? body : [excerpt || "Draft in progress."],
        date: new Date().toISOString().slice(0, 10),
        featured: false
      });
    }
    saveData(articles);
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
