/* =========================================
   1. MOUSE SHINE EFFECT (GPU-accelerated, desktop fine pointer only)
   ========================================= */
const shine = document.getElementById("mouse-shine");
const prefersReducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
).matches;
const hasFinePointer = window.matchMedia("(pointer: fine)").matches;

if (shine && hasFinePointer && !prefersReducedMotion) {
  let pointerX = -9999;
  let pointerY = -9999;
  let rafScheduled = false;

  document.addEventListener(
    "mousemove",
    (e) => {
      pointerX = e.clientX;
      pointerY = e.clientY;
      if (!rafScheduled) {
        rafScheduled = true;
        requestAnimationFrame(() => {
          shine.style.transform = `translate3d(${pointerX}px, ${pointerY}px, 0)`;
          rafScheduled = false;
        });
      }
    },
    { passive: true }
  );
}

/* =========================================
   2. NAVBAR & MOBILE MENU (Lógica de navegação)
   ========================================= */
const navbar = document.getElementById("navbar");
const mobileMenuBtn = document.getElementById("mobile-menu-btn");
const mobileMenu = document.getElementById("mobile-menu");

if (navbar) {
  let isCompact = false;
  window.addEventListener(
    "scroll",
    () => {
      if (mobileMenu && !mobileMenu.classList.contains("hidden")) return;
      const shouldCompact = window.scrollY > 50;
      if (shouldCompact === isCompact) return;
      isCompact = shouldCompact;

      if (shouldCompact) {
        navbar.classList.remove("max-w-5xl");
        navbar.classList.add("max-w-3xl");
      } else {
        navbar.classList.add("max-w-5xl");
        navbar.classList.remove("max-w-3xl");
      }
    },
    { passive: true }
  );
}

function setMobileMenuOpen(isOpen) {
  if (!mobileMenu || !mobileMenuBtn) return;

  mobileMenu.classList.toggle("hidden", !isOpen);
  mobileMenu.classList.toggle("flex", isOpen);
  mobileMenuBtn.setAttribute("aria-expanded", String(isOpen));

  const icon = mobileMenuBtn.querySelector("i");
  if (icon) {
    icon.classList.toggle("fa-bars", !isOpen);
    icon.classList.toggle("fa-times", isOpen);
  }

  if (isOpen && navbar) {
    navbar.classList.add("max-w-5xl");
    navbar.classList.remove("max-w-3xl");
  }
}

if (mobileMenuBtn && mobileMenu) {
  mobileMenuBtn.addEventListener("click", () => {
    const isCurrentlyOpen = !mobileMenu.classList.contains("hidden");
    setMobileMenuOpen(!isCurrentlyOpen);
  });

  mobileMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setMobileMenuOpen(false));
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !mobileMenu.classList.contains("hidden")) {
      setMobileMenuOpen(false);
      mobileMenuBtn.focus();
    }
  });
}

/* =========================================
   3. SISTEMA DE TRADUÇÃO (i18n COMPLETO PT/EN)
   ========================================= */
const translations = {
  pt: {
    // --- GERAL / ACESSIBILIDADE ---
    skip_to_content: "Pular para o conteúdo",
    project_back: "Voltar",
    project_back_projects: "Voltar para Projetos",
    scroll_hint: "Role ↓",
    footer_rights: "Todos os direitos reservados.",

    // --- NAV ---
    nav_about: "Sobre",
    nav_projects: "Projetos",
    nav_journey: "Jornada",
    nav_arsenal: "Arsenal",
    nav_contact: "Contratar",
    nav_contact_mobile: "Contratar Agora",

    // --- HERO (HOME) ---
    hero_availability: "Disponível para novos projetos",
    hero_role: "Frontend &amp; Full-Stack Engineer · UX Architect",
    hero_desc:
      "Engenheiro de Software que transforma interfaces complexas em experiências fluidas — com React, TypeScript e Node.js. De plataformas educacionais multi-tenant com IA a sistemas ESG de alta performance.",
    badge_years: "anos em Engenharia",
    badge_projects: "projetos lançados",
    hero_btn_projects: "Ver Projetos",
    hero_btn_cv: "Baixar CV",

    // --- ABOUT (HOME) ---
    about_title: "O Elo Perdido entre Design e Código",
    about_p1:
      'Minha jornada não começou no frontend, mas nas "entranhas" da tecnologia. Como técnico de redes, aprendi a importância da infraestrutura sólida e da resolução rápida de problemas. Isso me deu uma vantagem analítica rara no mundo do desenvolvimento.',
    about_p2:
      'Porém, percebi que sistemas robustos falham se não forem utilizáveis. Mergulhei no UX Design para entender o fator humano. Hoje, como <strong>Frontend &amp; Full-Stack Engineer</strong>, eu não apenas "traduzo" layouts do Figma para React.',
    about_p3:
      "Eu arquiteturo interfaces e sistemas que respeitam a intenção do design enquanto escalam tecnicamente com código limpo, testável e acessível — do <em>MAYA LMS</em> e <em>Bloom by IMPACT</em> a projetos open-source.",

    // --- PROJECTS CARDS (HOME) ---
    projects_title: 'Projetos em Destaque <span class="text-emerald-400">.</span>',
    maya_desc:
      "Plataforma educacional multi-tenant orientada por IA e governança de dados da Fundação Vanzolini, apresentada na sede da Google em São Paulo. Engenharia full-stack em TypeScript, React e Node.js com integrações Moodle e QR Code.",
    bloom_desc:
      "Plataforma SaaS para conformidade ESG com os 17 ODS da ONU. Arquiteturei dashboards de alta performance com virtualização customizada para 25.000+ nós no DOM mantendo 60 FPS.",
    naquadra_desc:
      "Plataforma brasileira da NBA em monorepo (Next.js 16 + NestJS 11): 13 módulos de API, PostgreSQL + MongoDB, tipos compartilhados (@naquadra/types) e cache TTL adaptativo (15s ao vivo / 7d finalizado).",
    nuuvallace_desc:
      "Marketplace digital inspirado na Nuuvem (React 19, Vite 8, Tailwind v4, Zustand). Catálogo de 39 jogos, busca com debounce, filtros combinados, carrinho persistido e 17 testes automatizados com Vitest.",
    ondafinance_desc:
      "Aplicação bancária digital simulada: dashboard de saldo e extrato, transferências em 3 estados com React Hook Form + Zod, TanStack Query, mock HTTP via MSW em nível de rede e testes com Vitest.",
    btn_view_case: "Ver Case",
    btn_view_site: "Ver Site",
    btn_view_press: "Matéria Oficial",
    btn_view_live: "Ver Demo",
    btn_view_code: "Ver Código",

    // --- JOURNEY (HOME) ---
    journey_title: "Trajetória de Impacto",
    vanzolini_period: "Ago 2026 - Atual",
    vanzolini_badge: "Full-Stack &amp; AI · Pleno (PJ)",
    vanzolini_role: "Artificial Intelligence &amp; Full-Stack Engineer (Pleno)",
    vanzolini_sub: "Projeto: MAYA LMS — Plataforma Educacional Multi-Tenant (IA &amp; Dados)",
    vanzolini_li1:
      "<strong>Desenvolvimento Full-Stack</strong> ponta a ponta com TypeScript, React e Node.js — módulos de cursos, ofertas, matrículas, catálogo público e personalização visual por organização.",
    vanzolini_li2:
      "<strong>Integrações &amp; Dados:</strong> integração com Moodle e rotinas de importação e exportação em lote garantindo consistência entre sistemas.",
    vanzolini_li3:
      "<strong>Ferramentas Operacionais &amp; IA:</strong> controle de presença com QR Code, gestão de espaços, fluxo de tarefas e indicadores orientados por dados e IA para redes públicas de ensino.",
    vanzolini_li4:
      "<strong>Arquitetura Multi-Tenant &amp; Qualidade:</strong> evolução de autenticação, controle de acesso (RBAC), testes automatizados e documentação técnica.",
    vanzolini_press: "Ler matéria oficial sobre o lançamento da MAYA na sede da Google SP",
    devmagic_period: "Jan 2023 - Ago 2026",
    devmagic_role: "Engenheiro Frontend",
    devmagic_sub: "Projeto: Bloom by IMPACT (SaaS ESG · 17 ODS da ONU)",
    devmagic_li1:
      "<strong>Virtualização &amp; Performance:</strong> dashboards analíticos em React, TypeScript, MUI e Styled Components lidando com <strong>25.000+ nós no DOM a 60 FPS</strong>.",
    devmagic_li2:
      "Arquiteturei e evoluí o <strong>Design System</strong> interno no código, padronizando componentes reutilizáveis entre módulos.",
    devmagic_li3:
      "Garanti confiabilidade em produção com <strong>testes automatizados</strong> (Jest/Cypress), princípios SOLID e Code Reviews em ciclos ágeis.",
    settaport_period: "Jan 2021 - Dez 2022",
    settaport_badge: "Infraestrutura",
    settaport_role: "Suporte &amp; Infraestrutura",
    settaport_li1:
      "Manutenção crítica de hardware e redes, garantindo alta disponibilidade (SLA) para operações da empresa.",
    settaport_li2:
      "Resolução analítica de incidentes, base para minha atual facilidade com debugging de código.",

    // --- ARSENAL & FOOTER (HOME) ---
    arsenal_title: "Arsenal Técnico",
    arsenal_front: "Frontend Moderno",
    arsenal_design: "Design &amp; UX",
    arsenal_wcag: "WCAG (Acessibilidade)",
    arsenal_back: "Backend &amp; Qualidade",
    footer_title: "Vamos construir o futuro?",
    footer_desc:
      "Estou pronto para elevar o nível do seu produto com código limpo e design centrado no usuário.",
    footer_linkedin: "Conectar no LinkedIn",

    // --- RECOMMENDATIONS (HOME) ---
    rec_badge: '<i class="fab fa-linkedin" aria-hidden="true"></i> Recomendação no LinkedIn',
    rec_title: "O que dizem sobre meu trabalho",
    rec_quote_p1:
      '"Trabalhei com o Wallace e, mesmo com pouco tempo de experiência na área de tecnologia, ele mostrou uma velocidade de aprendizado impressionante. Ele tem aquela postura rara: observa, pergunta, estuda e evolui rápido. Dá para ver claramente a curva de crescimento — tanto na comunicação quanto na execução prática. É um profissional comprometido e dedicado que sabe lidar com os ciclos de projeto com a equipe de maneira madura. Foi muito legal acompanhar a trajetória dele e ver o quanto ele se desenvolveu no período que trabalhamos juntos."',
    rec_quote_p2:
      '"Sou fã do potencial dele e torço para que encontre desafios que façam essa curva de evolução continuar. Ele merece."',
    rec_author_role: "Service Delivery Manager · DevMagic",
    rec_date: "Dezembro de 2025 · LinkedIn",
    rec_verify: "Ver no LinkedIn",

    // --- PAGE: MAYA LMS ---
    maya_badge: "EDTECH MULTI-TENANT · IA &amp; DADOS",
    maya_hero_desc:
      "Plataforma educacional multi-tenant orientada por Inteligência Artificial e governança de dados da Fundação Vanzolini — projetada para escalar formação docente, gestão acadêmica e certificação em redes públicas de ensino e instituições.",
    maya_btn_press: "Ver Matéria Oficial (Vanzolini)",
    maya_nda:
      "Nota: Detalhes privados e telas internas são confidenciais; este case utiliza apenas informações públicas divulgadas pela Fundação Vanzolini.",
    maya_context_title: "O Ecossistema MAYA",
    maya_context_p1:
      'Apresentada oficialmente pela <strong class="text-white">Fundação Vanzolini</strong> na sede da <strong class="text-white">Google em São Paulo</strong> (março de 2026), a plataforma <strong class="text-white">MAYA</strong> foi concebida para integrar formação continuada, gestão acadêmica e inteligência de dados em um único ambiente para redes públicas de ensino e instituições.',
    maya_context_p2:
      "Projetada para a realidade do setor público brasileiro, a plataforma unifica produção de conteúdo, oferta de cursos, matrículas, agenda consolidada, certificação automática e análise de dados orientada por IA — com arquitetura multi-tenant preparada para alta escalabilidade e acessos simultâneos.",
    maya_pillars_title: 'Pilares de <span class="text-teal-400">Engenharia</span>',
    maya_p1_title: "Full-Stack",
    maya_p1_1: "• TypeScript, React &amp; Node.js",
    maya_p1_2: "• Cursos, ofertas &amp; matrículas",
    maya_p1_3: "• Catálogo público",
    maya_p1_4: "• Personalização por tenant",
    maya_p2_title: "Integrações",
    maya_p2_1: "• Sincronização com Moodle",
    maya_p2_2: "• Importação/exportação em lote",
    maya_p2_3: "• Consistência entre sistemas",
    maya_p2_4: "• Rastreabilidade ponta a ponta",
    maya_p3_title: "Operação &amp; Dados",
    maya_p3_1: "• Controle de presença (QR Code)",
    maya_p3_2: "• Gestão de espaços &amp; tarefas",
    maya_p3_3: "• Relatórios &amp; indicadores",
    maya_p3_4: "• Certificação automatizada",
    maya_p4_title: "Qualidade",
    maya_p4_1: "• Arquitetura multi-tenant",
    maya_p4_2: "• Autenticação &amp; RBAC",
    maya_p4_3: "• Testes automatizados",
    maya_p4_4: "• Documentação técnica",
    maya_c1_title: "Escala Multi-Tenant no Setor Público",
    maya_c1_desc:
      "Atender múltiplas secretarias, equipes e instituições na mesma base exige isolamento rigoroso de dados, controle fino de permissões e personalização visual por organização — sem sacrificar a manutenibilidade do código compartilhado.",
    maya_c2_title: "Dados que Orientam Decisão",
    maya_c2_desc:
      "Como destacado no lançamento oficial, o princípio da MAYA é transformar cada ação operacional em evidência: integrações com Moodle, presença por QR Code e rotinas em lote alimentam relatórios e análises assistidas por IA para apoiar gestores educacionais.",

    // --- PAGE: BLOOM ---
    bloom_badge: "FRONTEND DE ALTA PERFORMANCE",
    bloom_hero_desc:
      "Ecossistema de inteligência de dados para conformidade ESG global. Transformando diretrizes da ONU em interfaces de alta performance e decisão estratégica.",
    bloom_btn_site: "Ver Site Oficial",
    bloom_nda:
      "Nota: Telas reais de clientes e métricas sensíveis são protegidas por NDA; acima, exemplo do construtor de filtros avançados da plataforma.",
    bloom_context_title: "O Cenário Global",
    bloom_context_p1:
      "O Bloom atua como a espinha dorsal tecnológica para corporações que precisam comprovar conformidade com os <strong>17 Objetivos de Desenvolvimento Sustentável (ODS) da ONU</strong>. Não é apenas sobre exibir dados; é sobre rastrear impacto ambiental e social em cadeias de suprimentos complexas.",
    bloom_context_p2:
      "O desafio de engenharia era monumental: a plataforma precisava apresentar grandes volumes de dados de auditoria e filtros compostos. Meu papel foi arquitetar um Frontend capaz de suportar essa <strong>densidade de informação</strong>, garantindo fluidez de navegação (60 FPS) e consistência visual.",
    bloom_stack_title: "Arquitetura &amp; Engenharia",
    bloom_stack_frontend: "Frontend Core",
    bloom_stack_backend: "Integração Backend",
    bloom_stack_quality: "Qualidade",
    bloom_stack_devops: "DevOps / Ágil",
    bloom_stack_be_4: "• Integração JSON / contratos",
    bloom_stack_q_1: "• Jest (Testes Unitários)",
    bloom_stack_q_2: "• Princípios SOLID",
    bloom_stack_q_4: "• Componentização &amp; Design System",
    bloom_challenge_title: "O Gargalo de Performance",
    bloom_challenge_desc:
      "A renderização inicial de relatórios extensos carregava mais de <strong>25.000 nós no DOM</strong> simultaneamente, travando a Main Thread em notebooks corporativos. O desafio era manter busca global, filtros compostos e ordenação responsivos no cliente sem travar a UI.",
    bloom_solution_title: "A Solução Técnica",
    bloom_solution_desc:
      "Implementei uma estratégia de <strong>Virtualização (Windowing)</strong> customizada para manter no DOM apenas os itens visíveis + buffer, e desacoplei a lógica de negócio usando princípios <strong>SOLID</strong> junto ao Design System com <strong>Styled Components</strong> e <strong>MUI</strong>.",
    bloom_code_label: "Otimização de Renderização",

    // --- PAGE: NAQUADRA ---
    nq_badge: "MONOREPO FULL-STACK",
    nq_hero_desc:
      "Plataforma brasileira de acompanhamento da NBA construída em monorepo (Next.js 16 + NestJS 11) — placares ao vivo, play-by-play, classificação, notícias agregadas e glossário educativo.",
    nq_context_title: "O Contexto",
    nq_context_p1:
      "A NBA é a liga esportiva mais seguida pelos brasileiros fora do futebol, mas as plataformas existentes são majoritariamente em inglês e não contextualizam o esporte para o público local. O NaQuadra nasceu para preencher essa lacuna: 100% em português, com placares em tempo real, personalização por time favorito e glossário educativo.",
    nq_context_p2:
      'O projeto é uma <strong class="text-white">arquitetura full-stack de produção</strong> em monorepo pnpm + Turborepo, separando frontend (<code class="text-orange-400 text-sm bg-slate-900 px-1 rounded">apps/web</code> em Next.js 16) e API (<code class="text-orange-400 text-sm bg-slate-900 px-1 rounded">apps/api</code> em NestJS 11), integrando PostgreSQL, MongoDB e feeds da ESPN e BallDontLie.',
    nq_arch_title: 'Arquitetura <span class="text-orange-400">&amp;</span> Stack',
    nq_diag_title: "// Arquitetura do Monorepo (pnpm + Turborepo)",
    nq_diag_shared: "Tipos compartilhados",
    nq_diag_api_3: "Cache TTL em memória",
    nq_diag_api_4: "ESPN &amp; BallDontLie APIs",
    nq_diag_deploy: "↓ Deploy independente",
    nq_card_fe_4: "• CSS Modules",
    nq_card_be_2: "• PostgreSQL (TypeORM)",
    nq_card_be_3: "• MongoDB (Mongoose)",
    nq_card_be_4: "• JWT Auth + Helmet + Throttler",
    nq_card_be_5: "• Cache TTL + Swagger",
    nq_card_mono_3: "• Tipos compartilhados",
    nq_card_mono_4: "• pnpm Workspaces",
    nq_card_mono_5: "• @naquadra/config (TSConfig)",
    nq_card_ops_2: "• Render (API + render.yaml)",
    nq_card_ops_3: "• Docker Compose local",
    nq_card_ops_4: "• vercel.json por workspace",
    nq_card_ops_5: "• Variáveis isoladas por app",
    nq_decision1_title: "Por que Monorepo + @naquadra/types?",
    nq_decision1_desc:
      'Com frontend e backend no mesmo repositório via pnpm workspaces e Turborepo, ambos importam contratos do pacote <code class="text-orange-400 text-sm bg-slate-900 px-1 rounded">@naquadra/types</code> — tipos como <code class="text-orange-400 text-sm bg-slate-900 px-1 rounded">GamePlayByPlayEvent</code> garantem consistência de ponta a ponta sem duplicação.',
    nq_decision2_title: "Cache Dinâmico por Estado do Jogo",
    nq_decision2_desc:
      'APIs esportivas sofrem com latência e rate limiting. No <code class="text-orange-400 text-sm bg-slate-900 px-1 rounded">LiveGamesService</code> (NestJS), implementei <strong class="text-white">cache com TTL adaptativo</strong>: jogos ao vivo renovam a cada 15s, enquanto partidas finalizadas ficam em cache por 7 dias, reduzindo drasticamente chamadas redundantes.',
    nq_code_label: "Cache TTL Dinâmico (Real)",
    nq_challenge_title: "O Maior Desafio",
    nq_challenge_desc:
      'Configurar deploy independente para <code class="text-orange-400 text-sm bg-slate-900 px-1 rounded">apps/web</code> (Vercel) e <code class="text-orange-400 text-sm bg-slate-900 px-1 rounded">apps/api</code> (Render), mantendo o build do pacote interno <code class="text-orange-400 text-sm bg-slate-900 px-1 rounded">@naquadra/types</code> sincronizado e lidando com cold start do backend no tier gratuito.',
    nq_solution_title: "A Solução",
    nq_solution_desc:
      'Combinei <code class="text-orange-400 text-sm bg-slate-900 px-1 rounded">turbo.json</code>, <code class="text-orange-400 text-sm bg-slate-900 px-1 rounded">apps/web/vercel.json</code> e <code class="text-orange-400 text-sm bg-slate-900 px-1 rounded">render.yaml</code> para builds isolados, além de um componente <code class="text-orange-400 text-sm bg-slate-900 px-1 rounded">ColdStartBanner</code> e Skeletons na UI para manter transparência durante a inicialização da API.',
    nq_learnings_title: "Aprendizados",
    nq_learn_1_title: "Arquitetura Monorepo",
    nq_learn_1_desc:
      "Compartilhar tipos via workspace package (@naquadra/types) elimina uma classe inteira de bugs de integração entre NestJS e Next.js.",
    nq_learn_2_title: "App Router &amp; UX",
    nq_learn_2_desc:
      "Combinar Server Components para dados iniciais com Client Components e Skeletons dedicados entrega carregamento rápido e feedback imediato.",
    nq_learn_3_title: "Persistência Poliglota",
    nq_learn_3_desc:
      "Usar PostgreSQL (usuários, favoritos, preferências) junto ao MongoDB (artigos e glossário) mostrou na prática quando cada modelo de dados brilha.",

    // --- PAGE: NUUVALLACE ---
    nv_badge: "LOJA DIGITAL DE JOGOS",
    nv_hero_desc:
      "Marketplace de jogos digitais inspirado na Nuuvem, desenvolvido com React 19, Vite 8, TypeScript, Tailwind CSS v4 e Zustand — com busca com debounce, filtros avançados, wishlist, carrinho persistido, i18n e testes automatizados.",
    nv_context_title: "O Objetivo",
    nv_context_p1:
      'O Nuuvallace foi construído como um <strong class="text-white">showcase completo de e-commerce frontend</strong>, estruturado em arquitetura orientada a features (<code class="text-indigo-400 text-sm bg-slate-900 px-1 rounded">src/features/*</code>). Vai muito além de uma lista estática: possui busca com debounce, filtros combináveis (gênero, plataforma, faixa de preço e promoções), ordenação, wishlist, carrinho persistido e suporte a tema claro/escuro e i18n.',
    nv_context_p2:
      'A inspiração na <strong class="text-white">Nuuvem</strong> traz contexto imediato de produto real brasileiro — unindo experiência de loja fluida com engenharia sólida (Error Boundaries, LazyImage com IntersectionObserver e suíte de testes com Vitest + Testing Library).',
    nv_arch_title: 'Arquitetura <span class="text-indigo-400">&amp;</span> Decisões',
    nv_card_ui_title: "Camada de UI",
    nv_card_ui_1: "• React 19 + Vite 8",
    nv_card_ui_2: "• React Router 7",
    nv_card_ui_3: "• TypeScript + Tailwind CSS v4",
    nv_card_ui_4: "• Arquitetura Feature-Sliced",
    nv_card_ui_5: "• LazyImage + ErrorBoundary",
    nv_card_state_title: "Estado &amp; Qualidade",
    nv_card_state_1: "• Zustand + middleware persist",
    nv_card_state_2: "• Stores isoladas (Cart &amp; Wishlist)",
    nv_card_state_3: "• Selectors granulares (menos re-renders)",
    nv_card_state_4: "• Vitest + Testing Library",
    nv_card_state_5: "• Tema claro/escuro + i18n",
    nv_card_feat_title: "Funcionalidades",
    nv_card_feat_1: "• Busca em tempo real (useDebounce)",
    nv_card_feat_2: "• Filtros por gênero, plataforma e preço",
    nv_card_feat_3: "• Filtro de promoções &amp; ordenação",
    nv_card_feat_4: "• Wishlist &amp; carrinho persistidos",
    nv_card_feat_5: "• Página dedicada de detalhes do jogo",
    nv_decision1_title: "Por que Zustand + Persist?",
    nv_decision1_desc:
      'Para o carrinho e a wishlist, escolhi <strong class="text-white">Zustand com middleware <code class="text-indigo-400 text-sm bg-slate-900 px-1 rounded">persist</code></strong>. Diferente de Context API puro (que pode re-renderizar toda a árvore em cada alteração), selectors granulares do Zustand atualizam apenas os componentes inscritos — com persistência automática em <code class="text-indigo-400 text-sm bg-slate-900 px-1 rounded">localStorage</code> e zero boilerplate.',
    nv_decision2_title: "Arquitetura Orientada a Features",
    nv_decision2_desc:
      'Em vez de agrupar tudo em pastas genéricas, separei o código por domínio (<code class="text-indigo-400 text-sm bg-slate-900 px-1 rounded">catalog</code>, <code class="text-indigo-400 text-sm bg-slate-900 px-1 rounded">cart</code>, <code class="text-indigo-400 text-sm bg-slate-900 px-1 rounded">wishlist</code>, <code class="text-indigo-400 text-sm bg-slate-900 px-1 rounded">game-details</code>) e isolei hooks/componentes reutilizáveis em <code class="text-indigo-400 text-sm bg-slate-900 px-1 rounded">shared/</code>, acompanhados de testes unitários com Vitest.',
    nv_code_label: "Zustand Persist Store (Real)",
    nv_challenge_title: "Desafio: Filtros Combinados &amp; Performance",
    nv_challenge_desc:
      'Combinar busca textual, múltiplos gêneros, plataformas, slider de preço, toggle de promoção e ordenação sem travar a digitação ou recarregar imagens fora da tela exigiu controle fino de renderização e carregamento sob demanda.',
    nv_solution_title: "Solução: Debounce + LazyImage + Testes",
    nv_solution_desc:
      'Apliquei <code class="text-indigo-400 text-sm bg-slate-900 px-1 rounded">useDebounce</code> na busca, <code class="text-indigo-400 text-sm bg-slate-900 px-1 rounded">useIntersectionObserver</code> no componente <code class="text-indigo-400 text-sm bg-slate-900 px-1 rounded">LazyImage</code> (com fallback e skeleton) e cobri os fluxos críticos do catálogo e cards com <strong class="text-white">Vitest + Testing Library</strong>.',
    nv_learnings_title: "Aprendizados",
    nv_learn_1_title: "Organização por Feature",
    nv_learn_1_desc:
      "Co-localizar store, componentes e testes por domínio torna a base de código previsível e muito mais simples de evoluir.",
    nv_learn_2_title: "Zustand na Prática",
    nv_learn_2_desc:
      "Selectors granulares + persistência declarativa resolvem 90% dos cenários de estado de e-commerce com código enxuto e tipado.",
    nv_learn_3_title: "UX &amp; Resiliência",
    nv_learn_3_desc:
      "Skeletons, EmptyState, ErrorBoundary e microtransições nos cards elevam drasticamente a percepção de qualidade da loja.",

    // --- PAGE: ONDA FINANCE ---
    of_badge: "APLICAÇÃO BANCÁRIA DIGITAL",
    of_hero_desc:
      "Aplicação bancária digital simulada construída em React 19 + TypeScript como desafio técnico de frontend — dashboard de saldo e rendimento CDI, extrato filtrável, transferências Pix com validação Zod, MSW em nível de rede e testes automatizados.",
    of_context_title: "O Desafio Técnico",
    of_context_p1:
      'A Onda Finance foi desenvolvida como uma <strong class="text-white">aplicação bancária simulada de avaliação técnica</strong> — o tipo de desafio prático exigido por fintechs em processos seletivos. O foco foi demonstrar domínio de problemas reais do setor: <strong class="text-white">clareza financeira, validação estrita de formulários, consistência de estado e arquitetura testável</strong>.',
    of_context_p2:
      'Todo o projeto foi construído com o olhar de "como um Tech Lead revisaria este PR?" — com TypeScript strict, primitivos acessíveis (Radix UI + shadcn/ui), gerenciamento de server state com <strong class="text-white">TanStack Query</strong> e mock de API realista com <strong class="text-white">MSW (Mock Service Worker)</strong>.',
    of_section_title:
      'O Principal <span class="text-emerald-400">Desafio</span> de Fintech',
    of_problem_title: "O Problema",
    of_problem_desc:
      'Em interfaces bancárias, dados inconsistentes, valores que "piscam" durante o carregamento, formulários sem feedback claro ou acoplamento entre UI e mocks destroem tanto a confiança do usuário quanto a manutenibilidade do código.',
    of_solution_title: "A Abordagem",
    of_solution_desc:
      'Separei claramente <strong class="text-white">server state (TanStack Query)</strong> de <strong class="text-white">client state (Zustand)</strong>, apliquei validação de schema com <strong class="text-white">React Hook Form + Zod</strong> no fluxo de transferência e usei <strong class="text-white">MSW</strong> para interceptar requisições HTTP reais sem poluir a camada de serviços.',
    of_card_fe_title: "Frontend &amp; UI",
    of_card_fe_1: "• React 19 + Vite 8 + TS",
    of_card_fe_2: "• Tailwind CSS + CVA",
    of_card_fe_3: "• shadcn/ui (Radix UI)",
    of_card_fe_4: "• Framer Motion + Sonner",
    of_card_state_title: "Estado &amp; Forms",
    of_card_state_1: "• TanStack Query (cache)",
    of_card_state_2: "• Zustand (auth persist)",
    of_card_state_3: "• React Hook Form",
    of_card_state_4: "• Validação Zod",
    of_card_bank_title: "Fluxo Bancário",
    of_card_bank_1: "• Saldo + rendimento CDI",
    of_card_bank_2: "• Extrato (Tudo/Entradas/Saídas)",
    of_card_bank_3: "• Modal Pix em 3 estados",
    of_card_bank_4: "• Busca de destinatários",
    of_card_test_title: "Qualidade &amp; Mock",
    of_card_test_1: "• MSW (Mock Service Worker)",
    of_card_test_2: "• DB em memória multi-usuário",
    of_card_test_3: "• Vitest + Testing Library",
    of_card_test_4: "• Deploy HTTPS (Vercel)",
    of_code_label: "Validação Zod + Transferência (Real)",
    of_challenge_title: "Mock Realista sem Acoplamento",
    of_challenge_desc:
      'Simular autenticação, saldo e transferências multi-usuário no frontend sem um backend hospedado costuma gerar <code class="text-emerald-400 text-sm bg-slate-900 px-1 rounded">if (isMock)</code> espalhados pelos componentes, quebrando a fidelidade da arquitetura HTTP.',
    of_solution2_title: "MSW + Repository em Memória",
    of_solution2_desc:
      'Configurei o <strong class="text-white">Mock Service Worker (MSW)</strong> interceptando chamadas do <code class="text-emerald-400 text-sm bg-slate-900 px-1 rounded">axios</code> direto na camada de rede, conectado a um repositório em memória (<code class="text-emerald-400 text-sm bg-slate-900 px-1 rounded">src/mocks/database.ts</code>). Para trocar por uma API real, basta alterar a baseURL — zero mudanças nos componentes.',
    of_learnings_title: "Aprendizados",
    of_learn_1_title: "Fintech UX",
    of_learn_1_desc:
      "Hierarquia visual limpa, ocultação de saldo, status badges tipados com CVA e animações sutis transmitem confiança imediata.",
    of_learn_2_title: "Tipagem &amp; Validação",
    of_learn_2_desc:
      "Combinar TypeScript strict com schemas Zod preveniu erros de formatação monetária e estados inválidos no fluxo de transferência.",
    of_learn_3_title: "Testabilidade com MSW",
    of_learn_3_desc:
      "Interceptar HTTP com MSW permitiu reutilizar os mesmos contratos tanto no navegador em produção (demo) quanto nos testes com Vitest.",
  },
  en: {
    // --- GENERAL / ACCESSIBILITY ---
    skip_to_content: "Skip to content",
    project_back: "Back",
    project_back_projects: "Back to Projects",
    scroll_hint: "Scroll ↓",
    footer_rights: "All rights reserved.",

    // --- NAV ---
    nav_about: "About",
    nav_projects: "Projects",
    nav_journey: "Journey",
    nav_arsenal: "Arsenal",
    nav_contact: "Hire Me",
    nav_contact_mobile: "Hire Me Now",

    // --- HERO (HOME) ---
    hero_availability: "Available for new projects",
    hero_role: "Frontend &amp; Full-Stack Engineer · UX Architect",
    hero_desc:
      "Software Engineer who transforms complex interfaces into fluid experiences — with React, TypeScript, and Node.js. From AI-driven multi-tenant educational platforms to high-performance ESG systems.",
    badge_years: "years in Engineering",
    badge_projects: "shipped projects",
    hero_btn_projects: "View Projects",
    hero_btn_cv: "Download CV",

    // --- ABOUT (HOME) ---
    about_title: "The Missing Link Between Design and Code",
    about_p1:
      'My journey did not start in frontend, but in the "guts" of technology. As a Network Technician, I learned the importance of solid infrastructure and fast troubleshooting — giving me a rare analytical edge in software engineering.',
    about_p2:
      'However, I realized robust systems fail if they are not usable. I dove into UX Design to understand the human factor. Today, as a <strong>Frontend &amp; Full-Stack Engineer</strong>, I do not merely "translate" Figma files into React.',
    about_p3:
      "I architect interfaces and systems that honor design intent while scaling cleanly with testable, accessible code — from <em>MAYA LMS</em> and <em>Bloom by IMPACT</em> to open-source products.",

    // --- PROJECTS CARDS (HOME) ---
    projects_title: 'Featured Projects <span class="text-emerald-400">.</span>',
    maya_desc:
      "AI- and data-driven multi-tenant educational platform by Fundação Vanzolini, launched at Google São Paulo. Full-stack engineering with TypeScript, React, and Node.js including Moodle integrations and QR attendance.",
    bloom_desc:
      "SaaS platform for ESG compliance aligned with the UN 17 SDGs. Architected high-performance dashboards with custom virtualization for 25,000+ DOM nodes running smoothly at 60 FPS.",
    naquadra_desc:
      "Brazilian NBA monorepo platform (Next.js 16 + NestJS 11): 13 API modules, PostgreSQL + MongoDB, shared @naquadra/types contracts, and adaptive TTL caching (15s live / 7d final).",
    nuuvallace_desc:
      "Digital game store inspired by Nuuvem (React 19, Vite 8, Tailwind v4, Zustand). 39-game catalog, debounced search, combinable filters, persisted cart, and 17 automated Vitest tests.",
    ondafinance_desc:
      "Simulated digital banking app: balance &amp; statement dashboard, 3-state transfers with React Hook Form + Zod, TanStack Query, network-level MSW mocking, and Vitest integration tests.",
    btn_view_case: "View Case",
    btn_view_site: "Visit Site",
    btn_view_press: "Press Release",
    btn_view_live: "Live Demo",
    btn_view_code: "View Code",

    // --- JOURNEY (HOME) ---
    journey_title: "Impact Journey",
    vanzolini_period: "Aug 2026 - Present",
    vanzolini_badge: "Full-Stack &amp; AI · Mid-Level (Contract)",
    vanzolini_role: "Artificial Intelligence &amp; Full-Stack Engineer (Mid-Level)",
    vanzolini_sub: "Project: MAYA LMS — Multi-Tenant Educational Platform (AI &amp; Data)",
    vanzolini_li1:
      "<strong>End-to-End Full-Stack Development</strong> with TypeScript, React, and Node.js — courses, offerings, enrollments, public catalog, and per-organization visual theming.",
    vanzolini_li2:
      "<strong>Integrations &amp; Data:</strong> Moodle integrations and batch import/export routines ensuring cross-system data consistency.",
    vanzolini_li3:
      "<strong>Operational Tooling &amp; AI:</strong> QR Code attendance tracking, space management, task workflows, and AI- and data-driven KPI reporting for public education networks.",
    vanzolini_li4:
      "<strong>Multi-Tenant Architecture &amp; Quality:</strong> evolving authentication, RBAC access control, automated tests, and technical documentation.",
    vanzolini_press: "Read official Fundação Vanzolini article on MAYA's launch at Google SP",
    devmagic_period: "Jan 2023 - Aug 2026",
    devmagic_role: "Frontend Engineer",
    devmagic_sub: "Project: Bloom by IMPACT (ESG SaaS · UN 17 SDGs)",
    devmagic_li1:
      "<strong>Virtualization &amp; Performance:</strong> analytical dashboards in React, TypeScript, MUI, and Styled Components handling <strong>25,000+ DOM nodes at 60 FPS</strong>.",
    devmagic_li2:
      "Architected and scaled the internal <strong>Design System</strong> in code, standardizing reusable components across modules.",
    devmagic_li3:
      "Ensured production reliability through <strong>automated tests</strong> (Jest/Cypress), SOLID principles, and Code Reviews in Agile cycles.",
    settaport_period: "Jan 2021 - Dec 2022",
    settaport_badge: "Infrastructure",
    settaport_role: "Support &amp; Infrastructure",
    settaport_li1:
      "Critical hardware and network maintenance, ensuring high availability (SLA) for company operations.",
    settaport_li2:
      "Analytical incident troubleshooting that became the foundation for my code debugging workflow.",

    // --- ARSENAL & FOOTER (HOME) ---
    arsenal_title: "Technical Arsenal",
    arsenal_front: "Modern Frontend",
    arsenal_design: "Design &amp; UX",
    arsenal_wcag: "WCAG (Accessibility)",
    arsenal_back: "Backend &amp; Quality",
    footer_title: "Let's build the future?",
    footer_desc:
      "I'm ready to elevate your product with clean code and user-centered design.",
    footer_linkedin: "Connect on LinkedIn",

    // --- RECOMMENDATIONS (HOME) ---
    rec_badge: '<i class="fab fa-linkedin" aria-hidden="true"></i> LinkedIn Recommendation',
    rec_title: "What leaders say about my work",
    rec_quote_p1:
      '"I worked with Wallace and, even with a short time in the tech industry, he showed an impressive learning speed. He has that rare attitude: he observes, asks questions, studies, and evolves quickly. You can clearly see his growth curve — both in communication and in hands-on execution. He is a committed and dedicated professional who handles project cycles with the team in a mature way. It was great to follow his journey and see how much he developed while we worked together."',
    rec_quote_p2:
      '"I\'m a fan of his potential and hope he finds challenges that keep this growth curve going. He deserves it."',
    rec_author_role: "Service Delivery Manager · DevMagic",
    rec_date: "December 2025 · LinkedIn",
    rec_verify: "View on LinkedIn",

    // --- PAGE: MAYA LMS ---
    maya_badge: "MULTI-TENANT EDTECH · AI &amp; DATA",
    maya_hero_desc:
      "AI- and data-driven multi-tenant educational platform by Fundação Vanzolini — engineered to scale teacher training, academic management, and automated certification across public education networks.",
    maya_btn_press: "Read Official Press Release (Vanzolini)",
    maya_nda:
      "Note: Private details and internal screens are confidential; this case study uses solely public information published by Fundação Vanzolini.",
    maya_context_title: "The MAYA Ecosystem",
    maya_context_p1:
      'Officially unveiled by <strong class="text-white">Fundação Vanzolini</strong> at <strong class="text-white">Google São Paulo HQ</strong> (March 2026), <strong class="text-white">MAYA</strong> integrates continuous teacher training, academic management, and data intelligence into a single platform for public school networks and institutions.',
    maya_context_p2:
      "Engineered for Brazil's public education scale, the platform unifies content production, course offerings, enrollments, consolidated schedules, automatic certification, and AI-assisted data analytics — backed by an auto-scalable multi-tenant architecture for concurrent traffic.",
    maya_pillars_title: 'Engineering <span class="text-teal-400">Pillars</span>',
    maya_p1_title: "Full-Stack",
    maya_p1_1: "• TypeScript, React &amp; Node.js",
    maya_p1_2: "• Courses, offerings &amp; enrollments",
    maya_p1_3: "• Public catalog",
    maya_p1_4: "• Per-tenant visual theming",
    maya_p2_title: "Integrations",
    maya_p2_1: "• Moodle synchronization",
    maya_p2_2: "• Batch import/export pipelines",
    maya_p2_3: "• Cross-system data consistency",
    maya_p2_4: "• End-to-end traceability",
    maya_p3_title: "Operations &amp; Data",
    maya_p3_1: "• QR Code attendance tracking",
    maya_p3_2: "• Space &amp; task management",
    maya_p3_3: "• Reports &amp; KPI indicators",
    maya_p3_4: "• Automated certification",
    maya_p4_title: "Quality",
    maya_p4_1: "• Multi-tenant architecture",
    maya_p4_2: "• Authentication &amp; RBAC",
    maya_p4_3: "• Automated testing",
    maya_p4_4: "• Technical documentation",
    maya_c1_title: "Multi-Tenant Scale in Public Education",
    maya_c1_desc:
      "Serving multiple municipal education departments, teams, and institutions on a shared codebase requires strict tenant isolation, fine-grained RBAC permissions, and per-organization branding without compromising maintainability.",
    maya_c2_title: "Data-Driven Decision Making",
    maya_c2_desc:
      "As highlighted at the official launch, MAYA turns every operational event into actionable evidence: Moodle integrations, QR attendance check-ins, and batch pipelines feed KPI reports and AI-assisted insights for educational leaders.",

    // --- PAGE: BLOOM ---
    bloom_badge: "HIGH PERFORMANCE FRONTEND",
    bloom_hero_desc:
      "Data intelligence ecosystem for global ESG compliance. Transforming UN guidelines into high-performance, strategic decision-making interfaces.",
    bloom_btn_site: "Visit Official Site",
    bloom_nda:
      "Note: Client screens and sensitive metrics are protected under NDA; shown above is an example of the platform's advanced filter builder.",
    bloom_context_title: "The Global Scenario",
    bloom_context_p1:
      "Bloom serves as the technological backbone for corporations proving compliance with the <strong>UN's 17 Sustainable Development Goals (SDGs)</strong>. It goes beyond displaying data; it tracks environmental and social impact across complex supply chains.",
    bloom_context_p2:
      "The engineering challenge was monumental: presenting massive volumes of audit records and composite filters without degrading responsiveness. My role was architecting a Frontend capable of sustaining this <strong>information density</strong> smoothly at 60 FPS.",
    bloom_stack_title: "Architecture &amp; Engineering",
    bloom_stack_frontend: "Frontend Core",
    bloom_stack_backend: "Backend Integration",
    bloom_stack_quality: "Quality Assurance",
    bloom_stack_devops: "DevOps / Agile",
    bloom_stack_be_4: "• JSON / API contracts",
    bloom_stack_q_1: "• Jest (Unit Testing)",
    bloom_stack_q_2: "• SOLID Principles",
    bloom_stack_q_4: "• Componentization &amp; Design System",
    bloom_challenge_title: "The Performance Bottleneck",
    bloom_challenge_desc:
      "Initial rendering of large audit reports loaded over <strong>25,000 DOM nodes</strong> at once, freezing the Main Thread on corporate laptops. The goal was keeping global search, composite filters, and sorting snappy on the client.",
    bloom_solution_title: "The Technical Solution",
    bloom_solution_desc:
      "I implemented a custom <strong>Virtualization (Windowing)</strong> strategy to mount only visible rows plus an overscan buffer, and decoupled business logic using <strong>SOLID</strong> principles alongside a <strong>Styled Components</strong> and <strong>MUI</strong> Design System.",
    bloom_code_label: "Render Optimization",

    // --- PAGE: NAQUADRA ---
    nq_badge: "FULL-STACK MONOREPO",
    nq_hero_desc:
      "Brazilian NBA tracking platform built as a monorepo (Next.js 16 + NestJS 11) — live scores, play-by-play, standings, aggregated news, and an educational glossary.",
    nq_context_title: "The Context",
    nq_context_p1:
      "The NBA is the most followed sports league in Brazil after soccer, yet existing platforms are mostly in English and rarely contextualize the game for casual local fans. NaQuadra addresses this gap: 100% in Portuguese, with live scoreboards, favorite-team personalization, and an educational glossary.",
    nq_context_p2:
      'The project is a <strong class="text-white">production full-stack architecture</strong> built with pnpm + Turborepo, separating frontend (<code class="text-orange-400 text-sm bg-slate-900 px-1 rounded">apps/web</code> on Next.js 16) and API (<code class="text-orange-400 text-sm bg-slate-900 px-1 rounded">apps/api</code> on NestJS 11), integrating PostgreSQL, MongoDB, and ESPN/BallDontLie feeds.',
    nq_arch_title: 'Architecture <span class="text-orange-400">&amp;</span> Stack',
    nq_diag_title: "// Monorepo Architecture (pnpm + Turborepo)",
    nq_diag_shared: "Shared types",
    nq_diag_api_3: "In-memory TTL Cache",
    nq_diag_api_4: "ESPN &amp; BallDontLie APIs",
    nq_diag_deploy: "↓ Independent deploy",
    nq_card_fe_4: "• CSS Modules",
    nq_card_be_2: "• PostgreSQL (TypeORM)",
    nq_card_be_3: "• MongoDB (Mongoose)",
    nq_card_be_4: "• JWT Auth + Helmet + Throttler",
    nq_card_be_5: "• TTL Cache + Swagger",
    nq_card_mono_3: "• Shared type contracts",
    nq_card_mono_4: "• pnpm Workspaces",
    nq_card_mono_5: "• @naquadra/config (TSConfig)",
    nq_card_ops_2: "• Render (API + render.yaml)",
    nq_card_ops_3: "• Local Docker Compose",
    nq_card_ops_4: "• Workspace vercel.json",
    nq_card_ops_5: "• Isolated env per app",
    nq_decision1_title: "Why Monorepo + @naquadra/types?",
    nq_decision1_desc:
      'With frontend and backend sharing a pnpm + Turborepo workspace, both import contracts from <code class="text-orange-400 text-sm bg-slate-900 px-1 rounded">@naquadra/types</code> — shared types like <code class="text-orange-400 text-sm bg-slate-900 px-1 rounded">GamePlayByPlayEvent</code> guarantee end-to-end consistency with zero duplication.',
    nq_decision2_title: "Dynamic TTL Cache by Game State",
    nq_decision2_desc:
      'Sports APIs suffer from latency and strict rate limits. Inside <code class="text-orange-400 text-sm bg-slate-900 px-1 rounded">LiveGamesService</code> (NestJS), I built an <strong class="text-white">adaptive TTL cache</strong>: live games refresh every 15s, while finished games stay cached for 7 days, sharply reducing redundant upstream requests.',
    nq_code_label: "Dynamic TTL Cache (Real)",
    nq_challenge_title: "The Biggest Challenge",
    nq_challenge_desc:
      'Configuring independent deployments for <code class="text-orange-400 text-sm bg-slate-900 px-1 rounded">apps/web</code> (Vercel) and <code class="text-orange-400 text-sm bg-slate-900 px-1 rounded">apps/api</code> (Render), keeping the internal <code class="text-orange-400 text-sm bg-slate-900 px-1 rounded">@naquadra/types</code> build in sync and gracefully handling free-tier API cold starts.',
    nq_solution_title: "The Solution",
    nq_solution_desc:
      'I paired <code class="text-orange-400 text-sm bg-slate-900 px-1 rounded">turbo.json</code>, <code class="text-orange-400 text-sm bg-slate-900 px-1 rounded">apps/web/vercel.json</code>, and <code class="text-orange-400 text-sm bg-slate-900 px-1 rounded">render.yaml</code> for isolated builds, plus a dedicated <code class="text-orange-400 text-sm bg-slate-900 px-1 rounded">ColdStartBanner</code> and UI skeletons so users get immediate feedback during API wake-up.',
    nq_learnings_title: "Learnings",
    nq_learn_1_title: "Monorepo Architecture",
    nq_learn_1_desc:
      "Sharing contracts via a workspace package (@naquadra/types) eliminates an entire class of integration bugs between NestJS and Next.js.",
    nq_learn_2_title: "App Router &amp; UX",
    nq_learn_2_desc:
      "Combining Server Components for initial payloads with Client Components and tailored Skeletons delivers fast loads and smooth interactivity.",
    nq_learn_3_title: "Polyglot Persistence",
    nq_learn_3_desc:
      "Running PostgreSQL (users, favorites, preferences) alongside MongoDB (articles and glossary) reinforced choosing the right data model per domain.",

    // --- PAGE: NUUVALLACE ---
    nv_badge: "DIGITAL GAME STORE",
    nv_hero_desc:
      "Digital game marketplace inspired by Nuuvem, built with React 19, Vite 8, TypeScript, Tailwind CSS v4, and Zustand — featuring debounced search, multi-criteria filters, wishlist, persisted cart, i18n, and automated tests.",
    nv_context_title: "The Goal",
    nv_context_p1:
      'Nuuvallace was built as a <strong class="text-white">complete frontend e-commerce showcase</strong> structured with a feature-sliced architecture (<code class="text-indigo-400 text-sm bg-slate-900 px-1 rounded">src/features/*</code>). Beyond a product grid, it delivers debounced search, combinable filters (genre, platform, price range, on-sale), sorting, wishlist, persisted cart, light/dark themes, and i18n.',
    nv_context_p2:
      'Drawing inspiration from <strong class="text-white">Nuuvem</strong> grounds the showcase in a familiar real-world product — pairing fluid storefront UX with solid engineering (Error Boundaries, IntersectionObserver-based LazyImage, and a Vitest + Testing Library test suite).',
    nv_arch_title: 'Architecture <span class="text-indigo-400">&amp;</span> Decisions',
    nv_card_ui_title: "UI Layer",
    nv_card_ui_1: "• React 19 + Vite 8",
    nv_card_ui_2: "• React Router 7",
    nv_card_ui_3: "• TypeScript + Tailwind CSS v4",
    nv_card_ui_4: "• Feature-Sliced Architecture",
    nv_card_ui_5: "• LazyImage + ErrorBoundary",
    nv_card_state_title: "State &amp; Quality",
    nv_card_state_1: "• Zustand + persist middleware",
    nv_card_state_2: "• Isolated stores (Cart &amp; Wishlist)",
    nv_card_state_3: "• Fine-grained selectors",
    nv_card_state_4: "• Vitest + Testing Library",
    nv_card_state_5: "• Light/Dark theme + i18n",
    nv_card_feat_title: "Features",
    nv_card_feat_1: "• Real-time search (useDebounce)",
    nv_card_feat_2: "• Genre, platform &amp; price filters",
    nv_card_feat_3: "• On-sale toggle &amp; sorting",
    nv_card_feat_4: "• Persisted wishlist &amp; cart",
    nv_card_feat_5: "• Dedicated game details page",
    nv_decision1_title: "Why Zustand + Persist?",
    nv_decision1_desc:
      'For cart and wishlist state, I chose <strong class="text-white">Zustand with the <code class="text-indigo-400 text-sm bg-slate-900 px-1 rounded">persist</code> middleware</strong>. Unlike raw Context API (which can re-render whole subtrees on updates), Zustand selectors update only subscribed components — with automatic <code class="text-indigo-400 text-sm bg-slate-900 px-1 rounded">localStorage</code> persistence and minimal boilerplate.',
    nv_decision2_title: "Feature-Oriented Architecture",
    nv_decision2_desc:
      'Instead of dumping files into flat folders, I organized code by domain (<code class="text-indigo-400 text-sm bg-slate-900 px-1 rounded">catalog</code>, <code class="text-indigo-400 text-sm bg-slate-900 px-1 rounded">cart</code>, <code class="text-indigo-400 text-sm bg-slate-900 px-1 rounded">wishlist</code>, <code class="text-indigo-400 text-sm bg-slate-900 px-1 rounded">game-details</code>) and isolated reusable hooks/primitives under <code class="text-indigo-400 text-sm bg-slate-900 px-1 rounded">shared/</code>, backed by Vitest unit tests.',
    nv_code_label: "Zustand Persist Store (Real)",
    nv_challenge_title: "Challenge: Combined Filters &amp; Performance",
    nv_challenge_desc:
      "Combining text search, multiple genres, platforms, price range slider, discount toggle, and sorting without laggy typing or eagerly loading off-screen cover art required fine-grained render control and lazy image loading.",
    nv_solution_title: "Solution: Debounce + LazyImage + Tests",
    nv_solution_desc:
      'I applied <code class="text-indigo-400 text-sm bg-slate-900 px-1 rounded">useDebounce</code> for search input, <code class="text-indigo-400 text-sm bg-slate-900 px-1 rounded">useIntersectionObserver</code> inside <code class="text-indigo-400 text-sm bg-slate-900 px-1 rounded">LazyImage</code> (with skeleton &amp; fallback), and covered critical catalog and card behaviors with <strong class="text-white">Vitest + Testing Library</strong>.',
    nv_learnings_title: "Learnings",
    nv_learn_1_title: "Feature Co-location",
    nv_learn_1_desc:
      "Co-locating store, components, and tests by domain makes the codebase predictable and much easier to scale.",
    nv_learn_2_title: "Zustand in Practice",
    nv_learn_2_desc:
      "Granular selectors plus declarative persistence solve 90% of e-commerce state needs with lean, strongly typed code.",
    nv_learn_3_title: "UX &amp; Resilience",
    nv_learn_3_desc:
      "Skeletons, EmptyState, ErrorBoundary, and subtle card micro-transitions disproportionately elevate perceived product quality.",

    // --- PAGE: ONDA FINANCE ---
    of_badge: "DIGITAL BANKING APP",
    of_hero_desc:
      "Simulated digital banking application built with React 19 + TypeScript as a frontend technical challenge — balance &amp; CDI yield dashboard, filterable statement, Zod-validated Pix transfers, network-level MSW mocking, and automated tests.",
    of_context_title: "The Technical Challenge",
    of_context_p1:
      'Onda Finance was created as a <strong class="text-white">simulated banking technical assessment</strong> — mirroring the real-world frontend challenges used by fintech teams. The focus was demonstrating mastery of core industry requirements: <strong class="text-white">financial clarity, strict form validation, state consistency, and testable architecture</strong>.',
    of_context_p2:
      'Every decision followed the mindset of "how would a Tech Lead review this PR?" — strict TypeScript, accessible primitives (Radix UI + shadcn/ui), server-state management with <strong class="text-white">TanStack Query</strong>, and realistic HTTP mocking with <strong class="text-white">MSW (Mock Service Worker)</strong>.',
    of_section_title:
      'The Core <span class="text-emerald-400">Fintech</span> Challenge',
    of_problem_title: "The Problem",
    of_problem_desc:
      "In banking interfaces, inconsistent data, flickering balances during loads, unclear form validation, or UI tightly coupled to mock data destroy both user trust and codebase maintainability.",
    of_solution_title: "The Approach",
    of_solution_desc:
      'I cleanly separated <strong class="text-white">server state (TanStack Query)</strong> from <strong class="text-white">client state (Zustand)</strong>, enforced schema validation with <strong class="text-white">React Hook Form + Zod</strong> in the transfer flow, and used <strong class="text-white">MSW</strong> to intercept real HTTP requests without polluting the service layer.',
    of_card_fe_title: "Frontend &amp; UI",
    of_card_fe_1: "• React 19 + Vite 8 + TS",
    of_card_fe_2: "• Tailwind CSS + CVA",
    of_card_fe_3: "• shadcn/ui (Radix UI)",
    of_card_fe_4: "• Framer Motion + Sonner",
    of_card_state_title: "State &amp; Forms",
    of_card_state_1: "• TanStack Query (cache)",
    of_card_state_2: "• Zustand (auth persist)",
    of_card_state_3: "• React Hook Form",
    of_card_state_4: "• Zod validation",
    of_card_bank_title: "Banking Flow",
    of_card_bank_1: "• Balance + CDI yield",
    of_card_bank_2: "• Statement (All/In/Out)",
    of_card_bank_3: "• 3-state Pix transfer modal",
    of_card_bank_4: "• Recipient search",
    of_card_test_title: "Quality &amp; Mocking",
    of_card_test_1: "• MSW (Mock Service Worker)",
    of_card_test_2: "• Multi-user in-memory DB",
    of_card_test_3: "• Vitest + Testing Library",
    of_card_test_4: "• HTTPS deploy (Vercel)",
    of_code_label: "Zod Validation + Transfer Flow (Real)",
    of_challenge_title: "Realistic Mocking Without Coupling",
    of_challenge_desc:
      'Simulating authentication, balances, and multi-user transfers on the frontend without a hosted backend often leads to <code class="text-emerald-400 text-sm bg-slate-900 px-1 rounded">if (isMock)</code> branches scattered across components, breaking realistic HTTP architecture.',
    of_solution2_title: "MSW + In-Memory Repository",
    of_solution2_desc:
      'I configured <strong class="text-white">Mock Service Worker (MSW)</strong> to intercept <code class="text-emerald-400 text-sm bg-slate-900 px-1 rounded">axios</code> requests directly at the network layer, backed by an in-memory repository (<code class="text-emerald-400 text-sm bg-slate-900 px-1 rounded">src/mocks/database.ts</code>). Swapping to a real API only requires changing the baseURL — zero component changes.',
    of_learnings_title: "Learnings",
    of_learn_1_title: "Fintech UX",
    of_learn_1_desc:
      "Clean visual hierarchy, balance visibility toggle, CVA-typed status badges, and subtle motion immediately communicate reliability.",
    of_learn_2_title: "Typing &amp; Validation",
    of_learn_2_desc:
      "Combining strict TypeScript with Zod schemas prevented currency parsing bugs and invalid states throughout the transfer flow.",
    of_learn_3_title: "Testability with MSW",
    of_learn_3_desc:
      "Intercepting HTTP with MSW allowed reusing the exact same API contracts both in the live browser demo and in Vitest integration tests.",
  },
};

let currentLang = localStorage.getItem("preferredLang") || "pt";

function syncLangControls(lang) {
  document.documentElement.lang = lang === "pt" ? "pt-BR" : "en";

  const labelText = lang === "pt" ? "PT" : "EN";
  const langLabel = document.getElementById("current-lang");
  const langLabelMobile = document.getElementById("current-lang-mobile");
  if (langLabel) langLabel.textContent = labelText;
  if (langLabelMobile) langLabelMobile.textContent = labelText;

  // Sincroniza links de download do CV conforme o idioma ativo
  const cvFile =
    lang === "pt" ? "Wallace-Santos-CV-PT.pdf" : "Wallace-Santos-CV-EN.pdf";
  document.querySelectorAll("[data-cv-link]").forEach((link) => {
    const basePath = link.getAttribute("data-cv-base") || "assets/cv/";
    link.setAttribute("href", `${basePath}${cvFile}`);
    link.setAttribute("download", cvFile);
  });

  document.querySelectorAll("[data-lang-btn]").forEach((btn) => {
    const isActive = btn.getAttribute("data-lang-btn") === lang;
    btn.setAttribute("aria-pressed", String(isActive));
    btn.classList.toggle("opacity-100", isActive);
    btn.classList.toggle("ring-2", isActive);
    btn.classList.toggle("ring-white/60", isActive);
    btn.classList.toggle("opacity-50", !isActive);
    btn.classList.toggle("grayscale", !isActive);
  });
}

function updateContent(lang, animate = true) {
  const dict = translations[lang] || translations.pt;

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    const key = element.getAttribute("data-i18n");
    if (!(key in dict)) return;

    if (!animate || prefersReducedMotion) {
      element.innerHTML = dict[key];
    } else {
      element.classList.add("i18n-transition");
      element.style.opacity = "0";
      setTimeout(() => {
        element.innerHTML = dict[key];
        element.style.opacity = "1";
      }, 150);
    }
  });

  syncLangControls(lang);
  localStorage.setItem("preferredLang", lang);
  currentLang = lang;
}

window.changeLanguage = function (lang) {
  if (lang === currentLang) return;
  updateContent(lang, true);
};

document.addEventListener("DOMContentLoaded", () => {
  // Atualiza ano do copyright em todas as páginas
  const year = String(new Date().getFullYear());
  document.querySelectorAll("#copyright-year, #year").forEach((el) => {
    el.textContent = year;
  });

  // Inicializa idioma sem flicker no primeiro carregamento
  const savedLang = localStorage.getItem("preferredLang");
  const browserLang = navigator.language || navigator.userLanguage || "";

  let initialLang = "pt";
  if (savedLang === "pt" || savedLang === "en") {
    initialLang = savedLang;
  } else if (browserLang.toLowerCase().startsWith("en")) {
    initialLang = "en";
  }

  updateContent(initialLang, false);

  // Botões de troca de idioma (Desktop e Mobile na Home)
  ["lang-switch", "lang-switch-mobile"].forEach((id) => {
    const langBtn = document.getElementById(id);
    if (langBtn) {
      langBtn.addEventListener("click", () => {
        const newLang = currentLang === "pt" ? "en" : "pt";
        updateContent(newLang, true);
      });
    }
  });
});
