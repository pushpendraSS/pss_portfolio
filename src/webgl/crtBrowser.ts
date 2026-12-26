import * as THREE from "three";
import {
  CSS3DObject,
  CSS3DRenderer,
} from "three/examples/jsm/renderers/CSS3DRenderer.js";
import {
  extractYouTubeTarget,
  YouTubeCommandDetail,
} from "../terminal/applications/youtube";
import {
  adjustVolume,
  getAudioState,
  onAudioChange,
  toggleMute,
} from "../audio";

const CSS_SCALE = 400;
const SCREEN_W_PX = Math.round(2.08 * CSS_SCALE); // 832px
const SCREEN_H_PX = Math.round(1.56 * CSS_SCALE); // 624px

const YOUTUBE_ID_RE = /^[A-Za-z0-9_-]{11}$/;
const EXPLICIT_SCHEME_RE = /^[a-zA-Z][a-zA-Z0-9+.-]*:/;

function isValidYouTubeId(id: string): boolean {
  return YOUTUBE_ID_RE.test(id);
}

/**
 * Validates and normalizes an externally supplied URL to strictly allow only
 * http: and https: destinations (blocking javascript:, data:, vbscript:, file:, etc.).
 */
function sanitizeHttpUrl(raw: string): string | null {
  const trimmed = raw.trim();
  if (!trimmed || /[\u0000-\u001F\u007F]/.test(trimmed)) return null;

  let candidate = trimmed;
  if (EXPLICIT_SCHEME_RE.test(trimmed)) {
    if (!/^https?:\/\//i.test(trimmed)) return null;
  } else {
    candidate = `https://${trimmed}`;
  }

  try {
    const parsed = new URL(candidate);
    if (parsed.protocol !== "https:" && parsed.protocol !== "http:") {
      return null;
    }
    if (
      !parsed.hostname ||
      (!parsed.hostname.includes(".") && parsed.hostname !== "localhost")
    ) {
      return null;
    }
    return parsed.href;
  } catch {
    return null;
  }
}

export type BrowserTab = "projects" | "youtube" | "web";

export type BrowserCommandDetail =
  | { action: "open"; target?: string }
  | { action: "close" };

export type CrtBrowserHandle = {
  openProjects: () => void;
  openYouTube: (videoId?: string, startSeconds?: number, label?: string) => void;
  openUrl: (url: string, title?: string) => void;
  close: () => void;
  isActive: () => boolean;
  isStreamingAudio: () => boolean;
  resize: (width: number, height: number) => void;
  tick: (
    camera: THREE.PerspectiveCamera,
    computerGroup: THREE.Group,
    scrollOpacity: number,
    powerLevel: number
  ) => void;
};

type ProjectItem = {
  id: string;
  title: string;
  org: string;
  period: string;
  metrics: string[];
  problem: string;
  implementation: string;
  outcome: string;
  tech: string[];
  demoUrl?: string;
  repoUrl?: string;
  enquirySubject?: string;
};

const PORTFOLIO_PROJECTS: ProjectItem[] = [
  {
    id: "ps-portfolio",
    title: "PS-Linux 3D Supercomputer Portfolio",
    org: "Open-Source Project",
    period: "2026",
    metrics: ["Three.js + GLSL", "4 CRT Games", "Web Audio EQ"],
    problem:
      "Standard static portfolios rarely demonstrate full-stack systems thinking, interactive engineering, and rendering performance in one place.",
    implementation:
      "Built a procedural Three.js supercomputer console with custom GLSL CRT shaders, virtual UNIX shell, Light/Dark modes, Web Audio Bass/Treble EQ synth deck, and visibility-aware render scheduling.",
    outcome:
      "Live interactive portfolio deployed via automated GitHub Actions CI/CD with mobile-friendly controls and open-source repository.",
    tech: ["TypeScript", "Three.js", "GLSL", "Vite", "Web Audio API"],
    demoUrl: "https://pushpendrass.github.io/pss_portfolio/",
    repoUrl: "https://github.com/pushpendraSS/pss_portfolio",
  },
  {
    id: "buddy-loan",
    title: "High-Scale Lending API Revamp & AWS → GCP Migration",
    org: "Buddy Loan · Associate Technical Manager",
    period: "Feb 2025 – Present",
    metrics: ["100k+ Daily APIs", "4Cr+ Users", "-40–50% Latency", "-30–40% Infra Cost"],
    problem:
      "Legacy Core PHP services supporting 100k+ daily API requests and a 4Cr+ user base faced high latency, rising cloud costs, and maintainability limits.",
    implementation:
      "Migrated legacy Core PHP to Slim framework, added Redis caching, MySQL schema optimization, partitioning, log purging, offline bureau reporting, and executed AWS → GCP migration.",
    outcome:
      "Improved API latency by ~40–50% and reduced infrastructure costs by ~30–40% while mentoring 2–3 engineers.",
    tech: ["PHP (Slim)", "Node.js", "MySQL", "Redis", "GCP", "AWS"],
    enquirySubject: "Case Study Walkthrough: High-Scale Lending API Revamp",
  },
  {
    id: "banksathi",
    title: "Multi-Bank Lending, Credit & Payout API Platform",
    org: "BankSathi · Sr. Software Developer",
    period: "Nov 2022 – Jan 2025",
    metrics: ["100k+ Daily APIs", "20–30L Users", "+40% Engagement"],
    problem:
      "Needed secure, reliable multi-bank integrations for lending, credit checks, OTP auth, and payouts under high daily traffic.",
    implementation:
      "Engineered Node.js/Express REST APIs integrating Axis, SBI, Kotak, and SCB with Redis caching, query tuning, event-driven notifications, and React/Next.js frontend flows.",
    outcome:
      "Handled 100k+ daily requests for 20–30L users and lifted user engagement by 40% via event-driven notifications.",
    tech: ["Node.js", "Express.js", "React.js", "Next.js", "Redis", "MySQL"],
    enquirySubject: "Case Study Walkthrough: Multi-Bank Fintech Integrations",
  },
  {
    id: "byjus-btc",
    title: "Tuition Centre Locator & Registration Platform",
    org: "BYJU'S · Software Engineer",
    period: "Dec 2021 – Nov 2022",
    metrics: ["Laravel + React", "Geo Centre Locator"],
    problem:
      "Legacy registration systems struggled during high-traffic admissions and lacked integrated location-based centre discovery for Byju's BTC.",
    implementation:
      "Migrated legacy modules to Laravel + React.js with scalable REST APIs and geo-location centre locator services.",
    outcome:
      "Deployed a scalable production info, centre-locator, and registration platform for Byju's Tuition Centre.",
    tech: ["Laravel", "React.js", "PHP", "JavaScript", "Location Services"],
    enquirySubject: "Case Study Walkthrough: Laravel + React Registration Platform",
  },
  {
    id: "siliconindia",
    title: "High-Performance CMS & Monitoring Suite",
    org: "Siliconindia · Software Developer",
    period: "Jun 2019 – Nov 2021",
    metrics: ["10+ Projects", "36+ Deployments", "~90% Faster"],
    problem:
      "Multiple content portals needed custom CMS workflows, operational monitoring, and major frontend/backend speed improvements.",
    implementation:
      "Built custom PHP/CodeIgniter/WordPress CMS systems, monitoring tools, and end-to-end query & asset optimizations.",
    outcome:
      "Delivered 10+ end-to-end projects across 36+ deployments with ~90% performance improvement.",
    tech: ["PHP", "CodeIgniter", "WordPress", "MySQL", "JavaScript"],
    enquirySubject: "Case Study Walkthrough: CMS & Performance Optimization",
  },
];

type YouTubeFeedItem = {
  videoId: string;
  title: string;
  channel: string;
  category: "lofi" | "sysdesign" | "tech" | "synth" | "space";
  badge: string;
};

const YOUTUBE_FEED: YouTubeFeedItem[] = [
  {
    videoId: "jfKfPfyJRdk",
    title: "lofi hip hop radio — beats to relax/study to",
    channel: "Lofi Girl",
    category: "lofi",
    badge: "LIVE",
  },
  {
    videoId: "4xDzrJKXOOY",
    title: "synthwave radio — beats to chill/game to",
    channel: "Lofi Girl",
    category: "synth",
    badge: "LIVE",
  },
  {
    videoId: "5yx6BWlEVcY",
    title: "Chillhop Radio — jazzy & lofi hip hop beats",
    channel: "Chillhop Music",
    category: "lofi",
    badge: "LIVE",
  },
  {
    videoId: "xRPjKQtRXR8",
    title: "Earth Live from Space (ISS HD Feed)",
    channel: "NASA / Space",
    category: "space",
    badge: "LIVE",
  },
  {
    videoId: "F2FmTdLtb_4",
    title: "System Design Concepts Course & Interview Prep",
    channel: "freeCodeCamp.org",
    category: "sysdesign",
    badge: "COURSE",
  },
  {
    videoId: "i53Gi_K3o7I",
    title: "System Design in 20 Minutes — Core Architecture",
    channel: "NeetCode",
    category: "sysdesign",
    badge: "20:00",
  },
  {
    videoId: "SqcY0GlETPk",
    title: "React Tutorial for Beginners — Full Walkthrough",
    channel: "Programming with Mosh",
    category: "tech",
    badge: "GUIDE",
  },
  {
    videoId: "Oe421EPjeBE",
    title: "Node.js and Express.js — Full Backend Course",
    channel: "freeCodeCamp.org",
    category: "tech",
    badge: "COURSE",
  },
  {
    videoId: "jgpVdJB2sKQ",
    title: "Redis Crash Course — Caching & Pub/Sub",
    channel: "Web Dev Simplified",
    category: "sysdesign",
    badge: "CACHE",
  },
  {
    videoId: "gAkwW2tuIqE",
    title: "Docker in 100 Seconds — Containers Explained",
    channel: "Fireship",
    category: "tech",
    badge: "02:00",
  },
  {
    videoId: "MVPTGNGiI-4",
    title: "Cyberpunk Synthwave / Darkwave Coding Mix",
    channel: "Lofi & Synth",
    category: "synth",
    badge: "MIX",
  },
  {
    videoId: "Na0w3Mz46GA",
    title: "Asian Lofi Radio — Late Night Coding Beats",
    channel: "Lofi Girl",
    category: "lofi",
    badge: "LIVE",
  },
  {
    videoId: "7nosDKb0HlU",
    title: "Chillhop Essentials — Focus Instrumental Mix",
    channel: "Chillhop Music",
    category: "lofi",
    badge: "LIVE",
  },
  {
    videoId: "dQw4w9WgXcQ",
    title: "Rick Astley — Never Gonna Give You Up (4K)",
    channel: "Rick Astley",
    category: "synth",
    badge: "CLASSIC",
  },
];

const YT_CATEGORIES: { key: "all" | YouTubeFeedItem["category"]; label: string }[] = [
  { key: "all", label: "ALL" },
  { key: "lofi", label: "CODING & LOFI" },
  { key: "sysdesign", label: "SYSTEM DESIGN" },
  { key: "tech", label: "TECH & BACKEND" },
  { key: "synth", label: "SYNTHWAVE" },
  { key: "space", label: "SPACE LIVE" },
];

export function createCrtBrowser(
  width: number,
  height: number,
  onOpen?: () => void,
  onClose?: () => void
): CrtBrowserHandle {
  const cssScene = new THREE.Scene();
  const cssCamera = new THREE.PerspectiveCamera(
    48,
    width / height,
    0.1 * CSS_SCALE,
    100 * CSS_SCALE
  );

  const cssRenderer = new CSS3DRenderer();
  cssRenderer.setSize(width, height);
  cssRenderer.domElement.className = "crt-youtube-layer";
  cssRenderer.domElement.style.display = "none";
  document.body.appendChild(cssRenderer.domElement);

  const cssAnchor = new THREE.Group();
  cssScene.add(cssAnchor);

  // Outer CRT Browser Shell
  const shell = document.createElement("div");
  shell.className = "crt-yt-shell crt-browser-shell";
  shell.style.width = `${SCREEN_W_PX}px`;
  shell.style.height = `${SCREEN_H_PX}px`;

  // Prevent scroll inside the CRT browser from bubbling out to the portfolio page
  shell.addEventListener("wheel", (e) => e.stopPropagation(), { passive: true });
  shell.addEventListener("touchmove", (e) => e.stopPropagation(), { passive: true });

  // ---------------------------------------------------------------------------
  // 1. TOP BROWSER CHROME (Tabs + Address Bar + Volume + Exit)
  // ---------------------------------------------------------------------------
  const topBar = document.createElement("div");
  topBar.className = "crt-yt-header crt-browser-topbar";

  const tabBar = document.createElement("div");
  tabBar.className = "crt-browser-tabs";

  const tabProjectsBtn = document.createElement("button");
  tabProjectsBtn.type = "button";
  tabProjectsBtn.className = "crt-yt-chip crt-tab-btn";
  tabProjectsBtn.textContent = "PROJECTS";

  const tabYouTubeBtn = document.createElement("button");
  tabYouTubeBtn.type = "button";
  tabYouTubeBtn.className = "crt-yt-chip crt-tab-btn";
  tabYouTubeBtn.textContent = "YOUTUBE";

  const tabGitHubBtn = document.createElement("a");
  tabGitHubBtn.className = "crt-yt-chip crt-tab-btn";
  tabGitHubBtn.href = "https://github.com/pushpendraSS";
  tabGitHubBtn.target = "_blank";
  tabGitHubBtn.rel = "noopener noreferrer";
  tabGitHubBtn.textContent = "GITHUB ↗";

  tabBar.append(tabProjectsBtn, tabYouTubeBtn, tabGitHubBtn);

  // Address / URL / Search Form
  const addrForm = document.createElement("form");
  addrForm.className = "crt-browser-addr-form";
  const addrInput = document.createElement("input");
  addrInput.type = "text";
  addrInput.className = "crt-yt-input crt-browser-addr";
  addrInput.placeholder = "ps://projects, ps://youtube, or any URL...";
  addrInput.setAttribute("aria-label", "Browser URL or YouTube link");
  addrInput.addEventListener("keydown", (e) => {
    e.stopPropagation();
    if (e.key === "Escape") close();
  });
  addrForm.appendChild(addrInput);

  // Speaker Volume Controls inside CRT Chrome
  const volWrap = document.createElement("div");
  volWrap.className = "crt-yt-vol";

  const volMuteBtn = document.createElement("button");
  volMuteBtn.type = "button";
  volMuteBtn.className = "crt-yt-chip";
  volMuteBtn.title = "Mute / Unmute speakers";
  volMuteBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    toggleMute(false);
  });

  const volDownBtn = document.createElement("button");
  volDownBtn.type = "button";
  volDownBtn.className = "crt-yt-chip";
  volDownBtn.textContent = "−";
  volDownBtn.title = "Volume Down";
  volDownBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    adjustVolume(-10, false);
  });

  const volReadout = document.createElement("span");
  volReadout.className = "crt-yt-vol-readout";

  const volUpBtn = document.createElement("button");
  volUpBtn.type = "button";
  volUpBtn.className = "crt-yt-chip";
  volUpBtn.textContent = "+";
  volUpBtn.title = "Volume Up";
  volUpBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    adjustVolume(10, false);
  });

  volWrap.append(volMuteBtn, volDownBtn, volReadout, volUpBtn);

  const closeBtn = document.createElement("button");
  closeBtn.type = "button";
  closeBtn.className = "crt-yt-close";
  closeBtn.textContent = "× EXIT";
  closeBtn.title = "Close browser and return to terminal (Esc)";
  closeBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    close();
  });

  topBar.append(tabBar, addrForm, volWrap, closeBtn);

  // ---------------------------------------------------------------------------
  // 2. MAIN VIEWPORT CONTAINER (Holds Scrollable Projects, Scrollable YouTube, or Web Iframe)
  // ---------------------------------------------------------------------------
  const viewport = document.createElement("div");
  viewport.className = "crt-yt-viewport crt-browser-viewport";

  // --- VIEW A: SCROLLABLE PROJECTS HUB ---
  const projectsView = document.createElement("div");
  projectsView.className = "crt-scroll-page crt-projects-page";

  const projHero = document.createElement("div");
  projHero.className = "crt-page-hero";
  const projKicker = document.createElement("div");
  projKicker.className = "crt-page-kicker";
  projKicker.textContent = "// PS-NET :: FEATURED PRODUCTION PROJECTS";
  const projSub = document.createElement("div");
  projSub.className = "crt-page-sub";
  projSub.textContent =
    "Scroll to explore Pushpender's production systems & open live previews or repos.";
  projHero.append(projKicker, projSub);
  projectsView.appendChild(projHero);

  const projGrid = document.createElement("div");
  projGrid.className = "crt-projects-list";

  for (const proj of PORTFOLIO_PROJECTS) {
    const card = document.createElement("article");
    card.className = "crt-proj-card";

    const head = document.createElement("div");
    head.className = "crt-proj-head";
    const headInner = document.createElement("div");
    const titleEl = document.createElement("h3");
    titleEl.className = "crt-proj-title";
    titleEl.textContent = proj.title;
    const orgEl = document.createElement("div");
    orgEl.className = "crt-proj-org";
    orgEl.textContent = `${proj.org} · ${proj.period}`;
    headInner.append(titleEl, orgEl);
    head.appendChild(headInner);

    const metricsRow = document.createElement("div");
    metricsRow.className = "crt-proj-metrics";
    for (const m of proj.metrics) {
      const pill = document.createElement("span");
      pill.className = "crt-proj-metric";
      pill.textContent = m;
      metricsRow.appendChild(pill);
    }

    const pioList = document.createElement("div");
    pioList.className = "crt-proj-pio";
    const pioEntries: [string, string][] = [
      ["PROBLEM", proj.problem],
      ["BUILD", proj.implementation],
      ["OUTCOME", proj.outcome],
    ];
    for (const [label, body] of pioEntries) {
      const row = document.createElement("div");
      row.className = "crt-proj-desc";
      const keySpan = document.createElement("strong");
      keySpan.textContent = `${label}: `;
      row.append(keySpan, document.createTextNode(body));
      pioList.appendChild(row);
    }

    const techRow = document.createElement("div");
    techRow.className = "crt-proj-tech";
    for (const t of proj.tech) {
      const chip = document.createElement("span");
      chip.textContent = t;
      techRow.appendChild(chip);
    }

    const actions = document.createElement("div");
    actions.className = "crt-proj-actions";

    const safeDemoUrl = proj.demoUrl ? sanitizeHttpUrl(proj.demoUrl) : null;
    const safeRepoUrl = proj.repoUrl ? sanitizeHttpUrl(proj.repoUrl) : null;

    if (safeRepoUrl) {
      const repoLink = document.createElement("a");
      repoLink.className = "crt-yt-chip crt-proj-btn";
      repoLink.href = safeRepoUrl;
      repoLink.target = "_blank";
      repoLink.rel = "noopener noreferrer";
      repoLink.textContent = "GITHUB REPO ↗";
      actions.appendChild(repoLink);
    }

    if (safeDemoUrl) {
      const demoLink = document.createElement("a");
      demoLink.className = "crt-yt-chip crt-proj-btn";
      demoLink.href = safeDemoUrl;
      demoLink.target = "_blank";
      demoLink.rel = "noopener noreferrer";
      demoLink.textContent = "LIVE DEMO ↗";
      actions.appendChild(demoLink);
    }

    if (proj.enquirySubject) {
      const reqLink = document.createElement("a");
      reqLink.className = "crt-yt-chip crt-proj-btn";
      reqLink.href = `mailto:pshekhavat95@gmail.com?subject=${encodeURIComponent(
        proj.enquirySubject
      )}`;
      reqLink.textContent = "REQUEST CASE STUDY ↗";
      actions.appendChild(reqLink);
    }

    card.append(head, metricsRow, pioList, techRow, actions);
    projGrid.appendChild(card);
  }
  projectsView.appendChild(projGrid);

  // --- VIEW B: COMPLETE SCROLLABLE YOUTUBE HUB ---
  const youtubeView = document.createElement("div");
  youtubeView.className = "crt-scroll-page crt-tube-page";

  // Sticky search & category filter bar inside YouTube view
  const tubeToolbar = document.createElement("div");
  tubeToolbar.className = "crt-tube-toolbar";

  const tubeSearchForm = document.createElement("form");
  tubeSearchForm.className = "crt-tube-search-form";
  const tubeSearchInput = document.createElement("input");
  tubeSearchInput.type = "text";
  tubeSearchInput.className = "crt-yt-input crt-tube-search";
  tubeSearchInput.placeholder = "Search feed or paste any YouTube URL / ID & press Enter...";
  tubeSearchInput.setAttribute("aria-label", "Search YouTube feed or paste link");
  tubeSearchInput.addEventListener("keydown", (e) => {
    e.stopPropagation();
    if (e.key === "Escape") close();
  });

  const tubeSearchBtn = document.createElement("button");
  tubeSearchBtn.type = "submit";
  tubeSearchBtn.className = "crt-yt-chip";
  tubeSearchBtn.textContent = "GO";

  const tubeExtSearch = document.createElement("a");
  tubeExtSearch.className = "crt-yt-chip";
  tubeExtSearch.href = "https://www.youtube.com";
  tubeExtSearch.target = "_blank";
  tubeExtSearch.rel = "noopener noreferrer";
  tubeExtSearch.textContent = "YT.COM ↗";

  tubeSearchForm.append(tubeSearchInput, tubeSearchBtn, tubeExtSearch);

  const catRow = document.createElement("div");
  catRow.className = "crt-tube-cats";

  let activeCategory: "all" | YouTubeFeedItem["category"] = "all";
  let searchQuery = "";
  let customFeedItems: YouTubeFeedItem[] = [];

  const catButtons: HTMLButtonElement[] = [];
  for (const cat of YT_CATEGORIES) {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "crt-yt-chip crt-cat-btn";
    b.textContent = cat.label;
    if (cat.key === "all") b.classList.add("is-active");
    b.addEventListener("click", (e) => {
      e.stopPropagation();
      activeCategory = cat.key;
      catButtons.forEach((btn) => btn.classList.remove("is-active"));
      b.classList.add("is-active");
      renderYouTubeFeed();
    });
    catButtons.push(b);
    catRow.appendChild(b);
  }
  tubeToolbar.append(tubeSearchForm, catRow);

  // Active YouTube Video Player Stage (at top of scrollable feed)
  const playerStage = document.createElement("div");
  playerStage.className = "crt-tube-player-stage";
  playerStage.style.display = "none";

  const ytIframe = document.createElement("iframe");
  ytIframe.className = "crt-tube-iframe";
  ytIframe.title = "YouTube player inside supercomputer CRT";
  ytIframe.allow =
    "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
  ytIframe.allowFullscreen = true;
  ytIframe.referrerPolicy = "strict-origin-when-cross-origin";

  const playerMeta = document.createElement("div");
  playerMeta.className = "crt-tube-player-meta";
  const playerTitle = document.createElement("span");
  playerTitle.className = "crt-tube-now-title";
  const playerActions = document.createElement("div");
  playerActions.className = "crt-tube-player-actions";

  const openOnYtLink = document.createElement("a");
  openOnYtLink.className = "crt-yt-chip";
  openOnYtLink.target = "_blank";
  openOnYtLink.rel = "noopener noreferrer";
  openOnYtLink.textContent = "WATCH ON YT ↗";

  const hidePlayerBtn = document.createElement("button");
  hidePlayerBtn.type = "button";
  hidePlayerBtn.className = "crt-yt-chip";
  hidePlayerBtn.textContent = "STOP VIDEO";
  hidePlayerBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    stopYouTubeVideo();
  });

  playerActions.append(openOnYtLink, hidePlayerBtn);
  playerMeta.append(playerTitle, playerActions);
  playerStage.append(ytIframe, playerMeta);

  // Scrollable Feed Grid
  const feedSectionTitle = document.createElement("div");
  feedSectionTitle.className = "crt-tube-section-label";
  feedSectionTitle.textContent = "// SCROLLABLE VIDEO FEED — CLICK ANY VIDEO TO PLAY";

  const feedGrid = document.createElement("div");
  feedGrid.className = "crt-tube-grid";

  youtubeView.append(tubeToolbar, playerStage, feedSectionTitle, feedGrid);

  // --- VIEW C: EXTERNAL WEB PAGE IFRAME VIEW ---
  const webView = document.createElement("div");
  webView.className = "crt-web-page";

  const webBanner = document.createElement("div");
  webBanner.className = "crt-web-banner";
  const webBannerText = document.createElement("span");
  webBannerText.textContent =
    "Note: Some external sites block iframe embeds — use Open New Tab if blank.";
  const webOpenExtBtn = document.createElement("a");
  webOpenExtBtn.className = "crt-yt-chip";
  webOpenExtBtn.target = "_blank";
  webOpenExtBtn.rel = "noopener noreferrer";
  webOpenExtBtn.textContent = "OPEN NEW TAB ↗";
  webBanner.append(webBannerText, webOpenExtBtn);

  const webIframe = document.createElement("iframe");
  webIframe.className = "crt-web-iframe";
  webIframe.title = "CRT Web Browser Viewport";
  webIframe.referrerPolicy = "no-referrer";
  webIframe.setAttribute(
    "sandbox",
    "allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox"
  );

  webView.append(webBanner, webIframe);

  // Subtle CRT scanline glass overlay (clicks & scroll pass right through)
  const scanlines = document.createElement("div");
  scanlines.className = "crt-yt-scanlines";
  scanlines.setAttribute("aria-hidden", "true");

  viewport.append(projectsView, youtubeView, webView, scanlines);
  shell.append(topBar, viewport);

  // Mount in 3D space aligned to supercomputer.screenMesh
  const cssObject = new CSS3DObject(shell);
  cssObject.rotation.y = Math.PI;
  cssObject.position.set(0, 0, -0.05 * CSS_SCALE);
  cssObject.visible = false;
  cssAnchor.add(cssObject);

  let active = false;
  let currentTab: BrowserTab = "projects";
  let currentVideoId: string | null = null;

  function setActiveTab(tab: BrowserTab) {
    currentTab = tab;
    projectsView.style.display = tab === "projects" ? "flex" : "none";
    youtubeView.style.display = tab === "youtube" ? "flex" : "none";
    webView.style.display = tab === "web" ? "flex" : "none";

    tabProjectsBtn.classList.toggle("is-active", tab === "projects");
    tabYouTubeBtn.classList.toggle("is-active", tab === "youtube");

    if (tab !== "youtube") {
      stopYouTubeVideo();
    }
    if (tab !== "web") {
      webIframe.src = "about:blank";
    }
  }

  function renderYouTubeFeed() {
    feedGrid.replaceChildren();
    const allItems = [...customFeedItems, ...YOUTUBE_FEED];
    const q = searchQuery.trim().toLowerCase();

    const filtered = allItems.filter((item) => {
      const catOk = activeCategory === "all" || item.category === activeCategory;
      const queryOk =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.channel.toLowerCase().includes(q) ||
        item.videoId.toLowerCase().includes(q);
      return catOk && queryOk;
    });

    if (filtered.length === 0) {
      const empty = document.createElement("div");
      empty.className = "crt-tube-empty";
      const ytSearchUrl = `https://www.youtube.com/results?search_query=${encodeURIComponent(
        searchQuery
      )}`;

      const msgLine = document.createElement("div");
      msgLine.textContent = `No matching videos in local CRT feed for "${searchQuery}".`;

      const hintLine = document.createElement("div");
      hintLine.style.marginTop = "8px";
      hintLine.textContent =
        "Paste any YouTube URL/ID above to stream directly, or:";

      const searchLink = document.createElement("a");
      searchLink.className = "crt-yt-chip";
      searchLink.href = ytSearchUrl;
      searchLink.target = "_blank";
      searchLink.rel = "noopener noreferrer";
      searchLink.textContent = `SEARCH "${searchQuery.toUpperCase()}" ON YOUTUBE ↗`;
      searchLink.style.marginTop = "8px";

      empty.append(msgLine, hintLine, searchLink);
      feedGrid.appendChild(empty);
      return;
    }

    for (const item of filtered) {
      if (!isValidYouTubeId(item.videoId)) continue;
      const card = document.createElement("button");
      card.type = "button";
      card.className = "crt-tube-card";
      if (currentVideoId === item.videoId) card.classList.add("is-playing");

      const thumbWrap = document.createElement("div");
      thumbWrap.className = "crt-tube-thumb-wrap";
      const img = document.createElement("img");
      img.className = "crt-tube-thumb";
      img.src = `https://i.ytimg.com/vi/${encodeURIComponent(
        item.videoId
      )}/hqdefault.jpg`;
      img.alt = item.title;
      img.loading = "lazy";
      const badge = document.createElement("span");
      badge.className =
        item.badge === "LIVE"
          ? "crt-tube-badge is-live"
          : "crt-tube-badge";
      badge.textContent = item.badge;
      thumbWrap.append(img, badge);

      const info = document.createElement("div");
      info.className = "crt-tube-info";
      const t = document.createElement("div");
      t.className = "crt-tube-card-title";
      t.textContent = item.title;
      const ch = document.createElement("div");
      ch.className = "crt-tube-card-ch";
      ch.textContent = item.channel;
      info.append(t, ch);

      card.append(thumbWrap, info);
      card.addEventListener("click", (e) => {
        e.stopPropagation();
        playYouTubeVideo(item.videoId, undefined, item.title);
      });
      feedGrid.appendChild(card);
    }
  }

  function sendYouTubePlayerCommand(func: string, args: unknown[] = []) {
    if (!active || !currentVideoId || !ytIframe.contentWindow) return;
    try {
      ytIframe.contentWindow.postMessage(
        JSON.stringify({ event: "command", func, args }),
        "https://www.youtube.com"
      );
    } catch {
      // Ignore cross-origin readiness timing
    }
  }

  function syncAudioUI(vol: number, isMuted: boolean) {
    volMuteBtn.textContent = isMuted || vol === 0 ? "MUTE" : "SPK";
    volMuteBtn.classList.toggle("is-muted", isMuted || vol === 0);
    volReadout.textContent = `${isMuted ? 0 : vol}%`;

    if (!active || !currentVideoId) return;
    if (isMuted || vol === 0) {
      sendYouTubePlayerCommand("mute");
    } else {
      sendYouTubePlayerCommand("unMute");
      sendYouTubePlayerCommand("setVolume", [vol]);
    }
  }

  const initAudio = getAudioState();
  syncAudioUI(initAudio.volume, initAudio.muted);
  onAudioChange(({ volume, muted }) => syncAudioUI(volume, muted));

  ytIframe.addEventListener("load", () => {
    if (!active || !currentVideoId) return;
    const st = getAudioState();
    window.setTimeout(() => syncAudioUI(st.volume, st.muted), 650);
    window.setTimeout(() => syncAudioUI(st.volume, st.muted), 1500);
  });

  function playYouTubeVideo(
    videoId: string,
    startSeconds?: number,
    label?: string
  ) {
    if (!isValidYouTubeId(videoId)) return;
    currentVideoId = videoId;
    const state = getAudioState();
    const params = new URLSearchParams({
      autoplay: "1",
      rel: "0",
      modestbranding: "1",
      playsinline: "1",
      enablejsapi: "1",
      origin: window.location.origin,
    });
    if (state.muted || state.volume === 0) params.set("mute", "1");
    if (startSeconds && startSeconds > 0) params.set("start", String(startSeconds));

    ytIframe.src = `https://www.youtube.com/embed/${encodeURIComponent(
      videoId
    )}?${params.toString()}`;
    playerStage.style.display = "flex";
    playerTitle.textContent = label || `YouTube Video [${videoId}]`;
    openOnYtLink.href = `https://www.youtube.com/watch?v=${encodeURIComponent(
      videoId
    )}`;
    addrInput.value = `ps://youtube/watch?v=${videoId}`;

    // Add custom video to top of feed if not already present
    const exists =
      YOUTUBE_FEED.some((v) => v.videoId === videoId) ||
      customFeedItems.some((v) => v.videoId === videoId);
    if (!exists) {
      customFeedItems.unshift({
        videoId,
        title: label || `Custom Stream (${videoId})`,
        channel: "Loaded via Terminal",
        category: "tech",
        badge: "CUSTOM",
      });
    }

    renderYouTubeFeed();
    youtubeView.scrollTo({ top: 0, behavior: "smooth" });
  }

  function stopYouTubeVideo() {
    currentVideoId = null;
    ytIframe.src = "about:blank";
    playerStage.style.display = "none";
    renderYouTubeFeed();
  }

  function showShell() {
    active = true;
    cssObject.visible = true;
    cssRenderer.domElement.style.display = "block";
    document.documentElement.dataset.youtubeOpen = "true";

    const textarea = document.getElementById("textarea");
    if (
      textarea instanceof HTMLInputElement ||
      textarea instanceof HTMLTextAreaElement
    ) {
      textarea.blur();
    }
    onOpen?.();
  }

  function openProjects() {
    showShell();
    setActiveTab("projects");
    addrInput.value = "ps://projects";
    projectsView.scrollTop = 0;
  }

  function openYouTube(videoId?: string, startSeconds?: number, label?: string) {
    showShell();
    setActiveTab("youtube");
    renderYouTubeFeed();
    if (videoId) {
      playYouTubeVideo(videoId, startSeconds, label);
    } else {
      addrInput.value = "ps://youtube";
    }
  }

  function openUrl(rawUrl: string, title?: string) {
    const trimmed = rawUrl.trim();
    if (!trimmed) {
      openProjects();
      return;
    }
    if (trimmed === "ps://projects" || trimmed.toLowerCase() === "projects") {
      openProjects();
      return;
    }
    if (trimmed === "ps://youtube" || trimmed.toLowerCase() === "youtube") {
      openYouTube();
      return;
    }

    // If user entered a YouTube URL or video ID, open inside our full YouTube hub!
    const ytTarget = extractYouTubeTarget(trimmed);
    if (ytTarget) {
      openYouTube(ytTarget.videoId, ytTarget.startSeconds, ytTarget.label);
      return;
    }

    const safeUrl = sanitizeHttpUrl(trimmed);
    if (!safeUrl) {
      addrInput.classList.add("is-invalid");
      window.setTimeout(() => addrInput.classList.remove("is-invalid"), 800);
      if (active && currentTab === "web") {
        webBannerText.textContent =
          "Blocked invalid or unsupported URL (only http:// and https:// links are allowed).";
        webIframe.src = "about:blank";
        webOpenExtBtn.removeAttribute("href");
      }
      return;
    }

    showShell();
    setActiveTab("web");
    addrInput.value = safeUrl;
    webOpenExtBtn.href = safeUrl;
    webBannerText.textContent = title
      ? `${title} — if site blocks iframe embed, click Open New Tab ↗`
      : "External web preview — if site blocks iframe embed, click Open New Tab ↗";
    webIframe.src = safeUrl;
  }

  function close() {
    if (!active) return;
    active = false;
    stopYouTubeVideo();
    webIframe.src = "about:blank";
    cssObject.visible = false;
    cssRenderer.domElement.style.display = "none";
    document.documentElement.dataset.youtubeOpen = "false";
    onClose?.();
  }

  // Wire tab buttons & forms
  tabProjectsBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    openProjects();
  });
  tabYouTubeBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    openYouTube();
  });

  addrForm.addEventListener("submit", (e) => {
    e.preventDefault();
    e.stopPropagation();
    openUrl(addrInput.value);
    addrInput.blur();
  });

  tubeSearchInput.addEventListener("input", () => {
    searchQuery = tubeSearchInput.value;
    renderYouTubeFeed();
  });

  tubeSearchForm.addEventListener("submit", (e) => {
    e.preventDefault();
    e.stopPropagation();
    const val = tubeSearchInput.value.trim();
    if (!val) return;
    const ytTarget = extractYouTubeTarget(val);
    if (ytTarget) {
      playYouTubeVideo(ytTarget.videoId, ytTarget.startSeconds, ytTarget.label);
      tubeSearchInput.value = "";
      searchQuery = "";
      tubeSearchInput.blur();
    } else {
      searchQuery = val;
      renderYouTubeFeed();
    }
  });

  // Listen to terminal `youtube` / `yt` commands
  window.addEventListener("crt-youtube-command", (ev: Event) => {
    const detail = (ev as CustomEvent<YouTubeCommandDetail>).detail;
    if (!detail) return;
    if (detail.action === "play") {
      openYouTube(detail.videoId, detail.startSeconds, detail.label);
    } else if (detail.action === "browse") {
      openYouTube();
    } else if (detail.action === "stop") {
      close();
    }
  });

  // Listen to terminal `browser` / `projects` / `open` commands
  window.addEventListener("crt-browser-command", (ev: Event) => {
    const detail = (ev as CustomEvent<BrowserCommandDetail>).detail;
    if (!detail) return;
    if (detail.action === "open") {
      openUrl(detail.target || "ps://projects");
    } else if (detail.action === "close") {
      close();
    }
  });

  window.addEventListener("keydown", (e) => {
    if (active && e.key === "Escape") {
      e.preventDefault();
      close();
    }
  });

  function resize(w: number, h: number) {
    cssCamera.aspect = w / h;
    cssCamera.updateProjectionMatrix();
    cssRenderer.setSize(w, h);
  }

  function tick(
    camera: THREE.PerspectiveCamera,
    computerGroup: THREE.Group,
    scrollOpacity: number,
    powerLevel: number
  ) {
    if (!active) return;

    const pwr = Math.max(0, Math.min(1, powerLevel));
    const isVisible = scrollOpacity > 0.05 && pwr > 0.04;

    cssRenderer.domElement.style.opacity = `${scrollOpacity}`;
    cssRenderer.domElement.style.visibility = isVisible ? "visible" : "hidden";
    shell.style.pointerEvents = isVisible ? "auto" : "none";

    if (!isVisible) return;

    if (pwr < 0.995) {
      const vPhase = Math.max(0, Math.min(1, (pwr - 0.42) / 0.58));
      const hPhase = Math.max(0, Math.min(1, pwr / 0.42));
      const vScale = 0.02 + 0.98 * (vPhase * vPhase * (3 - 2 * vPhase));
      const hScale = 0.02 + 0.98 * (hPhase * hPhase);
      viewport.style.transform = `scale(${hScale.toFixed(3)}, ${vScale.toFixed(
        3
      )})`;
      topBar.style.opacity = `${Math.min(1, vPhase * 1.4)}`;
    } else {
      viewport.style.transform = "";
      topBar.style.opacity = "1";
    }

    cssCamera.fov = camera.fov;
    cssCamera.aspect = camera.aspect;
    cssCamera.position.copy(camera.position).multiplyScalar(CSS_SCALE);
    cssCamera.quaternion.copy(camera.quaternion);
    cssCamera.updateProjectionMatrix();

    cssAnchor.position.copy(computerGroup.position).multiplyScalar(CSS_SCALE);
    cssAnchor.quaternion.copy(computerGroup.quaternion);

    cssRenderer.render(cssScene, cssCamera);
  }

  renderYouTubeFeed();

  return {
    openProjects,
    openYouTube,
    openUrl,
    close,
    isActive: () => active,
    isStreamingAudio: () => active && currentVideoId !== null,
    resize,
    tick,
  };
}
