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
  { text: "Running Vitest & Cypress suites...", type: "output" },
  {
    text: "✔ NaQuadra Monorepo (@naquadra/types)",
    type: "output",
    class: "success-text",
  },
  {
    text: "✔ Nuuvallace Catalog & Cart Store",
    type: "output",
    class: "success-text",
  },
  {
    text: "✔ Onda Finance MSW & Zod Flows",
    type: "output",
    class: "success-text",
  },
  { text: "pnpm build", type: "input" },
  {
    text: "Compiled cleanly with 0 warnings",
    type: "output",
    class: "info-text",
  },
  { text: "System Online 🚀", type: "output", class: "success-text font-bold" },
];

const reducedMotionQuery = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
);

async function typeWriter(text, element, speed = 28) {
  for (let i = 0; i < text.length; i++) {
    element.textContent += text.charAt(i);
    await new Promise((r) => setTimeout(r, speed));
  }
}

function appendTerminalLine(container, line, instant = false) {
  const lineDiv = document.createElement("div");
  lineDiv.className = "terminal-line mb-1";

  if (line.type === "input") {
    const prompt = document.createElement("span");
    prompt.className = "command-prompt";
    prompt.textContent = "➜ ~";
    lineDiv.appendChild(prompt);

    const textSpan = document.createElement("span");
    textSpan.className = "terminal-output";
    if (instant) textSpan.textContent = line.text;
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

  if (reducedMotionQuery.matches) {
    for (const line of terminalContent) {
      appendTerminalLine(container, line, true);
    }
    appendCursorLine(container);
    container.scrollTop = container.scrollHeight;
    return;
  }

  for (const line of terminalContent) {
    const textSpan = appendTerminalLine(container, line, false);
    if (textSpan) {
      await typeWriter(line.text, textSpan);
    }
    await new Promise((r) => setTimeout(r, 320));
    container.scrollTop = container.scrollHeight;
  }

  appendCursorLine(container);
}

setTimeout(runTerminal, 600);

/* =========================================
   STICKY SCROLL PROJECTS (Desktop) & STACKED CARDS (Mobile)
   ========================================= */
const projectIds = ["maya", "bloom", "naquadra", "nuuvallace", "ondafinance"];
const desktopMediaQuery = window.matchMedia("(min-width: 768px)");
let lastActiveIndex = -1;

function updateProjectUI(activeIndex, force = false) {
  const isDesktop = desktopMediaQuery.matches;

  // No mobile, todos os cards ficam empilhados e acessíveis (sem inert)
  if (!isDesktop) {
    projectIds.forEach((id) => {
      const content = document.getElementById(`content-${id}`);
      if (!content) return;
      content.removeAttribute("inert");
      content.setAttribute("aria-hidden", "false");
    });
    lastActiveIndex = -1;
    return;
  }

  if (!force && activeIndex === lastActiveIndex) return;
  lastActiveIndex = activeIndex;

  projectIds.forEach((id, index) => {
    const content = document.getElementById(`content-${id}`);
    const tab = document.getElementById(`tab-${id}`);
    const dot = document.getElementById(`dot-${index}`);
    if (!content || !tab) return;

    const isActive = index === activeIndex;

    if (isActive) {
      content.classList.remove(
        "md:opacity-0",
        "md:translate-y-10",
        "md:pointer-events-none"
      );
      content.classList.add(
        "md:opacity-100",
        "md:translate-y-0",
        "md:pointer-events-auto",
        "md:z-10"
      );
      content.removeAttribute("inert");
      content.setAttribute("aria-hidden", "false");

      tab.classList.add("active", "text-emerald-400");
      tab.classList.remove("text-slate-400");
      tab.setAttribute("aria-selected", "true");
      tab.setAttribute("tabindex", "0");

      if (dot) {
        dot.classList.add("bg-emerald-400");
        dot.classList.remove("bg-slate-600");
        dot.setAttribute("aria-current", "true");
      }
    } else {
      content.classList.add(
        "md:opacity-0",
        "md:translate-y-10",
        "md:pointer-events-none"
      );
      content.classList.remove(
        "md:opacity-100",
        "md:translate-y-0",
        "md:pointer-events-auto",
        "md:z-10"
      );
      content.setAttribute("inert", "");
      content.setAttribute("aria-hidden", "true");

      tab.classList.remove("active", "text-emerald-400");
      tab.classList.add("text-slate-400");
      tab.setAttribute("aria-selected", "false");
      tab.setAttribute("tabindex", "-1");

      if (dot) {
        dot.classList.remove("bg-emerald-400");
        dot.classList.add("bg-slate-600");
        dot.removeAttribute("aria-current");
      }
    }
  });
}

function handleProjectScroll() {
  if (!desktopMediaQuery.matches) return;

  const track = document.getElementById("projects-scroll-track");
  const progressBar = document.getElementById("scroll-progress");
  if (!track) return;

  const rect = track.getBoundingClientRect();
  const trackHeight = track.offsetHeight - window.innerHeight;
  if (trackHeight <= 0) return;

  const progress = Math.max(0, Math.min(1, -rect.top / trackHeight));

  if (progressBar) {
    progressBar.style.width = `${progress * 100}%`;
  }

  // 5 projetos: 0-0.2, 0.2-0.4, 0.4-0.6, 0.6-0.8, 0.8-1.0
  let activeIndex = 0;
  if (progress > 0.8) activeIndex = 4;
  else if (progress > 0.6) activeIndex = 3;
  else if (progress > 0.4) activeIndex = 2;
  else if (progress > 0.2) activeIndex = 1;

  updateProjectUI(activeIndex);
}

window.addEventListener("scroll", handleProjectScroll, { passive: true });

desktopMediaQuery.addEventListener("change", () => {
  if (desktopMediaQuery.matches) {
    handleProjectScroll();
    updateProjectUI(lastActiveIndex < 0 ? 0 : lastActiveIndex, true);
  } else {
    updateProjectUI(0, true);
  }
});

function scrollToProject(index) {
  if (!desktopMediaQuery.matches) return;

  const track = document.getElementById("projects-scroll-track");
  if (!track) return;

  const trackTopAbsolute = track.getBoundingClientRect().top + window.scrollY;
  const scrollableHeight = track.offsetHeight - window.innerHeight;
  const safePoints = [0.08, 0.28, 0.48, 0.68, 0.88];
  const targetScroll = trackTopAbsolute + scrollableHeight * safePoints[index];

  window.scrollTo({
    top: targetScroll,
    behavior: reducedMotionQuery.matches ? "auto" : "smooth",
  });
  updateProjectUI(index, true);
}

window.scrollToProject = scrollToProject;

document.addEventListener("DOMContentLoaded", () => {
  updateProjectUI(0, true);

  // Navegação por setas nas abas (padrão WAI-ARIA Tabs)
  const tablist = document.getElementById("projects-tablist");
  if (tablist) {
    tablist.addEventListener("keydown", (e) => {
      if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
      e.preventDefault();
      const current = lastActiveIndex < 0 ? 0 : lastActiveIndex;
      const next =
        e.key === "ArrowRight"
          ? (current + 1) % projectIds.length
          : (current - 1 + projectIds.length) % projectIds.length;
      scrollToProject(next);
      const nextTab = document.getElementById(`tab-${projectIds[next]}`);
      if (nextTab) nextTab.focus();
    });
  }
});
