import { I18N } from "./i18n.js";
import { BGS, CATS, drawReinaIcon } from "./icon-studio.js";

const REPO = "Reina-Agent/Reina";
const FALLBACK_VERSION = "v0.0.34";

const CLI_COMMANDS = {
  unix: "curl -fsSL https://github.com/Reina-Agent/Reina/releases/latest/download/install.sh | sh",
  win: "irm https://github.com/Reina-Agent/Reina/releases/latest/download/install.ps1 | iex",
};

const state = {
  lang: detectInitialLang(),
  os: detectVisitorOS(),
  release: buildFallbackRelease(FALLBACK_VERSION),
  cliTab: "unix",
  dwTab: "dag",
  permState: null,
  icon: { style: "portrait", cat: "white", bg: "candy" },
  dagTimerIds: [],
};

function detectInitialLang() {
  const param = new URLSearchParams(window.location.search).get("lang");
  if (param === "en" || param === "zh") return param;
  try {
    const saved = localStorage.getItem("reina-site-lang");
    if (saved === "en" || saved === "zh") return saved;
  } catch {
    // ignore storage errors
  }
  return "zh";
}

function detectVisitorOS() {
  const ua = `${navigator.userAgent} ${navigator.platform || ""}`.toLowerCase();
  if (ua.includes("win")) return "win";
  if (ua.includes("mac") || ua.includes("iphone") || ua.includes("ipad")) return "mac";
  if (ua.includes("linux")) return "linux";
  return "mac";
}

function buildFallbackRelease(tag) {
  const clean = tag.replace(/^v/, "");
  const base = `https://github.com/${REPO}/releases/download/${tag}`;
  return {
    tag,
    htmlUrl: `https://github.com/${REPO}/releases/tag/${tag}`,
    macDmg: `${base}/Reina-${clean}-mac-arm64.dmg`,
    macZip: `${base}/Reina-${clean}-mac-arm64.zip`,
    winExe: `${base}/Reina-${clean}-win-x64.exe`,
    winPortable: `${base}/Reina-${clean}-portable-x64.exe`,
  };
}

function t(key) {
  return I18N[state.lang]?.[key] ?? I18N.zh[key] ?? key;
}

/* ---------- Bilingual Translation ---------- */

function applyLanguage() {
  document.documentElement.lang = state.lang === "zh" ? "zh-CN" : "en";
  document.title = t("pageTitle");
  const desc = document.querySelector('meta[name="description"]');
  if (desc) desc.setAttribute("content", t("pageDesc"));

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (key) el.textContent = t(key);
  });

  document.querySelectorAll("[data-i18n-html]").forEach((el) => {
    const key = el.getAttribute("data-i18n-html");
    if (key) el.innerHTML = t(key);
  });

  document.querySelectorAll("[data-lang-btn]").forEach((btn) => {
    const active = btn.getAttribute("data-lang-btn") === state.lang;
    btn.classList.toggle("is-active", active);
    btn.setAttribute("aria-pressed", String(active));
  });

  updateReleaseBindings();
  updatePermissionResult();
  renderIconStudioControls();
  updateDesktopWindowHeader();
}

function setLanguage(lang) {
  if (lang !== "zh" && lang !== "en") return;
  state.lang = lang;
  try {
    localStorage.setItem("reina-site-lang", lang);
  } catch {
    // ignore
  }
  applyLanguage();
}

/* ---------- Live GitHub Releases & Stars ---------- */

function updateReleaseBindings() {
  const r = state.release;
  document.querySelectorAll("[data-version-text]").forEach((el) => {
    el.textContent = r.tag;
  });

  const primaryCta = document.getElementById("heroPrimaryDownload");
  const primaryLabel = document.getElementById("heroPrimaryDownloadLabel");
  if (primaryCta && primaryLabel) {
    if (state.os === "win") {
      primaryCta.href = r.winExe;
      primaryLabel.textContent = `${t("heroDownloadWin")} · ${r.tag}`;
    } else if (state.os === "linux") {
      primaryCta.href = "#cli";
      primaryLabel.textContent = t("heroCliBtn");
    } else {
      primaryCta.href = r.macDmg;
      primaryLabel.textContent = `${t("heroDownloadMac")} · ${r.tag}`;
    }
  }

  const macDmgBtn = document.getElementById("dlMacDmg");
  const macZipBtn = document.getElementById("dlMacZip");
  const winExeBtn = document.getElementById("dlWinExe");
  const winPortBtn = document.getElementById("dlWinPortable");

  if (macDmgBtn) macDmgBtn.href = r.macDmg;
  if (macZipBtn) macZipBtn.href = r.macZip;
  if (winExeBtn) winExeBtn.href = r.winExe;
  if (winPortBtn) winPortBtn.href = r.winPortable;

  // Highlight recommended OS card
  document.querySelectorAll("[data-dl-os]").forEach((card) => {
    const match = card.getAttribute("data-dl-os") === state.os;
    card.classList.toggle("is-recommended", match);
    const badge = card.querySelector(".dl-card__rec");
    if (badge) badge.hidden = !match;
  });
}

async function fetchGitHubLive() {
  try {
    const [relRes, repoRes] = await Promise.all([
      fetch(`https://api.github.com/repos/${REPO}/releases/latest`, {
        headers: { Accept: "application/vnd.github+json" },
      }),
      fetch(`https://api.github.com/repos/${REPO}`, {
        headers: { Accept: "application/vnd.github+json" },
      }),
    ]);

    if (relRes.ok) {
      const data = await relRes.json();
      if (data?.tag_name) {
        const next = buildFallbackRelease(data.tag_name);
        const assets = Array.isArray(data.assets) ? data.assets : [];
        const find = (re) => assets.find((a) => re.test(a.name))?.browser_download_url;
        next.macDmg = find(/mac.*\.dmg$/i) || next.macDmg;
        next.macZip = find(/mac.*\.zip$/i) || next.macZip;
        next.winExe = find(/win.*x64\.exe$/i) || next.winExe;
        next.winPortable = find(/portable.*\.exe$/i) || next.winPortable;
        next.htmlUrl = data.html_url || next.htmlUrl;
        state.release = next;
        updateReleaseBindings();
      }
    }

    if (repoRes.ok) {
      const repo = await repoRes.json();
      if (typeof repo?.stargazers_count === "number") {
        const starEl = document.getElementById("ghStarCount");
        if (starEl) {
          starEl.textContent = `★ ${repo.stargazers_count.toLocaleString()}`;
          starEl.hidden = false;
        }
      }
    }
  } catch {
    // Graceful fallback already populated
  }
}

/* ---------- Interactive Desktop Window Showcase ---------- */

function updateDesktopWindowHeader() {
  const titleEl = document.getElementById("dwHeaderTitle");
  const chipEl = document.getElementById("dwHeaderChip");
  const map = {
    dag: ["dwHeaderDag", "dwChipDag"],
    workspace: ["dwHeaderWs", "dwChipWs"],
    perm: ["dwHeaderPerm", "dwChipPerm"],
    demo: ["dwHeaderDemo", "dwChipDemo"],
  };
  const [tk, ck] = map[state.dwTab] || map.dag;
  if (titleEl) titleEl.textContent = t(tk);
  if (chipEl) chipEl.textContent = t(ck);
}

function setDesktopTab(tabId) {
  state.dwTab = tabId;
  document.querySelectorAll("[data-dw-tab]").forEach((btn) => {
    const active = btn.getAttribute("data-dw-tab") === tabId;
    btn.classList.toggle("is-active", active);
    btn.setAttribute("aria-selected", String(active));
  });
  document.querySelectorAll("[data-dw-panel]").forEach((panel) => {
    panel.classList.toggle("is-active", panel.getAttribute("data-dw-panel") === tabId);
  });
  updateDesktopWindowHeader();
}

function replayDagAnimation() {
  state.dagTimerIds.forEach((id) => clearTimeout(id));
  state.dagTimerIds = [];

  const nodes = Array.from(document.querySelectorAll("[data-dag-node]"));
  const gate = document.getElementById("dagGate");
  if (!nodes.length) return;

  const setNode = (node, status) => {
    node.classList.remove("is-running", "is-done");
    const st = node.querySelector(".dag-node__state");
    if (status === "running") {
      node.classList.add("is-running");
      if (st) st.textContent = t("dagStateRun");
    } else if (status === "done") {
      node.classList.add("is-done");
      if (st) st.textContent = t("dagStateDone");
    } else {
      if (st) st.textContent = t("dagStateWait");
    }
  };

  setNode(nodes[0], "running");
  setNode(nodes[1], "running");
  setNode(nodes[2], "wait");
  if (gate) gate.style.opacity = "0.45";

  state.dagTimerIds.push(
    setTimeout(() => setNode(nodes[0], "done"), 650),
    setTimeout(() => {
      setNode(nodes[1], "done");
      setNode(nodes[2], "running");
    }, 1150),
    setTimeout(() => {
      setNode(nodes[2], "done");
      if (gate) gate.style.opacity = "1";
    }, 1850)
  );
}

function updatePermissionResult() {
  const out = document.getElementById("permResult");
  if (!out) return;
  if (!state.permState) {
    out.classList.remove("is-visible", "is-denied");
    out.textContent = "";
    return;
  }
  out.classList.add("is-visible");
  const denied = state.permState === "denied";
  out.classList.toggle("is-denied", denied);
  out.textContent = denied ? t("permDeniedOut") : t("permApprovedOut");
}

/* ---------- CLI Tabs & Clipboard ---------- */

function setCliTab(tab) {
  state.cliTab = tab;
  document.querySelectorAll("[data-cli-tab]").forEach((btn) => {
    const active = btn.getAttribute("data-cli-tab") === tab;
    btn.classList.toggle("is-active", active);
    btn.setAttribute("aria-selected", String(active));
  });
  const cmdEl = document.getElementById("cliInstallCmd");
  if (cmdEl) cmdEl.textContent = CLI_COMMANDS[tab] || CLI_COMMANDS.unix;
}

async function copyText(text, triggerBtn) {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    document.execCommand("copy");
    ta.remove();
  }
  if (!triggerBtn) return;
  triggerBtn.classList.add("is-copied");
  const prevTitle = triggerBtn.getAttribute("aria-label") || "";
  triggerBtn.setAttribute("aria-label", t("copiedToast"));
  setTimeout(() => {
    triggerBtn.classList.remove("is-copied");
    triggerBtn.setAttribute("aria-label", prevTitle);
  }, 1600);
}

/* ---------- Interactive Reina Pixel-Cat Icon Studio ---------- */

function renderIconStudioCanvas() {
  const canvas = document.getElementById("iconStudioCanvas");
  if (!canvas) return;
  drawReinaIcon(canvas, state.icon);

  const caption = document.getElementById("iconStudioCaption");
  if (caption) {
    const cat = CATS.find((c) => c.id === state.icon.cat);
    const bg = BGS.find((b) => b.id === state.icon.bg);
    const st = state.icon.style === "portrait" ? t("studioPortrait") : t("studioFull");
    const cn = state.lang === "zh" ? cat?.zh : cat?.en;
    const bn = state.lang === "zh" ? bg?.zh : bg?.en;
    caption.textContent = `${st} · ${cn} × ${bn}`;
  }
}

function renderIconStudioControls() {
  const catWrap = document.getElementById("studioCatSwatches");
  const bgWrap = document.getElementById("studioBgSwatches");
  const styleWrap = document.getElementById("studioStyleToggle");

  if (catWrap) {
    catWrap.innerHTML = CATS.map(
      (c) => `<button type="button" class="swatch-btn ${
        state.icon.cat === c.id ? "is-active" : ""
      }" data-studio-cat="${c.id}"><span class="swatch-dot" style="background:${c.dot}"></span>${
        state.lang === "zh" ? c.zh : c.en
      }</button>`
    ).join("");
  }

  if (bgWrap) {
    bgWrap.innerHTML = BGS.map(
      (b) => `<button type="button" class="swatch-btn ${
        state.icon.bg === b.id ? "is-active" : ""
      }" data-studio-bg="${b.id}"><span class="swatch-dot" style="background:${b.dot}"></span>${
        state.lang === "zh" ? b.zh : b.en
      }</button>`
    ).join("");
  }

  if (styleWrap) {
    styleWrap.innerHTML = [
      { id: "portrait", label: t("studioPortrait") },
      { id: "full", label: t("studioFull") },
    ]
      .map(
        (s) => `<button type="button" class="swatch-btn ${
          state.icon.style === s.id ? "is-active" : ""
        }" data-studio-style="${s.id}">${s.label}</button>`
      )
      .join("");
  }

  renderIconStudioCanvas();
}

function exportStudioPng() {
  const out = document.createElement("canvas");
  out.width = 512;
  out.height = 512;
  drawReinaIcon(out, state.icon);
  const a = document.createElement("a");
  a.download = `reina-${state.icon.style}-${state.icon.cat}-${state.icon.bg}.png`;
  a.href = out.toDataURL("image/png");
  a.click();
}

/* ---------- Live Clock, Header Scroll, Reveals & Mobile Drawer ---------- */

function updateMenubarClock() {
  const el = document.getElementById("menubarClock");
  if (!el) return;
  const now = new Date();
  const hh = String(now.getHours()).padStart(2, "0");
  const mm = String(now.getMinutes()).padStart(2, "0");
  el.textContent = `${hh}:${mm}`;
}

function initReveals() {
  const els = Array.from(document.querySelectorAll("[data-reveal]"));
  if (!("IntersectionObserver" in window)) {
    els.forEach((el) => el.classList.add("is-visible"));
    return;
  }
  const revealVisible = () => {
    const vh = window.innerHeight || 900;
    els.forEach((el) => {
      if (el.classList.contains("is-visible")) return;
      const rect = el.getBoundingClientRect();
      if (rect.top < vh + 40) el.classList.add("is-visible");
    });
  };
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.01, rootMargin: "0px 0px 40px 0px" }
  );
  els.forEach((el) => io.observe(el));
  window.addEventListener("scroll", revealVisible, { passive: true });
  revealVisible();
}

function initEvents() {
  // Language switcher
  document.addEventListener("click", (e) => {
    const langBtn = e.target.closest("[data-lang-btn]");
    if (langBtn) {
      setLanguage(langBtn.getAttribute("data-lang-btn"));
      return;
    }

    const dwTab = e.target.closest("[data-dw-tab]");
    if (dwTab) {
      setDesktopTab(dwTab.getAttribute("data-dw-tab"));
      return;
    }

    const cliTab = e.target.closest("[data-cli-tab]");
    if (cliTab) {
      setCliTab(cliTab.getAttribute("data-cli-tab"));
      return;
    }

    const sCat = e.target.closest("[data-studio-cat]");
    if (sCat) {
      state.icon.cat = sCat.getAttribute("data-studio-cat");
      renderIconStudioControls();
      return;
    }

    const sBg = e.target.closest("[data-studio-bg]");
    if (sBg) {
      state.icon.bg = sBg.getAttribute("data-studio-bg");
      renderIconStudioControls();
      return;
    }

    const sStyle = e.target.closest("[data-studio-style]");
    if (sStyle) {
      state.icon.style = sStyle.getAttribute("data-studio-style");
      renderIconStudioControls();
      return;
    }
  });

  // Replay DAG
  document.getElementById("dagReplayBtn")?.addEventListener("click", replayDagAnimation);

  // Permission interactive buttons
  document.getElementById("permAllowBtn")?.addEventListener("click", () => {
    state.permState = "approved";
    updatePermissionResult();
  });
  document.getElementById("permDenyBtn")?.addEventListener("click", () => {
    state.permState = "denied";
    updatePermissionResult();
  });

  // CLI copy button
  document.getElementById("cliCopyBtn")?.addEventListener("click", (e) => {
    copyText(CLI_COMMANDS[state.cliTab], e.currentTarget);
  });

  // Download section CLI shortcut
  document.getElementById("dlCliCopyBtn")?.addEventListener("click", (e) => {
    const cmd = state.os === "win" ? CLI_COMMANDS.win : CLI_COMMANDS.unix;
    setCliTab(state.os === "win" ? "win" : "unix");
    copyText(cmd, e.currentTarget);
    const span = e.currentTarget.querySelector("span");
    if (span) {
      const prev = span.textContent;
      span.textContent = `${t("copiedToast")} ✓`;
      setTimeout(() => {
        span.textContent = prev;
      }, 1600);
    }
  });

  // Export studio PNG
  document.getElementById("studioExportBtn")?.addEventListener("click", exportStudioPng);

  // Sticky header shadow
  const header = document.getElementById("siteHeader");
  const onScroll = () => {
    if (header) header.classList.toggle("is-scrolled", window.scrollY > 12);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Mobile drawer
  const drawer = document.getElementById("mobileDrawer");
  const openBtn = document.getElementById("drawerOpenBtn");
  const closeBtn = document.getElementById("drawerCloseBtn");
  const toggleDrawer = (open) => {
    if (!drawer) return;
    drawer.classList.toggle("is-open", open);
    document.body.classList.toggle("drawer-open", open);
    openBtn?.setAttribute("aria-expanded", String(open));
  };
  openBtn?.addEventListener("click", () => toggleDrawer(true));
  closeBtn?.addEventListener("click", () => toggleDrawer(false));
  drawer?.querySelectorAll("a").forEach((a) => {
    a.addEventListener("click", () => toggleDrawer(false));
  });
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") toggleDrawer(false);
  });
}

/* ---------- Boot ---------- */

function init() {
  setCliTab(state.os === "win" ? "win" : "unix");
  applyLanguage();
  setDesktopTab("dag");
  updateMenubarClock();
  setInterval(updateMenubarClock, 30_000);
  initEvents();
  initReveals();
  fetchGitHubLive();
}

init();
