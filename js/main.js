/* =========================================
   1. MOUSE SHINE EFFECT (Efeito de rastro do mouse)
   ========================================= */
const shine = document.getElementById("mouse-shine");
if (shine) {
  document.addEventListener("mousemove", (e) => {
    requestAnimationFrame(() => {
      shine.style.left = e.clientX + "px";
      shine.style.top = e.clientY + "px";
    });
  });
}

/* =========================================
   2. NAVBAR & MOBILE MENU (Lógica de navegação)
   ========================================= */
const navbar = document.getElementById("navbar");
const btn = document.getElementById("mobile-menu-btn");
const menu = document.getElementById("mobile-menu");

// Efeito de "zoom" na navbar ao rolar a página
if (navbar) {
  window.addEventListener("scroll", () => {
    if (menu && menu.classList.contains("hidden")) {
      if (window.scrollY > 50) {
        navbar.classList.remove("w-11/12");
        navbar.classList.add("w-fit");
      } else {
        navbar.classList.add("w-11/12");
        navbar.classList.remove("w-fit");
      }
    }
  });
}

// Abrir/Fechar Menu Mobile
if (btn && menu) {
  btn.addEventListener("click", () => {
    menu.classList.toggle("hidden");
    if (!menu.classList.contains("hidden")) {
      if (navbar) {
        navbar.classList.add("w-11/12");
        navbar.classList.remove("w-fit");
      }
    }
  });

  menu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      menu.classList.add("hidden");
    });
  });
}

/* =========================================
   3. SISTEMA DE TRADUÇÃO (i18n)
   ========================================= */
const translations = {
  pt: {
    // --- GERAL ---
    project_back: "Voltar",

    // --- NAV ---
    nav_about: "Sobre",
    nav_projects: "Projetos",
    nav_journey: "Jornada",
    nav_arsenal: "Arsenal",
    nav_contact: "Contratar",

    // --- HERO (HOME) ---
    hero_availability: "Disponível para novos projetos",
    hero_role: "Desenvolvedor & UX Architect",
    hero_desc:
      "Engenheiro Frontend que transforma interfaces complexas em experiências fluidas — com React, TypeScript e visão de produto. De monorepos full-stack a sistemas ESG de alta performance.",
    badge_years: "anos Frontend",
    badge_projects: "projetos lançados",
    hero_btn_projects: "Ver Projetos",

    // --- ABOUT (HOME) ---
    about_title: "O Elo Perdido entre Design e Código",
    about_p1:
      "Minha jornada não começou no frontend, mas nas 'entranhas' da tecnologia. Como técnico de redes, aprendi a importância da infraestrutura sólida e da resolução rápida de problemas.",
    about_p2:
      "Porém, percebi que sistemas robustos falham se não forem utilizáveis. Mergulhei no UX Design para entender o fator humano. Hoje, como <strong>Engenheiro de Software</strong>, eu não apenas 'traduzo' layouts.",
    about_p3:
      "Eu arquiteturo interfaces que respeitam a intenção do design (pixel-perfect) enquanto mantenho o código limpo, testável e acessível.",

    // --- PROJECTS CARDS (HOME) ---
    bloom_desc:
      "Plataforma SaaS para conformidade ESG com os ODS da ONU. Arquiteturei dashboards de alta performance com virtualização customizada para 25.000+ nós no DOM.",
    naquadra_desc:
      "Plataforma brasileira de acompanhamento da NBA em monorepo (Next.js + NestJS). Placares ao vivo, standings e páginas de times com arquitetura full-stack escalável.",
    nuuvallace_desc:
      "Marketplace de jogos digitais inspirado na Nuuvem. Catálogo completo, carrinho, filtros avançados e arquitetura frontend escalável com TypeScript.",
    ondafinance_desc:
      "Plataforma fintech com carteira cripto, pagamentos globais e integração entre DeFi e sistema financeiro tradicional.",
    btn_view_case: "Ver Case",
    btn_view_live: "Ver Demo",
    btn_view_code: "Código",

    // --- JOURNEY & ARSENAL (HOME) ---
    journey_title: "Trajetória de Impacto",
    arsenal_title: "Arsenal Técnico",
    arsenal_front: "Frontend Moderno",
    arsenal_design: "Design & UX",
    arsenal_back: "Backend & Qualidade",
    footer_title: "Vamos construir o futuro?",
    footer_desc: "Estou pronto para elevar o nível do seu produto.",

    // --- PAGE: BLOOM (PROJETO ESPECÍFICO) ---
    bloom_hero_desc:
      "Ecossistema de inteligência de dados para conformidade ESG global. Transformando diretrizes da ONU em interfaces de alta performance e decisão estratégica.",
    bloom_nda:
      "Nota: Métricas sensíveis e logos de clientes foram anonimizados sob NDA.",
    bloom_context_title: "O Cenário Global",
    bloom_context_p1:
      "O Bloom atua como a espinha dorsal tecnológica para corporações que precisam comprovar conformidade com os <strong>17 Objetivos de Desenvolvimento Sustentável (ODS) da ONU</strong>. Não é apenas sobre exibir dados; é sobre rastrear impacto ambiental e social em cadeias de suprimentos complexas.",
    bloom_context_p2:
      "O desafio de engenharia era monumental: a plataforma precisava processar e cruzar terabytes de dados de auditoria. Meu papel foi arquitetar um Frontend capaz de suportar essa <strong>densidade de informação</strong>, garantindo que a complexidade dos dados nunca comprometesse a fluidez da navegação (60 FPS).",
    bloom_stack_title: "Arquitetura & Engenharia",
    stack_frontend: "Frontend Core",
    stack_backend: "Backend",
    stack_quality: "Qualidade",
    stack_devops: "DevOps/Agile",
    bloom_challenge_title: "O Gargalo de Performance",
    bloom_challenge_desc:
      "A renderização inicial dos relatórios carregava mais de <strong>25.000 nós no DOM</strong> simultaneamente, travando a Main Thread. O desafio era manter a busca global e ordenação no cliente sem travar a UI.",
    bloom_solution_title: "A Solução Técnica",
    bloom_solution_desc:
      "Implementei uma estratégia de <strong>Virtualização (Windowing)</strong> customizada e desacoplei a lógica de negócio usando princípios **SOLID**, garantindo manutenibilidade e performance extrema.",

    // --- PAGE: NAQUADRA ---
    nq_hero_desc: "Plataforma brasileira de acompanhamento da NBA construída como monorepo completo — placares ao vivo, standings, estatísticas de jogadores e foco em UX educativa para o público brasileiro.",
    nq_context_title: "O Contexto",
    nq_context_p1: "A NBA é a liga esportiva mais seguida pelos brasileiros fora do futebol, mas as plataformas existentes são majoritariamente em inglês e não contextualizam o esporte para o público local. O NaQuadra surgiu como resposta direta a essa lacuna: uma plataforma 100% em português, com dados em tempo real e foco na experiência educativa do fã casual.",
    nq_context_p2: "O projeto nasceu como um <strong class=\"text-white\">desafio técnico pessoal</strong> para demonstrar domínio de arquitetura full-stack moderna — monorepo com separação clara entre frontend (Next.js) e backend (NestJS), consumindo a API pública da NBA com cache inteligente para evitar rate limiting.",
    nq_decision1_title: "Por que Monorepo?",
    nq_decision1_desc: "A decisão de usar um monorepo foi arquitetural deliberada. Com frontend e backend no mesmo repositório, compartilhamos <strong class=\"text-white\">tipos TypeScript entre as camadas</strong> — o mesmo <code class=\"text-orange-400 text-sm bg-slate-900 px-1 rounded\">GameDTO</code> que o NestJS retorna é o mesmo que o Next.js consome. Isso elimina erros de integração e mantém o contrato de API sempre atualizado.",
    nq_decision2_title: "Cache na Borda",
    nq_decision2_desc: "A NBA API tem rate limiting rigoroso. Implementei um <strong class=\"text-white\">cache TTL no NestJS</strong> e configurei <code class=\"text-orange-400 text-sm bg-slate-900 px-1 rounded\">revalidate</code> no Next.js para dados históricos. Dados de placar ao vivo têm TTL curto (30s); standings têm TTL de 1h. Essa estratégia reduziu as requisições à API externa em ~85%.",
    nq_challenge_title: "O Maior Desafio",
    nq_challenge_desc: "Configurar o Vercel para reconhecer apenas o <code class=\"text-orange-400 text-sm bg-slate-900 px-1 rounded\">apps/web</code> em um repositório monorepo sem acionar builds do backend foi o maior ponto de atrito. O Vercel por padrão tenta buildar a raiz do projeto — foi necessário criar um <code class=\"text-orange-400 text-sm bg-slate-900 px-1 rounded\">vercel.json</code> apontando para o subdiretório correto e configurar variáveis de ambiente isoladas por workspace.",
    nq_solution_title: "A Solução",
    nq_solution_desc: "Criei um <code class=\"text-orange-400 text-sm bg-slate-900 px-1 rounded\">vercel.json</code> dentro de <code class=\"text-orange-400 text-sm bg-slate-900 px-1 rounded\">apps/web</code> que instrui o Vercel a usar aquele diretório como root. Combinado com Turborepo para gerenciar o pipeline de build do monorepo, o deploy passou a ser determinístico e isolado — web e API deployam independentemente sem interferência.",
    nq_learnings_title: "Aprendizados",

    // --- PAGE: NUUVALLACE ---
    nv_hero_desc: "Marketplace de jogos digitais com catálogo completo, carrinho funcional, filtros avançados por categoria e arquitetura frontend escalável — inspirado na experiência da Nuuvem.",
    nv_context_title: "O Objetivo",
    nv_context_p1: "O Nuuvallace foi construído como um <strong class=\"text-white\">showcase de frontend e-commerce</strong> — um dos tipos de aplicação mais comuns em vagas front-end, mas que poucos candidatos demonstram domínio real. O projeto vai além de uma \"lista de produtos\": tem carrinho com persistência em localStorage, filtros multi-critério, buscas, e uma arquitetura de componentes pensada para escala.",
    nv_context_p2: "A escolha da <strong class=\"text-white\">Nuuvem como inspiração</strong> foi intencional — é um produto real brasileiro que o público tech conhece, o que facilita a contextualização durante uma entrevista. \"Você conhece a Nuuvem? Fiz um clone técnico dela.\"",
    nv_decision1_title: "CSS Modules — Por quê?",
    nv_decision1_desc: "Escolhi CSS Modules ao invés de Tailwind para este projeto por uma razão específica: <strong class=\"text-white\">demonstrar que sei CSS de verdade</strong>. Qualquer dev usa Tailwind — mas escrever CSS escalável, sem conflitos de escopo, com naming semântico e variáveis CSS é uma habilidade rara. CSS Modules garante escopo local por padrão, sem poluir o global.",
    nv_decision2_title: "Context vs Redux",
    nv_decision2_desc: "Para o carrinho, optei por Context API + useReducer ao invés de Redux. A justificativa é clara: <strong class=\"text-white\">a ferramenta certa para o escopo certo</strong>. Um marketplace com estado de carrinho não precisa do overhead do Redux. O padrão Reducer traz previsibilidade sem complexidade desnecessária — e demonstra que entendo quando usar cada abordagem.",
    nv_challenge_title: "Desafio: Filtros Combinados",
    nv_challenge_desc: "Filtros por categoria + busca por nome + ordenação por preço precisavam ser <strong class=\"text-white\">compostos de forma declarativa</strong>, não imperativa. Um chain de <code class=\"text-indigo-400 text-sm bg-slate-900 px-1 rounded\">ifs</code> aninhados criaria código frágil. O desafio foi manter cada filtro isolado e combinável.",
    nv_solution_title: "Solução: Pipeline Funcional",
    nv_solution_desc: "Implementei um <strong class=\"text-white\">pipeline de filtros via <code class=\"text-indigo-400 text-sm bg-slate-900 px-1 rounded\">Array.reduce()</code></strong> — cada critério de filtro é uma função pura que recebe e retorna o array. Eles são compostos em sequência. Adicionar um novo filtro significa apenas adicionar uma função pura ao pipeline, sem tocar no código existente (Open/Closed Principle).",
    nv_learnings_title: "Aprendizados",

    // --- PAGE: ONDA FINANCE ---
    of_hero_desc: "Plataforma fintech com carteira cripto, pagamentos globais e integração entre o ecossistema DeFi e o sistema financeiro tradicional — servida com HTTPS/TLS e simulação de avaliação técnica real.",
    of_context_title: "O Desafio Técnico",
    of_context_p1: "A Onda Finance nasceu como um <strong class=\"text-white\">desafio técnico de avaliação simulada</strong> — o tipo de projeto que empresas fintech pedem em processos seletivos. O objetivo era criar algo que demonstrasse domínio de problemas reais do setor: <strong class=\"text-white\">confiança visual, clareza de dados financeiros complexos, e segurança percebida</strong>.",
    of_context_p2: "Diferente de outros projetos pessoais, este foi construído com o mindset de \"como um tech lead avaliaria este código?\" — com tipagem rigorosa, componentes reutilizáveis, separação de responsabilidades clara e deploy com HTTPS obrigatório.",
    of_problem_title: "O Problema",
    of_problem_desc: "Interfaces financeiras com dados inconsistentes, valores que \"piscam\" durante loading, ou hierarquia visual confusa destroem instantaneamente a confiança do usuário. Em fintech, confiança visual <strong class=\"text-white\">não é diferencial — é pré-requisito</strong>.",
    of_solution_title: "A Abordagem",
    of_solution_desc: "Implementei <strong class=\"text-white\">skeleton loading states</strong> para todos os dados financeiros (saldo, transações, cripto), garantindo que o layout nunca sofra \"layout shift\" durante loading. Cada valor monetário tem formatação consistente via <code class=\"text-emerald-400 text-sm bg-slate-900 px-1 rounded\">Intl.NumberFormat</code> — nenhum número \"cru\" aparece na interface.",
    of_challenge_title: "DeFi sem Alienar Usuários",
    of_challenge_desc: "O maior desafio de UX foi apresentar conceitos de DeFi (yield farming, liquidity pools, staking) de forma que um usuário de banco digital comum entendesse. O jargão técnico de cripto afasta a maioria dos usuários — mas simplificar demais tira a credibilidade técnica da plataforma.",
    of_solution2_title: "Progressive Disclosure",
    of_solution2_desc: "Apliquei o padrão de <strong class=\"text-white\">progressive disclosure</strong> — a interface mostra termos familiares (\"rendimento\", \"reserva\") com acesso opcional ao termo técnico DeFi para usuários avançados. Tooltips contextual explicam cada conceito sem poluir a UI principal. Dois públicos, uma interface.",
    of_learnings_title: "Aprendizados",

    // --- PAGE: CAMELOT WIKI ---
    cw_hero_desc: "Plataforma wiki para organização de lore, personagens e elementos de worldbuilding — uma solução completa de knowledge base com busca, hierarquia de conteúdo e navegação contextual.",
    cw_context_title: "A Proposta",
    cw_context_p1: "Escritores de ficção, game masters de RPG e criadores de conteúdo de fantasia enfrentam o mesmo problema: <strong class=\"text-white\">manter consistência em universos complexos</strong>. Nomes, datas, relacionamentos, regras de magia — tudo precisa de uma fonte da verdade acessível. O Camelot Wiki é essa fonte.",
    cw_context_p2: "O projeto foi uma oportunidade de aprofundar <strong class=\"text-white\">arquitetura de conteúdo orientada a grafos</strong> — cada artigo pode ser uma entidade (personagem, local, item) com relações explícitas a outros artigos. Diferente de um blog linear, o grafo de relações é navegável e explorável.",
    cw_decision1_title: "Dados como Grafo",
    cw_decision1_desc: "A estrutura de dados central é um <strong class=\"text-white\">grafo de entidades com arestas tipadas</strong>. \"Merlim é aliado de Arthur\" é uma aresta <code class=\"text-amber-400 text-sm bg-slate-900 px-1 rounded\">ALLY_OF</code> entre dois nós do tipo Character. Esse modelo permite navegar relações em qualquer direção — e detectar inconsistências como relações circulares ou referências a entidades inexistentes.",
    cw_decision2_title: "MDX para Lore",
    cw_decision2_desc: "O conteúdo lore é escrito em <strong class=\"text-white\">MDX</strong> — Markdown com suporte a componentes React. Isso permite que o texto narrativo (\"Arthur nasceu em Camelot...\") seja intercalado com componentes interativos como mapas, tabelas de estatísticas e árvores de relações, sem sair do fluxo natural de escrita.",
    cw_challenge_title: "Escaneabilidade em Conteúdo Denso",
    cw_challenge_desc: "Wikis falham quando são \"paredes de texto\". O desafio foi criar uma hierarquia visual que permitisse ao leitor <strong class=\"text-white\">escanear antes de ler</strong>. Infoboxes no lado direito, seções colapsáveis, marcações de spoiler e níveis de detalhe progressivo foram a solução.",
    cw_learnings_title: "Aprendizados",

    // --- PAGE: EM DESENVOLVIMENTO (FESTFAST/BLUEPRINT) ---
    dev_title: "Em Desenvolvimento",
    dev_desc:
      "Estou compilando a documentação técnica e preparando os prints deste projeto. Em breve você verá a arquitetura completa aqui.",
    dev_term_branch: "On branch feature/documentation",
    dev_term_changes: "Changes not staged for commit:",
    dev_btn_back: "Voltar para a Home",
  },
  en: {
    // --- GENERAL ---
    project_back: "Back",

    // --- NAV ---
    nav_about: "About",
    nav_projects: "Projects",
    nav_journey: "Journey",
    nav_arsenal: "Arsenal",
    nav_contact: "Hire Me",

    // --- HERO (HOME) ---
    hero_availability: "Available for new projects",
    hero_role: "Developer & UX Architect",
    hero_desc:
      "Frontend Engineer who transforms complex interfaces into fluid experiences — with React, TypeScript and a product mindset. From full-stack monorepos to high-performance ESG systems.",
    badge_years: "years Frontend",
    badge_projects: "shipped projects",
    hero_btn_projects: "View Projects",

    // --- ABOUT (HOME) ---
    about_title: "The Missing Link Between Design and Code",
    about_p1:
      "My journey started in the 'guts' of technology as a Network Technician. I learned the importance of solid infrastructure and fast troubleshooting.",
    about_p2:
      "I realized robust systems fail if they aren't usable. I dove into UX Design to understand the human factor. As a <strong>Software Engineer</strong>, I don't just 'translate' layouts.",
    about_p3:
      "I architect interfaces that respect design intent (pixel-perfect) while keeping code clean, testable, and accessible.",

    // --- PROJECTS CARDS (HOME) ---
    bloom_desc:
      "SaaS platform for ESG compliance with UN Sustainable Development Goals. Architected high-performance dashboards with custom virtualization for 25,000+ DOM nodes.",
    naquadra_desc:
      "Brazilian NBA tracking platform built as a monorepo (Next.js + NestJS). Live scores, standings and team/player pages with scalable full-stack architecture.",
    nuuvallace_desc:
      "Digital game marketplace inspired by Nuuvem. Full catalog, cart, advanced filters and scalable frontend architecture with TypeScript.",
    ondafinance_desc:
      "Fintech platform with crypto wallet, global payments and integration between DeFi and traditional financial systems.",
    btn_view_case: "View Case",
    btn_view_live: "View Demo",
    btn_view_code: "Code",

    // --- JOURNEY & ARSENAL (HOME) ---
    journey_title: "Impact Journey",
    arsenal_title: "Technical Arsenal",
    arsenal_front: "Modern Frontend",
    arsenal_design: "Design & UX",
    arsenal_back: "Backend & Quality",
    footer_title: "Let's build the future?",
    footer_desc: "I'm ready to elevate your product with clean code.",

    // --- PAGE: BLOOM (SPECIFIC PROJECT) ---
    bloom_hero_desc:
      "Data intelligence ecosystem for global ESG compliance. Transforming UN guidelines into high-performance, strategic decision-making interfaces.",
    bloom_nda:
      "Note: Sensitive metrics and client logos have been anonymized under NDA.",
    bloom_context_title: "The Global Scenario",
    bloom_context_p1:
      "Bloom acts as the technological backbone for corporations verifying compliance with the <strong>UN's 17 Sustainable Development Goals (SDGs)</strong>. It goes beyond data display; it tracks environmental and social impact across complex supply chains.",
    bloom_context_p2:
      "The engineering challenge was monumental: the platform had to process and cross-reference terabytes of audit data. My role was to architect a Frontend capable of handling this <strong>information density</strong>, ensuring data complexity never compromised navigation fluidity (60 FPS).",
    bloom_stack_title: "Architecture & Tech Stack",
    stack_frontend: "Frontend Core",
    stack_backend: "Backend",
    stack_quality: "Quality Assurance",
    stack_devops: "DevOps/Agile",
    bloom_challenge_title: "The Performance Bottleneck",
    bloom_challenge_desc:
      "Initial report rendering loaded over <strong>25,000 DOM nodes</strong> simultaneously, freezing the Main Thread. The challenge was keeping features active without locking the UI.",
    bloom_solution_title: "The Technical Solution",
    bloom_solution_desc:
      "I implemented a custom <strong>Virtualization (Windowing)</strong> strategy and decoupled business logic using <strong>SOLID</strong> principles, ensuring maintainability and extreme performance.",

    // --- PAGE: NAQUADRA ---
    nq_hero_desc: "Brazilian NBA tracking platform built as a complete monorepo — live scores, standings, player stats and a focus on educational UX for the Brazilian audience.",
    nq_context_title: "The Context",
    nq_context_p1: "The NBA is the most followed sports league by Brazilians after soccer, but existing platforms are mostly in English and don't contextualize the sport for the local audience. NaQuadra emerged as a direct response to this gap: a 100% Portuguese platform, with real-time data and a focus on the casual fan's educational experience.",
    nq_context_p2: "The project was born as a <strong class=\"text-white\">personal technical challenge</strong> to demonstrate mastery of modern full-stack architecture — a monorepo with clear separation between frontend (Next.js) and backend (NestJS), consuming the public NBA API with intelligent caching to avoid rate limiting.",
    nq_decision1_title: "Why a Monorepo?",
    nq_decision1_desc: "The decision to use a monorepo was a deliberate architectural choice. With frontend and backend in the same repository, we share <strong class=\"text-white\">TypeScript types across layers</strong> — the same <code class=\"text-orange-400 text-sm bg-slate-900 px-1 rounded\">GameDTO</code> returned by NestJS is consumed by Next.js. This eliminates integration errors and keeps the API contract always up-to-date.",
    nq_decision2_title: "Edge Caching",
    nq_decision2_desc: "The NBA API has strict rate limiting. I implemented a <strong class=\"text-white\">TTL cache in NestJS</strong> and configured <code class=\"text-orange-400 text-sm bg-slate-900 px-1 rounded\">revalidate</code> in Next.js for historical data. Live score data has a short TTL (30s); standings have a 1h TTL. This strategy reduced external API requests by ~85%.",
    nq_challenge_title: "The Biggest Challenge",
    nq_challenge_desc: "Configuring Vercel to recognize only <code class=\"text-orange-400 text-sm bg-slate-900 px-1 rounded\">apps/web</code> in a monorepo repository without triggering backend builds was the biggest friction point. Vercel defaults to building the root of the project — it was necessary to create a <code class=\"text-orange-400 text-sm bg-slate-900 px-1 rounded\">vercel.json</code> pointing to the correct subdirectory and configure isolated environment variables per workspace.",
    nq_solution_title: "The Solution",
    nq_solution_desc: "I created a <code class=\"text-orange-400 text-sm bg-slate-900 px-1 rounded\">vercel.json</code> inside <code class=\"text-orange-400 text-sm bg-slate-900 px-1 rounded\">apps/web</code> that instructs Vercel to use that directory as root. Combined with Turborepo to manage the monorepo's build pipeline, deployment became deterministic and isolated — web and API deploy independently without interference.",
    nq_learnings_title: "Learnings",

    // --- PAGE: NUUVALLACE ---
    nv_hero_desc: "Digital games marketplace with a full catalog, functional cart, advanced category filters and a scalable frontend architecture — inspired by the Nuuvem experience.",
    nv_context_title: "The Goal",
    nv_context_p1: "Nuuvallace was built as a <strong class=\"text-white\">frontend e-commerce showcase</strong> — one of the most common types of applications in front-end job openings, but one that few candidates demonstrate real mastery of. The project goes beyond a \"product list\": it has a cart with localStorage persistence, multi-criteria filters, search, and a component architecture designed for scale.",
    nv_context_p2: "The choice of <strong class=\"text-white\">Nuuvem as inspiration</strong> was intentional — it's a real Brazilian product that the tech audience knows, which makes contextualization during an interview easier. \"Do you know Nuuvem? I made a technical clone of it.\"",
    nv_decision1_title: "CSS Modules — Why?",
    nv_decision1_desc: "I chose CSS Modules instead of Tailwind for this project for a specific reason: <strong class=\"text-white\">to demonstrate that I really know CSS</strong>. Any dev uses Tailwind — but writing scalable CSS, without scope conflicts, with semantic naming and CSS variables is a rare skill. CSS Modules guarantees local scope by default, without polluting the global scope.",
    nv_decision2_title: "Context vs Redux",
    nv_decision2_desc: "For the cart, I opted for Context API + useReducer instead of Redux. The justification is clear: <strong class=\"text-white\">the right tool for the right scope</strong>. A marketplace with cart state doesn't need the overhead of Redux. The Reducer pattern brings predictability without unnecessary complexity — and demonstrates that I understand when to use each approach.",
    nv_challenge_title: "Challenge: Combined Filters",
    nv_challenge_desc: "Category filters + name search + price sorting needed to be <strong class=\"text-white\">composed declaratively</strong>, not imperatively. A chain of nested <code class=\"text-indigo-400 text-sm bg-slate-900 px-1 rounded\">ifs</code> would create fragile code. The challenge was to keep each filter isolated and composable.",
    nv_solution_title: "Solution: Functional Pipeline",
    nv_solution_desc: "I implemented a <strong class=\"text-white\">filter pipeline via <code class=\"text-indigo-400 text-sm bg-slate-900 px-1 rounded\">Array.reduce()</code></strong> — each filter criterion is a pure function that receives and returns the array. They are composed in sequence. Adding a new filter means just adding a pure function to the pipeline, without touching existing code (Open/Closed Principle).",
    nv_learnings_title: "Learnings",

    // --- PAGE: ONDA FINANCE ---
    of_hero_desc: "Fintech platform with a crypto wallet, global payments and integration between the DeFi ecosystem and the traditional financial system — served with HTTPS/TLS and a real technical assessment simulation.",
    of_context_title: "The Technical Challenge",
    of_context_p1: "Onda Finance was born as a <strong class=\"text-white\">simulated technical assessment challenge</strong> — the kind of project fintech companies ask for in selection processes. The goal was to create something that demonstrated mastery of real industry problems: <strong class=\"text-white\">visual trust, clarity of complex financial data, and perceived security</strong>.",
    of_context_p2: "Unlike other personal projects, this one was built with the mindset of \"how would a tech lead evaluate this code?\" — with rigorous typing, reusable components, clear separation of concerns, and mandatory HTTPS deployment.",
    of_problem_title: "The Problem",
    of_problem_desc: "Financial interfaces with inconsistent data, values that \"flicker\" during loading, or confusing visual hierarchy instantly destroy user trust. In fintech, visual trust <strong class=\"text-white\">is not a differential — it's a prerequisite</strong>.",
    of_solution_title: "The Approach",
    of_solution_desc: "I implemented <strong class=\"text-white\">skeleton loading states</strong> for all financial data (balance, transactions, crypto), ensuring the layout never suffers from \"layout shifts\" during loading. Every monetary value has consistent formatting via <code class=\"text-emerald-400 text-sm bg-slate-900 px-1 rounded\">Intl.NumberFormat</code> — no \"raw\" numbers appear in the UI.",
    of_challenge_title: "DeFi Without Alienating Users",
    of_challenge_desc: "The biggest UX challenge was presenting DeFi concepts (yield farming, liquidity pools, staking) in a way that a common digital bank user would understand. Crypto technical jargon alienates most users — but oversimplifying removes the platform's technical credibility.",
    of_solution2_title: "Progressive Disclosure",
    of_solution2_desc: "I applied the <strong class=\"text-white\">progressive disclosure</strong> pattern — the interface shows familiar terms (\"yield\", \"reserve\") with optional access to the technical DeFi term for advanced users. Contextual tooltips explain each concept without polluting the main UI. Two audiences, one interface.",
    of_learnings_title: "Learnings",

    // --- PAGE: CAMELOT WIKI ---
    cw_hero_desc: "Wiki platform for organizing lore, characters and worldbuilding elements — a complete knowledge base solution with search, content hierarchy and contextual navigation.",
    cw_context_title: "The Proposal",
    cw_context_p1: "Fiction writers, RPG game masters and fantasy content creators face the same problem: <strong class=\"text-white\">maintaining consistency in complex universes</strong>. Names, dates, relationships, magic rules — everything needs an accessible source of truth. Camelot Wiki is that source.",
    cw_context_p2: "The project was an opportunity to deepen <strong class=\"text-white\">graph-oriented content architecture</strong> — each article can be an entity (character, location, item) with explicit relationships to other articles. Unlike a linear blog, the relationship graph is navigable and explorable.",
    cw_decision1_title: "Data as a Graph",
    cw_decision1_desc: "The core data structure is a <strong class=\"text-white\">graph of entities with typed edges</strong>. \"Merlin is an ally of Arthur\" is an <code class=\"text-amber-400 text-sm bg-slate-900 px-1 rounded\">ALLY_OF</code> edge between two nodes of type Character. This model allows navigating relationships in any direction — and detecting inconsistencies like circular relationships or references to non-existent entities.",
    cw_decision2_title: "MDX for Lore",
    cw_decision2_desc: "Lore content is written in <strong class=\"text-white\">MDX</strong> — Markdown with React component support. This allows narrative text (\"Arthur was born in Camelot...\") to be interspersed with interactive components like maps, stat tables and relationship trees, without leaving the natural writing flow.",
    cw_challenge_title: "Scannability in Dense Content",
    cw_challenge_desc: "Wikis fail when they are \"walls of text\". The challenge was to create a visual hierarchy that allowed the reader to <strong class=\"text-white\">scan before reading</strong>. Right-side infoboxes, collapsible sections, spoiler tags, and progressive detail levels were the solution.",
    cw_learnings_title: "Learnings",

    // --- PAGE: UNDER DEVELOPMENT (FESTFAST/BLUEPRINT) ---
    dev_title: "Under Development",
    dev_desc:
      "I am currently compiling technical documentation and preparing screenshots. You will see the full architecture here soon.",
    dev_term_branch: "On branch feature/documentation",
    dev_term_changes: "Changes not staged for commit:",
    dev_btn_back: "Back to Home",
  },
};

let currentLang = localStorage.getItem("preferredLang") || "pt";

function updateContent(lang) {
  // 1. Atualiza textos via data-i18n
  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.getAttribute("data-i18n");
    if (translations[lang] && translations[lang][key]) {
      element.style.opacity = "0";
      setTimeout(() => {
        element.innerHTML = translations[lang][key];
        element.style.opacity = "1";
      }, 150);
    }
  });

  // 2. Atualiza botão da Home
  const langLabel = document.getElementById("current-lang");
  if (langLabel) {
    langLabel.innerText = lang === "pt" ? "PT" : "EN";
  }

  // 3. Atualiza botões da página Em Desenvolvimento
  const btnPt = document.getElementById("btn-pt");
  const btnEn = document.getElementById("btn-en");
  if (btnPt && btnEn) {
    // Remove classes antigas e aplica novas baseadas na seleção
    if (lang === "pt") {
      btnPt.classList.remove("text-slate-400", "hover:text-white");
      btnPt.classList.add(
        "bg-emerald-500/20",
        "text-emerald-400",
        "border",
        "border-emerald-500/30"
      );

      btnEn.classList.add("text-slate-400", "hover:text-white");
      btnEn.classList.remove(
        "bg-emerald-500/20",
        "text-emerald-400",
        "border",
        "border-emerald-500/30"
      );
    } else {
      btnEn.classList.remove("text-slate-400", "hover:text-white");
      btnEn.classList.add(
        "bg-emerald-500/20",
        "text-emerald-400",
        "border",
        "border-emerald-500/30"
      );

      btnPt.classList.add("text-slate-400", "hover:text-white");
      btnPt.classList.remove(
        "bg-emerald-500/20",
        "text-emerald-400",
        "border",
        "border-emerald-500/30"
      );
    }
  }

  // 4. Salva a preferência
  localStorage.setItem("preferredLang", lang);
  currentLang = lang;
}

// Expondo globalmente para uso nos botões HTML
window.changeLanguage = function (lang) {
  updateContent(lang);
};

// Inicialização
document.addEventListener("DOMContentLoaded", () => {
  const savedLang = localStorage.getItem("preferredLang");
  const browserLang = navigator.language || navigator.userLanguage;

  if (savedLang) {
    updateContent(savedLang);
  } else if (browserLang && browserLang.includes("en")) {
    updateContent("en");
  } else {
    updateContent("pt");
  }

  // Evento do botão da Home
  const langBtn = document.getElementById("lang-switch");
  if (langBtn) {
    langBtn.addEventListener("click", () => {
      const newLang = currentLang === "pt" ? "en" : "pt";
      updateContent(newLang);
    });
  }
});
