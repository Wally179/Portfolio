/* =========================================
   TERMINAL ANIMATION (Apenas na Home)
   ========================================= */
const terminalContent = [
  { text: "git checkout main", type: "input" },
  {
    text: "Already on 'main' — workspace ready",
    type: "output",
    class: "info-text",
  },
  { text: "pnpm test --run", type: "input" },
  {
    text: "Running Vitest & Cypress suites...",
    type: "spinner",
    doneText: "Suites ready (3/3 workspaces)",
    duration: 750,
  },
  {
    text: "✔ MAYA LMS Multi-Tenant & RBAC",
    type: "output",
    class: "success-text",
    delay: 260,
  },
  {
    text: "✔ NaQuadra Monorepo (@naquadra/types)",
    type: "output",
    class: "success-text",
    delay: 260,
  },
  {
    text: "✔ Nuuvallace Catalog & Cart (17 tests)",
    type: "output",
    class: "success-text",
    delay: 260,
  },
  { text: "pnpm build", type: "input" },
  {
    text: "Building bundle",
    type: "progress",
    duration: 850,
  },
  {
    text: "Compiled cleanly with 0 warnings",
    type: "output",
    class: "info-text",
  },
  {
    text: "System Online 🚀",
    type: "output",
    class: "success-text font-bold",
  },
];

let terminalRunId = 0;

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

async function typeWriter(text, element, runId, speed = 32) {
  for (let i = 0; i < text.length; i++) {
    if (runId !== terminalRunId) return;
    element.textContent += text.charAt(i);
    await sleep(speed);
  }
}

async function runSpinnerLine(container, line, runId) {
  const frames = ["⠋", "⠙", "⠹", "⠸", "⠼", "⠴", "⠦", "⠧", "⠇", "⠏"];
  const lineDiv = document.createElement("div");
  lineDiv.className = "terminal-line mb-1 terminal-output";
  container.appendChild(lineDiv);

  const steps = Math.max(6, Math.round((line.duration || 700) / 80));
  for (let i = 0; i < steps; i++) {
    if (runId !== terminalRunId) return;
    lineDiv.textContent = `${frames[i % frames.length]} ${line.text}`;
    container.scrollTop = container.scrollHeight;
    await sleep(80);
  }

  if (runId !== terminalRunId) return;
  lineDiv.textContent = line.doneText || line.text;
}

async function runProgressLine(container, line, runId) {
  const lineDiv = document.createElement("div");
  lineDiv.className = "terminal-line mb-1 info-text";
  container.appendChild(lineDiv);

  const totalBlocks = 12;
  const stepMs = Math.max(45, Math.round((line.duration || 800) / totalBlocks));
  for (let i = 1; i <= totalBlocks; i++) {
    if (runId !== terminalRunId) return;
    const filled = "█".repeat(i);
    const empty = "░".repeat(totalBlocks - i);
    const pct = Math.round((i / totalBlocks) * 100);
    lineDiv.textContent = `${line.text} [${filled}${empty}] ${pct}%`;
    container.scrollTop = container.scrollHeight;
    await sleep(stepMs);
  }
}

function appendTerminalLine(container, line) {
  const lineDiv = document.createElement("div");
  lineDiv.className = "terminal-line mb-1";

  if (line.type === "input") {
    const prompt = document.createElement("span");
    prompt.className = "command-prompt";
    prompt.textContent = "➜ ~";
    lineDiv.appendChild(prompt);

    const textSpan = document.createElement("span");
    textSpan.className = "terminal-output";
    lineDiv.appendChild(textSpan);
    container.appendChild(lineDiv);
    return textSpan;
  }

  lineDiv.className += " " + (line.class || "terminal-output");
  lineDiv.textContent = line.text;
  container.appendChild(lineDiv);
  return null;
}

function appendCursorLine(container) {
  const cursorLine = document.createElement("div");
  cursorLine.className = "terminal-line";

  const prompt = document.createElement("span");
  prompt.className = "command-prompt";
  prompt.textContent = "➜ ~";

  const cursor = document.createElement("span");
  cursor.className =
    "w-2 h-4 bg-emerald-500 animate-cursor inline-block ml-1";
  cursor.setAttribute("aria-hidden", "true");

  cursorLine.appendChild(prompt);
  cursorLine.appendChild(cursor);
  container.appendChild(cursorLine);
}

async function runTerminal() {
  const container = document.getElementById("terminal-body");
  if (!container) return;

  const runId = ++terminalRunId;
  container.innerHTML = "";

  for (const line of terminalContent) {
    if (runId !== terminalRunId) return;

    if (line.type === "input") {
      const textSpan = appendTerminalLine(container, line);
      if (textSpan) {
        await typeWriter(line.text, textSpan, runId);
      }
      await sleep(280);
    } else if (line.type === "spinner") {
      await runSpinnerLine(container, line, runId);
      await sleep(180);
    } else if (line.type === "progress") {
      await runProgressLine(container, line, runId);
      await sleep(220);
    } else {
      appendTerminalLine(container, line);
      await sleep(line.delay ?? 320);
    }

    container.scrollTop = container.scrollHeight;
  }

  if (runId !== terminalRunId) return;
  appendCursorLine(container);
  container.scrollTop = container.scrollHeight;
}

document.addEventListener("DOMContentLoaded", () => {
  setTimeout(runTerminal, 450);

  const replayBtn = document.getElementById("terminal-replay");
  if (replayBtn) {
    replayBtn.addEventListener("click", () => {
      runTerminal();
    });
  }
});

/* =========================================
   USER-CONTROLLED PROJECT TABS (Desktop) & STACKED CARDS (Mobile)
   Sem scroll hijack — controle por abas, setas, dots ou teclado.
   ========================================= */
const projectIds = ["maya", "bloom", "naquadra", "nuuvallace", "ondenadanasce", "ondafinance"];
const desktopMediaQuery = window.matchMedia("(min-width: 768px)");
let activeProjectIndex = 0;

function selectProject(index) {
  const safeIndex =
    ((index % projectIds.length) + projectIds.length) % projectIds.length;
  activeProjectIndex = safeIndex;
  const isDesktop = desktopMediaQuery.matches;

  projectIds.forEach((id, idx) => {
    const content = document.getElementById(`content-${id}`);
    const tab = document.getElementById(`tab-${id}`);
    const dot = document.getElementById(`dot-${idx}`);
    if (!content) return;

    if (!isDesktop) {
      content.removeAttribute("inert");
      content.setAttribute("aria-hidden", "false");
      return;
    }

    const isActive = idx === safeIndex;

    if (isActive) {
      content.classList.remove("md:hidden");
      content.classList.add("md:grid");
      content.removeAttribute("inert");
      content.setAttribute("aria-hidden", "false");
    } else {
      content.classList.add("md:hidden");
      content.classList.remove("md:grid");
      content.setAttribute("inert", "");
      content.setAttribute("aria-hidden", "true");
    }

    if (tab) {
      tab.classList.toggle("active", isActive);
      tab.classList.toggle("text-white", isActive);
      tab.classList.toggle("text-slate-400", !isActive);
      tab.setAttribute("aria-selected", String(isActive));
      tab.setAttribute("tabindex", isActive ? "0" : "-1");
    }

    if (dot) {
      dot.classList.toggle("bg-emerald-400", isActive);
      dot.classList.toggle("bg-slate-600", !isActive);
      if (isActive) dot.setAttribute("aria-current", "true");
      else dot.removeAttribute("aria-current");
    }
  });

  const counterEl = document.getElementById("project-counter");
  if (counterEl) {
    counterEl.textContent = `0${safeIndex + 1} / 0${projectIds.length}`;
  }

  const progressBar = document.getElementById("project-progress");
  if (progressBar) {
    const pct = ((safeIndex + 1) / projectIds.length) * 100;
    progressBar.style.width = `${pct}%`;
  }

  try {
    sessionStorage.setItem("activeProject", projectIds[safeIndex]);
  } catch {
    // sessionStorage indisponível
  }
}

window.selectProject = selectProject;

/* =========================================
   SCROLLSPY (Indicador de seção ativa na Navbar)
   ========================================= */
function initScrollSpy() {
  const sectionIds = ["about", "projects", "journey", "arsenal"];
  const navLinks = new Map();

  sectionIds.forEach((id) => {
    const link = document.querySelector(`#navbar a[href="#${id}"]`);
    if (link) navLinks.set(id, link);
  });

  if (!navLinks.size || !("IntersectionObserver" in window)) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const activeId = entry.target.id;
        navLinks.forEach((link, id) => {
          const isMatch = id === activeId;
          link.classList.toggle("nav-link-active", isMatch);
          if (isMatch) link.setAttribute("aria-current", "location");
          else link.removeAttribute("aria-current");
        });
      });
    },
    { rootMargin: "-30% 0px -55% 0px", threshold: 0 }
  );

  sectionIds.forEach((id) => {
    const el = document.getElementById(id);
    if (el) observer.observe(el);
  });
}

/* =========================================
   COPY EMAIL MICRO-INTERACTION
   ========================================= */
function initCopyEmail() {
  const copyBtn = document.getElementById("copy-email-btn");
  if (!copyBtn) return;

  const email = copyBtn.getAttribute("data-email") || "wallace-179@hotmail.com";
  const label = document.getElementById("copy-email-label");
  const icon = copyBtn.querySelector("i");
  let resetTimer = null;

  copyBtn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      const tmp = document.createElement("textarea");
      tmp.value = email;
      tmp.style.position = "fixed";
      tmp.style.opacity = "0";
      document.body.appendChild(tmp);
      tmp.select();
      document.execCommand("copy");
      document.body.removeChild(tmp);
    }

    const lang = document.documentElement.lang.startsWith("en") ? "en" : "pt";
    const copiedText = lang === "en" ? "Email copied!" : "E-mail copiado!";

    if (label) label.textContent = copiedText;
    if (icon) {
      icon.classList.remove("fa-copy");
      icon.classList.add("fa-check");
    }

    clearTimeout(resetTimer);
    resetTimer = setTimeout(() => {
      if (label) label.textContent = email;
      if (icon) {
        icon.classList.remove("fa-check");
        icon.classList.add("fa-copy");
      }
    }, 2200);
  });
}

function getInitialProjectIndex() {
  try {
    const params = new URLSearchParams(window.location.search);
    const fromQuery = params.get("project");
    if (fromQuery) {
      const qIdx = projectIds.indexOf(fromQuery.toLowerCase());
      if (qIdx !== -1) return qIdx;
    }
    const saved = sessionStorage.getItem("activeProject");
    if (saved) {
      const sIdx = projectIds.indexOf(saved);
      if (sIdx !== -1) return sIdx;
    }
  } catch {
    // sessionStorage indisponível em contextos restritos
  }
  return 0;
}

desktopMediaQuery.addEventListener("change", () => {
  selectProject(activeProjectIndex);
});

document.addEventListener("DOMContentLoaded", () => {
  selectProject(getInitialProjectIndex());
  initScrollSpy();
  initCopyEmail();

  const prevBtn = document.getElementById("project-prev");
  const nextBtn = document.getElementById("project-next");
  if (prevBtn) prevBtn.addEventListener("click", () => selectProject(activeProjectIndex - 1));
  if (nextBtn) nextBtn.addEventListener("click", () => selectProject(activeProjectIndex + 1));

  // Navegação por setas nas abas (WAI-ARIA Tabs)
  const tablist = document.getElementById("projects-tablist");
  if (tablist) {
    tablist.addEventListener("keydown", (e) => {
      if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
      e.preventDefault();
      const next =
        e.key === "ArrowRight"
          ? (activeProjectIndex + 1) % projectIds.length
          : (activeProjectIndex - 1 + projectIds.length) % projectIds.length;
      selectProject(next);
      const nextTab = document.getElementById(`tab-${projectIds[next]}`);
      if (nextTab) nextTab.focus();
    });
  }
});
