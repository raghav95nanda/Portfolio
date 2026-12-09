/* =========================================================
   Raghav Nanda — Creative Director Portfolio Data & Logic
   Edit copy, metrics, or social links directly in this file.
   ========================================================= */

const driveVideo = (id) => `https://drive.google.com/file/d/${id}/preview`;
const driveThumb = (id) => `https://drive.google.com/thumbnail?id=${id}&sz=w1600`;

// Update LinkedIn or CV URL here whenever ready
const SOCIAL_LINKS = [
  { label: "GitHub ↗", href: "https://github.com/raghav95nanda" },
  { label: "Showreel (YouTube) ↗", href: "https://www.youtube.com/watch?v=8-qpWBL5KVo" },
  // Uncomment and add your URLs:
   { label: "LinkedIn ↗", href: "https://www.linkedin.com/in/raghav-nanda/" },
   { label: "Download CV (PDF) ↗", href: "./Raghav Nanda - Resume 2026.pdf" },
];

const MEDIA = {
  showreel: {
    type: "video",
    kicker: "SHOWREEL · 60 SEC",
    title: "Selected Direction & Motion Reel",
    caption: "One minute of selected campaigns, film direction, CGI, and motion craft.",
    src: "https://www.youtube.com/embed/8-qpWBL5KVo?rel=0&autoplay=1",
    thumb: "https://img.youtube.com/vi/8-qpWBL5KVo/maxresdefault.jpg",
    vertical: false,
  },

  // 01 / School for Schools (Watchmaker removed as requested)
  sfsMain: {
    type: "video",
    kicker: "01 / SCHOOL FOR SCHOOLS · LAUNCH FILM",
    title: "School for Schools — Brand & SchoolsOS",
    caption: "Brand launch film introducing SchoolsOS, Sofisto, and a playful mixed-media product world.",
    src: driveVideo("1uPYfRAiwOvdYjkeBcNFsbmZ1SG-hGPxT"),
    thumb: driveThumb("1uPYfRAiwOvdYjkeBcNFsbmZ1SG-hGPxT"),
    vertical: false,
  },
  sfsSofisto: {
    type: "video",
    kicker: "01 / SCHOOL FOR SCHOOLS · CHARACTER SYSTEM",
    title: "Sofisto — AI Mascot & Motion Language",
    caption: "Designed as both a UI helper and a character: a balloon head representing an ever-expanding mind, with floaty physics.",
    src: driveVideo("1gIOcyCgNM8Qw_U83Kf7tzuqLyM4zv3kc"),
    thumb: "./assets/img/sofisto-sheet.jpg",
    vertical: true,
  },

  // 02 / OPPO Find X9 Pro
  oppoFilm1: {
    type: "video",
    kicker: "02 / OPPO FIND X9 PRO · CAMPAIGN FILM 01",
    title: "OPPO Find X9 Pro — Film 01",
    caption: "One of three campaign films conceptualised and scripted to showcase the Find X9 Pro camera system through human moments.",
    src: driveVideo("1rfJhvT5emcoSxdoZsZyDoTMi4CejTzCJ"),
    thumb: "./assets/img/oppo-1.jpg",
    vertical: true,
  },
  oppoFilm2: {
    type: "video",
    kicker: "02 / OPPO FIND X9 PRO · CAMPAIGN FILM 02",
    title: "OPPO Find X9 Pro — Film 02",
    caption: "Part of the three-film launch suite highlighting flagship optics without sounding like a spec sheet.",
    src: driveVideo("1FRLEMn0UYy2PRYlquMpEGgXATIoXsgDZ"),
    thumb: "./assets/img/oppo-2.jpg",
    vertical: true,
  },

  // 03 / Bikano (Native 9:16 vertical showcase)
  bikanoHeist: {
    type: "video",
    kicker: "03 / BIKANO · MINIATURE SERIES",
    title: "Bhujia Heist",
    caption: "Traditional Rajasthani painting characters turned into an ongoing social sitcom.",
    src: driveVideo("1_5RS29yZZ0LK72PzqumQtGnykbFfBGt1"),
    thumb: driveThumb("1_5RS29yZZ0LK72PzqumQtGnykbFfBGt1"),
    vertical: true,
  },
  bikanoPainting: {
    type: "video",
    kicker: "03 / BIKANO · MINIATURE SERIES",
    title: "Moving Painting",
    caption: "Heritage miniature artwork reimagined as active, repeatable brand storytelling.",
    src: driveVideo("12vrwwmkiAIBe7kiy3mUYYm_ITj_ZASZg"),
    thumb: driveThumb("12vrwwmkiAIBe7kiy3mUYYm_ITj_ZASZg"),
    vertical: true,
  },
  bikanoCrunchy: {
    type: "video",
    kicker: "03 / BIKANO · YOUTH LAUNCH",
    title: "Crunchy Munchy",
    caption: "A tactile toy-box art style built from paper cutouts, 3D models, and mouth-made sound effects.",
    src: driveVideo("1n2dKjMIeSjbsUVMEBC-LZDvioYJI4mDz"),
    thumb: driveThumb("1n2dKjMIeSjbsUVMEBC-LZDvioYJI4mDz"),
    vertical: true,
  },
  bikanoPaid: {
    type: "video",
    kicker: "03 / BIKANO · PAID SOCIAL",
    title: "Kirana Shelf Experiment",
    caption: "An experimental paid-social format mimicking the cluttered shelves of an old Rajasthani shop.",
    src: driveVideo("1bwN3HxlHxnO-h8a6D9mDOsCbUdZF-6tp"),
    thumb: driveThumb("1bwN3HxlHxnO-h8a6D9mDOsCbUdZF-6tp"),
    vertical: true,
  },

// 04 / Untouchable
  untouchable: {
    type: "video",
    kicker: "04 / DOCUMENTARY · ANIMATED SEQUENCES",
    title: "Untouchable: Laughing Out Caste",
    caption: "Three illustrated and animated sequences for Manjeet Sarkar’s comedy documentary—turning caste roles into repetitive choreography.",
    src: "https://www.youtube.com/embed/nsvYrBwhv0k?rel=0&autoplay=1",
    thumb: "https://img.youtube.com/vi/nsvYrBwhv0k/maxresdefault.jpg",
    fallbackThumb: "https://img.youtube.com/vi/nsvYrBwhv0k/hqdefault.jpg",
    vertical: false,
  },

  // 05 / WattPower
  wattpowerGala: {
    type: "video",
    kicker: "05 / WATTPOWER · GALA LAUNCH FILM",
    title: "More in Store — WP330KTL-H1",
    caption: "A two-minute product AV conceptualised and scripted for WattPower’s annual gala night.",
    src: driveVideo("1Z2qg_TFNxcsVGMM6wf_lE89-jULQ9PF-"),
    thumb: driveThumb("1Z2qg_TFNxcsVGMM6wf_lE89-jULQ9PF-"),
    vertical: false,
  },
  wattpowerWomen: {
    type: "video",
    kicker: "05 / WATTPOWER · CULTURAL FILM",
    title: "Sultana’s Dream — Women’s Day",
    caption: "Written and animated narrative film inspired by Rokeya Sakhawat Hossain’s 1905 feminist sci-fi classic.",
    src: driveVideo("1TNR9luamGvzxfQPKpCsXW30YGrP77xmK"),
    thumb: driveThumb("1TNR9luamGvzxfQPKpCsXW30YGrP77xmK"),
    vertical: false,
  },

  // Craft & Format Extensions
  matrikiran: {
    type: "video",
    kicker: "CRAFT / M.01 · PRINT TO FILM",
    title: "MatriKiran × Times of India",
    caption: "Translating a full-page newspaper manifesto into a 60-second mixed-media brand film.",
    src: driveVideo("1KjYpxndWwqS_GCesftZ6DKBmskNBL59b"),
    thumb: driveThumb("1KjYpxndWwqS_GCesftZ6DKBmskNBL59b"),
    vertical: true,
  },
  vatikaDecathlon: {
    type: "video",
    kicker: "CRAFT / M.02 · CGI TEASER",
    title: "Vatika × Decathlon CGI",
    caption: "A giant tennis ball drops onto a live construction site to announce an upcoming Decathlon store at a Vatika property.",
    src: driveVideo("1j_hsCp49g5wj8IPs7YkZUiL9WAF-axg9"),
    thumb: "./assets/img/vatika-decathlon.jpg",
    vertical: true,
  },
  vatikaNewYear: {
    type: "video",
    kicker: "CRAFT / M.03 · BLENDER + AE",
    title: "Vatika — New Year CGI",
    caption: "3D CGI social extension directed in Blender and composited in After Effects.",
    src: driveVideo("1LAD-Ox0kkaXB7B4Ejc77Y_VmR6ECrk-5"),
    thumb: driveThumb("1LAD-Ox0kkaXB7B4Ejc77Y_VmR6ECrk-5"),
    vertical: true,
  },
  vatikaUnlock: {
    type: "video",
    kicker: "CRAFT / M.04 · BLENDER + AE",
    title: "Vatika — Unlock Reel CGI",
    caption: "CGI visual stunt crafted in Blender and After Effects.",
    src: driveVideo("1UJO5BCAZy6CoWenhLCBlnHo6PsJGAfiK"),
    thumb: driveThumb("1UJO5BCAZy6CoWenhLCBlnHo6PsJGAfiK"),
    vertical: true,
  },

  // Sidequests
  gpayReceipt: {
    type: "video",
    kicker: "SIDEQUEST / SQ.01 · TACTILE SPEC STUNT",
    title: "Google Pay — Receipt Printer Animation",
    caption: "36 individually printed thermal receipts and hand-colored markers turned into a frame-by-frame animation of the Google Pay mark.",
    src: driveVideo("1o1ALUcR8FRkGF2Yte7yPcJdaWurg6tta"),
    thumb: "./assets/img/gpay-receipt.jpg",
    vertical: true,
  },
  moss: {
    type: "video",
    kicker: "SIDEQUEST / SQ.02 · SPEC CAMPAIGN",
    title: "Eau de Moss — Odomos April Fools’",
    caption: "Applying luxury fragrance campaign codes to India’s most recognizable mosquito repellent.",
    src: driveVideo("1Y2NztoaOYbyKjHWQd1jKSEaOSBL4i27R"),
    thumb: driveThumb("1Y2NztoaOYbyKjHWQd1jKSEaOSBL4i27R"),
    vertical: false,
  },
  skinScare: {
    type: "image",
    kicker: "SIDEQUEST / SQ.03 · PUBLISHED COMIC ANTHOLOGY",
    title: "Monsters of My Mind: Skin Scare",
    caption: "Wrote and illustrated an original comic story about a young agency developer tormented by a talking pimple—a survival guide to the creative traps of agency life. Published in the Monsters of My Mind anthology.",
    src: "./assets/img/skin-scare.jpg",
    thumb: "./assets/img/skin-scare.jpg",
    vertical: true,
  },
  strange: {
    type: "video",
    kicker: "SIDEQUEST / SQ.04 · ANIMATED SHORT",
    title: "Strange Beauty",
    caption: "Can a monster be delicate? A short animated character study exploring contrast.",
    src: driveVideo("1BPEpUUHPoCJJz53W-Fk0JFm6yLBJ0ZAh"),
    thumb: "./assets/img/strange-beauty.jpg",
    vertical: false,
  },
};

const CASE_STUDIES = [
  {
    number: "01",
    category: "Brand Launch · Film · Interactive Ecosystem",
    title: "School for Schools",
    tagline: "Making enterprise school software feel like play.",
    role: "Creative Direction · Concept · Character & Prototyping",
    layout: "dual-hero",
    media: [
      { key: "sfsMain", label: "Launch Film — SchoolsOS", containLight: false },
      { key: "sfsSofisto", label: "Sofisto — Character & Motion System", containLight: true },
    ],
    challenge:
      "School ERP software is a category buried in dry demos and feature lists. Launching School for Schools and SchoolsOS meant getting educators to feel the product before a sales pitch.",
    idea:
      "Treat a B2B software launch like a consumer toy—anchored by Sofisto, a balloon-headed AI assistant whose floating physics carry across the UI, films, website Easter eggs, and conference booths.",
    execution:
      "Led brand launch storytelling, character design, social content, playful web microinteractions, a browser game that lets prospects try the UI, and a live camera-to-screen booth installation.",
    tags: ["Brand Launch", "Mascot System", "Interactive Web", "Experiential"],
    scope: "Full Brand Launch Ecosystem · Film + Web + Event Tech",
    demos: [
      {
        intro: "Website microinteractions & Easter eggs combining Lottie animation with creative coding.",
        links: [
          { label: "3D Glasses", href: "https://raghav95nanda.github.io/SFSTrampoline2/3dglasses" },
          { label: "Scroll Up", href: "https://raghav95nanda.github.io/sfsscrollup/" },
          { label: "Trampoline", href: "https://raghav95nanda.github.io/SFSTrampoline2/" },
          { label: "Flappy SFS", href: "https://raghav95nanda.github.io/SFSTrampoline2/flappysfs2.html" },
        ],
      },
      {
        intro: "A low-touch browser game that familiarises school leaders with the product UI before switching.",
        links: [
          { label: "Play SFS Simulator", href: "https://raghav95nanda.github.io/SFSSimulator/" },
        ],
      },
      {
        intro: "Event booth attention grabber turning passers-by into a live dot-matrix silhouette of Sofisto.",
        links: [
          { label: "Try Sofisto Mirror", href: "https://raghav95nanda.github.io/sofistoscreen/" },
        ],
      },
    ],
  },
  {
    number: "02",
    category: "Global Consumer Tech · Campaign Films",
    title: "OPPO Find X9 Pro",
    tagline: "Selling flagship optics without sounding like a spec sheet.",
    role: "Concept · Scriptwriting",
    layout: "reels-2",
    media: [
      { key: "oppoFilm1", label: "Campaign Film 01" },
      { key: "oppoFilm2", label: "Campaign Film 02" },
    ],
    challenge:
      "Smartphone launches are saturated with technical jargon and indistinguishable feature checklists. The brief was to introduce the OPPO Find X9 Pro camera system in a way that felt sharp and memorable.",
    idea:
      "Turn each camera capability into a distinct human moment—letting visual storytelling and pacing prove the optics instead of reading out specs.",
    execution:
      "Conceptualised and scripted a three-film campaign suite for the Find X9 Pro, each built around a signature feature of its camera system.",
    tags: ["Campaign Films", "Scriptwriting", "Consumer Tech"],
    scope: "3-Film Launch Suite · OPPO Find X9 Pro",
  },
  {
    number: "03",
    category: "Social World-Building · Campaign Ideation",
    title: "Bikano",
    tagline: "Giving everyday snacks a universe of their own.",
    role: "Creative Direction · Ideation · Copy & Animation",
    layout: "reels-4",
    media: [
      { key: "bikanoHeist", label: "Bhujia Heist" },
      { key: "bikanoPainting", label: "Moving Painting" },
      { key: "bikanoCrunchy", label: "Crunchy Munchy" },
      { key: "bikanoPaid", label: "Kirana Shelf Paid Social" },
    ],
    challenge:
      "In a hyper-crowded Indian snacks category, standard pack shots vanish in the feed. Bikano needed an ownable social voice flexible enough for both heritage staples and youth launches.",
    idea:
      "Mine Bikano’s Rajasthani roots to turn traditional miniature paintings into a recurring comedy sitcom—and build a handmade toy-box aesthetic for Crunchy Munchy.",
    execution:
      "Spearheaded social series, website content, paper-cutout & 3D mixed-media reels with mouth-made sound effects, and an experimental kirana-shelf paid-social format.",
    tags: ["Social Campaigns", "Art Direction", "Copywriting", "Mixed Media"],
    scope: "Always-On Social World + Youth Product Launch",
  },
  {
    number: "04",
    category: "Documentary · Narrative & Visual Direction",
    title: "Untouchable: Laughing Out Caste",
    tagline: "Finding a visual language for caste inside a comedy special.",
    role: "Concept · Visual Direction · Illustration & Animation",
    layout: "single-hero",
    media: [{ key: "untouchable", label: "Main Animated Sequence" }],
    challenge:
      "Manjeet Sarkar’s comedy documentary confronts caste, migration, and imprisonment. The animation had to carry real weight without breaking the rhythm of a stand-up comic’s voice.",
    idea:
      "Use visual metaphor to let humour and discomfort coexist—assigning each caste a repetitive dance move to expose the absurd, enforced choreography of social hierarchy.",
    execution:
      "Created three illustrated and animated sequences that shift tone alongside Sarkar’s narration, feeling completely at home in both a comedy special and a documentary.",
    tags: ["Documentary", "Visual Metaphor", "Narrative Direction", "2D Animation"],
    scope: "3 Animated Sequences · Feature Comedy Documentary",
  },
  {
    number: "05",
    category: "B2B Storytelling · Brand Films",
    title: "WattPower",
    tagline: "Making utility-scale solar hardware impossible to ignore.",
    role: "Creative Direction · Scriptwriting · Design & Animation",
    layout: "dual-hero",
    media: [
      { key: "wattpowerGala", label: "More in Store — Annual Gala AV", containLight: false },
      { key: "wattpowerWomen", label: "Sultana’s Dream — Women’s Day Film", containLight: false },
    ],
    challenge:
      "Utility-scale solar inverters are deeply technical B2B products. WattPower needed films that could command a live gala room and give the brand a distinct cultural voice online.",
    idea:
      "Pair clear, visually kinetic hardware storytelling for the flagship WP330KTL-H1 inverter with unexpected literary references for cultural moments.",
    execution:
      "Conceptualised and scripted the two-minute annual gala launch film, wrote and animated a Women’s Day short adapted from the 1905 feminist sci-fi story Sultana’s Dream, and led research-backed social storytelling.",
    tags: ["Brand Films", "Scriptwriting", "B2B Strategy", "Cultural Storytelling"],
    scope: "Annual Gala Launch AV + Cultural & Social Campaigns",
  },
];

const CRAFT_ITEMS = [
  {
    key: "matrikiran",
    index: "M.01",
    title: "MatriKiran × Times of India",
    desc: "Print manifesto extended into a 60-second mixed-media brand film.",
  },
  {
    key: "vatikaDecathlon",
    index: "M.02",
    title: "Vatika × Decathlon",
    desc: "Giant tennis-ball CGI teaser announcing a new retail destination.",
  },
  {
    key: "vatikaNewYear",
    index: "M.03",
    title: "Vatika — New Year CGI",
    desc: "Blender 3D & After Effects social stunt.",
  },
  {
    key: "vatikaUnlock",
    index: "M.04",
    title: "Vatika — Unlock Reel",
    desc: "CGI spatial reveal crafted in Blender and After Effects.",
  },
];

const SIDEQUESTS = [
  {
    key: "gpayReceipt",
    index: "SQ.01",
    title: "Google Pay Receipts",
    prompt: "Can a thermal receipt printer animate? 36 printed receipts + markers.",
    cta: "Watch film →",
  },
  {
    key: "moss",
    index: "SQ.02",
    title: "Eau de Moss",
    prompt: "What if Odomos launched a luxury fragrance for April Fools’?",
    cta: "Watch film →",
  },
  {
    key: "skinScare",
    index: "SQ.03",
    title: "Skin Scare",
    prompt: "Published comic story about agency burnout and a talking pimple.",
    cta: "View cover & story →",
  },
  {
    key: "strange",
    index: "SQ.04",
    title: "Strange Beauty",
    prompt: "Can a monster be delicate? An animated character study.",
    cta: "Watch film →",
  },
];

/* ---------- Render Selected Work ---------- */
function renderMediaBlock(study) {
  if (study.layout === "single-hero") {
    const item = study.media[0];
    const asset = MEDIA[item.key];
    return `
      <button class="media-hero-btn" type="button" data-media="${item.key}" aria-label="Watch ${item.label}">
        <img src="${asset.thumb}" alt="${item.label}" loading="lazy" />
        <span class="media-overlay"></span>
        <span class="media-top-pill">${item.label}</span>
        <span class="media-play-pill"><span class="play-tri">▶</span> Watch film</span>
      </button>
    `;
  }

  if (study.layout === "dual-hero") {
    return `
      <div class="dual-media-grid">
        ${study.media
          .map((item) => {
            const asset = MEDIA[item.key];
            return `
              <button class="sub-media-card ${item.containLight ? "contain-light" : ""}" type="button" data-media="${item.key}" aria-label="Watch ${item.label}">
                <img src="${asset.thumb}" alt="${item.label}" loading="lazy" />
                ${item.containLight ? "" : '<span class="media-overlay"></span>'}
                <span class="media-top-pill">${item.label}</span>
                <span class="media-play-pill"><span class="play-tri">▶</span> Watch</span>
              </button>
            `;
          })
          .join("")}
      </div>
    `;
  }

  const gridClass = study.layout === "reels-2" ? "reel-grid-2" : "reel-grid-4";
  return `
    <div class="reel-grid ${gridClass}">
      ${study.media
        .map((item) => {
          const asset = MEDIA[item.key];
          return `
            <button class="reel-card" type="button" data-media="${item.key}" aria-label="Watch ${item.label}">
              <img src="${asset.thumb}" alt="${item.label}" loading="lazy" />
              <span class="media-overlay"></span>
              <div class="reel-caption">
                <span class="reel-label">${item.label}</span>
                <span class="reel-play-mini" aria-hidden="true">▶</span>
              </div>
            </button>
          `;
        })
        .join("")}
    </div>
  `;
}

function renderProjects() {
  const root = document.getElementById("projects-root");
  root.innerHTML = CASE_STUDIES.map((study) => {
    const demosHtml = study.demos
      ? `
        <div class="demos-panel">
          ${study.demos
            .map(
              (group) => `
              <div class="demo-col">
                <p>${group.intro}</p>
                <div class="demo-links">
                  ${group.links
                    .map(
                      (link) =>
                        `<a class="demo-link" href="${link.href}" target="_blank" rel="noreferrer">${link.label} <span aria-hidden="true">↗</span></a>`
                    )
                    .join("")}
                </div>
              </div>
            `
            )
            .join("")}
        </div>
      `
      : "";

    return `
      <article class="case-study">
        <div class="case-head">
          <div>
            <div class="case-kicker">
              <span class="case-num">${study.number}</span>
              <span class="case-category">${study.category}</span>
            </div>
            <h3 class="case-title">${study.title}</h3>
            <p class="case-tagline">${study.tagline}</p>
          </div>
          <span class="case-role-badge">${study.role}</span>
        </div>

        ${renderMediaBlock(study)}

        <div class="brief-grid">
          <div class="brief-col">
            <h4>The Challenge</h4>
            <p>${study.challenge}</p>
          </div>
          <div class="brief-col">
            <h4>The Idea</h4>
            <p>${study.idea}</p>
          </div>
          <div class="brief-col">
            <h4>Execution &amp; Ecosystem</h4>
            <p>${study.execution}</p>
          </div>
        </div>

        ${demosHtml}

        <div class="case-meta-strip">
          <div class="case-tags">
            ${study.tags.map((t) => `<span>${t}</span>`).join("")}
          </div>
          <span class="case-scope">${study.scope}</span>
        </div>
      </article>
    `;
  }).join("");
}

function renderCraft() {
  const root = document.getElementById("craft-root");
  root.innerHTML = CRAFT_ITEMS.map((item) => {
    const asset = MEDIA[item.key];
    return `
      <button class="craft-card" type="button" data-media="${item.key}" aria-label="Watch ${item.title}">
        <div class="craft-thumb">
          <img src="${asset.thumb}" alt="${item.title}" loading="lazy" />
          <span class="media-overlay"></span>
          <span class="media-play-pill"><span class="play-tri">▶</span> Play</span>
        </div>
        <div class="craft-body">
          <span class="craft-index">${item.index}</span>
          <h3 class="craft-title">${item.title}</h3>
          <p class="craft-desc">${item.desc}</p>
        </div>
      </button>
    `;
  }).join("");
}

function renderSidequests() {
  const root = document.getElementById("sidequests-root");
  root.innerHTML = SIDEQUESTS.map((sq) => {
    const asset = MEDIA[sq.key];
    return `
      <button class="sq-card" type="button" data-media="${sq.key}" aria-label="Open ${sq.title}">
        <div class="sq-thumb">
          <img src="${asset.thumb}" alt="${sq.title}" loading="lazy" />
        </div>
        <div class="sq-body">
          <span class="mono-tag">${sq.index}</span>
          <h3 class="sq-title">${sq.title}</h3>
          <p class="sq-prompt">${sq.prompt}</p>
          <span class="sq-action">${sq.cta}</span>
        </div>
      </button>
    `;
  }).join("");
}

function renderFooterLinks() {
  const root = document.getElementById("footer-links");
  root.innerHTML = SOCIAL_LINKS.map(
    (link) =>
      `<a href="${link.href}" target="_blank" rel="noreferrer">${link.label}</a>`
  ).join("");
}

/* ---------- Modal Logic ---------- */
const modal = document.getElementById("media-modal");
const modalShell = document.getElementById("modal-shell");
const modalKicker = document.getElementById("modal-kicker");
const modalTitle = document.getElementById("modal-title");
const modalStage = document.getElementById("modal-stage");
const modalCaption = document.getElementById("modal-caption");
const modalClose = document.getElementById("modal-close");

function openMedia(key) {
  const item = MEDIA[key];
  if (!item) return;

  modalKicker.textContent = item.kicker;
  modalTitle.textContent = item.title;
  modalCaption.textContent = item.caption;
  modalShell.classList.toggle("is-vertical", Boolean(item.vertical));

  if (item.type === "image") {
    modalStage.innerHTML = `<img src="${item.src}" alt="${item.title}" />`;
  } else {
    modalStage.innerHTML = `<iframe src="${item.src}" allow="autoplay; fullscreen" allowfullscreen title="${item.title}"></iframe>`;
  }

  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeModal() {
  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden", "true");
  modalStage.innerHTML = "";
  document.body.style.overflow = "";
}

document.addEventListener("click", (e) => {
  const trigger = e.target.closest("[data-media]");
  if (trigger) {
    openMedia(trigger.getAttribute("data-media"));
  }
});

modalClose.addEventListener("click", closeModal);
modal.addEventListener("click", (e) => {
  if (e.target === modal) closeModal();
});
window.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && modal.classList.contains("is-open")) {
    closeModal();
  }
});

/* ---------- Copy Email Button ---------- */
const copyBtn = document.getElementById("copy-email-btn");
copyBtn.addEventListener("click", async () => {
  const email = copyBtn.getAttribute("data-email");
  try {
    await navigator.clipboard.writeText(email);
    copyBtn.textContent = "Copied ✓";
    setTimeout(() => (copyBtn.textContent = "Copy email"), 1800);
  } catch {
    window.location.href = `mailto:${email}`;
  }
});

/* ---------- Interactive Lottie Eyes ---------- */
function initInteractiveEyes() {
  const container = document.getElementById("eyes-lottie");
  const hero = document.getElementById("hero");
  if (!container || !window.lottie) return;

  const anim = window.lottie.loadAnimation({
    container,
    renderer: "svg",
    loop: false,
    autoplay: false,
    path: "./eyes-moving.json",
    rendererSettings: { preserveAspectRatio: "xMidYMid meet" },
  });

  let currentFrame = 60;
  let targetFrame = 60;
  let rafId = null;

  anim.setSubframe(true);
  anim.addEventListener("DOMLoaded", () => anim.goToAndStop(60, true));

  const animateTo = (nextTarget) => {
    targetFrame = nextTarget;
    if (rafId !== null) return;
    const step = () => {
      const total = anim.totalFrames || 120;
      const diff = ((targetFrame - currentFrame + total * 1.5) % total) - total / 2;
      if (Math.abs(diff) < 0.12) {
        currentFrame = targetFrame;
        anim.goToAndStop(currentFrame, true);
        rafId = null;
        return;
      }
      currentFrame = (currentFrame + diff * 0.24 + total) % total;
      anim.goToAndStop(currentFrame, true);
      rafId = requestAnimationFrame(step);
    };
    rafId = requestAnimationFrame(step);
  };

  const trackPoint = (clientX, clientY) => {
    const rect = container.getBoundingClientRect();
    if (!rect.width) return;
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height * 0.46;
    const angle = (Math.atan2(clientY - cy, clientX - cx) + Math.PI + Math.PI * 2) % (Math.PI * 2);
    animateTo((angle / (Math.PI * 2)) * 120);
  };

  hero.addEventListener("pointermove", (e) => {
    if (e.pointerType !== "touch") trackPoint(e.clientX, e.clientY);
  });
  hero.addEventListener("pointerdown", (e) => trackPoint(e.clientX, e.clientY));
  hero.addEventListener("pointerleave", (e) => {
    if (e.pointerType !== "touch") animateTo(60);
  });
}

/* ---------- Scroll Reveal ---------- */
function initReveal() {
  const cards = document.querySelectorAll(".case-study");
  if (!("IntersectionObserver" in window)) {
    cards.forEach((c) => c.classList.add("is-visible"));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08 }
  );
  cards.forEach((c) => io.observe(c));
}

/* ---------- Init ---------- */
renderProjects();
renderCraft();
renderSidequests();
renderFooterLinks();
initInteractiveEyes();
initReveal();
