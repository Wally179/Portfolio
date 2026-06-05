/* =========================================
   TERMINAL ANIMATION (Apenas na Home)
   ========================================= */
const terminalContent = [
  { text: "git checkout feature/bloom-architecture", type: "input" },
  {
    text: "Switched to branch 'feature/bloom-architecture'",
    type: "output",
    class: "info-text",
  },
  { text: "npm run test:e2e", type: "input" },
  { text: "Running Cypress tests...", type: "output" },
  {
    text: "✔ Authentication Flow (230ms)",
    type: "output",
    class: "success-text",
  },
  {
    text: "✔ Dashboard Rendering (450ms)",
    type: "output",
    class: "success-text",
  },
  {
    text: "✔ Data Visualization (320ms)",
    type: "output",
    class: "success-text",
  },
  { text: "docker build -t bloom-app:latest .", type: "input" },
  { text: "Building image...", type: "output" },
  {
    text: "Writing image sha256:8ca... done",
    type: "output",
    class: "info-text",
  },
  { text: "System Online 🚀", type: "output", class: "success-text font-bold" },
];

async function typeWriter(text, element, speed = 30) {
  for (let i = 0; i < text.length; i++) {
    element.innerHTML += text.charAt(i);
    await new Promise((r) => setTimeout(r, speed));
  }
}

async function runTerminal() {
  const container = document.getElementById("terminal-body");
  if (!container) return;

  for (const line of terminalContent) {
    const lineDiv = document.createElement("div");
    lineDiv.className = "terminal-line mb-1";

    if (line.type === "input") {
      const prompt = document.createElement("span");
      prompt.className = "command-prompt";
      prompt.innerHTML = "➜ ~";
      lineDiv.appendChild(prompt);
      const textSpan = document.createElement("span");
      textSpan.className = "terminal-output";
      lineDiv.appendChild(textSpan);
      container.appendChild(lineDiv);
      await typeWriter(line.text, textSpan);
    } else {
      lineDiv.className += " " + (line.class || "terminal-output");
      lineDiv.innerHTML = line.text;
      container.appendChild(lineDiv);
    }
    await new Promise((r) => setTimeout(r, 400));
    container.scrollTop = container.scrollHeight;
  }
  const cursorLine = document.createElement("div");
  cursorLine.className = "terminal-line";
  cursorLine.innerHTML =
    '<span class="command-prompt">➜ ~</span><span class="w-2 h-4 bg-emerald-500 animate-cursor inline-block ml-1"></span>';
  container.appendChild(cursorLine);
}
setTimeout(runTerminal, 1000);

/* =========================================
   STICKY SCROLL PROJECTS (4 projetos reais)
   ========================================= */

const projectIds = ["bloom", "naquadra", "nuuvallace", "ondafinance"];

function updateProjectUI(activeIndex) {
  projectIds.forEach((id, index) => {
    const content = document.getElementById(`content-${id}`);
    const tab = document.getElementById(`tab-${id}`);
    const dot = document.getElementById(`dot-${index}`);

    if (!content || !tab) return;

    if (index === activeIndex) {
      // Ativar
      content.classList.remove("opacity-0", "translate-y-10", "pointer-events-none");
      content.classList.add("opacity-100", "translate-y-0", "pointer-events-auto", "z-10");
      tab.classList.add("active", "text-emerald-400");
      tab.classList.remove("text-slate-500");
      // Dot ativo
      if (dot) {
        dot.classList.add("bg-emerald-500", "scale-125");
        dot.classList.remove("bg-slate-600");
      }
    } else {
      // Desativar
      content.classList.add("opacity-0", "translate-y-10", "pointer-events-none");
      content.classList.remove("opacity-100", "translate-y-0", "pointer-events-auto", "z-10");
      tab.classList.remove("active", "text-emerald-400");
      tab.classList.add("text-slate-500");
      // Dot inativo
      if (dot) {
        dot.classList.remove("bg-emerald-500", "scale-125");
        dot.classList.add("bg-slate-600");
      }
    }
  });
}

// 1. LISTENER DE SCROLL (Troca automática)
window.addEventListener("scroll", () => {
  const track = document.getElementById("projects-scroll-track");
  const progressBar = document.getElementById("scroll-progress");

  if (!track) return;

  const rect = track.getBoundingClientRect();
  const trackHeight = track.offsetHeight - window.innerHeight;
  const progress = Math.max(0, Math.min(1, -rect.top / trackHeight));

  if (progressBar) {
    progressBar.style.width = `${progress * 100}%`;
  }

  // 4 projetos: bloom (0-0.25), naquadra (0.25-0.5), nuuvallace (0.5-0.75), ondafinance (0.75+)
  let activeIndex = 0;
  if (progress > 0.75) activeIndex = 3;
  else if (progress > 0.5) activeIndex = 2;
  else if (progress > 0.25) activeIndex = 1;
  else activeIndex = 0;

  updateProjectUI(activeIndex);
});

// 2. FUNÇÃO DE CLIQUE (Scroll para projeto específico)
function scrollToProject(index) {
  const track = document.getElementById("projects-scroll-track");
  if (!track) return;

  const trackTopAbsolute = track.getBoundingClientRect().top + window.scrollY;
  const scrollableHeight = track.offsetHeight - window.innerHeight;

  // Pontos seguros para 4 projetos: 10%, 35%, 60%, 85%
  const safePoints = [0.1, 0.35, 0.6, 0.85];

  const targetScroll = trackTopAbsolute + scrollableHeight * safePoints[index];

  window.scrollTo({ top: targetScroll, behavior: "smooth" });
}

// 3. COPYRIGHT DINÂMICO
document.addEventListener("DOMContentLoaded", () => {
  const yearEl = document.getElementById("copyright-year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
});
